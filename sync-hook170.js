/* Round-summary hook for the signed-in child page only. Hands 7 checked numbers/strings to native,
   which owns identity, consent, queue, token and network. No token, id or URL exists in this file. */
(function(root){'use strict';
if(!root.GAON_CHILD82||typeof root.prompt!=='function')return;
var SLUG={kids:{'סדרות':'series','דפוסים':'patterns','חשבון':'arithmetic-problems','מילים':'words','הבנת הנקרא':'reading'},older:{'אנלוגיות':'analogies','סדרות':'series','בעיות כמותיות':'quantitative','לוגיקה':'logic','השלמת משפטים':'sentence-completion'}};
function slug(track,topic,examId){if(examId)return 'other';if(topic==='חזרה על טעויות')return 'mistakes-review';var v=(SLUG[track]||{})[topic];return typeof v==='string'?v:'other';}
function GS(){return typeof S!=='undefined'?S:null;}
var PG=String(Date.now())+Math.random().toString(36).slice(2,8);
function fg(s){var f=s.fg170;if(!f||typeof f!=='object'||typeof f.ms!=='number'){f=s.fg170={ms:0,at:Date.now(),pg:PG};}else if(f.pg!==PG){f.pg=PG;f.at=document.hidden?null:Date.now();}return f;}
function elapsed(s){var f=s&&s.fg170;if(!f||typeof f.ms!=='number')return 0;if(f.pg!==PG){f.pg=PG;f.at=document.hidden?null:Date.now();}var ms=f.ms+(typeof f.at==='number'?Math.max(0,Date.now()-f.at):0);return Math.max(0,Math.min(3600000,Math.round(ms)));}
document.addEventListener('visibilitychange',function(){try{var S0=GS(),s=S0&&S0.session;var f=s&&s.fg170;if(!f)return;if(document.hidden){if(typeof f.at==='number'){f.ms+=Math.max(0,Date.now()-f.at);f.at=null;}}else if(f.at==null){f.at=Date.now();}}catch(e){}});
var oldShow=root.showQuestion;
if(typeof oldShow==='function'){root.showQuestion=function(){try{var S1=GS();if(S1&&S1.session)fg(S1.session);}catch(e){}return oldShow.apply(this,arguments);};}
var oldFinish=root.finishRound;
if(typeof oldFinish!=='function')return;
root.finishRound=function(total,isTest){
  var S=GS(),s=S&&S.session,snap=null;
  try{if(s&&!s.rec170&&Number.isInteger(total)&&Number.isInteger(s.right)){snap={track:S.track==='kids'?'kids':'older',topic:S.topic,examId:S.examId,right:s.right,total:total,test:!!isTest||!!S.examId,el:elapsed(s),session:s};}}catch(e){snap=null;}
  var ok=!!(snap&&snap.total>=1&&snap.total<=100&&snap.right>=0&&snap.right<=snap.total);
  if(ok)snap.session.rec170=true; // marked BEFORE the original runs, so its save() stores the flag (no double send after a restore)
  var r;
  try{r=oldFinish.apply(this,arguments);}catch(err){if(ok)snap.session.rec170=false;throw err;}
  try{
    if(ok){
      var score=Math.round(100*snap.right/snap.total);
      root.prompt('gaon-child82',JSON.stringify({op:'summary-current',mode:snap.test?'assessment':'practice',track:snap.track,game:slug(snap.track,snap.topic,snap.examId),score:score,correct:snap.right,total:snap.total,elapsed_ms:snap.el}));
    }
  }catch(e){}
  return r;
};
})(window);
