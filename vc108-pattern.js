/* vc108: answer feedback + next / back buttons on the "מגלים דגם" example screen (local version only). */
(function(root){'use strict';
var orig=root.patternAnswer14;if(typeof orig!=='function')return;
var st=document.createElement('style');st.textContent='.vc108-ok{background:#2f9e44!important;color:#fff!important;border-color:#2f9e44!important}.vc108-no{background:#e03131!important;color:#fff!important;border-color:#e03131!important}.vc108-ic{display:flex!important;flex-direction:row!important;gap:12px;margin:10px 0 4px}.vc108-ic button{flex:1;min-height:84px;display:flex;align-items:center;justify-content:center;position:relative;border-radius:16px}.vc108-ic svg{width:46px;height:46px}.vc108-ic .vc108-mk{position:absolute;top:4px;left:8px;font-size:26px;font-weight:900;line-height:1;color:#fff}.vc108-ic .vc108-ok svg *,.vc108-ic .vc108-no svg *{fill:#fff}.vc108-pbtns{display:flex;flex-direction:column;gap:8px;margin-top:12px}';document.head.appendChild(st);
root.patternAnswer14=function(ok){
 var ev=root.event,btn=(ev&&ev.target&&ev.target.closest&&ev.target.closest('button'))||document.activeElement;
 orig.apply(this,arguments);
 var fb=document.getElementById('patternFeedback14');if(!fb)return;var card=fb.parentNode;
 card.querySelectorAll('button.btn.secondary').forEach(function(b){
  var good=/patternAnswer14\(true\)/.test(b.getAttribute('onclick')||'');
  if(b.closest('.vc108-pbtns'))return;
  b.disabled=true;var mk=function(c){var s=document.createElement('span');s.className='vc108-mk';s.setAttribute('aria-hidden','true');s.textContent=c;b.appendChild(s);};
  if(good){b.classList.add('vc108-ok');mk('\u2713');}else if(b===btn){b.classList.add('vc108-no');mk('\u2717');}});
 if(card.getAttribute('data-vc108-short')==='1')fb.textContent=ok?'מצאת את היחידה החוזרת.':'ננסה להקיף שלוש צורות בכל פעם.';
 if(!card.querySelector('.vc108-pbtns')){card.insertAdjacentHTML('beforeend','<div class="vc108-pbtns"><button class="btn primary" onclick="vc108PatternNext()">'+(vc108Open()?'להמשיך את התרגול הפתוח':'הבא')+'</button><button class="btn secondary" onclick="goGames()">חזרה למשחקים</button></div>');}
};
var CIR='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#e03131"/></svg>',SQR='<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="4" fill="#1971c2"/></svg>';
var PAT='\u25cf \u25cf \u25a0 \u25cf \u25cf \u25a0 \u25cf ?';
function swap(){var fb=document.getElementById('patternFeedback14');if(!fb)return;var card=fb.parentNode;if(card.getAttribute('data-vc108'))return;
 card.setAttribute('data-vc108','1');
 var bs=card.querySelectorAll(':scope > button.btn.secondary');if(bs.length!==2)return;
 var pe=card.querySelector('.pattern14');var known=!!pe&&pe.textContent.replace(/\s+/g,' ').trim()===PAT;
 var m=[];for(var i=0;i<2;i++){var tx=bs[i].textContent;m.push(tx.indexOf('עיגול')>=0?CIR:tx.indexOf('ריבוע')>=0?SQR:null);}
 if(!m[0]||!m[1]||m[0]===m[1])return;
 card.setAttribute('data-vc108-short',known?'1':'');
 var w=document.createElement('div');w.className='vc108-ic';bs[0].parentNode.insertBefore(w,bs[0]);
 for(var j=0;j<2;j++){var lab=bs[j].textContent.indexOf('עיגול')>=0?'עיגול':'ריבוע';bs[j].innerHTML=m[j];bs[j].setAttribute('aria-label',lab);w.appendChild(bs[j]);}}
var yp=root.youngPattern14;if(typeof yp==='function')root.youngPattern14=function(){var r=yp.apply(this,arguments);swap();return r;};
try{new MutationObserver(swap).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});}catch(e){}
setInterval(swap,300);
function vc108Open(){return !!(S.session&&S.session.qs&&!S.session.round108&&(S.session.idx||0)<S.session.qs.length);}
root.vc108Round=function(){
 if(typeof bank!=='function'||typeof showQuestion!=='function'||typeof shuffleCopy!=='function')return root.goGames();
 var open=S.session&&S.session.qs&&!S.session.round108&&(S.session.idx||0)<S.session.qs.length;
 if(open&&typeof root.resumePractice14==='function')return root.resumePractice14();
 if(open)return root.goGames();
 var all=bank('kids','דפוסים').filter(function(q){return q&&q.pool!=='assessment';});
 var easy=all.filter(function(q){return q.level<=2;});if(easy.length>=10)all=easy;
 var qs=shuffleCopy(all).slice(0,5);if(qs.length<5)return root.goGames();
 S.topic='דפוסים';S.examId=null;S.session={qs:qs.map(function(q){return q.id;}),idx:0,right:0,round108:true,runId:(typeof runID==='function'?runID():String(Date.now()))};save();
 showQuestion(qs[0],0,qs.length,false);
};
/* round questions do not count toward level unlocks (owner decision pending): undo the attempt that answer() records */
var ans=root.answer;
if(typeof ans==='function')root.answer=function(i,idx){var ss=S.session,id=ss&&ss.round108&&ss.qs&&ss.qs[idx],q=id&&typeof BANK!=='undefined'?BANK.find(function(x){return x.id===id;}):null,key=q?q.track+':'+q.topic+':'+(q.level||1):null,had=!!(key&&S.levelAttempts&&S.levelAttempts[key]&&S.levelAttempts[key].indexOf(id)>=0);
 var r=ans.apply(this,arguments);
 try{if(key&&!had&&S.levelAttempts&&S.levelAttempts[key]){var k=S.levelAttempts[key].indexOf(id);if(k>=0){S.levelAttempts[key].splice(k,1);save();}}}catch(e){}
 return r;};
root.vc108PatternNext=function(){if(typeof root.vc108Round==='function')root.vc108Round();else root.goGames();};
})(window);
