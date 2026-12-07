/* vc104 V4: start screen, track icons on the left edge of each button, text centred. CSS only, applied after goWelcome renders. */
(function(root){'use strict';
var st=document.createElement('style');st.textContent='.vc104-startbtn{position:relative;text-align:center;min-height:72px!important;display:flex;align-items:center;justify-content:center;padding-left:58px;padding-right:58px}.vc104-startbtn .btnicon{position:absolute;left:10px;top:50%;transform:translateY(-50%);margin:0}';document.head.appendChild(st);
function mark(){try{var h=document.querySelector('#app > .center > h1');if(!h||h.textContent.trim()!=='Nitzotz')return;document.querySelectorAll('#app .card .btn.primary').forEach(function(b){if(b.querySelector('.btnicon'))b.classList.add('vc104-startbtn');});}catch(e){}}
var p=root.goWelcome;if(typeof p==='function')root.goWelcome=function(){var r=p.apply(this,arguments);mark();return r;};
})(window);
