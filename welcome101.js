/* vc101: start screen without the small print; button labels only. */
(function(root){'use strict';
function tidy(){try{
 var kids=document.querySelector('button[onclick="goTrack(\'kids\')"]'),old=document.querySelector('button[onclick="goTrack(\'older\')"]');
 if(!kids||!old)return;
 kids.querySelectorAll('.small').forEach(function(e){e.remove();});
 old.querySelectorAll('.small').forEach(function(e){e.remove();});
 var ic=old.querySelector('.btnicon');old.textContent='';if(ic)old.appendChild(ic);old.appendChild(document.createTextNode(' כיתה ו׳'));
 document.querySelectorAll('p.privacy').forEach(function(e){e.remove();});
 var tg=document.querySelector('.center > p.small');if(tg)tg.textContent='אימון למבחני המחוננים';
}catch(e){}}
if(typeof root.goWelcome==='function'){var prev=root.goWelcome;root.goWelcome=function(){var r=prev.apply(this,arguments);tidy();return r;};}
var NOTE='אפליקציית תרגול עצמאית. אינה מטעם משרד החינוך ולא מבטיחה תוצאה במבחן. כל השאלות מקוריות ונכתבו לאימון.';
function note(){try{var a=document.getElementById('app');if(!a||a.querySelector('.disclaimer101'))return;var d=document.createElement('p');d.className='small disclaimer101';d.textContent=NOTE;a.appendChild(d);}catch(e){}}
['goParents','goDeepParents'].forEach(function(n){if(typeof root[n]==='function'){var pv=root[n];root[n]=function(){var r=pv.apply(this,arguments);note();return r;};}});
})(window);
