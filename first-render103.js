/* vc103 P1. W1: the first render of the start screen runs before the later scripts wrap goWelcome,
 * so the cleanup of welcome101.js and the account-aware menu only applied on re-entry.
 * Re-run goWelcome once after all scripts loaded, only while the start screen is still showing.
 * W3: hide the empty "previous short practice sets" row on the exams screen (same list legacyExams reads). */
(function(root){'use strict';
function startShowing(){try{var h=document.querySelector('#app > .center > h1');return !!h&&h.textContent.trim()==='Nitzotz'&&!document.querySelector('dialog[open],.vc97-modal');}catch(e){return false;}}
function again(){try{if(startShowing()&&typeof root.goWelcome==='function')root.goWelcome();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',again,{once:true});else again();
function legacyEmpty(){try{if(typeof EXAMS==='undefined'||typeof targetExam!=='function'||typeof S!=='object')return false;return EXAMS.filter(function(e){return e.track===S.track&&targetExam(e);}).length===0;}catch(e){return false;}}
function hideLegacy(){try{if(!legacyEmpty())return;document.querySelectorAll('#app button[onclick="legacyExams()"]').forEach(function(b){b.remove();});}catch(e){}}
if(typeof root.goExams==='function'){var prev=root.goExams;root.goExams=function(){var r=prev.apply(this,arguments);hideLegacy();return r;};}
})(window);
