/* Private native encrypted draft only. Never a child grant, bearer or browser storage. */
(function(root){'use strict';
function make(parent){
 const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x);
 if(!uuid(parent)||typeof root.prompt!=='function')throw Error('private parent pending store required');
 const validate=p=>{if(!p||Object.keys(p).length!==3||!uuid(p.request)||typeof p.nickname!=='string'||!p.nickname.trim()||Array.from(p.nickname).length>32||/[\u0000-\u001f\u007f]/.test(p.nickname)||!['kids','older'].includes(p.track))throw Error('invalid pending profile');return{request:p.request,nickname:p.nickname,track:p.track};};
 function call(op,p){const raw=root.prompt('gaon-family-pending129',JSON.stringify({op,parent,...(p?{pending:validate(p)}:{})}));if(typeof raw!=='string'||!raw)throw Error('pending profile not confirmed');return raw;}
 return{read(){const p=JSON.parse(call('read'));return p===null?null:validate(p);},begin(p){if(call('begin',p)!=='saved')throw Error('pending write not confirmed');},finish(p){if(call('finish',p)!=='saved')throw Error('pending cleanup not confirmed');}};
}
root.GaonFamilyPending129={make};if(typeof module!=='undefined')module.exports=root.GaonFamilyPending129;
})(typeof window==='undefined'?globalThis:window);
