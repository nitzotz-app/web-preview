/* Device-only child adapter. Native supplies only selected nickname/track/state, never IDs or credentials. */
(function(root){'use strict';root.GAON_WORKSPACE_CHILD37=true;root.GAON_CHILD82=true;let track,label;
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
function call(op,state){const raw=root.prompt('gaon-child82',JSON.stringify({op,...(state===undefined?{}:{state})}));if(typeof raw!=='string'||!raw)throw Error('native confirmation required');const r=JSON.parse(raw);if(!r||r.error)throw Error('child store unavailable');return r;}
root.GAON_STATE_STORE37=Object.freeze({load(){const r=call('read');if(!['kids','older'].includes(r.track)||r.state?.track!==r.track||!root.validStorage20(r.state)||typeof r.nickname!=='string'||!r.nickname.trim()||Array.from(r.nickname).length>32||/[\u0000-\u001f\u007f]/.test(r.nickname))throw Error('invalid child snapshot');track=r.track;label=r.nickname;return r.state;},save(state){if(!track||state?.track!==track||!root.validStorage20(state))throw Error('invalid child state');const r=call('write',state);if(r.track!==track||!root.validStorage20(r.state)||JSON.stringify(canonical(r.state))!==JSON.stringify(canonical(state)))throw Error('save not confirmed');return true;}});
root.GaonDevicePracticeLabelCurrent=()=>label;
root.GaonFeedback25=Object.freeze({mistake(){call('haptic');},test(){call('haptic-test');}});
root.NativeWorkspace47Store=Object.freeze({exit(){call('exit');}});
})(window);
