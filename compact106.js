/* vc106: compact topic screen (less scroll): the level explanation is a closed fold, level cards are tighter, the two bottom buttons share a row. Nothing is removed. */
(function(root){'use strict';
var gp=root.goPlanet;if(typeof gp!=='function')return;
function tighten(){
 try{
  var app=document.getElementById('app'),path=app&&app.querySelector('.learningpath');if(!path||app.querySelector('.vc106-compact'))return;
  var marker=document.createElement('i');marker.className='vc106-compact';marker.hidden=true;app.appendChild(marker);
  [].slice.call(path.children).forEach(function(e){e.style.setProperty('padding-top','5px','important');e.style.setProperty('padding-bottom','5px','important');e.style.setProperty('margin','4px 0','important');e.style.setProperty('min-height','0','important');});
  [].slice.call(path.querySelectorAll('small,.small')).forEach(function(e){e.style.fontSize='13px';});
  try{var bt=document.querySelector('#local-avatar-dock-current>button, #device-avatar-dock-current>button');if(bt&&S.track==='kids'){bt.style.setProperty('flex','0 0 46px');bt.style.setProperty('width','46px');bt.style.setProperty('height','70px');var im=bt.querySelector('img');if(im){im.style.setProperty('width','46px');im.style.setProperty('height','66px');}}}catch(e){}
  var kids=[].slice.call(app.children);
  var c=kids.find(function(e){return e.classList&&e.classList.contains('card')&&/מסלול הלימוד/.test(e.textContent)&&!e.matches('details');});
  if(c){var det=document.createElement('details');det.className='card vc103-fold';var sm=document.createElement('summary');sm.textContent='מסלול הלימוד';sm.style.cssText='font-weight:700;min-height:44px;display:flex;align-items:center';det.appendChild(sm);var inner=document.createElement('div');inner.innerHTML=c.innerHTML.replace(/<b>מסלול הלימוד<\/b>/,'');det.appendChild(inner);c.replaceWith(det);}
  var bb=[].slice.call(app.children).filter(function(e){return e.tagName==='BUTTON'&&/מבחן סיכום|תרגול משולב/.test(e.textContent);});
  if(bb.length===2){var r=document.createElement('div');r.style.cssText='display:flex;gap:8px;margin-top:6px';bb[0].before(r);bb.forEach(function(b){b.style.cssText+=';flex:1;margin:0;font-size:15px;padding:8px 4px;min-height:44px';r.appendChild(b);});}
 }catch(e){}
}
root.goPlanet=function(){var r=gp.apply(this,arguments);tighten();[0,100,300,700,1200].forEach(function(ms){setTimeout(tighten,ms);});return r;};

/* the topic screen is re-drawn by other paths (video skip, back), so also run after any change of the page content */
(function(){var t=null;function arm(){var a=document.getElementById('app');if(!a||a.__v106c)return;a.__v106c=1;new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;tighten();},60);}).observe(a,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arm,{once:true});else arm();})();
})(window);
