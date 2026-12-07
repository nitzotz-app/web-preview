/* vc106: approved layout audit fixes. Games list 2 columns, topics list 3 per row, shop 3 per row (kids: character section is a fold under the header), achievements "more" buttons as 3 tiles. Texts and reachability unchanged. */
(function(root){'use strict';
var css='.gamecards{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}.gamecard{padding:6px!important;margin:0!important}.gamecard .gamepic{height:58px!important}.gamecard b{font-size:16px!important}.gamecard span,.gamecard p,.gamecard small{font-size:12px!important;line-height:1.25!important}'
+'.planetgrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important}.planetgrid .planet .orb{transform:scale(.7)!important;margin:-8px auto!important}.planetgrid .planet b{font-size:14px!important}'
+'.topicgrid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important}.topicgrid .topic{padding:6px 2px!important;min-height:0!important}.topicgrid .topic svg{width:30px!important;height:30px!important}.topicgrid .topic b,.topicgrid .topic span{font-size:13px!important}'
+'body.vc106-settings #local-avatar-space-current,body.vc106-settings #device-avatar-space-current,body.vc106-settings #local-avatar-dock-current,body.vc106-settings #device-avatar-dock-current{display:none!important}'
+'.vc97-ach-more{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:6px!important;padding:8px!important}.vc97-ach-more>*:first-child{grid-column:1/-1}.vc97-ach-more .btn{font-size:13px!important;min-height:52px!important;padding:4px!important;margin:0!important}';
var st=document.createElement('style');st.id='vc106-layout';st.textContent=css;(document.head||document.documentElement).appendChild(st);
function shopFix(){try{
 var app=document.getElementById('app');var stb=app&&app.querySelector(':scope > .topbar b');if(!app||!stb||stb.textContent.trim()!=='חנות מזכרות'||!app.querySelector('.topicgrid')||app.querySelector('.vc106-shop'))return;
 var mk=document.createElement('i');mk.className='vc106-shop';mk.hidden=true;app.appendChild(mk);
 var sec=[].slice.call(app.children).find(function(e){return e.tagName==='SECTION'&&e.classList.contains('card');});
 if(!sec)return;
 var det=document.createElement('details');det.className='card vc103-fold';
 var sm=document.createElement('summary');sm.textContent='הדמות שלי';sm.style.cssText='font-weight:700;min-height:44px;display:flex;align-items:center';det.appendChild(sm);
 var box=document.createElement('div');while(sec.firstChild)box.appendChild(sec.firstChild);det.appendChild(box);
 var tb=app.querySelector('.topbar');
 if(tb&&tb.parentNode===app){tb.after(det);sec.remove();}else sec.replaceWith(det);
}catch(e){}}
var gs=root.goShop;
if(typeof gs==='function')root.goShop=function(){var r=gs.apply(this,arguments);shopFix();[0,100,300,700,1200].forEach(function(ms){setTimeout(shopFix,ms);});return r;};

/* exams screen: icons on three buttons, no disclaimer line, tighter layout (owner 11:06) */
var IC={
 print:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
 clock:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
 doc:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/></svg>'};
function examsFix(){try{
 var app=document.getElementById('app');if(!app)return;
 var tb=app.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='מבחנים')return;
 var kids=[].slice.call(app.children);
 kids.forEach(function(e){var t=(e.textContent||'').trim();
  if((e.classList.contains('card')||e.classList.contains('small'))&&e.tagName!=='DETAILS'&&(t.indexOf('האימון אינו המבחן הרשמי')===0||t.indexOf('בוחרים דרך לתרגל')===0||t.indexOf('אורך ופרקי המבחן הרשמי')===0))e.remove();});
 var defs=[[/מבחן אחד להדפסה/,'print','מבחן להדפסה'],[/סימולציית אימון מלאה/,'clock','סימולציה עם שעון'],[/^מבחן תרגול מורחב/,'doc','תרגול מורחב']];
 var btns=defs.map(function(d){return [].slice.call(app.children).find(function(e){return e.tagName==='BUTTON'&&d[0].test((e.textContent||'').trim());});});
 if(app.querySelector('.vc106-extiles'))return;
 if(btns.some(function(b){return !b;}))return;
 var row=document.createElement('div');row.className='vc106-extiles';row.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0';
 btns[0].before(row);
 btns.forEach(function(b,i){
  b.innerHTML='<span style="display:block;margin:0 auto 4px">'+IC[defs[i][1]].replace(/width="26" height="26"/,'width="38" height="38"')+'</span><span style="display:block;font-size:14px;line-height:1.2">'+defs[i][2]+'</span>';
  b.setAttribute('aria-label',defs[i][2]);b.className='btn secondary';
  b.style.cssText+=';margin:0;padding:10px 4px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center';
  row.appendChild(b);
 });
}catch(e){}}
var ge=root.goExams;
if(typeof ge==='function')root.goExams=function(){var r=ge.apply(this,arguments);examsFix();[0,100,300,700,1200].forEach(function(ms){setTimeout(examsFix,ms);});return r;};

/* timed practice (kids): the mascot moves into the empty cells of the last topic row; the top strip is hidden (owner 11:09) */
function timedFix(){try{
 var app=document.getElementById('app');if(!app)return;
 var tb=app.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='תרגול עם זמנים')return;
 var g=app.querySelector('.planetgrid'),dock=document.getElementById('local-avatar-dock-current'),sp=document.getElementById('local-avatar-space-current');
 if(!g||!dock||!sp||g.querySelector('#local-avatar-dock-current'))return;
 var free=3-(g.children.length%3||3);if(free<1)return;
 var cell=document.createElement('div');cell.className='vc106-mascot-cell';cell.style.cssText='grid-column:span '+free+';display:flex;align-items:flex-end;min-width:0';
 sp.style.display='none';cell.appendChild(dock);g.appendChild(cell);
 dock.style.alignItems='flex-end';var sec=dock.querySelector('section');if(sec){sec.style.fontSize='12px';sec.style.padding='6px';sec.style.overflow='hidden';sec.style.display='-webkit-box';sec.style.webkitLineClamp='3';sec.style.webkitBoxOrient='vertical';}
}catch(e){}}
var gt=root.goTimed;
if(typeof gt==='function')root.goTimed=function(){var r=gt.apply(this,arguments);[0,100,300,700,1200].forEach(function(ms){setTimeout(timedFix,ms);});return r;};

/* kids screens with no scroll: the mascot strip goes to the bottom, only if the page still fits afterwards (owner 11:14) */
function bottomMascot(title,force){try{
 var app=document.getElementById('app');if(!app)return;
 var tb=app.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!==title)return;
 var sp=document.getElementById('local-avatar-space-current');if(!sp||sp.dataset.v106b)return;
 var se=document.scrollingElement||document.documentElement;
 if(!force&&se.scrollHeight>window.innerHeight+1)return;
 var par=sp.parentNode,next=sp.nextSibling;sp.dataset.v106b='1';app.appendChild(sp);sp.style.marginTop='8px';
 if(!force&&se.scrollHeight>window.innerHeight+1){if(next&&next.parentNode===par)par.insertBefore(sp,next);else par.appendChild(sp);sp.style.marginTop='';}
}catch(e){}}
function hookBottom(name,title,force){var f=root[name];if(typeof f!=='function')return;root[name]=function(){var prev106=root.__cur106;root.__cur106=[title,force];var r;try{r=f.apply(this,arguments);}finally{root.__cur106=prev106||null;}[400,900,1500].forEach(function(ms){setTimeout(function(){try{if(root.S&&root.S.track&&root.S.track!=='kids')return;}catch(e){}bottomMascot(title,force);},ms);});return r;};}
hookBottom('goExams','מבחנים');hookBottom('goToday28','ההתקדמות שלי היום');hookBottom('goTrophy106','הישגים ושיאים');hookBottom('goAch107','הישגים');hookBottom('goStats107','הסטטיסטיקה שלי');hookBottom('goShop','חנות');hookBottom('goMySouv107','המזכרות שלי');hookBottom('goMedals107','המדליות שלי',true);
root.__settle106=function(cur){try{if(root.S&&root.S.track&&root.S.track!=='kids')return;examsFix();timedFix();if(cur)bottomMascot(cur[0],cur[1]);root.fit107&&root.fit107();root.fit108&&root.fit108();root.topicsFit108&&root.topicsFit108();root.testFit108&&root.testFit108();}catch(e){}};
(function(){var v0=root.view;if(typeof v0!=='function')return;root.view=function(){var cur=root.__cur106||null;var r=v0.apply(this,arguments);try{if(root.S&&root.S.track&&root.S.track!=='kids')return r;var n=0,old=document.getElementById('local-avatar-space-current'),go=function(){try{root.__settle106(cur);}catch(e){}var cs=document.getElementById('local-avatar-space-current');if((!cs||cs===old)&&++n<6&&root.requestAnimationFrame)root.requestAnimationFrame(go);};Promise.resolve().then(go);if(root.requestAnimationFrame)root.requestAnimationFrame(function(){try{root.__settle106(cur);}catch(e){}});}catch(e){}return r;};})();


/* settings screen: no mascot (owner 11:21) */
function accFold(el,label,val){if(!el||el.__acc)return null;el.__acc=1;var d=document.createElement('details');d.className='vc109-more vc109-acc';var sm=document.createElement('summary');sm.setAttribute('aria-expanded','false');sm.textContent=label+(val?' \u00b7 '+val:'');d.appendChild(sm);var h=el.querySelector(':scope > h2, :scope > h3');[].slice.call(el.childNodes).forEach(function(k){if(k!==h)d.appendChild(k);});el.appendChild(d);el.classList.add('vc109-accwrap');d.addEventListener('toggle',function(){sm.setAttribute('aria-expanded',d.open?'true':'false');if(d.open)[].forEach.call(document.querySelectorAll('#app details.vc109-acc'),function(o){if(o!==d)o.open=false;});});return d;}
function accFix(){var a=document.getElementById('app');if(!a)return;var tb=a.querySelector(':scope > .topbar b');var t=tb&&tb.textContent.trim();if(!t||a.__accDone===t+a.children.length)return;
if(t==='\u05d4\u05d2\u05d3\u05e8\u05d5\u05ea \u05d4\u05d0\u05e4\u05dc\u05d9\u05e7\u05e6\u05d9\u05d4'){var nm=a.querySelector(':scope > .vc97-set-name');var inp=nm&&nm.querySelector('input[type=text],input:not([type])');var nv=inp&&inp.value?inp.value.trim():'';accFold(nm,'\u05d4\u05e9\u05dd \u05e9\u05dc\u05d9',nv||'\u05dc\u05d0 \u05d4\u05d5\u05d2\u05d3\u05e8');var av=a.querySelector(':scope > section.card input[data-local-avatar-visible]');if(av&&av.parentElement&&av.parentElement.parentElement)av.parentElement.classList.add('vc109-avrow');var cards=[].slice.call(a.querySelectorAll(':scope > .card'));var sd=cards.find(function(c){var h=c.querySelector(':scope > h2');return h&&h.textContent.trim()==='\u05e7\u05d5\u05dc \u05d5\u05ea\u05e6\u05d5\u05d2\u05d4';});if(sd){var lb=sd.querySelector('.vc105-sound');var sv=lb?(/\u05e4\u05d5\u05e2\u05dc/.test(lb.textContent)?'\u05e7\u05d5\u05dc: \u05e4\u05d5\u05e2\u05dc':'\u05e7\u05d5\u05dc: \u05db\u05d1\u05d5\u05d9'):'';accFold(sd,'\u05e7\u05d5\u05dc \u05d5\u05ea\u05e6\u05d5\u05d2\u05d4',sv);}}
else if(t==='\u05de\u05d1\u05d7\u05df \u05d0\u05d9\u05de\u05d5\u05df \u05dc\u05d4\u05d3\u05e4\u05e1\u05d4'){var cs=[].slice.call(a.querySelectorAll(':scope > .card'));if(cs.length===3){accFold(cs[0],cs[0].querySelector('h2').textContent.trim());accFold(cs[2],cs[2].querySelector('h3').textContent.trim());}}
if(t==='\u05d0\u05ea\u05d2\u05e8 \u05d7\u05d9\u05e9\u05d5\u05d1 \u05e0\u05d5\u05e4\u05dc'){var c5=[].slice.call(a.querySelectorAll(':scope > .card.small')).find(function(c){return /\u05e0\u05e7\u05d5\u05d3\u05d5\u05ea \u05de\u05e9\u05d7\u05e7/.test(c.textContent);});if(c5)accFold(c5,'\u05e0\u05e7\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e9\u05d7\u05e7');}
a.__accDone=t+a.children.length;}
function settingsFix(){try{var a=document.getElementById('app'),b=a&&a.querySelector(':scope > .topbar b');document.body.classList.toggle('vc106-settings',(!!b&&b.textContent.trim()==='הגדרות האפליקציה')||!!(b&&b.textContent.trim()==='\u05de\u05d1\u05d7\u05df \u05d0\u05d9\u05de\u05d5\u05df \u05dc\u05d4\u05d3\u05e4\u05e1\u05d4')||!!(a&&a.querySelector('.qtimer,#timer,.timer,#opts.vc109-grid,.matrixpairs,.matrix3')));}catch(e){}try{accFix();}catch(e2){}}
var gset=root.goSettings28;
if(typeof gset==='function')root.goSettings28=function(){var r=gset.apply(this,arguments);settingsFix();[0,100,300,700].forEach(function(ms){setTimeout(settingsFix,ms);});return r;};
/* these screens can also be re-drawn by other paths: run the fixes after any change of the page content */
(function(){var t=null;function arm(){var a=document.getElementById('app');if(!a||a.__v106b)return;a.__v106b=1;new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;shopFix();examsFix();timedFix();settingsFix();accFix();},60);}).observe(a,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arm,{once:true});else arm();})();
})(window);
