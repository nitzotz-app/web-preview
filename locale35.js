/* Local presentation-only Arabic overlay. IDs, scoring data, tokens and saved state stay canonical. */
(function(root){'use strict';
const L=typeof localeAr28!=='undefined'?localeAr28:null;if(!L)return;
const he=/[\u05d0-\u05ea]/,norm=s=>String(s).replace(/[\u200e\u200f\u2066-\u2069]/g,'').replace(/[\d٠-٩]+/g,'N').replace(/\s+/g,' ').trim();
const exact=new Map(),patterns=new Map(),missing=new Set();
function pair(a,b){if(typeof a==='string'&&typeof b==='string'&&he.test(a)){exact.set(a,b);exact.set(a.trim(),b.trim());}}
Object.entries({...L.ui,...root.LocaleExtra35}).forEach(([a,b])=>pair(a,b));
for(const [kind,table]of Object.entries(L.patterns||{}))if(kind!=='uifrag')for(const [a,b]of Object.entries(table))patterns.set(norm(a),b);
// Exact data pairs also cover punctuation and bidi marks omitted by presentation renderers.
for(const q of BANK){const a=L.questions[q.id];if(a){for(const k of ['q','explain','hint'])pair(q[k],a[k]);q.options?.forEach((v,i)=>pair(v,a.options?.[i]));}const t=L.teaching[q.id];if(t&&q.teaching){q.teaching.steps?.forEach((v,i)=>pair(v,t.steps?.[i]));for(const k of ['shortcut','when','verify'])pair(q.teaching[k],t[k]);}}
for(const [key,c]of Object.entries(root.TOPIC_CLIPS14||{})){const a=L.clips[key];if(a){for(const k of ['title','prompt','feedback','transcript'])pair(c[k],a[k]);c.options?.forEach((v,i)=>pair(v,a.options?.[i]));}}
Object.entries(root.LocaleExtra35||{}).forEach(([a,b])=>pair(a,b));
for(const [a,b]of exact)if(!patterns.has(norm(a)))patterns.set(norm(a),b.replace(/[\d٠-٩]+/g,'N'));
const fragments=[...exact].filter(([a,b])=>a.trim().length>=3&&!/[${}<>]/.test(a)&&!/[${}<>]/.test(b)).sort((a,b)=>b[0].length-a[0].length);
const active=()=>S.settings28?.language==='ar';
function translate(raw,fragment=false){if(typeof raw!=='string'||!he.test(raw))return raw;const leading=raw.match(/^\s*/)[0],trailing=raw.match(/\s*$/)[0];let out=exact.get(raw)??exact.get(raw.trim());if(out!==undefined)return leading+out.trim()+trailing;const tpl=patterns.get(norm(raw));if(tpl!==undefined){const ds=raw.match(/[\d٠-٩]+/g)||[];if((tpl.match(/N/g)||[]).length===ds.length){let i=0;return leading+tpl.replace(/N/g,()=>ds[i++])+trailing;}}
if(fragment){out=raw;for(const [a,b]of fragments){let start=0,pos;while((pos=out.indexOf(a,start))>=0){const before=out[pos-1]||'',after=out[pos+a.length]||'';if(!he.test(before)&&!he.test(after)){out=out.slice(0,pos)+b+out.slice(pos+a.length);start=pos+b.length;}else start=pos+a.length;}}if(out!==raw)return out;}
missing.add(raw);return raw;}
function text(raw){return active()?translate(raw):raw;}
// Translate before math wrappers divide a full teaching sentence into separate text nodes.
const teach=teachingText;teachingText=function(v){return teach(text(v));};
const response=root.responseHTML12;root.responseHTML12=function(q,mode){if(!active()||q.response12?.kind!=='order')return response(q,mode);return response({...q,response12:{...q.response12,tokens:q.response12.tokens.map(text)}},mode);};
const option=optionText;optionText=function(v){return option(text(v));};
const ltr=ltrText;ltrText=function(v){return ltr(text(v));};
let updating=false;
function apply(){if(updating)return;updating=true;try{document.documentElement.lang=active()?'ar':'he';document.documentElement.dir='rtl';if(!active())return;
 const walk=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);let n;while(n=walk.nextNode()){if(n.parentElement.closest('script,style,textarea,input,.language35,#practice58,#stars85,#summary86,#exam89,#stage93,#knowledge101,.transfer100-title'))continue;const v=translate(n.nodeValue,true);if(v!==n.nodeValue)n.nodeValue=v;}
 for(const el of app.querySelectorAll('[aria-label],[title],[placeholder]'))if(!el.closest('#practice58,#stars85,#summary86,#exam89,#stage93,#knowledge101,.transfer100-title'))for(const k of ['aria-label','title','placeholder'])if(el.hasAttribute(k)){const a=el.getAttribute(k),b=translate(a,true);if(a!==b)el.setAttribute(k,b);}
 app.querySelectorAll('.language28').forEach(n=>n.remove());
 if(!app.querySelector('.language35')){const p=document.createElement('p');p.className='small language35';p.lang='ar';p.dir='rtl';p.textContent='نسخة عربية تجريبية آلية. بعض النصوص والتكييف اللغوي والنطق ما زالت بحاجة إلى مراجعة معلّم عربي. لا تُعدّ نسخة تعليمية معتمدة.';app.prepend(p);}
 }finally{updating=false;}}
let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();apply();observer.observe(app,{subtree:true,childList:true,characterData:true});});});observer.observe(app,{subtree:true,childList:true,characterData:true});
const oldView=view;view=function(html){oldView(html);apply();};
root.setLanguage28=function(v){if(!['he','ar'].includes(v))return;stopRead14();document.querySelectorAll('video,audio').forEach(v=>v.pause());S.settings28={...(S.settings28||{}),language:v};save();goSettings28();apply();};
const settings=root.goSettings28;root.goSettings28=function(){settings();const select=document.getElementById('language28');if(select){select.querySelector('[value=ar]').textContent='العربية - نسخة تجريبية';select.nextElementSibling.textContent=active()?'تشمل المسودة أسئلة وشروحًا ومقاطع عربية. يلزم فحص لغوي وتعليمي بشري؛ قد تبقى نصوص عبرية غير مترجمة.':'הגרסה הערבית כוללת שאלות, הסברים ומדיה בטיוטת תרגום. נדרשת בדיקת איש חינוך דובר ערבית; ייתכנו טקסטים שטרם תורגמו.';}apply();};
root.readTopic14=function(){const status=document.getElementById('readStatus14');if(!status)return;const ar=active(),lang=ar?'ar':'he';if(!root.speechSynthesis||!root.SpeechSynthesisUtterance){status.textContent=ar?'لا يدعم الجهاز القراءة الصوتية. الشرح متاح نصّيًا.':'אין במכשיר תמיכה בהקראה. ההסבר זמין בטקסט.';return;}const voice=speechSynthesis.getVoices().find(v=>(ar?/^ar/i:/^(he|iw)/i).test(v.lang)&&v.localService);if(!voice){status.textContent=ar?'لا يوجد صوت عربي محلي على الجهاز. لن يُستخدم صوت بلغة أخرى؛ الشرح متاح نصّيًا.':'לא נמצא קול עברי מקומי במכשיר. ההסבר זמין בטקסט.';return;}revealTopic14();apply();speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance([...document.querySelectorAll('.card>b')].map(x=>x.textContent).join('. ')+'. '+document.getElementById('topicTeaching14').textContent);utter.voice=voice;utter.lang=voice.lang;utter.rate=.85;utter.volume=root.appVolume28?appVolume28():1;speechSynthesis.speak(utter);status.textContent=ar?'قراءة بصوت عربي محلي. يمكن إيقافها في أي وقت.':'הקראה בקול עברי מקומי. אפשר לעצור בכל רגע.';};
root.Locale35={active,text,translate,apply,missing:()=>[...missing],meta:L.meta};apply();
})(window);
