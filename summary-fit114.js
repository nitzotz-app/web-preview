/* v114: round-summary screen fit at large font sizes (130%). Fonts are never reduced and no content is removed except the "days practiced" footnote.
   Steps, applied only while the screen still scrolls: tighten spacing, hide the days footnote, shrink the avatar strip (same rules as vc108).
   The summary card is marked data-sf114 in finishRound. Classes this file adds are removed on every view() change. */
(function(root){'use strict';
var st=document.createElement('style');st.id='sumfit114-css';
st.textContent='.sf114a #app .result{padding-top:8px!important;padding-bottom:8px!important}.sf114a #app .result .bigscore{margin:0!important;line-height:1.05!important}.sf114a #app .result p{margin:3px 0!important}.sf114a #app .result .statline{margin:3px 0!important}'
+'.sf114b #app .result .statline.small{display:none!important}';
document.head.appendChild(st);
var SC=['sf114a','sf114b','g108d','g108e'],mine={};
function clearMine(){Object.keys(mine).forEach(function(c){document.body.classList.remove(c);delete mine[c];});}
function isSummary(){var app=document.getElementById('app');return !!(app&&app.querySelector('[data-sf114]'));}
function se(){return document.scrollingElement||document.documentElement;}
function over(){var n=document.getElementById('vc97-nav'),app=document.getElementById('app'),lim=window.innerHeight;if(n){var r=n.getBoundingClientRect();if(r.top>0)lim=Math.min(lim,r.top);}var last=app&&app.lastElementChild;var bt=last?last.getBoundingClientRect().bottom:0;return bt>lim-4||se().scrollHeight>window.innerHeight+1;}
function fit(){
 clearMine();
 if(!isSummary())return;
 for(var i=0;i<SC.length&&over();i++){var c=SC[i];if(!document.body.classList.contains(c)){document.body.classList.add(c);mine[c]=1;}}
}
root.sumFit114=fit;
var v=root.view;
if(typeof v==='function'){root.view=function(){clearMine();return v.apply(this,arguments);};}
var f=root.finishRound;
if(typeof f==='function'){root.finishRound=function(){var r=f.apply(this,arguments);[0,60,250,600,1200,2000].forEach(function(ms){setTimeout(fit,ms);});return r;};}
var t=null;function later(){clearTimeout(t);t=setTimeout(fit,120);}
window.addEventListener('resize',later);window.addEventListener('orientationchange',later);
})(window);
