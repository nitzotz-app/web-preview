/* Source-only child scope. No parent credential reaches a child handle.
 * Native repository and server grant issuer are required. Never wire to shared localStorage.
 */
(function(root){'use strict';
const id=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clone=x=>JSON.parse(JSON.stringify(x));
function make({authorizeParent,issueChildGrant,repository,validate,dispose,clock=Date.now}){
 if(typeof authorizeParent!=='function'||typeof issueChildGrant!=='function'||typeof repository?.read!=='function'||typeof repository?.write!=='function'||typeof validate!=='function'||typeof dispose!=='function')throw Error('child isolation dependencies required');
 let generation=0,current=null;
 function close(){generation++;current=null;dispose();}
 function active(g,c){if(g!==generation||current!==c||clock()>=c.expiresAt){if(current===c)close();throw Error('child session unavailable');}}
 async function open(child){
  if(!id.test(child))throw Error('invalid child');close();const g=generation;
  // This callback must require CURRENT parent reauthentication on each switch, not a stored boolean.
  const parent=await authorizeParent();if(g!==generation)throw Error('parent context changed');
  if(parent?.role!=='parent'||!id.test(parent.id)||parent.reauthenticated!==true)throw Error('recent parent required');
  const grant=await issueChildGrant({parent,child});if(g!==generation)throw Error('parent context changed');
  if(!grant||grant.child!==child||grant.parent!==parent.id||!['kids','older'].includes(grant.track)||!Number.isFinite(grant.expiresAt)||grant.expiresAt<=clock()||typeof grant.capability!=='string'||grant.capability.length<16||grant.role!=='child')throw Error('scoped child grant required');
  const c={child,parent:parent.id,track:grant.track,expiresAt:grant.expiresAt,capability:grant.capability};current=c;
  let state;try{state=await repository.read(c.capability);active(g,c);if(state===null)state={track:c.track};if(!validate(state)||state.track!==c.track)throw Error('child state invalid');}catch(e){if(current===c)close();throw e;}
  const check=()=>active(g,c);
  return Object.freeze({
   info(){check();return {child:c.child,track:c.track,expiresAt:c.expiresAt};},
   read(){check();return clone(state);},
   async write(value){check();if(!validate(value)||value.track!==c.track)throw Error('child state invalid');const next=clone(value);await repository.write(c.capability,next);check();state=next;return true;},
   close(){check();close();}
  });
 }
 return Object.freeze({open,close,locked:()=>current===null});
}
const api={make};root.ChildSession81=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
