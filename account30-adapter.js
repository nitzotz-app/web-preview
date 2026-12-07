/* Synthetic-only Supabase adapter, not loaded by the main app. No secret/service key allowed.
 * Transport is injected for tests or fetch. Only disposable @test.invalid identities permitted.
 */
(function(root){'use strict';
function make({endpoint,publicKey,syntheticOnly,transport=globalThis.fetch,storage}){
 if(syntheticOnly!==true||endpoint!=='https://YOUR_SUPABASE_PROJECT_REF.supabase.co'||typeof publicKey!=='string'||!publicKey||typeof transport!=='function')throw Error('authorized synthetic configuration required');
 const allowedEmail=e=>{if(typeof e!=='string'||!/^[-a-z0-9+.]+@test\.invalid$/i.test(e))throw Error('disposable synthetic email required');return e;};
 // Recovery verifier slot (PKCE s256). The verifier binds the exchange to the request this
 // client initiated; it is NOT the recovery code and is useless without it. Persisted in the
 // provided storage (survives process death on the same device) or held in memory. Cleared on
 // exchange completion and on successful sign-in. The code itself is never stored anywhere.
 const VKEY='gaon-recovery69:verifier';const store=storage||(typeof localStorage!=='undefined'?localStorage:null);let memoryV=null;
 const setV=v=>{if(store)try{store.setItem(VKEY,v);return;}catch(e){}memoryV=v;};
 const getV=()=>{if(store)try{return store.getItem(VKEY);}catch(e){}return memoryV;};
 const clearV=()=>{if(store)try{store.removeItem(VKEY);}catch(e){}memoryV=null;};
 const b64url=b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 async function request(path,{token,body,method='POST'}={}){const r=await transport(endpoint+path,{method,redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:publicKey,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});if(!r?.ok){if(r?.status===409&&path==='/rest/v1/gaon_events'&&method==='POST')return{conflict:true};throw Error('service request denied');}const text=await r.text();if(text.length>250000)throw Error('service response too large');try{return text?JSON.parse(text):null;}catch(e){throw Error('invalid service response');}}
 function session(x){if(!x||!x.access_token||!x.refresh_token||!x.user?.id||!Number.isFinite(x.expires_in))throw Error('invalid session response');return {accessToken:x.access_token,refreshToken:x.refresh_token,expiresAt:Date.now()+x.expires_in*1000,user:{id:x.user.id,emailVerified:!!x.user.email_confirmed_at}};}
 const user=token=>request('/auth/v1/user',{token,method:'GET'});
 const signIn=async({email,password})=>session(await request('/auth/v1/token?grant_type=password',{body:{email:allowedEmail(email),password}}));
 return {
 appendEvent:async(token,x)=>{const u=await user(token);if(x.event?.actor_id!==u.id)throw Error('event actor required');const r=await request('/rest/v1/gaon_events',{token,body:x.event});return r?.conflict?{conflict:true}:{stored:true};},
 readEvent:(token,x)=>{if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x.id))throw Error('event id required');return request('/rest/v1/gaon_events?event_id=eq.'+x.id+'&select=*',{token,method:'GET'});},
 signUp:async x=>{const r=await request('/auth/v1/signup',{body:{email:allowedEmail(x.email),password:x.password,data:{parent_notice_version:x.notice.version,adult_statement:true,privacy_accepted:true}}});clearV();return r;},
 signIn:async x=>{const s=await signIn(x);clearV();return s;},
 refresh:async token=>session(await request('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:token}})),
 signOut:token=>request('/auth/v1/logout?scope=local',{token}),
 requestRecovery:async({email})=>{
  const crypto=globalThis.crypto;if(!crypto?.getRandomValues||!crypto?.subtle)throw Error('secure recovery unavailable on this client');
  const bytes=new Uint8Array(32);crypto.getRandomValues(bytes);
  const verifier=b64url(bytes),challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
  await request('/auth/v1/recover',{body:{email:allowedEmail(email),code_challenge:challenge,code_challenge_method:'s256'}});
  setV(verifier);
 },
 recoveryPending:()=>!!getV(),
 // Server-owned PKCE exchange of a callback code (gaonprep://auth-callback?code=...).
 // Raw URL access/refresh tokens are never accepted. Without the verifier stored by THIS
 // client's request, the code is useless and the flow restarts. The recovery session is
 // ended immediately after the password update; nothing from it is kept client-side.
 recover:async({code,password})=>{
  if(typeof code!=='string'||!code||typeof password!=='string')throw Error('recovery code required');
  const verifier=getV();if(!verifier)throw Error('recovery restart required');
  try{
   const s=session(await request('/auth/v1/token?grant_type=pkce',{body:{auth_code:code,code_verifier:verifier}}));
   try{await request('/auth/v1/user',{token:s.accessToken,body:{password},method:'PUT'});}
   finally{try{await request('/auth/v1/logout?scope=local',{token:s.accessToken});}catch(e){}}
  }finally{clearV();}
 },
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
root.GaonAdapter30={make};if(typeof module!=='undefined')module.exports=root.GaonAdapter30;
})(typeof window==='undefined'?globalThis:window);
