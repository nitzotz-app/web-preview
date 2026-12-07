(function(){
'use strict';
var HEAVY_KIDS=['חשבון בצורות','הבנת הנקרא','דפוסים'];
var curTopic='';
var css=document.createElement('style');
css.textContent=
'body.fit111 #app{padding-bottom:16px!important}'+
'body.fit111.fit111-dock #local-avatar-space-current{display:none!important}'+
'body.fit111 #app .qcard,body.fit111 #app .card{margin-top:8px!important;margin-bottom:8px!important}'+
'body.fit111 #app table td,body.fit111 #app table th{padding-top:2px!important;padding-bottom:2px!important;font-size:15px}'+
'body.fit111 #app .fit111-first{font-size:15px}'+
'.fit111-hint{display:block;margin:6px 0 0 auto!important;min-height:44px!important;min-width:44px!important;padding:0 14px!important;font-size:14px!important;width:auto!important}'+
'#fit111-cue{position:fixed;left:0;right:0;bottom:0;height:34px;pointer-events:none;background:linear-gradient(transparent,rgba(10,12,40,.9));display:none;align-items:flex-end;justify-content:center;color:#fff;font-size:16px;padding-bottom:2px;z-index:50}';
document.head.appendChild(css);
var cue=document.createElement('div');cue.id='fit111-cue';cue.setAttribute('aria-hidden','true');cue.textContent='▼';
document.body.appendChild(cue);
function findBtn(){return Array.prototype.slice.call(document.querySelectorAll('#app button')).filter(function(b){return b.textContent.indexOf('בדיקת התשובה')>=0})[0]||null}
function lastBottom(){var b=findBtn();if(b)return b.getBoundingClientRect().bottom;var o=document.querySelectorAll('#opts button');var m=0;for(var i=0;i<o.length;i++){m=Math.max(m,o[i].getBoundingClientRect().bottom)}return m}
function smallest(t){var all=Array.prototype.slice.call(document.querySelectorAll('#app *')).filter(function(e){return e.textContent.indexOf(t)>=0&&!e.querySelector('input,button')});all.sort(function(a,b){return a.textContent.length-b.textContent.length});return all[0]}
function onQuestion(){return !!document.querySelector('#app .qcard')&&!!document.getElementById('fb')&&!!document.getElementById('opts')}
function fit(){
 try{
  var b=document.body;
  var track=(typeof S!=='undefined'&&S&&S.track)||'';
  var on=onQuestion()&&!(typeof S!=='undefined'&&S&&S.examId);
  var fb=document.getElementById('fb');
  var answered=!!(fb&&fb.textContent.trim());
  var heavy=track==='older'||track==='kids';
  var active=on&&heavy&&!answered;
  b.classList.toggle('fit111',active);
  b.classList.toggle('fit111-dock',active&&track==='kids');
  if(!active){cue.style.display='none';return}
  var qcs=document.querySelectorAll('#app .qcard');
  if(qcs.length&&!qcs[0].classList.contains('fit111-first'))qcs[0].classList.add('fit111-first');
  var hb=document.querySelector('#app .hintbtn');var qc=qcs[qcs.length-1];
  if(hb&&qc&&hb.parentElement!==qc){var w=hb.parentElement;qc.appendChild(hb);hb.classList.add('fit111-hint');if(w&&w!==qc&&!w.textContent.trim())w.style.display='none'}
  var inp=document.getElementById('response12number');
  if(inp&&!inp.dataset.fit111){
   inp.dataset.fit111='1';inp.placeholder='שלם, שלילי או שבר';inp.setAttribute('enterkeyhint','done');
   inp.addEventListener('focus',function(){setTimeout(function(){var bt=findBtn();if(bt)bt.scrollIntoView({block:'center'})},300)});
  }
  var note=smallest('אפשר לכתוב מספר שלילי');if(note&&inp)note.style.display='none';
  var keep=smallest('יש לשמור את התשובה');if(keep&&keep.textContent.trim()!=='התשובה נשמרת בלחיצה על בדיקה'){keep.textContent='התשובה נשמרת בלחיצה על בדיקה';keep.style.fontSize='13px'}
  cue.style.display=lastBottom()>window.innerHeight+1?'flex':'none';
 }catch(e){}
}
var t=null;function later(){if(t)return;t=setTimeout(function(){t=null;fit()},40)}
try{
 var prev=window.showQuestion;
 if(typeof prev==='function'){window.showQuestion=function(q){curTopic=(q&&q.topic)||'';var r=prev.apply(this,arguments);later();setTimeout(fit,300);return r}}
}catch(e){}
try{new MutationObserver(later).observe(document.getElementById('app'),{childList:true,subtree:true,characterData:true})}catch(e){}
window.addEventListener('resize',later);window.addEventListener('scroll',later,{passive:true});
})();
;(function(){
'use strict';
/* vc113: numbers, fractions, negatives and equations inside explanation text keep left-to-right order in Hebrew sentences. Display only; strings unchanged. */
var NUM='-?\\d[\\d.,]*%?';
var RE=new RegExp('(?<![\\p{L}\\d])-?\\d[\\d.,]*%?(?:\\s?[×÷+\\-−=<>≤≥/:*]\\s?-?\\d[\\d.,]*%?)+|(?<![\\p{L}\\d])-\\d[\\d.,]*%?|\\d+[.,]\\d+%?|\\d+%|[a-zA-Z]\\s?=\\s?-?\\d[\\d.,]*','gu');
var busy=false;
function wrapNode(tn){
 var s=tn.nodeValue;if(!s||!/\d/.test(s))return;
 RE.lastIndex=0;var m,last=0,frag=null;
 while((m=RE.exec(s))){
  var t=m[0].replace(/[\s]+$/,'');if(!t)continue;
  if(!frag)frag=document.createDocumentFragment();
  if(m.index>last)frag.appendChild(document.createTextNode(s.slice(last,m.index)));
  var b=document.createElement('bdi');b.setAttribute('dir','ltr');b.setAttribute('data-nd','1');b.textContent=m[0];frag.appendChild(b);
  last=m.index+m[0].length;
 }
 if(!frag)return;
 if(last<s.length)frag.appendChild(document.createTextNode(s.slice(last)));
 tn.parentNode.replaceChild(frag,tn);
}
function mergeAdj(root){
 var OP=/^\s*[×÷+\-−=<>≤≥\/:*]\s*$/;
 var bs=root.querySelectorAll('bdi[dir="ltr"]');
 for(var i=0;i<bs.length;i++){
  var a=bs[i];if(!a.parentNode||a.parentNode.closest('bdi[dir="ltr"]'))continue;
  var guard=0;
  while(guard++<12){
   var t=a.nextSibling,n=t&&t.nextSibling;
   if(!t||t.nodeType!==3||!OP.test(t.nodeValue)||!n||n.nodeType!==1||n.tagName!=='BDI'||n.getAttribute('dir')!=='ltr')break;
   var m=document.createElement('bdi');m.setAttribute('dir','ltr');m.setAttribute('data-nd','1');m.style.whiteSpace='nowrap';
   a.parentNode.insertBefore(m,a);m.appendChild(a);m.appendChild(t);m.appendChild(n);a=m;
  }
 }
}
function run(){
 if(busy)return;busy=true;
 try{
  var roots=document.querySelectorAll('#app .explain, #app details.vc109-more, #fb');
  for(var i=0;i<roots.length;i++){
   mergeAdj(roots[i]);
   var w=document.createTreeWalker(roots[i],NodeFilter.SHOW_TEXT,null),list=[],n;
   while((n=w.nextNode())){var p=n.parentNode;if(!p||p.closest('bdi[dir="ltr"],script,style,input,textarea,button,summary'))continue;list.push(n)}
   for(var j=0;j<list.length;j++)wrapNode(list[j]);
  }
 }catch(e){}
 busy=false;
}
var tm=null;
function later(){if(tm)return;tm=setTimeout(function(){tm=null;run()},30)}
try{new MutationObserver(later).observe(document.getElementById('app'),{childList:true,subtree:true})}catch(e){}
try{var fb=document.getElementById('fb');if(fb)new MutationObserver(later).observe(fb,{childList:true,subtree:true})}catch(e){}
})();
;(function(){try{var s=document.createElement('style');s.textContent='#app .statline{flex-wrap:wrap;justify-content:center;text-align:center}';document.head.appendChild(s)}catch(e){}})();
