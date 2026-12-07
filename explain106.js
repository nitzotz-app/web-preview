/* vc106: (1) recorded Hebrew explanation per topic (played through the one sound switch; phone voice stays the fallback);
   (2) read-aloud buttons are hidden on the example screen when there is neither a recording nor a Hebrew phone voice. */
(function(){
 'use strict';
 var prev=window.topicExplain14,prevRead=window.readTopic14,prevStop=window.stopRead14;
 if(typeof prev!=='function')return;
 var CLIPS={'kids:סדרות':'kids-series','kids:דפוסים':'kids-patterns','kids:חשבון':'kids-arithmetic','kids:הבנת הנקרא':'kids-reading','kids:מילים':'kids-words','kids:חשבון בצורות':'kids-shape-arithmetic','kids:קשרים בין מילים':'kids-word-relations','older:אנלוגיות':'older-analogies','older:סדרות':'older-series','older:בעיות כמותיות':'older-quant','older:לוגיקה':'older-logic','older:השלמת משפטים':'older-sentences','older:חשיבה צורנית':'older-shapes'};
 var audio=null,curTopic=null;
 function isAr(){try{return S.settings28&&S.settings28.language==='ar';}catch(e){return false;}}
 function clipFor(topic){try{return CLIPS[S.track+':'+topic]||null;}catch(e){return null;}}
 function stopClip(){if(audio){try{audio.pause();}catch(e){}audio=null;}}
 window.stop106Audio=stopClip;
 function setStatus(t){var s=document.getElementById('readStatus14');if(s){s.hidden=false;s.textContent=t;}}
 function voice(){
  try{
   if(window.speechSynthesis&&window.SpeechSynthesisUtterance){var v=window.speechSynthesis.getVoices();return {known:v.length>0,ok:v.some(function(x){return /^(he|iw)/i.test(x.lang)&&x.localService;})};}
   var n=window.GaonTts;if(n&&typeof n.hasHebrew==='function')return {known:true,ok:!!n.hasHebrew()};
  }catch(e){}
  return {known:true,ok:false};
 }
 function isRead(b){var o=b.getAttribute('onclick')||'';return o.indexOf('readTopic14')>=0||o.indexOf('stopRead14')>=0;}
 function setHidden(h){[].slice.call(document.querySelectorAll('#app button')).forEach(function(b){if(isRead(b))b.hidden=h;});var s=document.getElementById('readStatus14');if(s&&!s.textContent)s.hidden=h;}
 window.readTopic14=function(){
  var f=!isAr()&&clipFor(curTopic);
  if(!f)return prevRead.apply(this,arguments);
  if(typeof window.soundOn105==='function'&&!window.soundOn105()){setStatus('הקול כבוי. אפשר להפעיל בהגדרות.');return;}
  try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}
  try{if(window.GaonTts)window.GaonTts.stop();}catch(e){}
  try{window.revealTopic14();}catch(e){}
  stopClip();
  var args=arguments,self=this;
  var fallback=function(){/* the recording failed: use the phone voice, or the text */try{prevRead.apply(self,args);}catch(e){setStatus('ההקראה לא הצליחה. ההסבר זמין בטקסט.');}};
  try{
   var a=audio=new Audio('audio106/'+f+'.mp3');
   try{a.volume=window.appVolume28?window.appVolume28():1;}catch(e){}
   a.onended=function(){if(audio!==a)return;audio=null;setStatus('ההקראה הסתיימה.');};
   a.onerror=function(){if(audio!==a)return;audio=null;fallback();};
   var p=a.play();if(p&&p.catch)p.catch(function(err){if(audio!==a)return;if(err&&err.name==='AbortError')return;audio=null;fallback();});
   setStatus('מושמעת הקראה מוקלטת. אפשר לעצור בכל רגע.');
  }catch(e){audio=null;fallback();}
 };
 window.stopRead14=function(){stopClip();if(typeof prevStop==='function')return prevStop.apply(this,arguments);};
 /* switching the sound off, or leaving the screen, stops the clip */
 var ss=window.setSound105;if(typeof ss==='function')window.setSound105=function(v){var r=ss.apply(this,arguments);if(!v)stopClip();return r;};
 var lv=window.leaveExplain14;if(typeof lv==='function')window.leaveExplain14=function(){stopClip();return lv.apply(this,arguments);};
 window.topicExplain14=function(topic){
  stopClip();curTopic=topic;
  var r=prev.apply(this,arguments);
  if(isAr())return r;
  if(clipFor(topic)){setHidden(false);return r;}
  var v=voice();
  if(v.known){if(!v.ok)setHidden(true);return r;}
  setHidden(true);
  setTimeout(function(){var w=voice();if(w.ok&&document.getElementById('readStatus14'))setHidden(false);},1000);
  return r;
 };
 /* any other screen: stop */
 var gh=window.goHome;if(typeof gh==='function')window.goHome=function(){stopClip();return gh.apply(this,arguments);};
 var gp=window.goPlanet;if(typeof gp==='function')window.goPlanet=function(){stopClip();return gp.apply(this,arguments);};
 /* every screen change (bottom bar included) and going to the background stop the clip */
 var vw=window.view;if(typeof vw==='function'&&!vw.__e106){var nv=function(){stopClip();return vw.apply(this,arguments);};nv.__e106=1;window.view=nv;}
 document.addEventListener('visibilitychange',function(){if(document.hidden)stopClip();});
 window.addEventListener('pagehide',stopClip);
})();
