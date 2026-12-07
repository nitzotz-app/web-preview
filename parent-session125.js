/* Parent-page only persistence adapter. Saved state is never a sign-in/access grant. */
(function(root){'use strict';
function wrap(base){
 if(typeof root.prompt!=='function'||root.prompt('gaon-parent-session125','{"op":"available"}')!=='parent-session125-ready')return base;
 let epoch=null,refreshAttempted=false;
 function native(op,fields={}){const r=root.prompt('gaon-parent-session125',JSON.stringify({op,...fields}));if(typeof r!=='string'||!r)throw Error('parent session unavailable');return r;}
 return {...base,
  signUp:async x=>{native('clear');epoch=null;refreshAttempted=false;return base.signUp(x);},
  confirmSignup78:async code=>{native('clear');epoch=null;refreshAttempted=false;return base.confirmSignup78(code);},
  recover:async x=>{native('clear');epoch=null;refreshAttempted=false;return base.recover(x);},
  signIn:async x=>{refreshAttempted=false;epoch=native('login');return base.signIn(x);},
  restore:async()=>{refreshAttempted=false;epoch=native('begin');const saved=JSON.parse(native('restore'));if(!saved)return null;if(saved.refreshRequired){refreshAttempted=true;return base.refresh(saved.session.refreshToken);}return saved.session;},
  restoreFailed:async()=>{if(refreshAttempted&&epoch!==null){native('clearIf',{epoch});epoch=null;refreshAttempted=false;}},
  refresh:async token=>{refreshAttempted=true;return base.refresh(token);},
  refreshFailed:async()=>{if(epoch!==null)native('clearIf',{epoch});epoch=null;refreshAttempted=false;},
  sessionCommitted:async s=>{if(epoch===null)epoch=native('begin');if(native('commit',{epoch,session:s})!=='saved')throw Error('parent session superseded');refreshAttempted=false;},
  clearLocalSession:async()=>{native('clear');epoch=null;},
  signOut:token=>base.signOut(token)
 };
}
root.GaonParentSession125={wrap};if(typeof module!=='undefined')module.exports=root.GaonParentSession125;
})(typeof window==='undefined'?globalThis:window);
