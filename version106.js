/* vc106: tiny build line at the bottom of the settings screen. BUILD must equal the manifest versionCode/versionName (checked at build time). */
(function(root){'use strict';
var BUILD={code:113,name:'1.0-T1'};root.GAON_BUILD104=BUILD;
function add(){try{var a=document.getElementById('app');if(!a)return;var tb=a.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='הגדרות האפליקציה')return;var p=a.querySelector(':scope > .vc105-ver');if(p&&a.lastElementChild===p)return;if(!p){p=document.createElement('p');p.className='small vc105-ver';p.style.cssText='text-align:center;opacity:.6;font-size:12px;margin:14px 0 4px';p.appendChild(document.createTextNode('גרסה '));var b=document.createElement('bdi');b.dir='ltr';b.textContent=BUILD.code+' ('+BUILD.name+')';p.appendChild(b);}a.appendChild(p);}catch(e){}}
var g=root.goSettings28;if(typeof g==='function')root.goSettings28=function(){var r=g.apply(this,arguments);add();setTimeout(add,0);setTimeout(add,300);return r;};
function watch(){var a=document.getElementById('app');if(!a||a.__vc104w)return;a.__vc104w=true;new MutationObserver(function(){add();}).observe(a,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch,{once:true});else watch();
})(window);
