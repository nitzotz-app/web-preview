/* vc104 V2: keep the end of every screen and the in-flow mascot clear of the fixed bottom bar.
 * Padding is added only by the amount actually needed, only while the bar is visible.
 * It is computed from stored base values and never removed and re-added while the bar is visible,
 * so the scroll position cannot be clamped by the calculation. No scroll listener. */
(function(){
var prev=null,busy=false;
function bar(){var n=document.getElementById('vc97-nav');return n&&getComputedStyle(n).display!=='none'&&n.offsetHeight?n:null;}
function clear(e){if(e&&e.__b104!==undefined&&e.style.getPropertyValue('padding-bottom')){e.style.removeProperty('padding-bottom');}}
function sync(){if(busy)return;busy=true;try{
 var n=bar();
 if(!n||window.__l105Home){clear(prev);prev=null;return;}
 var sp=document.getElementById('local-avatar-space-current')||document.getElementById('device-avatar-space-current');
 var t=sp||document.getElementById('app');if(!t)return;
 if(prev&&prev!==t){clear(prev);}
 prev=t;
 if(t.__b104===undefined)t.__b104=parseFloat(getComputedStyle(t).paddingBottom)||0;
 var base=t.__b104,need=n.offsetHeight+4-base;
 if(sp){var r=sp.getBoundingClientRect(),sc=document.scrollingElement;var bottomDoc=r.bottom+(sc?sc.scrollTop:0);var total=Math.max(sc?sc.scrollHeight:0,document.body.scrollHeight);
  if(total-bottomDoc>=n.offsetHeight+4)need=0;}
 var want=need>0?(base+need)+'px':'';
 var cur=t.style.getPropertyValue('padding-bottom');
 if(want&&cur!==want)t.style.setProperty('padding-bottom',want,'important');
 else if(!want&&cur)t.style.removeProperty('padding-bottom');
}catch(e){}finally{busy=false;}}
function soon(){requestAnimationFrame(function(){sync();requestAnimationFrame(sync);});}
var v=window.view;if(typeof v==='function'&&!v.__n104){var w=function(){var r=v.apply(this,arguments);soon();return r;};w.__n104=1;window.view=w;}
window.addEventListener('resize',soon);window.addEventListener('load',soon);
try{var rb=new ResizeObserver(soon);rb.observe(document.body);var ap=document.getElementById('app');if(ap)rb.observe(ap);}catch(e){}
try{new MutationObserver(function(m){for(var i=0;i<m.length;i++)for(var j=0;j<m[i].addedNodes.length;j++){var id=m[i].addedNodes[j].id;if(id==='local-avatar-space-current'||id==='device-avatar-space-current'||id==='vc97-nav'){soon();return;}}}).observe(document.body,{childList:true});}catch(e){}
try{var n0=document.getElementById('vc97-nav');if(n0){new ResizeObserver(soon).observe(n0);new MutationObserver(soon).observe(n0,{attributes:true,attributeFilter:['style','class']});}}catch(e){}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',soon,{once:true});else soon();
})();
