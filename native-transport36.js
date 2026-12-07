/* Synthetic native prompt transport. No arbitrary bridge object or browser-network fallback.
   Tester/dev composition: parsed-origin equality + explicit path/method allowlist.
   DRAFT allowlist (backend evidence matrix still pending): includes the named
   family-consent RPCs gaon_family_consent_set170/read170 (backend 07:39 via main);
   frozen only when backend evidence matrix lands.
   Native HTTP layer must enforce the SAME origin/path/method policy AND refuse
   cross-origin redirects (native-owner obligation, Claude 07:34:44 a). */
(function(root){'use strict';let seq=0;const pending=new Map(),ENDPOINT='https://nycdnzaxwzcrpuvnozxy.supabase.co';
const ALLOWED={
 'POST /auth/v1/signup':1,'POST /auth/v1/resend':1,'POST /auth/v1/recover':1,
 'POST /auth/v1/token':1,'POST /auth/v1/logout':1,
 'GET /auth/v1/user':1,'PUT /auth/v1/user':1,
 'POST /rest/v1/gaon_events':1,'GET /rest/v1/gaon_events':1,
 'POST /rest/v1/gaon_children':1,'GET /rest/v1/gaon_children':1,
 'POST /rest/v1/rpc/gaon_account_state30':1,'POST /rest/v1/rpc/gaon_consent_read138':1,
 'POST /rest/v1/rpc/gaon_consent_set138':1,'POST /rest/v1/rpc/gaon_consent_resolve145':1,
 'POST /rest/v1/rpc/gaon_delete_account':1,'POST /rest/v1/rpc/gaon_delete_child':1,
 'POST /rest/v1/rpc/gaon_family_create126':1,'POST /rest/v1/rpc/gaon_family_list126':1,
 'POST /rest/v1/rpc/gaon_family_consent_set170':1,'POST /rest/v1/rpc/gaon_family_consent_read170':1,'POST /rest/v1/rpc/gaon_ack_snapshot_notice172':1,'POST /rest/v1/rpc/gaon_snapshot_meta172':1,'POST /rest/v1/rpc/snapshot_flag172':1,
 'POST /rest/v1/rpc/gaon_family_resolve_current':1,
 'POST /rest/v1/rpc/gaon_issue_link':1,'POST /rest/v1/rpc/gaon_redeem_link':1,
 'POST /rest/v1/rpc/gaon_rank_board':1,'POST /rest/v1/rpc/gaon_set_child_consent':1,
 'POST /rest/v1/rpc/gaon_snapshot':1,
 'POST /rest/v1/rpc/gaon_start_math30':1,'POST /rest/v1/rpc/gaon_submit_math30':1,
 'POST /rest/v1/rpc/gaon_start_stars':1,'POST /rest/v1/rpc/gaon_submit_stars':1,
 'POST /rest/v1/rpc/gaon_access_start73':1,'POST /rest/v1/rpc/gaon_answer_practice58':1,
 'POST /rest/v1/rpc/gaon_answer_stars49':1,'POST /rest/v1/rpc/gaon_append_event39':1,
 'POST /rest/v1/rpc/gaon_entitlement_state71':1,'POST /rest/v1/rpc/gaon_trial_consume71':1,
 'POST /rest/v1/rpc/gaon_finish_stars49':1,'POST /rest/v1/rpc/gaon_history64':1,
 'POST /rest/v1/rpc/gaon_parent_evidence76':1,'POST /rest/v1/rpc/gaon_practice_sessions62':1,
 'POST /rest/v1/rpc/gaon_practice_status58':1,'POST /rest/v1/rpc/gaon_practice_topics73':1,
 'POST /rest/v1/rpc/gaon_progress_board70':1,'POST /rest/v1/rpc/gaon_progress_claim53':1,
 'POST /rest/v1/rpc/gaon_progress_state53':1,'POST /rest/v1/rpc/gaon_rain_control51':1,
 'POST /rest/v1/rpc/gaon_rain_input51':1,'POST /rest/v1/rpc/gaon_rain_sessions57':1,
 'POST /rest/v1/rpc/gaon_rain_status51':1,'POST /rest/v1/rpc/gaon_stars_sessions56':1,
 'POST /rest/v1/rpc/gaon_stars_status50':1,'POST /rest/v1/rpc/gaon_sync_grant39':1
};
function parseAllowed(url,method){let u;try{u=new URL(url);}catch(e){return null;}
 if(u.origin!==ENDPOINT||u.username||u.password)return null;
 if(u.pathname.length>200||u.search.length>2000)return null;
 if(ALLOWED[(method||'GET')+' '+u.pathname]!==1)return null;
 return u.pathname+u.search;}
const fail117=code=>Object.assign(Error('Account transport failed'),{code});
function receive(id,status,text){const p=pending.get(id);if(!p)return;clearTimeout(p.timer);pending.delete(id);if(!status){const known=['OWNER_RECOVERY_ATTEMPT_USED','PKCE_NATIVE_REQUIRED','READINESS_HTTP','READINESS_CLOSED','READINESS_NETWORK','AUTH_NETWORK'];return p.reject(fail117(known.includes(text)?text:'AUTH_NETWORK'));}p.resolve({ok:status>=200&&status<300,status,text:async()=>text});}
function abort(){for(const [id,p]of pending){clearTimeout(p.timer);p.reject(fail117('NATIVE_CANCELLED'));}pending.clear();if(root.GAON_NATIVE_MODE36===true)try{root.prompt('gaon-native36-cancel','');}catch(e){}}
function fetchNative(url,opts={}){return new Promise((resolve,reject)=>{const method=opts.method||'GET',path=parseAllowed(url,method);if(root.GAON_NATIVE_MODE36!==true||typeof root.prompt!=='function'||path===null||typeof opts.body!=='string'&&opts.body!==undefined)return reject(fail117('NATIVE_UNAVAILABLE'));if(pending.size>=4)return reject(Error('request limit'));const auth=opts.headers?.Authorization||'';if(auth&&!auth.startsWith('Bearer '))return reject(Error('invalid auth header'));const id='r'+(++seq),timer=setTimeout(()=>{pending.delete(id);reject(fail117('NATIVE_TIMEOUT'));},40000);pending.set(id,{resolve,reject,timer});try{const ack=root.prompt('gaon-native36',JSON.stringify({id,path,method,bearer:auth?auth.slice(7):'',body:opts.body||''}));if(ack!=='accepted')throw Error();}catch(e){clearTimeout(timer);pending.delete(id);reject(fail117('NATIVE_REFUSED'));}});}
root.GaonNativeTransport36={receive,fetch:fetchNative,abort};if(typeof root.addEventListener==='function')root.addEventListener('pagehide',abort);if(typeof module!=='undefined')module.exports=root.GaonNativeTransport36;
})(typeof window==='undefined'?globalThis:window);
