/* WebView owned-key cleanup - parent deletion, design v7. DISABLED ROUTE: this module is
   loaded only by parent-deletion-cleanup-current.html, which native opens only when
   BuildConfig.PARENT_DELETION_CLEANUP is true (flag default false). Mechanics only;
   activation requires the device-proof gate (design v7 section 9).
   Deletion route: ONLY the classifier (planDelete). The identity scan is detection-only
   and authorizes no deletion. Reports carry class, reason, count and a local hash only:
   no raw UUIDs, no raw values, no secrets, nothing to logcat or telemetry. */
(function(root){
'use strict';
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/* Grammar pinned to the actual writers (verified 23 Nov 2026):
   practice58.js:8 / stars54.js:8  actor:child:locale:encodeURIComponent(catalog), locale in he|ar, catalog 1-100 chars
   rain51.js:3 / stars50.js:8      actor:child (+ ':request')
   outbox38/39 (account-sync38/39.js:11) actor:child, envelope {actor,child} re-validated on restore
   workspace37 / native38 / rain-height52: actor:child */
const GRAMMAR={
 'gaon-workspace37:':{base:2,extra:{}}, 'gaon-native38:':{base:2,extra:{}},
 'gaon-outbox38:':{base:2,extra:{}}, 'gaon-outbox39:':{base:2,extra:{}}, 'gaon-rain-height52:':{base:2,extra:{}},
 'gaon-rain51:':{base:2,extra:{1:['request']}},
 'gaon-stars50:':{base:2,extra:{1:['request']}},
 'gaon-stars49:':{base:2,extra:{1:['request']}}, 'gaon-stars48:':{base:2,extra:{1:['request']}},
 'gaon-stars54:':{base:4,extra:{1:['request']}},
 'gaon-practice58:':{base:4,extra:{1:['request','answer','archive'],2:['request:topic']}},
};
const DEVICE_KEEP=new Set(['gaon','gaon-guided-tour80-seen','gaon-local-avatar-current-v1']);
/* Writer-pinned segment validation (stars54.js:16): locale is exactly 'he' or 'ar';
   catalog is a 1-100 char string stored as encodeURIComponent(catalog): unreserved
   chars A-Za-z0-9-_.!~*'() plus %XX hex triplets, decoded length 1-100. */
const LOCALES=new Set(['he','ar']);
function validCatalogSegment(seg){
 if(!/^[A-Za-z0-9\-_.!~*'()%]+$/.test(seg))return false;
 if(/%(?![0-9A-Fa-f]{2})/.test(seg))return false;
 try{const d=decodeURIComponent(seg);return d.length>=1&&d.length<=100;}catch(e){return false;}
}
function validateBaseSegments(pre,segs){ // returns null when valid, else a reason
 const g=GRAMMAR[pre];
 if(g.base===4){ // actor:child:locale:catalog
  if(!LOCALES.has((segs[2]||'').toLowerCase()))return 'locale';
  if(!validCatalogSegment(segs[3]||''))return 'catalog';
 }
 return null;
}

function keyIdentity(key){ // DETECTION ONLY: actor/child from key segments alone; no delete authority
 for(const pre of Object.keys(GRAMMAR)){if(key.startsWith(pre)){const segs=key.slice(pre.length).split(':');const a=(segs[0]||'').toLowerCase(),c=(segs[1]||'').toLowerCase();return{actor:UUID.test(a)?a:null,child:UUID.test(c)?c:null,prefix:pre};}
 }return{actor:null,child:null,prefix:null};
}
function discoverIds(store,ownerAuthIds,childProfileIds){ // persisted BEFORE any delete
 const ids=new Set([...ownerAuthIds,...childProfileIds]);
 for(const k of store.keys()){const id=keyIdentity(k);if(id.actor&&ownerAuthIds.has(id.actor)){ids.add(id.actor);if(id.child)ids.add(id.child);}}
 return [...ids];
}
function classify(key,value,ownerAuthIds){
 if(DEVICE_KEEP.has(key))return{cls:'device-keep'};
 if(key==='gaon-recovery69:verifier')return{cls:'verifier-unbound'}; // kept, reported, non-blocking (A4: no binding, no TTL)
 if(key==='gaon-parent78'){
  let v;try{v=JSON.parse(value);}catch(e){return{cls:'singleton-unresolved',sub:'unparseable'};}
  if(!v||typeof v!=='object'||Array.isArray(v))return{cls:'singleton-unresolved',sub:'unparseable'};
  if(v.gaonOwner78&&typeof v.gaonOwner78==='object'&&v.gaonOwner78.version===1&&typeof v.gaonOwner78.owner==='string'){
   const o=v.gaonOwner78.owner.toLowerCase();
   if(UUID.test(o))return ownerAuthIds.has(o)?{cls:'singleton-parent78',sub:'stamped',owner:o}:{cls:'other-owner',sub:'stamped-foreign'};
   return{cls:'singleton-unresolved',sub:'bad-stamp'};
  }
  return{cls:'singleton-unresolved',sub:'unstamped'};
 }
 const id=keyIdentity(key);
 if(id.prefix){
  const segs=key.slice(id.prefix.length).split(':');
  if(segs.some(g=>g===''))return{cls:id.actor&&ownerAuthIds.has(id.actor)?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'empty-segment'};
  if(!id.actor)return{cls:'malformed-nonowner',prefix:id.prefix};
  const owner=ownerAuthIds.has(id.actor);
  const g=GRAMMAR[id.prefix];
  if(segs.length<g.base)return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'short'};
  const badSeg=validateBaseSegments(id.prefix,segs);
  if(badSeg)return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:badSeg};
  const extraSegs=segs.slice(g.base),extra=extraSegs.join(':');
  if(extraSegs.length>2)return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'long'};
  if(extra!==''&&!((g.extra[extraSegs.length])||[]).includes(extra))return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'suffix'};
  if(!id.child)return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'child'};
  if(id.prefix==='gaon-outbox38:'||id.prefix==='gaon-outbox39:'){ // envelope re-validation (restore() checks actor/child)
   let env=null;try{env=JSON.parse(value);}catch(e){}
   if(!env||typeof env!=='object'||typeof env.actor!=='string'||typeof env.child!=='string')return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'envelope-unreadable'};
   if(env.actor.toLowerCase()!==id.actor||env.child.toLowerCase()!==id.child)return{cls:owner?'owned-unresolved':'malformed-nonowner',prefix:id.prefix,actor:id.actor,why:'envelope-mismatch'};
  }
  return{cls:owner?'owned-grammar':'other-owner',prefix:id.prefix,actor:id.actor,child:id.child};
 }
 return{cls:'unclassified'};
}
function planDelete(key,value,ownerAuthIds){ // the ONLY deletion route
 const c=classify(key,value,ownerAuthIds);
 if(c.cls==='owned-grammar')return{delete:true,why:'owned grammar match'};
 if(c.cls==='singleton-parent78'&&c.sub==='stamped'&&ownerAuthIds.has(c.owner))return{delete:true,why:'typed owner stamp match'};
 return{delete:false,why:c.cls+(c.sub?'/'+c.sub:'')+(c.why?'/'+c.why:'')};
}
function classifyWeekly(value){
 let m;try{m=JSON.parse(value);}catch(e){return{unresolved:true};}
 if(!m||typeof m!=='object'||Array.isArray(m))return{unresolved:true};
 return{unresolved:false};
}
function planWeekly(value,childProfileIds){
 if(classifyWeekly(value).unresolved)return{rewrite:null,report:'unparseable-unresolved',unresolved:true};
 const m=JSON.parse(value);let changed=false;const out={};
 for(const [k,v] of Object.entries(m)){const kl=k.toLowerCase();if(UUID.test(kl)&&childProfileIds.has(kl)){changed=true;continue;}out[k]=v;}
 return{rewrite:changed?JSON.stringify(out):null};
}
async function h16(str){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);}
async function runCleanup(store,ctx){ // ctx: {ownerAuthIds:Set, childProfileIds:Set, durable:{discovery}, onWrite, throwAt, killAfter} - last three are test hooks
 const {ownerAuthIds,childProfileIds,durable}=ctx;
 const discovered=durable&&durable.discovery?durable.discovery:discoverIds(store,ownerAuthIds,childProfileIds);
 if(durable&&!durable.discovery)durable.discovery=discovered; // durable predelete save, BEFORE any delete
 const removed=[],kept=[];let i=0;const revAtStart=store.__rev||0;
 for(const [key,value] of [...store.entries()]){
  if(ctx.onWrite)ctx.onWrite();
  if((store.__rev||0)!==revAtStart)return{ok:false,aborted:true,why:'concurrent writer',discovered};
  if(key==='gaon-weekly22'){const w=planWeekly(value,childProfileIds);if(w.rewrite!==null){if(++i>(ctx.killAfter||Infinity))return{ok:false,dead:true,discovered};if(ctx.throwAt===i)throw new Error('storage fault');store.set(key,w.rewrite);removed.push(key);}else kept.push(key);continue;}
  const d=planDelete(key,value,ownerAuthIds);
  if(d.delete){if(++i>(ctx.killAfter||Infinity))return{ok:false,dead:true,discovered};if(ctx.throwAt===i)throw new Error('storage fault');store.delete(key);removed.push(key);}
  else kept.push(key);
 }
 return{ok:true,removed,kept,discovered};
}
async function residueScan(store,ctx){ // INDEPENDENT postcondition over EVERY surviving key+value, detection only
 const {ownerAuthIds,childProfileIds}=ctx;
 const persisted=(ctx.durable&&ctx.durable.discovery)||[...childProfileIds];
 const ownedChildIds=new Set(persisted);
 for(const [k] of store.entries()){const id=keyIdentity(k);if(id.actor&&ownerAuthIds.has(id.actor)&&id.child)ownedChildIds.add(id.child);}
 const identitySet=[...new Set([...ownerAuthIds,...ownedChildIds,...childProfileIds])];
 const counts={};const unresolvedHashes=[];let complete=true;
 for(const [k,v] of store.entries()){
  const c=classify(k,v,ownerAuthIds);
  counts[c.cls]=(counts[c.cls]||0)+1;
  let block=null;
  if(c.cls==='owned-grammar')block='owned-remaining';
  else if(c.cls==='owned-unresolved')block='owned-unresolved'+(c.why?'/'+c.why:'');
  else if(c.cls==='singleton-unresolved')block='singleton-unresolved/'+c.sub;
  else if(k==='gaon-weekly22'){
   if(classifyWeekly(v).unresolved)block='weekly-unparseable';
   else{const m=JSON.parse(v);for(const kk of Object.keys(m)){const kl=kk.toLowerCase();if(UUID.test(kl)&&(childProfileIds.has(kl)||ownedChildIds.has(kl))){block='weekly-surviving-owned-child';break;}}}
  }
  if(!block){const blob=(k+' '+v).toLowerCase();if(identitySet.some(id=>blob.includes(id)))block='identity-candidate/'+c.cls;}
  if(block){complete=false;unresolvedHashes.push({h:await h16(k),cls:c.cls,reason:block});}
 }
 return{complete,counts,unresolved:unresolvedHashes}; // sanitized: hashes + classes + reasons only
}
async function buildReport(store,ctx){ // A3: class, reason, count, hash ONLY
 const z=await residueScan(store,ctx);
 return{complete:z.complete,counts:z.counts,unresolved:z.unresolved,unresolvedCount:z.unresolved.length};
}
/* Writer stamping (A1): stamp only a TRULY ABSENT value with explicit fresh provenance;
   a parse failure is never fresh absence; anything loaded and not a valid v1 stamp of the
   current user is rejected/kept - the caller keeps state IN MEMORY ONLY and never writes
   the singleton (no Q state is ever carried into P). */
function stampOnSave(loadedValue,currentUser,opts){ // opts.current = the CURRENT session state to merge (never the loaded one)
 // The owner must be a valid UUID BEFORE anything is stamped.
 if(!UUID.test(String(currentUser||'').toLowerCase()))return{action:'reject',why:'invalid owner id: never stamp',keep:'current-session'};
 // The load snapshot is MANDATORY in parent mode (W2): without it there is no CAS.
 if(!opts||!('snapshot' in opts))return{action:'reject',why:'load snapshot required (CAS boundary)',keep:'current-session'};
 // opts.snapshot = the raw value loaded at session start (load-snapshot CAS), REQUIRED.
 // EXACT equality only: ANY drift from the baseline (another same-owner session's
 // newer write included) is a conflict - the caller keeps S in memory, never writes,
 // never resets S. The caller advances its baseline ONLY after a verified own write;
 // with the baseline advanced, that session's own next save compares equal and writes.
 if(loadedValue!==opts.snapshot)return{action:'conflict',why:'disk value changed since the verified baseline (CAS)',keep:'current-session'};
 const current=opts&&opts.current&&typeof opts.current==='object'&&!Array.isArray(opts.current)?opts.current:{};
 const stamped=JSON.stringify({...current,gaonOwner78:{version:1,owner:currentUser}});
 if(loadedValue==null||loadedValue===undefined){ // (equal to a null snapshot)
  return opts&&opts.fresh===true
   ?{action:'write',value:stamped}
   :{action:'reject',why:'absent key without fresh provenance',keep:'current-session'};
 }
 let v;try{v=JSON.parse(loadedValue);}catch(e){return{action:'reject',why:'unparseable loaded state is not fresh absence',keep:'current-session'};}
 if(!v||typeof v!=='object'||Array.isArray(v))return{action:'reject',why:'non-object loaded state',keep:'current-session'};
 const st=v.gaonOwner78;
 if(st!==undefined){
  if(st&&typeof st==='object'&&st.version===1&&typeof st.owner==='string'&&UUID.test(st.owner.toLowerCase())){
   if(st.owner.toLowerCase()===String(currentUser).toLowerCase())return{action:'write',value:stamped};
   return{action:'reject',why:'foreign stamped state: never relabel',keep:'current-session'};
  }
  return{action:'reject',why:'malformed or unsupported-version stamp: preserve, never relabel',keep:'current-session'};
 }
 return{action:'keep-unstamped',why:'historical unstamped state is not relabeled',keep:'current-session'};
}
/* Load-time isolation (review defect 7): save-time isolation is TOO LATE - a foreign
   value may already be loaded and rendered. Decide at LOAD: a value stamped exactly to
   the current user loads; ANY other value (foreign, unstamped, unparseable, malformed)
   is left on disk untouched and the session starts isolated-empty. */
function loadIsolated(rawValue,currentUser){
 if(!UUID.test(String(currentUser||'').toLowerCase()))return{action:'isolated',value:null}; // currentUser must be a valid owner UUID
 if(rawValue==null||rawValue===undefined)return{action:'isolated',value:null};
 try{
  const v=JSON.parse(rawValue);
  if(v&&typeof v==='object'&&!Array.isArray(v)&&v.gaonOwner78&&typeof v.gaonOwner78==='object'&&v.gaonOwner78.version===1&&typeof v.gaonOwner78.owner==='string'&&UUID.test(v.gaonOwner78.owner.toLowerCase())&&v.gaonOwner78.owner.toLowerCase()===String(currentUser).toLowerCase())return{action:'load',value:v};
 }catch(e){}
 return{action:'isolated',value:null};
}
/* Writer isolation (v7-final amendment): after reject/keep-unstamped the historical value
   stays on disk UNCHANGED and is NOT loaded, rendered or carried into the session. The
   screen starts from a clean, isolated, empty in-memory state for the current owner
   (chosen over a per-owner key). isolatedSession() shares no fields with any loaded value. */
function isolatedSession(){return{};}
const api={UUID,GRAMMAR,DEVICE_KEEP,LOCALES,validCatalogSegment,keyIdentity,discoverIds,classify,planDelete,classifyWeekly,planWeekly,runCleanup,residueScan,buildReport,stampOnSave,loadIsolated,isolatedSession};
root.GaonParentDeletionCleanupCurrent=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
