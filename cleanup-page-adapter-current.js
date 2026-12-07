/* Cleanup page adapter v3 - bridges the module to REAL localStorage and the native bridge.
   DISABLED ROUTE (BuildConfig.PARENT_DELETION_CLEANUP, default false).
   v3 rules (reviews impl1 + impl2):
   - native-invoked ONE-SHOT entry: native calls window.__gaonCleanupStart(ctx) through
     evaluateJavascript after injecting the context; no polling, guarded against a
     second run. No valid context -> fail closed, no ack.
   - BOUNDARY NORMALISATION: owner, childProfileIds and restored discovery ids are
     lower-cased and UUID-validated here; a malformed owner fails closed.
   - EMPTY DISCOVERY IS NEVER "COMPLETE": an empty array is treated like null, so a
     fresh record from begin (discovery:[]) still runs the full scan.
   - delete ONLY the keys the classifier selected, with a PER-KEY current recheck and
     CAS: before every write the current value is re-read and re-classified; a key
     whose value changed so it no longer classifies as delete is SKIPPED, never
     written. weekly22 is rewritten compare-and-set against its snapshot value. The
     post-write fresh-read residue scan reports the survivors honestly.
   - discovery saved over the bridge is the UNION of persisted and discovered ids,
     durably acknowledged BEFORE any storage write.
   - the residue scan runs against FRESH-READ live storage AFTER the writes.
   - BRIDGE CONTRACT (C1, defined here and in INTEGRATION-CALLSITES.md; the host MUST
     implement exactly this): the discovery bridge returns 'ok' or 'reject'. The ack
     bridge returns 'ok-complete' (native COMPLETED), 'ok-incomplete' (native
     RETAINED_INCOMPLETE) or 'reject' (native REJECTED / WIPE_FAILED /
     RECORD_CLEAR_FAILED - the durable record keeps recovery honest). The page's ack
     JSON uses the key 'receiptHash' (matching native), never 'receipt'.
   - ack results are DISTINCT: 'complete', 'incomplete' (valid ack, residue remains,
     retained-unresolved), or 'ack-rejected' (stale/forged, refused by native).
   - C4: an invalid context consumes the one-shot entry BY DESIGN (fail closed); a
     page reload is the only retry path, and the host must know this.
   - the bridge report is sanitized: class + reason + count + hash only; hash reports
     are DEVICE-LOCAL, not anonymous - never passed to any log. */
(function(root){
'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function normIds(list){ // lower-case + shape-validate every bound id; ANY malformed entry fails closed (null)
 if(!Array.isArray(list))return null;
 const out=[];for(const id of list){const s=String(id==null?'':id).toLowerCase();if(!UUID.test(s))return null;out.push(s);}return out;
}
function validToken(t){return typeof t==='string'&&t.length>0;} // request / receiptHash / nonce must be present and non-empty
function snapshotOf(ls){const m=new Map();for(let i=0;i<ls.length;i++){const k=ls.key(i);m.set(k,ls.getItem(k));}return m;}
function liveMatches(ls,snap){if(ls.length!==snap.size)return false;for(const [k,v] of snap){if(ls.getItem(k)!==v)return false;}return true;}
let started=false; // one-shot guard
async function execute(ctxIn,opts){
 const {localStorage:ls,prompt:bridge,module:M}=opts;
 if(!ctxIn||typeof ctxIn!=='object'||!M)return{acked:false,why:'no-context'};
 // validate the BOUND operation BEFORE any delete: owner, nonce, request, receipt,
 // the child list and any restored discovery must all be present and well-formed
 if(!validToken(ctxIn.nonce)||!validToken(ctxIn.request)||!validToken(ctxIn.receiptHash))return{acked:false,why:'no-context'};
 const ownerList=normIds([ctxIn.owner]);
 if(ownerList===null||ownerList.length!==1)return{acked:false,why:'no-context'};
 const childList=normIds(ctxIn.childProfileIds); // missing or malformed child list fails closed
 if(childList===null)return{acked:false,why:'no-context'};
 const owners=new Set(ownerList);
 const profiles=new Set(childList);
 // restored discovery: validated; an EMPTY array is never "already saved"
 const persistedRaw=ctxIn.discovery==null?null:normIds(ctxIn.discovery);
 if(ctxIn.discovery!=null&&persistedRaw===null)return{acked:false,why:'no-context'};
 const persisted=persistedRaw&&persistedRaw.length>0?persistedRaw:null;
 const durable={discovery:null}; // ALWAYS scan: persisted ids alone can miss a novel (e.g. outbox-only) child
 let report;
 try{
  const snap=snapshotOf(ls);
  const map=new Map(snap);
  const r=await M.runCleanup(map,{ownerAuthIds:owners,childProfileIds:profiles,durable});
  if(!r.ok)return{acked:false,why:String(r.why||'aborted')};
  const union=[...new Set([...(persisted||[]),...(durable.discovery||[])])];
  durable.discovery=union; // the residue scan sees the union too
  const ackDiscovery=bridge('gaon-cleanup-discovery',JSON.stringify({nonce:ctxIn.nonce,discovery:union}));
  if(ackDiscovery!=='ok')return{acked:false,why:'discovery-not-durable'};
  if(!liveMatches(ls,snap))return{acked:false,why:'concurrent writer'}; // whole-snapshot tripwire
  // apply with a PER-KEY current recheck + CAS; a key that no longer deletes is SKIPPED
  for(const k of r.removed){
   const cur=ls.getItem(k);
   if(k==='gaon-weekly22'){
    if(cur!==snap.get(k))continue; // CAS: changed since planning - do not overwrite
    const v=map.get(k);if(typeof v==='string')ls.setItem(k,v);
   }else{
    const d=M.planDelete(k,cur===null?'':cur,owners); // re-classify the CURRENT value
    if(!d.delete)continue; // no longer deletable (e.g. re-stamped to a foreign owner): skip, never write
    ls.removeItem(k);
   }
  }
  report=await M.buildReport(snapshotOf(ls),{ownerAuthIds:owners,childProfileIds:profiles,durable});
 }catch(e){
  report={complete:false,error:'storage-exception'};
 }
 const status=report.complete===true?'complete':'incomplete';
 const ack={nonce:ctxIn.nonce,request:ctxIn.request,receiptHash:ctxIn.receiptHash,status,complete:report.complete===true,report};
 const ackResult=bridge('gaon-cleanup-ack',JSON.stringify(ack)); // bridge contract: 'ok-complete' | 'ok-incomplete' | 'reject'
 if(ackResult==='ok-complete')return{acked:true,result:'complete',why:'complete'};
 if(ackResult==='ok-incomplete')return{acked:true,result:'incomplete',why:'incomplete'}; // retained-unresolved
 return{acked:false,why:'ack-rejected',result:'rejected'}; // stale/forged/failed: refused by native
}
function makeEntry(opts){
 return function(ctx){ // native-invoked, one-shot
  if(started)return{acked:false,why:'already-started'};
  started=true;
  return execute(ctx,opts);
 };
}
const api={run:execute,makeEntry,snapshotOf,liveMatches,normIds};
root.GaonCleanupPageAdapterCurrent=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
