/* vc108: games screen fit (same rules as vc107-fit for topic screens). Avatar strip to the bottom; steps in order: spacing, card padding/picture height, hide the hero sub line, avatar 44px/one-line tip, avatar 36px, avatar hidden. Fonts never reduced, tap targets stay large. Measured after render, resize, rotation. */
(function(root){'use strict';
var st=document.createElement('style');st.id='vc108-fit-css';
st.textContent='.g108a #app .card.center{margin-top:4px!important;margin-bottom:4px!important;padding-top:8px!important;padding-bottom:8px!important}.g108a .gamecards{gap:8px!important}.g108a #app>button{margin-top:4px!important;margin-bottom:4px!important}'
+'.g108b .gamecard{padding:8px!important}.g108b .gamepic{height:64px!important}.g108b .gamepic svg{max-height:56px!important}.g108b .gamecard b{margin:4px 0 2px!important}.g108b .gamecard p{line-height:1.25!important;margin:0!important}'
+'.g108c #app .card.center .small{display:none!important}.g108c .gamepic{height:48px!important}.g108c .gamepic svg{max-height:42px!important}'
+'.g108f .gamepic{display:none!important}'
+'.g108d #local-avatar-dock-current>button{height:48px!important;flex-basis:36px!important;width:36px!important}.g108d #local-avatar-dock-current>button img{height:44px!important;width:36px!important}.g108d #local-avatar-dock-current>*:not(button){max-height:46px!important;overflow:hidden!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.15!important;font-size:13px!important;padding-top:3px!important;padding-bottom:3px!important}'
+'.g108e #local-avatar-dock-current>button{height:38px!important;flex-basis:30px!important;width:30px!important}.g108e #local-avatar-dock-current>button img{height:36px!important;width:30px!important}.g108e #local-avatar-dock-current>*:not(button){max-height:38px!important;padding-top:2px!important;padding-bottom:2px!important}'
+'.t108a .planetgrid{gap:6px!important;margin:6px 0!important}.t108a #app .card{margin-top:4px!important;margin-bottom:4px!important}.t108a #app .card.center{padding-top:6px!important;padding-bottom:6px!important}'+'.t108b .planetgrid .planet{padding:6px 4px!important;gap:0!important}.t108b .planetgrid .planet .orb{transform:scale(.55)!important;margin:-14px auto!important}'+'.t108c #app>.card.center .small,.t108c #app>.card.center>span,.t108c #app>.card.center>p{display:none!important}'+'.t108d .vc106-mascot-cell #local-avatar-dock-current>button{height:60px!important;flex-basis:44px!important}.t108d .vc106-mascot-cell #local-avatar-dock-current>button img{height:56px!important;width:44px!important}'+'.t108n .vc106-mascot-cell{display:none!important}'
+'.s108 #local-avatar-space-current,.s108 #local-avatar-dock-current,.s108 #device-avatar-space-current,.s108 #device-avatar-dock-current,.s108 nav.side28{display:none!important}.s108a #app{padding-bottom:6px!important}.s108a #app .card{margin-top:2px!important;margin-bottom:2px!important;padding-top:8px!important;padding-bottom:8px!important}.s108a #app .card p{margin:4px 0!important}.s108b #app .card>p.small:first-of-type{display:none!important}.s108c #app .card.small{display:none!important}'
+'.s108q #app>.testnav,.s108q #app>.flag17,.s108q #app>.qnav,.s108q #app>button.btn.primary{display:none!important}.q108a .opt{padding:8px 12px!important;margin:5px 0!important}.q108a .matrixcell{min-height:46px!important}.q108a .matrix3{gap:4px!important}.q108a .opt.shapeopt .shapeglyph svg{width:30px!important;height:30px!important}.q108b .opt{padding:4px 10px!important;margin:3px 0!important}.q108b .matrixcell{min-height:36px!important}.q108b .seqrow{margin:2px 0!important}.q108b .v108row,.q108b .v108list{margin:4px 0!important}.s108q .v108row{display:flex;gap:8px;margin:8px 0}.s108q .v108row .btn{flex:1;margin:0;min-width:0;padding-left:4px;padding-right:4px;white-space:normal}.s108q .v108list,.s108q .v108back{width:100%;margin:0 0 8px}.s108q.s108list #app>:not(.topbar):not(nav):not(.flag17):not(.qnav):not(button.btn.primary):not(.v108back){display:none!important}.s108q.s108list #app>.flag17{display:block!important}.s108q.s108list #app>.qnav{display:flex!important}.s108q.s108list #app>button.btn.primary{display:block!important}.s108q.s108list #app>.flag17 p.small{display:none!important}.s108q:not(.s108list) .v108back{display:none!important}.s108q.s108list .v108row,.s108q.s108list .v108list{display:none!important}'
+'.g108t #app{padding-bottom:10px!important}.g108n #local-avatar-space-current{display:none!important}';
document.head.appendChild(st);
var CLS=['g108t','g108a','g108b','g108c','g108d','g108e','g108n','g108f'],busy=false;
function se(){return document.scrollingElement||document.documentElement;}
function over(){var n=document.getElementById('vc97-nav'),app=document.getElementById('app'),lim=window.innerHeight;if(n){var r=n.getBoundingClientRect();if(r.top>0)lim=Math.min(lim,r.top);}var last=app&&app.lastElementChild;var bt=last?last.getBoundingClientRect().bottom:0;return bt>lim-4||se().scrollHeight>window.innerHeight+1;}
function fit(){
 if(busy)return;var app=document.getElementById('app');
 if(!app||!app.querySelector('.gamecards')){CLS.forEach(function(c){document.body.classList.remove(c);});return;}
 busy=true;
 try{
  CLS.forEach(function(c){document.body.classList.remove(c);});
  var sp=document.getElementById('local-avatar-space-current');
  if(sp&&S.track==='kids'&&sp.parentNode!==app){sp.dataset.v108='1';app.appendChild(sp);sp.style.marginTop='6px';}
  document.body.classList.add('g108t');var steps=['g108a','g108b','g108c','g108d','g108e'];
  for(var i=0;i<steps.length&&over();i++){if((steps[i]==='g108d'||steps[i]==='g108e')&&!sp)break;document.body.classList.add(steps[i]);}
  if(over()&&sp)document.body.classList.add('g108n');
  if(over())document.body.classList.add('g108f');
 }catch(e){}
 busy=false;
}

var TC=['t108a','t108b','t108c','t108d','t108n'];
function topicsFit(){
 var app=document.getElementById('app');if(!app)return false;
 var g=app.querySelector(':scope > .planetgrid');var tb=app.querySelector(':scope > .topbar b');
 var ok=g&&tb&&tb.textContent.trim()!=='תרגול עם זמנים'&&!app.querySelector('.gamecards')&&!app.querySelector('.learningpath');
 TC.forEach(function(c){document.body.classList.remove(c);});
 if(!ok)return false;
 var dock=document.getElementById('local-avatar-dock-current'),sp=document.getElementById('local-avatar-space-current');
 if(S.track==='kids'&&dock&&sp&&!g.querySelector('#local-avatar-dock-current')){var free=3-(g.children.length%3||3);
  if(free>=1){var cell=document.createElement('div');cell.className='vc106-mascot-cell';cell.style.cssText='grid-column:span '+free+';display:flex;align-items:flex-end;min-width:0';sp.style.display='none';cell.appendChild(dock);g.appendChild(cell);dock.style.alignItems='flex-end';var sec=dock.querySelector('section');if(sec){sec.style.fontSize='12px';sec.style.padding='6px';sec.style.overflow='hidden';sec.style.display='-webkit-box';sec.style.webkitLineClamp='3';sec.style.webkitBoxOrient='vertical';}}
  else{sp.dataset.v108='1';app.appendChild(sp);sp.style.marginTop='6px';}}
 document.body.classList.add('g108t');
 try{var sc=g.querySelector('.vc106-mascot-cell section');var gs=root.GAON_COMPANION_SAYINGS37&&root.GAON_COMPANION_SAYINGS37[S.track];
  if(sc&&gs&&sc.scrollHeight>sc.clientHeight+1){for(var k=0;k<40;k++){var line=gs[Math.floor(Math.random()*gs.length)];if(typeof line==='string'&&line.length<=55){sc.textContent=line;break;}}}}catch(e){}
 for(var i=0;i<TC.length&&over();i++)document.body.classList.add(TC[i]);
 return true;
}
root.topicsFit108=topicsFit;
var gto=root.goOlderTopics;
if(typeof gto==='function'){root.goOlderTopics=function(){var r=gto.apply(this,arguments);[60,250,600,1000,1600,2600].forEach(function(ms){setTimeout(topicsFit,ms);});return r;};}
var gtp=root.goTopics14;
if(typeof gtp==='function'){root.goTopics14=function(){var r=gtp.apply(this,arguments);[60,250,600,1000,1600,2600].forEach(function(ms){setTimeout(topicsFit,ms);});return r;};}
var ALLC=CLS.concat(TC).concat(['s108','s108a','s108b','s108c','s108q','s108list','q108a','q108b']);
var v0=root.view;
if(typeof v0==='function'){root.view=function(){try{ALLC.forEach(function(c){document.body.classList.remove(c);});}catch(e){}var r=v0.apply(this,arguments);[0,80,400,1200].forEach(function(ms){setTimeout(testFit,ms);setTimeout(qrow,ms+20);});return r;};}

var SC=['s108a','s108b','s108c'];
function isTest(){var app=document.getElementById('app');if(app&&app.querySelector('.planetgrid')&&!app.querySelector('.testnav,.timer,.timerbox,.testmeta'))return false;var tb=app&&app.querySelector(':scope > .topbar b');var s=tb&&tb.textContent.trim();return !!(s&&(s.indexOf('מבחן סיכום')===0||s==='מיפוי פתיחה'||s==='מבחן תרגול מורחב'||s==='תרגול עם זמנים'||s.indexOf('לקראת פרק')===0||s.indexOf('אתגר הכוכבים')===0||s==='גשם של חשבון'||s==='מבחן'))||!!(app&&app.querySelector('.testmeta,.testnav,.timerbox,.timer'));}
function testFit(){
 var app=document.getElementById('app');
 SC.concat(['s108']).forEach(function(c){document.body.classList.remove(c);});
 if(!app||!isTest())return;
 document.body.classList.add('s108');
 var first=app.querySelector(':scope > .card');
 if(first&&!first.dataset.v108){first.dataset.v108='1';
  var ps=first.querySelectorAll('p'),big=null;for(var i=0;i<ps.length;i++){if(!ps[i].classList.contains('small'))big=ps[i];}
  var m=big&&big.textContent.match(/(\d+) מתוך (\d+) שאלות/);
  if(big&&m){big.textContent='שאלות מקוריות, נפרדות מהתרגול הרגיל. עדיפות לשאלות שלא הוצגו עד עכשיו: '+m[1]+' מתוך '+m[2]+' כבר הוצגו. התוצאה מראה התקדמות ואינה מדד תקני.';}
  var btn=null;[].slice.call(app.children).forEach(function(c){if(c.tagName==='BUTTON'&&c.classList.contains('primary')&&/מתחילים/.test(c.textContent))btn=c;});
  var tt=app.querySelector(':scope > .topbar b'),ts=tt&&tt.textContent.trim();
  if(btn&&ts&&(ts.indexOf('מבחן סיכום')===0||ts==='מיפוי פתיחה'||ts==='מבחן תרגול מורחב')){first.parentNode.insertBefore(btn,first);btn.style.marginTop='8px';}}
 var tt2=app.querySelector(':scope > .topbar b'),ts2=tt2&&tt2.textContent.trim(),setup=!!(ts2&&(ts2.indexOf('מבחן סיכום')===0||ts2==='מיפוי פתיחה'||ts2==='מבחן תרגול מורחב'))&&!app.querySelector('.testmeta,.testnav');
 for(var j=0;j<(setup?SC.length:1)&&over();j++)document.body.classList.add(SC[j]);
}
root.testFit108=testFit;
['assessmentSetup'].forEach(function(n){var f=root[n];if(typeof f==='function')root[n]=function(){var r=f.apply(this,arguments);[0,60,250,600,1200,2000].forEach(function(ms){setTimeout(testFit,ms);});return r;};});

var QSIG='';
function qrow(){
 var app=document.getElementById('app');
 var q=app&&app.querySelector(':scope > .testnav');
 if(!app||!q||!isTest()){document.body.classList.remove('s108q');document.body.classList.remove('s108list');var o=document.getElementById('v108row');if(o)o.remove();return;}
 document.body.classList.add('s108q');
 var bs=q.querySelectorAll('button'),prev=bs[0],next=bs[1],fl=app.querySelector(':scope > .flag17 button[onclick*="toggleFlag17"]');
 var flOn=!!(fl&&/^★/.test(fl.textContent.trim()));
 var qc=app.querySelector('.qcard'),sig=[qc&&qc.textContent.length,(app.querySelector('#assessmentOptions')||{}).textContent,prev&&prev.disabled,next&&next.disabled,flOn,!!document.getElementById('v108row'),document.body.classList.contains('s108list')].join('|');
 if(sig===QSIG&&document.getElementById('v108row'))return;
 QSIG=sig;
 var row=document.getElementById('v108row'),back=document.getElementById('v108back');
 if(row)row.remove();if(back)back.remove();
 var h=document.createElement('div');h.id='v108row';
 h.innerHTML='<div class="v108row"><button class="btn secondary" onclick="moveAssessment(-1)"'+(prev&&prev.disabled?' disabled':'')+'>הקודמת</button><button class="btn secondary" aria-pressed="'+flOn+'" onclick="toggleFlag17()">'+(flOn?'★ מסומנת':'☆ סימון')+'</button><button class="btn secondary" onclick="moveAssessment(1)"'+(next&&next.disabled?' disabled':'')+'>הבאה</button></div><button class="btn secondary v108list" onclick="document.body.classList.add(\'s108list\');window.fit108&&0;window.qrow108&&qrow108()">רשימת השאלות והגשה</button>';
 q.parentNode.insertBefore(h,q.nextSibling);
 var b=document.createElement('button');b.id='v108back';b.className='btn secondary v108back';b.textContent='חזרה לשאלה';b.setAttribute('onclick',"document.body.classList.remove('s108list');window.qrow108&&qrow108()");
 app.insertBefore(b,app.querySelector(':scope > .flag17')||null);
 ['q108a','q108b'].forEach(function(c){document.body.classList.remove(c);});
 if(!document.body.classList.contains('s108list')){var lb=function(){var l=app.querySelector('.v108list');return l?l.getBoundingClientRect().bottom:0;};
  if(lb()>window.innerHeight-4)document.body.classList.add('q108a');
  if(lb()>window.innerHeight-4)document.body.classList.add('q108b');}
}
root.qrow108=function(){QSIG='';qrow();};
var qt=null;
function qlater(){clearTimeout(qt);qt=setTimeout(qrow,40);}
function qobs(){var app=document.getElementById('app');if(!app||app.__v108o)return;app.__v108o=1;new MutationObserver(function(){qlater();}).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','class']});}
setInterval(function(){qobs();},700);
root.fit108=fit;
var gg=root.goGames;
if(typeof gg==='function'){root.goGames=function(){var r=gg.apply(this,arguments);[60,250,600,1000,1600,2600].forEach(function(ms){setTimeout(fit,ms);});return r;};}
var t=null;function later(){clearTimeout(t);t=setTimeout(function(){fit();topicsFit();testFit();},120);}
window.addEventListener('resize',later);window.addEventListener('orientationchange',later);if(window.visualViewport)window.visualViewport.addEventListener('resize',later);
})(window);

;(function(){document.addEventListener('click',function(e){if(!document.body.classList.contains('s108list'))return;var t=e.target&&e.target.closest&&e.target.closest('#app > .topbar button');if(!t)return;var tb=document.querySelector('#app > .topbar');if(tb&&tb.querySelector('button')!==t)return;e.preventDefault();e.stopImmediatePropagation();document.body.classList.remove('s108list');window.qrow108&&qrow108();},true);})();
