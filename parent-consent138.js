/* Source-only. Explicit selected-child notice/write, no implicit consent or browser persistence. */
(function(root){'use strict';
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(x);
const notice='parent-cloud138-v2';
function make({enabled=false,endpoint,publicKey,transport}){
 if(!enabled||endpoint!=='https://nycdnzaxwzcrpuvnozxy.supabase.co'||typeof transport!=='function')throw Error('consent138 disabled');
 async function rpc(name,token,payload){if(typeof token!=='string'||!token||token.length>16384)throw Error('verified parent token required');const r=await transport(endpoint+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',cache:'no-store',credentials:'omit',headers:{apikey:publicKey,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r?.ok)throw Error('consent result not confirmed');const raw=await r.text();if(raw.length>32768)throw Error('consent response too large');return JSON.parse(raw);}
 return{
 async read(token,{child}){if(!uuid(child))throw Error('child required');const r=await rpc('gaon_consent_read138',token,{p_child:child});if(r.scope!=='parent-consent138'||r.child_id!==child||!r.consents||typeof r.consents!=='object'||Array.isArray(r.consents))throw Error('consent scope mismatch');const out={};for(const [k,c]of Object.entries(r.consents)){if(!['cloud-practice','global-ranking'].includes(k)||!c||typeof c.enabled!=='boolean'||!uuid(c.revision)||typeof c.notice!=='string')throw Error('invalid consent');out[k]={enabled:c.enabled,revision:c.revision,notice:c.notice};}if(out['global-ranking']?.enabled&&!out['cloud-practice']?.enabled)throw Error('inconsistent consent');return out;},
 async set(token,x){if(!uuid(x.child)||!uuid(x.request)||!['cloud-practice','global-ranking'].includes(x.kind)||typeof x.enabled!=='boolean'||x.expected!==null&&!uuid(x.expected)||!(x.notice===notice||x.kind==='global-ranking'&&x.notice==='parent-ranking-current-v1'))throw Error('explicit notice and revision required');const r=await rpc('gaon_consent_set138',token,{p_child:x.child,p_kind:x.kind,p_enabled:x.enabled,p_notice:x.notice,p_expected:x.expected,p_request:x.request});if(r.scope!=='consent-write138'||r.saved!==true||r.enabled!==x.enabled||!uuid(r.revision)||typeof r.replayed!=='boolean'||r.current_read_required!==true)throw Error('invalid write receipt');return{saved:true,revision:r.revision,historical:r.replayed,currentReadRequired:true};}
 };
}
root.GaonParentConsent138={make,notice};if(typeof module!=='undefined')module.exports=root.GaonParentConsent138;
})(typeof window==='undefined'?globalThis:window);
