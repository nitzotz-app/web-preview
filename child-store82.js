/* Only the selected child can be read/written. Native holds scope and grant; no browser persistence. */
(function(root){'use strict';root.GAON_WORKSPACE_CHILD37=true;root.GAON_CHILD82=true;let track;
function call(op,value){const raw=prompt('gaon-child82',JSON.stringify({op,...(value===undefined?{}:{state:value})}));if(!raw)throw Error('parent sign-in required');const r=JSON.parse(raw);if(!r||r.error)throw Error('child store unavailable');return r;}
root.GAON_STATE_STORE37=Object.freeze({load(){const r=call('read');if(!['kids','older'].includes(r.track)||r.state?.track!==r.track||!root.validStorage20(r.state))throw Error('invalid child state');track=r.track;if(typeof r.nickname==='string')root.GAON_CHILD_LABEL82=r.nickname;return r.state;},save(state){if(!track||state?.track!==track||!root.validStorage20(state))throw Error('invalid child state');call('write',state);return true;}});
root.GaonFeedback25=Object.freeze({mistake(){call('haptic');},test(){const r=call('haptic-test');root.hapticStatus80?.(r.status);}});
root.NativeWorkspace47Store=Object.freeze({exit(){call('exit');}});
// A failed bootstrap must never run the app with an empty default shared state.
addEventListener('gaon-storage-fault18',()=>{document.body.textContent='נדרשת כניסה מחדש דרך ההורה / يلزم تسجيل دخول ولي الأمر';});
})(window);
