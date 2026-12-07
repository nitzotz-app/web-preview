/* vc107: topic screen fit. Avatar strip goes to the bottom (last row). Content is measured from the base state; if it does not fit the window the steps run in order:
   1 spacing, 2 padding/tiles (touch targets stay >= 44px), 3 avatar 44px and one-line tip, 4 avatar 36px, 5 avatar hidden (scroll allowed only then).
   Fonts are never reduced. Measured again after render, resize, rotation and visualViewport changes, never on scroll. */
(function(root){'use strict';
var st=document.createElement('style');st.id='vc107-fit-css';
st.textContent='.f107a .learningpath>*{margin-top:3px!important;margin-bottom:3px!important}.f107a .vc106-row{margin:3px 0 5px!important}'
+'.f107b .learningpath>*{padding-top:3px!important;padding-bottom:3px!important}.f107b .vc106-tile{min-height:44px!important;padding:2px 4px!important}.f107b .learningpath>*{padding-top:1px!important;padding-bottom:1px!important}.f107b #app>.vc106-compact~*,.f107b #app>button{min-height:44px!important}'
+'.f107c #local-avatar-dock-current>button{height:48px!important;flex-basis:36px!important;width:36px!important}.f107c #local-avatar-dock-current>button img{height:44px!important;width:36px!important}.f107c #local-avatar-dock-current>*:not(button){max-height:46px!important;overflow:hidden!important;white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.15!important;font-size:13px!important;padding-top:3px!important;padding-bottom:3px!important}'
+'.f107d #local-avatar-dock-current>button{height:38px!important;flex-basis:30px!important;width:30px!important}.f107d #local-avatar-dock-current>button img{height:36px!important;width:30px!important}.f107d #local-avatar-dock-current>*:not(button){max-height:38px!important;padding-top:2px!important;padding-bottom:2px!important}'
+'.f107t #app{padding-bottom:10px!important}'
+'.f107n #local-avatar-space-current{display:none!important}';
document.head.appendChild(st);
var CLS=['f107t','f107a','f107b','f107c','f107d','f107n'],busy=false;
function se(){return document.scrollingElement||document.documentElement;}
function over(){return se().scrollHeight>window.innerHeight+1;}
function fit(){
 if(busy)return;var app=document.getElementById('app');if(!app||!app.querySelector('.learningpath')){CLS.forEach(function(c){document.body.classList.remove(c);});return;}
 busy=true;
 try{
  CLS.forEach(function(c){document.body.classList.remove(c);});
  var sp=document.getElementById('local-avatar-space-current');
  if(sp&&S.track==='kids'&&sp.parentNode!==app){sp.dataset.v107='1';app.appendChild(sp);sp.style.marginTop='6px';}
  document.body.classList.add('f107t');var steps=['f107a','f107b','f107c','f107d'];
  for(var i=0;i<steps.length&&over();i++){if((steps[i]==='f107c'||steps[i]==='f107d')&&!sp)break;document.body.classList.add(steps[i]);}
  if(over()&&sp){document.body.classList.add('f107n');}
 }catch(e){}
 busy=false;
}
root.fit107=fit;
var gp=root.goPlanet;
if(typeof gp==='function'){root.goPlanet=function(){var r=gp.apply(this,arguments);[60,250,600,1000,1600,2600].forEach(function(ms){setTimeout(fit,ms);});return r;};}
var t=null;function later(){clearTimeout(t);t=setTimeout(fit,120);}
window.addEventListener('resize',later);window.addEventListener('orientationchange',later);if(window.visualViewport)window.visualViewport.addEventListener('resize',later);
})(window);
