/* vc105: home with the in-flow mascot (kids): no double bottom reserve, and the free space is split: some above the mascot block, some between the mascot and the bottom bar.
 * Applies only when the mascot block is shown BELOW #app (home; checked by position, it is above #app in the DOM). On other screens the mascot is above #app and #app keeps its 96 px bar clearance. */
(function(){
var APP_PAD='8px',MINTOP=14;
function sp(){var e=document.getElementById('local-avatar-space-current')||document.getElementById('device-avatar-space-current');return e&&getComputedStyle(e).display!=='none'?e:null;}
function bar(){if(window.matchMedia&&matchMedia('(min-width:1024px)').matches)return null;var n=document.getElementById('vc97-nav');return n&&getComputedStyle(n).display!=='none'&&n.offsetHeight?n:null;}
function setp(el,p,v){if(el.style.getPropertyValue(p)!==v){el.style.setProperty(p,v,'important');return true;}return false;}
function sync(){try{var ch=false,a=document.getElementById('app'),s=sp();if(!a)return;
 var after=s&&(s.getBoundingClientRect().top>=a.getBoundingClientRect().bottom-2);
 var dock=s&&(s.querySelector('#local-avatar-dock-current,#device-avatar-dock-current'));
 if(after&&dock){
  if(setp(a,'padding-bottom',APP_PAD))ch=true;
  var n=bar(),sc=document.scrollingElement,st=sc?sc.scrollTop:0,bh=n?n.offsetHeight:0;window.__l105Home=true;
  var cards=[].slice.call(a.querySelectorAll(':scope > .entry14 > button,:scope > button.vc100-next')).filter(function(b){return b.offsetHeight>0;});
  /* 1. neutral state: no stretch, no dock margins */
  cards.forEach(function(b){b.style.removeProperty('padding-top');b.style.removeProperty('padding-bottom');b.style.removeProperty('margin-bottom');b.style.removeProperty('margin-top');});
  dock.style.setProperty('margin-top','0px','important');dock.style.setProperty('margin-bottom','0px','important');
  var r=dock.getBoundingClientRect(),natBottom=r.bottom+st;
  var avail=innerHeight-bh-natBottom-4;
  var top=MINTOP,bot=0,mode='A';
  if(avail>=MINTOP+6){
   var rest=avail-MINTOP-6,n2=cards.length||1;
   if(mode==='A'){var per=Math.min(24,Math.floor(rest/n2));cards.forEach(function(b){var cs=getComputedStyle(b),p=parseFloat(cs.paddingTop)||0,q=parseFloat(cs.paddingBottom)||0;b.style.setProperty('padding-top',(p+per/2)+'px','important');b.style.setProperty('padding-bottom',(q+per/2)+'px','important');});rest-=per*n2;}
   top=MINTOP+Math.floor(rest/2);bot=6+Math.ceil(rest/2);
  }
  setp(dock,'margin-top',top+'px');setp(dock,'margin-bottom',bot+'px');setp(s,'padding-bottom',(4+bh)+'px');
  ch=true;
 }else{
  if(window.__l105Home){window.__l105Home=false;if(s)s.style.removeProperty('padding-bottom');ch=true;}
  if(a.style.getPropertyValue('padding-bottom')===APP_PAD&&a.__l105){a.style.removeProperty('padding-bottom');ch=true;}
  var d2=document.querySelector('#local-avatar-dock-current,#device-avatar-dock-current');if(d2&&d2.style.getPropertyValue('margin-top')){d2.style.removeProperty('margin-top');d2.style.removeProperty('margin-bottom');ch=true;}
 }
 if(after&&dock)a.__l105=1;
 var sig=(window.__l105Home?1:0)+'|'+innerHeight+'|'+(dock&&dock.style.marginTop)+'|'+(dock&&dock.style.marginBottom);if(sig!==window.__l105Sig){window.__l105Sig=sig;window.dispatchEvent(new Event('resize'));}
}catch(e){}}
function soon(){requestAnimationFrame(function(){sync();requestAnimationFrame(sync);});setTimeout(sync,50);setTimeout(sync,250);setTimeout(sync,600);}
var v=window.view;if(typeof v==='function'&&!v.__l105){var w=function(){var r=v.apply(this,arguments);soon();return r;};w.__l105=1;window.view=w;}
window.addEventListener('resize',soon);window.addEventListener('load',soon);
try{new MutationObserver(function(m){for(var i=0;i<m.length;i++)for(var j=0;j<m[i].addedNodes.length;j++){var id=m[i].addedNodes[j].id;if(id==='local-avatar-space-current'||id==='device-avatar-space-current'||id==='vc97-nav'){soon();return;}}}).observe(document.body,{childList:true});}catch(e){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',soon,{once:true});else soon();
})();
