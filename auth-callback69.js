/* Recovery callback intake, source69. The ONLY accepted origin is the provider recovery email's
 * redirect to the app scheme: gaonprep://auth-callback?code=<pkce exchange code>.
 * Implicit-flow tokens are never accepted: any URL fragment (#access_token=..., #refresh_token=...)
 * is rejected whole, at the native gate and again here. The code is never persisted, logged or
 * echoed; it lives in this closure until the update-password submit consumes it once.
 */
(function(root){'use strict';
const MAX=2048,CODE=/^[A-Za-z0-9_-]{32,128}$/;
let pending=null;
function parse(raw){
 if(typeof raw!=='string'||!raw||raw.length>MAX||/\s/.test(raw)||raw.includes('#'))throw Error('invalid recovery link');
 let u;try{u=new URL(raw);}catch(e){throw Error('invalid recovery link');}
 if(u.protocol!=='gaonprep:'||u.host!=='auth-callback'||u.username||u.password||u.port)throw Error('invalid recovery link');
 if(u.pathname&&u.pathname!=='/')throw Error('invalid recovery link');
 const p=u.searchParams;if(p.size!==1||!p.has('code'))throw Error('invalid recovery link');
 const code=p.get('code');if(!CODE.test(code))throw Error('invalid recovery link');
 return code;
}
function receive(raw){const code=parse(raw);pending=code;if(root.Dev52&&typeof root.Dev52.callback69==='function')root.Dev52.callback69();return true;}
function take(){const c=pending;pending=null;if(!c)throw Error('no pending recovery link');return c;}
root.GaonAuthCallback69={receive,take,clear:()=>{pending=null;},has:()=>pending!==null};
if(typeof module!=='undefined')module.exports=root.GaonAuthCallback69;
})(typeof window==='undefined'?globalThis:window);
