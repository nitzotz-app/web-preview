/* Parent account adapter. Enabled only by the bundled native release gate. No browser-fetch fallback. */
(function(root){'use strict';
function make({endpoint,publicKey,parentAccounts78,transport,storage}){
 if(parentAccounts78!==true||endpoint!=='https://nycdnzaxwzcrpuvnozxy.supabase.co'||typeof publicKey!=='string'||!publicKey||typeof transport!=='function')throw Error('authorized parent account configuration required');
 if(typeof root.prompt!=='function'||root.prompt('gaon-parent-account78','transport')!=='parent-account78-ready')throw Error('native parent gate required');
 const fail117=code=>Object.assign(Error('Account action failed'),{code});
 const allowedEmail=e=>{if(typeof e!=='string'||e.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)||/@test\.invalid$/i.test(e))throw fail117('REG_EMAIL_FORMAT');return e;};
 // Native118 owns random generation, SHA-256, encrypted no-backup slots and verifier exchange.
 // No WebCrypto, localStorage or browser verifier fallback. Only S256 challenges enter JS.
 const SIGNUP78='signup',VKEY='recovery';
 const regularMail=root.prompt('gaon-parent-account78','regular-accounts')==='regular-parent-ready';
 function mailState(flow,email){const value=nativePkce118('bound-state',flow,{email});if(!['none','pending','expired','other'].includes(value))throw fail117('PKCE_NATIVE_REQUIRED');return value;}
 function mailChallenge(flow,email,restartExpired=false){
  if(!regularMail)return challenge78(flow);
  const state=mailState(flow,email);
  if(state==='pending')throw fail117(flow==='signup'?'SIGNUP_PENDING_CURRENT':'RECOVERY_PENDING_CURRENT');
  if(state==='other')throw fail117('MAIL_OTHER_RECIPIENT_CURRENT');
  if(state==='expired'&&!restartExpired)throw Object.assign(fail117('MAIL_EXPIRED_CURRENT'),{mailFlow:flow,mailEmail:email});
  if(restartExpired&&state!=='expired')throw fail117('PKCE_NATIVE_REQUIRED');
  const value=nativePkce118('bound-challenge',flow,{email,restartExpired});
  if(!/^[A-Za-z0-9_-]{43}$/.test(value))throw fail117('PKCE_NATIVE_REQUIRED');return value;
 }
 function signupFailed(error){if(!regularMail){nativePkce118('clear','signup');throw error;}const before=['READINESS_HTTP','READINESS_CLOSED','READINESS_NETWORK','NATIVE_UNAVAILABLE','PILOT_ATTEMPT_USED','AUTH_REJECTED','AUTH_RATE_LIMIT'];if(before.includes(error?.code)){nativePkce118('clear','signup');throw error;}throw fail117('SIGNUP_OUTCOME_UNKNOWN_CURRENT'); /* F1: 4xx definite refusals clear the slot; unknown only for network/timeout/5xx */}
 function nativePkce118(op,flow,fields={}){let value;try{value=root.prompt('gaon-parent-pkce118',JSON.stringify({op,...(flow?{flow}:{}),...fields}));}catch(e){throw fail117('PKCE_NATIVE_REQUIRED');}if(typeof value!=='string'||!value)throw fail117('PKCE_NATIVE_REQUIRED');return value;}
 const clearV=()=>nativePkce118('clear','recovery');
 const getV=()=>nativePkce118('pending','recovery')==='yes';
 async function challenge78(flow){const challenge=nativePkce118('challenge',flow);if(!/^[A-Za-z0-9_-]{43}$/.test(challenge))throw fail117('PKCE_NATIVE_REQUIRED');return challenge;}
 async function diagnose117(){if(root.prompt('gaon-parent-account78','transport')!=='parent-account78-ready')throw fail117('NATIVE_UNAVAILABLE');if(nativePkce118('probe')!=='native-pkce118-ready')throw fail117('PKCE_NATIVE_REQUIRED');return {version:118,stage:'DEVICE_READY',sent:false};}

 async function request(path,{token,body,method='POST'}={}){const r=await transport(endpoint+path,{method,redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:publicKey,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});if(!r?.ok){if(r?.status===409&&path==='/rest/v1/gaon_events'&&method==='POST')return{conflict:true};throw fail117(r?.status===429?'AUTH_RATE_LIMIT':r?.status>=500?'AUTH_SERVICE':'AUTH_REJECTED');}const text=await r.text();if(text.length>250000)throw Error('service response too large');try{const result=text?JSON.parse(text):null;if(result?.error)throw Error();return result;}catch(e){throw fail117('AUTH_RESPONSE');}}
 function session(x){if(!x||!x.access_token||!x.refresh_token||!x.user?.id||!Number.isFinite(x.expires_in))throw Error('invalid session response');return {accessToken:x.access_token,refreshToken:x.refresh_token,expiresAt:Date.now()+x.expires_in*1000,user:{id:x.user.id,emailVerified:!!x.user.email_confirmed_at,displayName:typeof x.user.user_metadata?.display_name==='string'&&x.user.user_metadata.display_name.trim()?x.user.user_metadata.display_name.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,80):(typeof x.user.email==='string'?x.user.email.slice(0,254):'')}};}
 const user=token=>request('/auth/v1/user',{token,method:'GET'});
 const signIn=async({email,password})=>session(await request('/auth/v1/token?grant_type=password',{body:{email:allowedEmail(email),password}}));
 return {
 diagnose117,
 appendEvent:async(token,x)=>{const u=await user(token);if(x.event?.actor_id!==u.id)throw Error('event actor required');const r=await request('/rest/v1/gaon_events',{token,body:x.event});return r?.conflict?{conflict:true}:{stored:true};},
 readEvent:(token,x)=>{if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x.id))throw Error('event id required');return request('/rest/v1/gaon_events?event_id=eq.'+x.id+'&select=*',{token,method:'GET'});},
 signUp:async x=>{const nickname=x.nickname;if(typeof nickname!=='string'||!nickname.trim()||Array.from(nickname.trim()).length>32||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069@]/.test(nickname))throw Error('nickname required');const email=allowedEmail(x.email);const challenge=await mailChallenge(SIGNUP78,email,x.restartExpired===true);try{return await request('/auth/v1/signup?redirect_to=gaonprep78%3A%2F%2Fsignup',{body:{email,password:x.password,code_challenge:challenge,code_challenge_method:'s256',data:{display_name:nickname.trim(),parent_notice_version:x.notice.version,adult_statement:true,privacy_accepted:true}}});}catch(e){signupFailed(e);}},
 resendSignup:async({email,restartExpired=false})=>{email=allowedEmail(email);const challenge=await mailChallenge(SIGNUP78,email,restartExpired===true);try{await request('/auth/v1/resend?redirect_to=gaonprep78%3A%2F%2Fsignup',{body:{email,type:'signup',code_challenge:challenge,code_challenge_method:'s256'}});}catch(e){signupFailed(e);}},
 confirmSignup78:async code=>{const pending=nativePkce118('pending','signup')==='yes';if(!pending||typeof code!=='string'||!/^[A-Za-z0-9_-]{32,128}$/.test(code))throw Error('signup confirmation restart required');try{const s=session(await request('/auth/v1/token?grant_type=pkce',{body:{auth_code:code,gaon_pkce_flow118:'signup'}}));await request('/auth/v1/logout?scope=local',{token:s.accessToken});return {confirmed:true};}finally{nativePkce118('clear','signup');}},
 signIn:async x=>{const s=await signIn(x);clearV();if(regularMail&&s.user.emailVerified===true)try{const state=mailState('signup',allowedEmail(x.email));if(state==='pending'||state==='expired')nativePkce118('clear','signup');}catch{}return s;},
 refresh:async token=>session(await request('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:token}})),
 signOut:token=>request('/auth/v1/logout?scope=local',{token}),
 requestRecovery:async({email,restartExpired=false})=>{email=allowedEmail(email);if(!regularMail&&getV())throw fail117('RECOVERY_PENDING_CURRENT');const challenge=await mailChallenge(VKEY,email,restartExpired===true);try{await request('/auth/v1/recover?redirect_to=gaonprep78%3A%2F%2Frecovery',{body:{email,code_challenge:challenge,code_challenge_method:'s256'}});}catch(e){
 // An error after dispatch can follow a delivered message. Preserve the native verifier,
 // refuse another request, and wait for reconciliation or the existing same-device callback.
 const beforeDispatch=['READINESS_HTTP','READINESS_CLOSED','READINESS_NETWORK','OWNER_RECOVERY_ATTEMPT_USED','NATIVE_UNAVAILABLE','AUTH_REJECTED','AUTH_RATE_LIMIT'];
 if(beforeDispatch.includes(e?.code)){clearV();throw e;}throw fail117('RECOVERY_OUTCOME_UNKNOWN_CURRENT'); /* F1: 4xx definite refusals clear the slot */}},
 recoveryPending:()=>!!getV(),
 // Server-owned PKCE exchange of a callback code (gaonprep://auth-callback?code=...).
 // Raw URL access/refresh tokens are never accepted. Without the verifier stored by THIS
 // client's request, the code is useless and the flow restarts. The recovery session is
 // ended immediately after the password update; nothing from it is kept client-side.
 recover:async({code,password})=>{
  if(typeof code!=='string'||!code||typeof password!=='string')throw Error('recovery code required');
  if(!getV())throw Error('recovery restart required');
  try{
   const s=session(await request('/auth/v1/token?grant_type=pkce',{body:{auth_code:code,gaon_pkce_flow118:'recovery'}}));
   try{await request('/auth/v1/user',{token:s.accessToken,body:{password},method:'PUT'});}
   finally{try{await request('/auth/v1/logout?scope=local',{token:s.accessToken});}catch(e){}}
  }finally{clearV();}
 },
 updateNickname:async(token,x)=>{const value=x?.nickname;if(typeof value!=='string'||!value.trim()||Array.from(value.trim()).length>32||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069@]/.test(value))throw Error('nickname required');if(typeof x.userId!=='string'||typeof x.isCurrent!=='function'||!x.isCurrent())throw Error('parent changed');const before=await user(token);if(before.id!==x.userId||!before.email_confirmed_at||!x.isCurrent())throw Error('parent changed');const changed=await request('/auth/v1/user',{token,method:'PUT',body:{data:{display_name:value.trim()}}});if(!x.isCurrent())throw Error('parent changed');const after=await user(token);if(!x.isCurrent()||changed?.id!==before.id||after?.id!==before.id||after.user_metadata?.display_name!==value.trim())throw Error('nickname not confirmed');return{displayName:value.trim(),userId:after.id};},
 account:async token=>{const u=await user(token);allowedEmail(u.email);return request('/rest/v1/rpc/gaon_account_state30',{token,body:{}});},
 reauthenticate:async(token,password)=>{const u=await user(token);return signIn({email:u.email,password});},
 saveConsent:(token,x)=>request('/rest/v1/rpc/gaon_set_child_consent',{token,body:{p_child_id:x.child,p_kind:x.kind,p_enabled:x.enabled,p_notice:x.version}}),
 deleteChild:(token,id)=>request('/rest/v1/rpc/gaon_delete_child',{token,body:{p_child_id:id,p_confirmation:'DELETE_CHILD'}}),
 deleteAccount:token=>request('/rest/v1/rpc/gaon_delete_account',{token,body:{p_confirmation:'DELETE_ACCOUNT'}}),
 listChildren:token=>request('/rest/v1/gaon_children?select=id,nickname,track,child_user_id',{token,method:'GET'}),
 createChild:async(token,x)=>{const u=await user(token);return request('/rest/v1/gaon_children',{token,body:{id:x.id,parent_id:u.id,nickname:x.nickname,track:x.track}});},
 issueLink:(token,x)=>request('/rest/v1/rpc/gaon_issue_link',{token,body:{p_child_id:x.child}}),
 redeemLink:(token,x)=>request('/rest/v1/rpc/gaon_redeem_link',{token,body:{p_token:x.code}}),
 snapshot:(token,x)=>request('/rest/v1/rpc/gaon_snapshot',{token,body:{p_child_id:x.child}}),
 startStars:(token,x)=>request('/rest/v1/rpc/gaon_start_stars',{token,body:{p_child_id:x.child,p_locale:x.locale,p_version:x.version}}),
 submitStars:(token,x)=>request('/rest/v1/rpc/gaon_submit_stars',{token,body:{p_session_id:x.session,p_answers:x.answers}}),
 startMath:(token,x)=>request('/rest/v1/rpc/gaon_start_math30',{token,body:{p_child_id:x.child}}),
 submitMath:(token,x)=>request('/rest/v1/rpc/gaon_submit_math30',{token,body:{p_session_id:x.session,p_answers:x.answers}}),
 board:(token,x)=>request('/rest/v1/rpc/gaon_rank_board',{token,body:{p_track:x.track,p_period:x.period,p_game:x.game}})
 };
}
root.GaonParentAdapter30_78={make};if(typeof module!=='undefined')module.exports=root.GaonParentAdapter30_78;
})(typeof window==='undefined'?globalThis:window);
