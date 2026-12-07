/* Source-only wire question validation. Not connected to app/server by default. */
(function(root){'use strict';
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),str=(s,n)=>typeof s==='string'&&s.length<=n;
function require(ok){if(!ok)throw Error('invalid network question');}
function safeDiagram(html){require(str(html,20000));require(typeof DOMParser!=='undefined');const doc=new DOMParser().parseFromString('<body>'+html,'text/html');const tags=new Set(['tr','svg','td','p','circle','div','thead','tbody','bdi','path','th','rect','table','ol','text','li']),attrs=new Set(['stroke-width','height','font-size','fill','r','x','class','d','style','viewbox','y','width','cx','stroke','text-anchor','dir','direction','role','xmlns','cy','rx']);
 for(const el of doc.body.querySelectorAll('*')){require(tags.has(el.localName.toLowerCase()));for(const a of el.attributes){require(attrs.has(a.name.toLowerCase()));require(a.name==='xmlns'?a.value==='http://www.w3.org/2000/svg':!/url\s*\(|javascript:|expression\s*\(|@import|https?:\/\//i.test(a.value));}}return html;
}
function question(dto){require(plain(dto)&&str(dto.id,160)&&str(dto.prompt,10000)&&Array.isArray(dto.options)&&dto.options.length>=2&&dto.options.length<=6&&dto.options.every(s=>str(s,3000)));const p=dto.presentation||{};require(plain(p));const q={id:dto.id,q:dto.prompt,options:dto.options.slice()};
 for(const k of ['topic','visual','math','passage','format'])if(p[k]!=null){require(str(p[k],k==='passage'?15000:2000));q[k]=p[k];}
 for(const k of ['seq','cells'])if(p[k]!=null){require(Array.isArray(p[k])&&p[k].length<=100&&p[k].every(s=>(str(s,500)&&!/[<>]/.test(s))||typeof s==='number'&&Number.isFinite(s)));q[k]=p[k].slice();}
 if(p.equations!=null){require(Array.isArray(p.equations)&&p.equations.length<=20&&p.equations.every(r=>Array.isArray(r)&&r.length<=20&&r.every(s=>str(s,500)&&!/[<>]/.test(s))));q.equations=JSON.parse(JSON.stringify(p.equations));}
 if(p.carpet!=null){require(plain(p.carpet)&&Object.entries(p.carpet).every(([k,v])=>['period','cross','amp','amp2','wave','wave2','hx','hy','dots'].includes(k)&&(k==='dots'?typeof v==='boolean':Number.isFinite(v)&&Math.abs(v)<10000)));q.carpet={...p.carpet};}
 if(p.patches!=null){require(plain(p.patches)&&Object.keys(p.patches).length<=6);q.patches={};for(const [token,v]of Object.entries(p.patches)){require(dto.options.includes(token)&&plain(v)&&Number.isFinite(v.dx)&&Number.isFinite(v.dy)&&Math.abs(v.dx)<1000&&Math.abs(v.dy)<1000&&plain(v.c));const cp=question({id:'patch',prompt:'',options:['a','b'],presentation:{carpet:v.c},response:{kind:'choice'}}).carpet;q.patches[token]={c:cp,dx:v.dx,dy:v.dy};}}
 if(p.diagram12!=null)q.diagram12=safeDiagram(p.diagram12);
 const r=dto.response||{kind:'choice'};require(plain(r)&&['choice','number','order'].includes(r.kind)&&!Object.keys(r).some(k=>!['kind','tokens','initial'].includes(k)));
 if(r.kind==='number')q.response12={kind:'number'};
 if(r.kind==='order'){require(Array.isArray(r.tokens)&&r.tokens.length>=2&&r.tokens.length<=10&&r.tokens.every(s=>str(s,500))&&Array.isArray(r.initial)&&r.initial.length===r.tokens.length&&new Set(r.initial).size===r.initial.length&&r.initial.every(i=>Number.isInteger(i)&&i>=0&&i<r.tokens.length));q.response12={kind:'order',tokens:r.tokens.slice(),initial:r.initial.slice()};}
 // Never copy answer/expected/correct/score/role fields from a public question DTO.
 return q;
}
function option(q,value){if(q.patches?.[value]){const p=q.patches[value];return '<span class="carpetpatch"><svg viewBox="'+p.c.hx+' '+p.c.hy+' 72 72" width="96" height="96" role="img" aria-label="חלק אריג אפשרי">'+carpetArt(p.c,p.dx,p.dy)+'</svg></span>';}return /^[a-z]+:[a-z0-9]+$/.test(value)?glyph(value):(/^[−+\-]?[0-9]+(?:[./][0-9]+)?$/.test(String(value).trim())?'<bdi dir="ltr">'+esc(value)+'</bdi>':esc(value));}
root.Network32QA={question,safeDiagram,option};if(typeof module!=='undefined')module.exports=root.Network32QA;
})(typeof window==='undefined'?globalThis:window);
