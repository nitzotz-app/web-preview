/* Weekly parent email report opt-in. Source-only until activation.
   Explicit per-child parent toggle; the server requires cloud-practice consent
   first and the migration keeps everything disabled by default.
   Final disclosure text is supplied via GAON_FINAL_WEEKLY_NOTICE22, never invented here. */
(function(root){'use strict';
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x);
const COVERAGE='current-consent-server-practice-only';
function make({enabled=false,endpoint,publicKey,transport,noticeVersion}){
 const notice=noticeVersion;
 if(!enabled||typeof notice!=='string'||!/^[a-z0-9][a-z0-9._-]{2,63}$/.test(notice)||endpoint!=='https://nycdnzaxwzcrpuvnozxy.supabase.co'||typeof publicKey!=='string'||!publicKey||typeof transport!=='function')throw Error('weekly22 disabled');
 async function rpc(name,token,payload,allowEmpty){if(typeof token!=='string'||!token||token.length>16384)throw Error('verified parent token required');const r=await transport(endpoint+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r?.ok)throw Error('weekly report result not confirmed');const raw=await r.text();if(raw.length>32768)throw Error('weekly report response too large');if(!raw&&allowEmpty)return null;return JSON.parse(raw);}
 return{
  async read(token,{child}){if(!uuid(child))throw Error('child required');const r=await rpc('gaon_weekly_report_read',token,{p_child_id:child});if(!r||r.scope!=='weekly-report-read22'||r.child_id!==child||typeof r.enabled!=='boolean'||(r.notice_version!==null&&typeof r.notice_version!=='string')||(r.coverage!==undefined&&r.coverage!==COVERAGE))throw Error('weekly report scope mismatch');return{enabled:r.enabled,notice:r.notice_version,changedAt:typeof r.changed_at==='string'?r.changed_at:null,coverage:r.coverage===COVERAGE?COVERAGE:null,staleNotice:r.notice_version!==null&&r.notice_version!==notice};},
  async set(token,{child,enabled:value}){if(!uuid(child)||typeof value!=='boolean')throw Error('explicit child and state required');await rpc('gaon_weekly_report_opt_in',token,{p_child_id:child,p_enabled:value,p_notice_version:notice},true);const confirm=await this.read(token,{child});if(confirm.enabled!==value)throw Error('weekly report state not confirmed');return{saved:true,current:confirm};}
 };
}
root.GaonParentWeekly22={make};if(typeof module!=='undefined')module.exports=root.GaonParentWeekly22;
})(typeof window==='undefined'?globalThis:window);
