/* vc105: parent gate. One multiplication question (answer 100-200) before the parent area. Web only, nothing stored. New question after a wrong answer. */
(function(root){'use strict';
function pick(){var o=[];for(var a=7;a<=19;a++)for(var b=7;b<=19;b++){var p=a*b;if(p>=100&&p<=200&&a!==10&&b!==10)o.push([a,b]);}var c=o[Math.floor(Math.random()*o.length)];return c;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var inner=root.goParents;if(typeof inner!=='function')return;
function show(msg,btn){root.__gateBtn105=!!btn;var q=pick();root.__gate105=q;var tb=(typeof topbar==='function')?topbar('אזור הורים','goHome()'):'';var html=tb+'<div class="card center vc105-gate"><p>כדי להיכנס, פתרו את התרגיל:</p><p style="font-size:28px;font-weight:700;margin:10px 0;direction:ltr;unicode-bidi:isolate" dir="ltr"><bdi>'+q[0]+' × '+q[1]+' = ?</bdi></p>'+(msg?'<p role="alert" style="color:#FF6B6B">'+esc(msg)+'</p>':'')+'<input id="gate105" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="תשובה" style="display:block;margin:8px auto;text-align:center;font-size:22px;width:160px;padding:6px;background:#fff;color:#202532;border:2px solid #6d56dc;border-radius:10px"><button class="btn primary" onclick="gateCheck105()">כניסה</button></div>';gateScreen=true;root.view(html);var i=document.getElementById('gate105');if(i)i.focus();}
root.gateCheck105=function(){var q=root.__gate105,i=document.getElementById('gate105');var v=i?parseInt(i.value,10):NaN;if(q&&v===q[0]*q[1]){root.__gate105=null;if(root.__gateBtn105){root.__gateBtn105=false;root.__gateAfter105();return;}var pf=root.__gatePending105||[inner,[],root];root.__gatePending105=null;root.__gateOpen105=true;try{run(pf[0],pf[1],pf[2]);}finally{root.__gateOpen105=false;}return;}show('לא נכון, נסו שוב',root.__gateBtn105);};
var depth=0,session=false,gateScreen=false;
function run(f,a,c){depth++;try{return f.apply(c,a);}finally{depth--;}}
/* The parent session lasts while the screen on display is a parent screen. Any other screen, or the app going to the background, ends it. */
var v0=root.view;if(typeof v0==='function')root.view=function(){var r=v0.apply(this,arguments);session=depth>0;var gs=gateScreen;gateScreen=false;try{document.body.classList.toggle('vc105-parent',session||gs);}catch(e){}return r;};var st=document.createElement('style');st.textContent='body.vc105-parent #local-avatar-space-current,body.vc105-parent #device-avatar-space-current,body.vc105-parent #local-avatar-dock-current,body.vc105-parent #device-avatar-dock-current{display:none!important}';document.head.appendChild(st);
document.addEventListener('visibilitychange',function(){if(document.hidden)session=false;});
function guard(name){var f=root[name];if(typeof f!=='function')return;root[name]=function(){if(root.timedLock25&&root.timedLock25())return;if(session||root.__gateOpen105)return run(f,arguments,this);root.__gatePending105=[f,arguments,this];show('');};}
if(inner){}
['goParents','weeklyParents19','weeklyAnswers19','serviceStatus19','goDeepParents','goPacks'].forEach(guard);

/* The parent-account button (bar above the app) and the sign-up reminder open the native parent account directly: gate them too. */
var pending=null;
document.addEventListener('click',function(e){try{var t=e.target&&e.target.closest?e.target.closest('#accountEntry117 button,#signupReminder84 button.primary'):null;if(!t||root.__gateOpen105||t.__gateOK105)return;e.stopImmediatePropagation();e.preventDefault();pending=t;var back=root.__gateBack105=function(){if(typeof root.goHome==='function')root.goHome();};root.__gateAfter105=function(){var b=pending;pending=null;if(b){b.__gateOK105=true;b.click();setTimeout(function(){b.__gateOK105=false;},0);}if(typeof root.goHome==='function')root.goHome();};show('',true);}catch(x){}},true);
})(window);
