/* vc100: read-aloud through the Android text-to-speech bridge when the WebView has no speechSynthesis. Hebrew only; every other case goes to the existing function unchanged. */
(function(){
 'use strict';
 var prev=window.readTopic14;
 if(typeof prev!=='function')return;
 function textOf(){
  var parts=[].slice.call(document.querySelectorAll('.card>b')).map(function(x){
   var pr=x.querySelectorAll('.anapair');
   return pr.length?[].slice.call(pr).map(function(y){return y.textContent;}).join('. '):x.textContent;
  });
  var t=document.getElementById('topicTeaching14');
  return parts.join('. ')+'. '+(t?t.textContent:'');
 }
 window.readTopic14=function(){
  var status=document.getElementById('readStatus14'),ar=false;
  try{ar=S.settings28&&S.settings28.language==='ar';}catch(e){}
  var nat=window.GaonTts;
  if(!status||ar||!nat||typeof nat.hasHebrew!=='function'||(window.speechSynthesis&&window.SpeechSynthesisUtterance))return prev.apply(this,arguments);
  var ok=false;try{ok=nat.hasHebrew();}catch(e){}
  if(!ok){status.textContent='לא נמצא קול עברי מקומי במכשיר. ההסבר זמין בטקסט.';return;}
  try{window.revealTopic14();}catch(e){}
  var started=false;try{started=nat.speak(textOf());}catch(e){}
  status.textContent=started?'הקראה בקול עברי מקומי. אפשר לעצור בכל רגע.':'ההקראה לא הצליחה. ההסבר זמין בטקסט.';
 };
})();
