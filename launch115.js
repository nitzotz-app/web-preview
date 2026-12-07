/* launch115: child launch window, typed parent gate, plans window (design: Yotam 21:44, Claude r286-r294).
 * Shows at most once per local day, only at app open on the welcome screen, never mid-practice.
 * Child screen: no prices, no sales text, two equal buttons. Plans only behind the typed parent gate.
 * No payment exists: the pay button stays disabled. Prices come only from the server (price_agorot); no fallback.
 * Nothing is stored except a local date. */
(function(root){'use strict';
var KEY='gaon.launch115.shownOn';
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
function today(){try{return new Date().toLocaleDateString('en-CA');}catch(e){return String(Date.now());}}
function shownToday(){return store(KEY)===today();}
function signedIn(){try{if(root.prompt('gaon-parent-account78','available')!=='parent-account78-ready')return false;var raw=root.prompt('gaon-parent-account78','status125');if(!raw)return false;var st=JSON.parse(raw);return !!(st&&(st.phase==='saved'||st.phase==='verified'));}catch(e){return false;}}
var CSS='#launch115{position:fixed;inset:0;z-index:99990;display:flex;flex-direction:column;background:radial-gradient(120% 60% at 50% 18%,#1d2050 0%,#161838 60%);color:#fff;direction:rtl;font-family:inherit;overflow:hidden}'
+'#launch115 .l115s{flex:1;display:flex;flex-direction:column;gap:10px;padding:22px 16px 14px;min-height:0}'
+'#launch115 h1{font-size:32px;margin:2px 0 0;text-align:center;letter-spacing:.5px;text-shadow:0 2px 12px rgba(127,162,255,.35)}'
+'#launch115 h1:focus,#launch115 h2:focus{outline:none}'
+'#launch115 h2{font-size:24px;margin:6px 0 0;text-align:center}'
+'#launch115 p{font-size:16px;margin:0;color:#C9C7E8;text-align:center}'
+'#launch115 .l115b{min-height:50px;border-radius:16px;display:flex;align-items:center;justify-content:center;font:inherit;font-size:18px;font-weight:700;box-sizing:border-box;padding:0 12px;border:2px solid #7FA2FF;background:linear-gradient(#2A2E63,#23264F);color:#fff;width:100%;box-shadow:0 2px 0 rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.08);cursor:pointer}'
+'#launch115 .l115b[disabled]{background:#4A4E85;color:#E4E2F7;border:2px dashed #E4E2F7;box-shadow:none;cursor:default}'
+'#launch115 .l115l{background:none;border:0;color:#C9C7E8;font:inherit;font-size:16px;text-decoration:underline;min-height:48px;min-width:44px;cursor:pointer;width:100%}'
+'#launch115 .l115art{flex:1;position:relative;display:flex;align-items:center;justify-content:center;min-height:0}'
+'#launch115 .l115art img{position:relative;z-index:2;height:92%;max-height:290px}'
+'#launch115 .l115art svg.sp{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none}'
+'#launch115 .l115card{position:absolute;top:calc(8% + 6px);right:6px;direction:ltr;z-index:6;pointer-events:none;background:linear-gradient(#2E3270,#23264F);border:1.5px solid rgba(127,162,255,.6);border-radius:14px;padding:6px 10px;display:flex;align-items:center;gap:8px;transform:rotate(-2.5deg);box-shadow:0 6px 18px rgba(0,0,0,.35),0 0 14px rgba(127,162,255,.25)}'
+'#launch115 .l115card .q{width:30px;height:30px;border-radius:50%;border:2px dashed #FFD34D;color:#FFD34D;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center}'
+'#launch115 .l115card i{position:absolute;left:14px;bottom:-7px;width:12px;height:12px;background:#2A2E63;border-right:1.5px solid rgba(127,162,255,.6);border-bottom:1.5px solid rgba(127,162,255,.6);transform:rotate(45deg)}'
+'#launch115 .l115ex{background:#23264F;border-radius:14px;padding:12px;text-align:center;font-size:26px;font-weight:700;direction:ltr;unicode-bidi:isolate}'
+'#launch115 input{display:block;width:100%;box-sizing:border-box;min-height:52px;border-radius:12px;border:2px solid #7FA2FF;background:#fff;color:#161838;text-align:center;font:inherit;font-size:24px;font-weight:700;direction:ltr}'
+'#launch115 .l115err{color:#FF6B6B;font-size:16px;text-align:center;min-height:22px}'
+'#launch115 .l115pl{background:transparent;border-radius:0;border-bottom:1px solid rgba(202,189,255,.25);min-height:52px;display:flex;justify-content:space-between;align-items:center;padding:0 14px;font:inherit;font-size:17px;color:#fff;width:100%;box-sizing:border-box;cursor:pointer}'
+'#launch115 .l115pl:last-of-type{border-bottom:0}'
+'#launch115 .l115pl b{font-size:18px}'
+'#launch115 .l115list{flex:1;overflow:auto;display:flex;flex-direction:column;gap:8px;min-height:0}'
+'#launch115 .l115n{font-size:14px;color:#C9C7E8;text-align:center}'
+'#launch115 .l115st{display:flex;flex-direction:column;gap:2px}'
+'@media (prefers-reduced-motion:no-preference){#launch115 .l115card{animation:l115sway 4s ease-in-out infinite}#launch115 .l115tw{animation:l115tw 4s ease-in-out infinite}@keyframes l115sway{0%,100%{transform:rotate(-2.5deg) translateY(0)}50%{transform:rotate(-2.5deg) translateY(-4px)}}@keyframes l115tw{0%,100%{opacity:1}50%{opacity:.55}}}'
+'@media (prefers-reduced-motion:reduce){#launch115 *{animation:none!important}}';
function star(x,y,r,c){var k=r*.18;return '<path class="l115tw" transform="translate('+x+','+y+')" d="M0 '+(-r)+'Q'+k+' '+(-k)+' '+r+' 0Q'+k+' '+k+' 0 '+r+'Q'+(-k)+' '+k+' '+(-r)+' 0Q'+(-k)+' '+(-k)+' 0 '+(-r)+'Z" fill="'+c+'" filter="url(#l115g)"/>';}
var SP=[[34,62,11,'#fff'],[300,208,10,'#FFD34D'],[44,250,9,'#fff'],[302,300,6,'#fff'],[70,150,6,'#FFD34D'],[26,160,4,'#CABDFF'],[110,16,5,'#fff'],[300,150,5,'#CABDFF']];
function sparkles(){return '<svg class="sp" viewBox="0 0 332 330" aria-hidden="true"><defs><filter id="l115g" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+SP.map(function(s){return star(s[0],s[1],s[2],s[3]);}).join('')+'</svg>';}
var ov=null,ex=null,fails=0,sel=null;
function el(){return ov;}
function close(){if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null;}
function setScreen(h){ov.innerHTML='<div class="l115s">'+h+'</div>';var t=ov.querySelector('h1,h2');if(t){t.setAttribute('tabindex','-1');try{t.focus({preventScroll:true});}catch(e){}}}
function trap(e){if(e.key!=='Tab'||!ov)return;var f=[].filter.call(ov.querySelectorAll('button,input'),function(x){return !x.disabled;});if(!f.length)return;var a=document.activeElement,i=f.indexOf(a);if(e.shiftKey){if(i<=0){e.preventDefault();f[f.length-1].focus();}}else if(i===f.length-1||i<0&&a&&ov.contains(a)){e.preventDefault();f[0].focus();}}
function screenLaunch(){
 setScreen('<div class="l115art"><img src="companions82/jerboa-transparent-current.webp" alt=""><div class="l115card" aria-hidden="true"><svg width="78" height="24" viewBox="0 0 96 30"><circle cx="13" cy="15" r="9" fill="#7FA2FF"/><path d="M36 24L46 6L56 24Z" fill="#CABDFF"/><circle cx="82" cy="15" r="9" fill="#7FA2FF"/></svg><span class="q">?</span><i></i></div>'+sparkles()+'</div><h1>ניצוץ</h1><p>בחרו איך להמשיך</p><button class="l115b" id="l115login">'+(signedIn()?'חשבון הורה':'התחברות')+'</button><button class="l115b" id="l115guest">המשך כאורח</button><button class="l115l" id="l115parents">להורים</button>');
 ov.querySelector('#l115guest').onclick=function(){close();};
 ov.querySelector('#l115login').onclick=function(){screenGate('login');};
 ov.querySelector('#l115parents').onclick=function(){screenGate('plans');};
}
function newEx(){var a,b;do{a=12+Math.floor(Math.random()*18);b=12+Math.floor(Math.random()*8);}while(a%10===0||b%10===0);return [a,b];}
function screenGate(next,msg,pause){
 ex=newEx();
 setScreen('<h2>להורים בלבד</h2><p>פתרו כדי להמשיך</p><div class="l115ex" dir="ltr" style="direction:ltr;unicode-bidi:isolate">'+ex[0]+' × '+ex[1]+' = ?</div><input id="l115in" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="תשובה"><div class="l115err" role="alert">'+(msg||'')+'</div><button class="l115b" id="l115ok">אישור</button><div style="flex:1"></div><button class="l115l" id="l115back">חזרה</button>');
 var inp=ov.querySelector('#l115in'),ok=ov.querySelector('#l115ok');
 if(pause){inp.disabled=true;ok.disabled=true;setTimeout(function(){if(!ov)return;inp.disabled=false;ok.disabled=false;inp.focus();},5000);}else{try{inp.focus();}catch(e){}}
 function check(){var v=parseInt(inp.value,10);if(v===ex[0]*ex[1]){fails=0;if(next==='plans'){if(signedIn())screenPlans();else openLogin();}else openLogin();return;}fails++;screenGate(next,'לא נכון, נסו שוב',fails>=3);if(fails>=3)fails=0;}
 ok.onclick=check;inp.onkeydown=function(e){if(e.key==='Enter')check();};
 ov.querySelector('#l115back').onclick=screenLaunch;
}
function screenSignIn(){
 setScreen('<h2>להורים</h2><p>כדי לראות חבילות צריך חשבון הורה.</p><div style="flex:1"></div><button class="l115b" id="l115si">התחברות או יצירת חשבון</button><button class="l115l" id="l115back">חזרה</button>');
 ov.querySelector('#l115si').onclick=openLogin;ov.querySelector('#l115back').onclick=screenLaunch;
}
var NOTE='gaon.launch115.noteSeen';
function hasGuestPractice(){try{var raw=localStorage.getItem(root.GAON_STORAGE_KEY22||'gaon');if(!raw)return false;var d=JSON.parse(raw);return !!d&&((+d.totalDays||0)>0||(+d.stars||0)>0);}catch(e){return false;}}
function noteSeen(){try{return localStorage.getItem(NOTE)==='1';}catch(e){return true;}}
function screenGuestNote(){
 setScreen('<h2>לפני שנכנסים</h2><p>התרגול שנעשה כאורח נשאר שמור במכשיר הזה. כרגע אי אפשר להעביר אותו לפרופיל של ילד.</p><div style="flex:1"></div><button class="l115b" id="l115go">המשך</button><button class="l115l" id="l115back">חזרה</button>');
 ov.querySelector('#l115go').onclick=function(){try{localStorage.setItem(NOTE,'1');}catch(e){}openLogin2();};ov.querySelector('#l115back').onclick=screenLaunch;
}
function openLogin(){
 if(hasGuestPractice()&&!noteSeen()){screenGuestNote();return;}
 openLogin2();
}
function openLogin2(){
 var b=document.querySelector('#accountEntry117 button');close();
 if(b){b.__gateOK105=true;try{b.click();}finally{setTimeout(function(){b.__gateOK105=false;},0);}return;}
 if(typeof root.goParents==='function'){root.__gateOpen105=true;try{root.goParents();}finally{root.__gateOpen105=false;}}
}
var NAMES={'monthly':'חודש','three-month':'שלושה חודשים','six-month':'שישה חודשים','twelve-month':'שנה'};
var IDS=['monthly','three-month','six-month','twelve-month'];
function fmt(a){var t=(a/100).toFixed(2);return t.endsWith('.00')?t.slice(0,-3):t;}
function validPlans(r){var p=r&&r.plans;if(!Array.isArray(p)||p.length!==4)return null;for(var i=0;i<4;i++){var x=p[i];if(!x||IDS.indexOf(x.plan)<0||!Number.isInteger(x.price_agorot)||x.price_agorot<0)return null;}var seen={};for(var j=0;j<4;j++){if(seen[p[j].plan])return null;seen[p[j].plan]=1;}return IDS.map(function(id){return p.filter(function(x){return x.plan===id;})[0];});}
function screenPlans(){
 sel=null;
 setScreen('<h2>החבילות</h2><p class="l115sub">תשלום חד-פעמי לתקופה</p><div class="l115list" id="l115list" role="list"><p role="status">טוענים…</p></div><div class="l115st"><button class="l115b" id="l115pay" disabled>התשלום ייפתח בקרוב</button><button class="l115l" id="l115later">לא עכשיו</button></div>');
 ov.querySelector('#l115later').onclick=function(){close();};
 var list=ov.querySelector('#l115list');
 var loader=root.__plans115Loader;
 var pr;try{pr=typeof loader==='function'?Promise.resolve(loader()):Promise.reject(new Error('none'));}catch(e){pr=Promise.reject(e);}
 pr.then(function(r){
  var pl=validPlans(r);if(!pl)throw new Error('bad plans');if(!ov)return;
  list.innerHTML=pl.map(function(x){return '<div class="l115pl" role="listitem"><span>'+NAMES[x.plan]+'</span><b>'+fmt(x.price_agorot)+' ₪</b></div>';}).join('')+'<div class="l115n">החלפת חבילה: הזמן שנותר מתווסף לחבילה החדשה</div>';
 }).catch(function(e){if(!ov)return;var none=e&&e.message==='none';list.innerHTML='<p role="status">'+(none?'החבילות יוצגו כאן בקרוב':'לא ניתן לטעון כרגע')+'</p>';if(none){var sub=ov.querySelector('.l115sub'),pay=ov.querySelector('#l115pay');if(sub&&sub.parentNode)sub.parentNode.removeChild(sub);if(pay&&pay.parentNode)pay.parentNode.removeChild(pay);}});
}
function show(){
 if(ov)return;var st=document.createElement('style');st.id='launch115-css';if(!document.getElementById('launch115-css')){st.textContent=CSS;document.head.appendChild(st);}
 ov=document.createElement('div');ov.id='launch115';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.addEventListener('keydown',trap);ov.setAttribute('aria-label','ניצוץ');document.body.appendChild(ov);
 store(KEY,today());fails=0;screenLaunch();
}
function onWelcome(){return !!document.querySelector('#app .hero-art')&&!document.querySelector('#app .vc104-practice, #app .question, #app [data-session]');}
function tryShow(){try{if(shownToday())return;if(!onWelcome())return;show();}catch(e){}}
var back0=root.gaonSystemBack;root.gaonSystemBack=function(){if(ov){if(ov.querySelector('.l115art')){close();return 'back';}screenLaunch();return 'back';}return typeof back0==='function'?back0.apply(this,arguments):'native';};
root.Launch115={show:show,close:close,_gate:function(){return ex;},_tryShow:tryShow};
if(root.document){var go=function(){setTimeout(tryShow,700);};if(document.readyState==='complete')go();else root.addEventListener('load',go);}
})(window);
