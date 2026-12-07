(function(){
'use strict';
function sync(d){try{var s=d.querySelector(':scope > summary');if(s)s.setAttribute('aria-expanded',d.open?'true':'false')}catch(e){}}
function all(){var l=document.querySelectorAll('details');for(var i=0;i<l.length;i++)sync(l[i])}
document.addEventListener('toggle',function(e){if(e.target&&e.target.tagName==='DETAILS')sync(e.target)},true);
var t=null;function later(){if(t)return;t=setTimeout(function(){t=null;all()},60)}
try{new MutationObserver(later).observe(document.body,{childList:true,subtree:true})}catch(e){}
all();
})();
