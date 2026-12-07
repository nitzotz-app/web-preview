/* Attach only to the private parent adapter in a future reviewed variant. No import in125. */
(function(root){'use strict';
function attach(base,family){
 if(!base||!family||typeof family.list!=='function'||typeof family.create!=='function')throw Error('family126 unavailable');
 return {...base,
  familyResolveCurrent:(token,x)=>family.resolve(token,x),
  familyList126:(token,x)=>family.list(token,x.parent),
  familyCreate126:(token,x)=>family.create(token,{request:x.request,nickname:x.nickname,track:x.track})
 };
}
root.GaonFamilyBinding126={attach};if(typeof module!=='undefined')module.exports=root.GaonFamilyBinding126;
})(typeof window==='undefined'?globalThis:window);
