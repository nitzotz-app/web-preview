/* Source-only. Family-scope cloud consent (parent-family170-v2), no implicit consent
   or browser persistence. Backend contract (07:39 via main):
   gaon_family_consent_set170(p_request uuid, p_kind text, p_enabled boolean,
   p_notice text, p_expected uuid|null) -> jsonb; kind='family-cloud'; enable
   requires p_notice='parent-family170-v2'; disable survives notice roll;
   p_expected = current revision (null if no row) else 40001; idempotent p_request.
   gaon_family_consent_read170() -> jsonb.
   FINAL SHAPES (backend v3.3 evidence, relayed 08:18 via main):
   read: no row {scope:'family-consent-read170', consents:{}};
   row {scope:'family-consent-read170', consents:{'family-cloud':{notice,enabled,revision}}};
   enabled is server-computed (stored AND notice current). 42501 without session.
   set fresh: {saved:true, scope:'family-consent170', enabled, replayed:false,
   revision, current_read_required:true}; exact replay: same body, replayed:true,
   same revision. Errors: 22023 bad kind/notice/nulls or request-conflict;
   40001 stale expected (read170 then retry); 42501 no verified parent session.
   Revoke = same call with p_enabled=false. No p_child anywhere. */
(function(root){'use strict';
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x);
const notice='parent-family170-v2',kind='family-cloud';
function make({enabled=false,endpoint,publicKey,transport}){
 if(!enabled||endpoint!=='https://nycdnzaxwzcrpuvnozxy.supabase.co'||typeof publicKey!=='string'||!publicKey||typeof transport!=='function')throw Error('family consent170 disabled');
 async function rpc(name,token,payload){if(typeof token!=='string'||!token||token.length>16384)throw Error('verified parent token required');const r=await transport(endpoint+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r?.ok){let code='';try{const t=await r.text();const m=t&&t.match(/"code"\s*:\s*"([A-Z0-9]+)"/);if(m)code=m[1];}catch(e){}if(!code&&r&&r.status===404)code='404';throw Error('family consent not confirmed'+(code?' ('+code+')':''));}const raw=await r.text();if(raw.length>32768)throw Error('family consent response too large');return JSON.parse(raw);}
 // FINAL SHAPE (v3.3): read returns {scope:'family-consent-read170', consents:{}}
 // or {..., consents:{'family-cloud':{notice,enabled,revision}}}.
 function validateRead(r){if(!r||r.scope!=='family-consent-read170'||!r.consents||typeof r.consents!=='object'||Array.isArray(r.consents))throw Error('family consent scope mismatch');const c=r.consents[kind];if(c===undefined)return null;if(!c||typeof c.enabled!=='boolean'||!uuid(c.revision)||typeof c.notice!=='string'||!c.notice)throw Error('invalid family consent');return{enabled:c.enabled,revision:c.revision,notice:c.notice};}
 // FINAL SHAPE (v3.3): set returns {saved:true, scope:'family-consent170', enabled,
 // revision, replayed, current_read_required:true}.
 function validateSet(r,expected){if(!r||r.scope!=='family-consent170'||r.saved!==true||r.enabled!==expected||!uuid(r.revision)||typeof r.replayed!=='boolean'||r.current_read_required!==true)throw Error('invalid family consent receipt');return{saved:true,revision:r.revision,historical:r.replayed,currentReadRequired:true};}
 const SNAP_NOTICE='progress-snapshot-notice-v1';
 return{
  snapshotNotice:SNAP_NOTICE,
  async snapshotFlag(token){const r=await rpc('snapshot_flag172',token,{});if(r!==true&&r!==false)throw Error('invalid snapshot flag');return r;},
  async ackSnapshot(token){const r=await rpc('gaon_ack_snapshot_notice172',token,{p_version:SNAP_NOTICE});if(!r||r.acknowledged!==true||r.notice_id!==SNAP_NOTICE)throw Error('snapshot notice not confirmed');return{acknowledged:true};},
  async snapshotMeta(token,x){if(!uuid(x?.child))throw Error('child required');const r=await rpc('gaon_snapshot_meta172',token,{p_child:x.child});if(!r||r.scope!=='snapshot-meta172'||typeof r.snapshot_notice_ack!=='boolean'||typeof r.cloud_allowed!=='boolean')throw Error('invalid snapshot meta');return{ack:r.snapshot_notice_ack,cloudAllowed:r.cloud_allowed,version:Number(r.version)||0,noticeCurrent:r.snapshot_notice_id_current===SNAP_NOTICE};},
  notice,kind,
  async read(token){return validateRead(await rpc('gaon_family_consent_read170',token,{}));},
  async set(token,x){if(!uuid(x?.request)||typeof x.enabled!=='boolean'||(x.expected!==null&&!uuid(x.expected)))throw Error('explicit request and revision required');const noticeToSend=x.enabled?notice:(typeof x.notice==='string'&&x.notice?x.notice:notice);const r=await rpc('gaon_family_consent_set170',token,{p_request:x.request,p_kind:kind,p_enabled:x.enabled,p_notice:noticeToSend,p_expected:x.expected});return validateSet(r,x.enabled);}
 };
}
root.GaonFamilyConsent170={make,notice,kind};if(typeof module!=='undefined')module.exports=root.GaonFamilyConsent170;
})(typeof window==='undefined'?globalThis:window);
