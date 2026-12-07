/* Source-only adapter. Not imported by125. No direct table, child login or implicit consent. */
(function(root){'use strict';
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
function make(config){
 if(config.enabled!==true)throw Error('family126 disabled');
 if(config.endpoint!=='https://nycdnzaxwzcrpuvnozxy.supabase.co'||typeof config.transport!=='function')throw Error('family126 transport required');
 async function rpc(name,token,body){
  if(typeof token!=='string'||!token||token.length>16384)throw Error('parent session required');
  const r=await config.transport(config.endpoint+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:config.publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
  if(!r||!r.ok)throw Error('family126 unavailable');
  const text=await r.text();if(text.length>250000)throw Error('family126 response too large');return JSON.parse(text);
 }
 return{
  list:async(token,parent)=>{
   if(!uuid(parent))throw Error('parent required');
   const r=await rpc('gaon_family_list126',token,{});
   if(r.scope!=='parent-family126'||r.parent_id!==parent||!Array.isArray(r.children))throw Error('family126 scope mismatch');
   const seen=new Set();
   for(const c of r.children){if(!uuid(c.id)||seen.has(c.id)||typeof c.nickname!=='string'||!c.nickname.trim()||Array.from(c.nickname).length>32||/[\u0000-\u001f\u007f]/.test(c.nickname)||!['kids','older'].includes(c.track)||typeof c.cloud_consent!=='boolean'||typeof c.ranking_consent!=='boolean'||(c.ranking_consent&&!c.cloud_consent))throw Error('family126 invalid child');seen.add(c.id);}
   return r.children.map(c=>({id:c.id,nickname:c.nickname,track:c.track,cloud_consent:c.cloud_consent,ranking_consent:c.ranking_consent}));
  },
  resolve:async(token,x)=>{
   const nickname=typeof x.nickname==='string'?x.nickname.trim():'';
   if(!uuid(x.request)||!nickname||Array.from(nickname).length>32||/[\u0000-\u001f\u007f]/.test(nickname)||!['kids','older'].includes(x.track)||typeof x.cancel!=='boolean')throw Error('invalid family resolution');
   const r=await rpc('gaon_family_resolve_current',token,{p_request:x.request,p_nickname:nickname,p_track:x.track,p_cancel:x.cancel});
   if(!r||Object.keys(r).length!==4||r.scope!=='family-resolution-current'||r.request!==x.request||!['canceled','unavailable','historical-success','not-recorded'].includes(r.status)||r.current_read_required!==true)throw Error('family resolution mismatch');
   return{request:r.request,status:r.status,currentReadRequired:true};
  },
  create:async(token,x)=>{
   const nickname=typeof x.nickname==='string'?x.nickname.trim():'';
   if(!uuid(x.request)||!nickname||Array.from(nickname).length>32||/[\u0000-\u001f\u007f]/.test(nickname)||!['kids','older'].includes(x.track))throw Error('invalid family profile');
   const r=await rpc('gaon_family_create126',token,{p_request:x.request,p_nickname:nickname,p_track:x.track});
   if(r.scope!=='parent-created-child126'||!uuid(r.child_id)||typeof r.created!=='boolean')throw Error('family126 create scope mismatch');
   return {child_id:r.child_id,created:r.created};
  }
 };
}
root.GaonParentFamily126={make};if(typeof module!=='undefined')module.exports=root.GaonParentFamily126;
})(typeof window==='undefined'?globalThis:window);
