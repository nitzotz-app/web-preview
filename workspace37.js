/* Per-account/child local data repository. No history import, network or release wiring.
 * Local storage is not encrypted and is not a security boundary against device owners.
 * Handles become invalid at every context change. Callers must discard UI state too.
 */
(function(root){'use strict';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clone=x=>JSON.parse(JSON.stringify(x));
function key(actor,child){if(!uuid.test(actor)||!uuid.test(child))throw Error('invalid workspace');return 'gaon-workspace37:'+actor.toLowerCase()+':'+child.toLowerCase();}
function make({account,storage,validate}){
 if(!account||!storage||typeof validate!=='function')throw Error('workspace dependencies required');
 let epoch=0,current=null;const listeners=new Set();
 function emit(){for(const fn of listeners)try{fn(current?{child:current.child,track:current.track}:null);}catch(e){}}
 function clear(){epoch++;current=null;emit();}
 function active(g,c){const a=account.snapshot();if(g!==epoch||!current||a.phase!=='signed-in'||a.user?.id!==c.actor){if(g===epoch)clear();throw Error('workspace changed');}return a;}
 const unsubscribe=account.onChange(()=>{if(current){const a=account.snapshot();if(a.phase!=='signed-in'||a.user?.id!==current.actor)clear();}});
 async function select(child){
  if(!uuid.test(child))throw Error('invalid child');clear();const g=epoch,a=account.snapshot();
  if(a.phase!=='signed-in'||!uuid.test(a.user?.id))throw Error('signed out');
  const actor=a.user.id,rows=await account.run('listChildren',{}),now=account.snapshot();
  if(g!==epoch||now.phase!=='signed-in'||now.user?.id!==actor)throw Error('account changed');
  const matches=Array.isArray(rows)?rows.filter(c=>c.id===child):[];
  if(matches.length!==1||!['kids','older'].includes(matches[0].track))throw Error('linked child required');
  const c={actor,child,track:matches[0].track,key:key(actor,child)};
  // A bad record is never replaced with a guessed empty record.
  const raw=storage.getItem(c.key);let state={track:c.track};
  if(raw!==null){let e;try{e=JSON.parse(raw);}catch(err){throw Error('workspace unreadable');}
   if(e.version!==1||e.actor!==actor||e.child!==child||e.track!==c.track||!validate(e.state)||e.state.track!==c.track)throw Error('workspace invalid');state=e.state;}
  if(g!==epoch)throw Error('workspace changed');current=c;emit();
  return Object.freeze({
   info:()=>{active(g,c);return {child:c.child,track:c.track};},
   read:()=>{active(g,c);return clone(state);},
   write:value=>{active(g,c);if(!validate(value)||value.track!==c.track)throw Error('invalid workspace state');const next=clone(value),encoded=JSON.stringify({version:1,actor,child,track:c.track,state:next});if(encoded.length>4000000)throw Error('workspace too large');storage.setItem(c.key,encoded);state=next;return true;},
   revoke:()=>{active(g,c);clear();},
   remove:()=>{active(g,c);storage.removeItem(c.key);state={track:c.track};clear();}
  });
 }
 return {select,clear,current:()=>current?{child:current.child,track:current.track}:null,onChange:fn=>{if(typeof fn!=='function')throw Error('listener');listeners.add(fn);return()=>listeners.delete(fn);},close:()=>{clear();unsubscribe();listeners.clear();}};
}
root.GaonWorkspace37={make,key};if(typeof module!=='undefined')module.exports=root.GaonWorkspace37;
})(typeof window==='undefined'?globalThis:window);
