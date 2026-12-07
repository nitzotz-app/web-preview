/* vc107 data layer. Local only. Adds summaries (S.daily), stage completion, diamonds (kids), exam log, record and round counters.
   Raw answer events are never trimmed or deleted. Counting rule (one rule for stats and medals): events from gaonEvents96() (voided questions excluded);
   a "right" is ok, a "wrong" is not ok and not skipped, "skipped" is counted apart. */
(function(root){'use strict';
var DAYMS=86400000;
var VOID=function(q){try{return root.GAON_VOIDED96&&root.GAON_VOIDED96.has(q);}catch(e){return false;}};
function p2(n){return n<10?'0'+n:''+n;}
function dkey(at){var d=new Date(at);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function rec(k){if(!S[k]||typeof S[k]!=='object'||Array.isArray(S[k]))S[k]={};return S[k];}
var D=root.D107={};
D.THRESH={answers:[25,100,500],exams:[1,5,15],records:[1,3,10],points:[1000,5000,20000],days:[3,10,30],topics:null,fixes:[5,25,100],rounds:[5,25,100],diamonds:[1,5,15]};
D.topicsT=function(tr){return tr==='kids'?[1,3,7]:[1,3,6];};
var idx=null;function BANKIDX(){if(!idx){idx={};try{BANK.forEach(function(b){idx[b.id]=b;});}catch(e){}}return idx;}
/* ---- summaries and derived caches (incremental; recomputed from raw events if they disagree) ---- */
D.sync=function(){
  try{
    var E=(S.learning&&S.learning.events)||[];var n=E.length,last=n?E[n-1].id:'';
    if(S.dailyN107===n&&S.dailyLast107===last)return;
    var ok=typeof S.dailyN107==='number'&&S.dailyN107<=n&&(S.dailyN107===0||(E[S.dailyN107-1]&&E[S.dailyN107-1].id===S.dailyLast107));
    if(!ok){S.daily={};S.dailyN107=0;S.fixedQ107={};S.wrong107={};}
    var day=rec('daily'),fx=rec('fixedQ107'),wr=rec('wrong107');
    for(var i=S.dailyN107||0;i<n;i++){var e=E[i];if(!e||VOID(e.q))continue;
      var k=dkey(e.at)+'|'+e.track+'|'+e.topic;var a=day[k]||(day[k]=[0,0,0]);
      if(e.ok)a[0]++;else if(e.skipped)a[2]++;else a[1]++;
      var qk=e.track+'|'+e.q;
      if(e.ok&&e.followup17&&wr[qk])fx[qk]=1;
      if(!e.ok&&!e.skipped)wr[qk]=1;
    }
    S.dailyN107=n;S.dailyLast107=last;
  }catch(err){}
};
/* ---- stage completion and diamonds ---- */
D.diamondTotal=function(){D.sync();var s=Object.keys(rec('diamondStages')).filter(function(k){return k.indexOf('kids|')===0;}).length,m=Object.keys(rec('diamondMedals')).length;return s+m;};
D.diamondSpent=function(){var t=0,sp=rec('diamondSpend');Object.keys(sp).forEach(function(k){t+=Number(sp[k])||0;});return t;};
D.diamonds=function(){return Math.max(0,D.diamondTotal()-D.diamondSpent());};
D.stageDoneCount=function(tr,topic){var c=0,sd=rec('stageDone');[1,2,3].forEach(function(l){if(sd[tr+'|'+topic+'|'+l])c++;});return c;};
D.topicsDone=function(tr){var sd=rec('stageDone'),t={},c=0;Object.keys(sd).forEach(function(k){var p=k.split('|');if(p[0]===tr)t[p[1]]=1;});Object.keys(t).forEach(function(tp){if(D.stageDoneCount(tr,tp)>=3)c++;});return c;};
function markStage(tr,topic,lvl){var k=tr+'|'+topic+'|'+lvl,sd=rec('stageDone'),fresh=!sd[k];sd[k]=true;if(tr==='kids'){var ds=rec('diamondStages');if(!ds[k]){ds[k]=true;return 'new';}return 'have';}return fresh?'new':'have';}
D.retro=function(){
  if(S.retro107Done)return;
  try{
    D.sync();
    var E=(S.learning&&S.learning.events)||[],runs={},B=BANKIDX();
    E.forEach(function(e){if(e.mode==='stage'||e.instrument==='practice'&&false){}});
    E.forEach(function(e){if(!e.run)return;if(e.mode!=='stage')return;(runs[e.run]=runs[e.run]||[]).push(e);});
    var added=0,before=D.diamondTotal();
    Object.keys(runs).forEach(function(r){var L=runs[r];if(L.length!==6)return;if(L.some(function(e){return VOID(e.q);}))return;
      var lv=null,okc=0,tp=L[0].topic,tr=L[0].track;
      for(var i=0;i<L.length;i++){var b=B[L[i].q];if(!b||b.topic!==tp||L[i].track!==tr)return;if(lv===null)lv=b.level;else if(lv!==b.level)return;if(L[i].ok&&!L[i].skipped)okc++;}
      if(lv&&okc>=5&&markStage(tr,tp,lv)==='new')added++;});
    D.goldSync();
    S.retroMsg107={d:D.diamondTotal()-before,pending:true};if(!E.length)delete S.retroMsg107;
    S.retro107Done=true;try{save();}catch(e){}
  }catch(err){}
};
/* ---- medal axes ---- */
D.exams=function(tr){var l=(S.examLog107||[]).filter(function(x){return x.track===tr;}).length;if(l)return l;var b=S.examBest||{},any=Object.keys(b).some(function(k){return k.indexOf(tr)>=0&&b[k]>0;});return any?1:0;};
D.records=function(tr){var n=(S.recordsBroken107&&S.recordsBroken107[tr])||0;var has=(S.rounds106||[]).some(function(x){return x.t===tr;});return Math.max(n,has?1:0);};
D.rounds=function(tr){var l=(S.rounds106||[]).filter(function(x){return x.t===tr;}).length;return Math.max(l,(S.roundsN107&&S.roundsN107[tr])||0);};
D.days=function(tr){D.sync();var d={};Object.keys(rec('daily')).forEach(function(k){var p=k.split('|');if(p[1]===tr){var a=S.daily[k];if(a[0]+a[1]>0)d[p[0]]=1;}});return Object.keys(d).length;};
D.answers=function(tr){D.sync();var t=0;Object.keys(rec('daily')).forEach(function(k){if(k.split('|')[1]===tr){var a=S.daily[k];t+=a[0]+a[1];}});return t;};
D.fixes=function(tr){D.sync();return Object.keys(rec('fixedQ107')).filter(function(k){return k.indexOf(tr+'|')===0;}).length;};
D.points=function(tr){try{return PlayRewards.totals(tr).points;}catch(e){return 0;}};
D.values=function(tr){var v={answers:D.answers(tr),exams:D.exams(tr),records:D.records(tr),points:D.points(tr),days:D.days(tr),topics:D.topicsDone(tr),fixes:D.fixes(tr),rounds:D.rounds(tr)};if(tr==='kids')v.diamonds=D.diamondTotal();return v;};
D.axes=function(tr){var ax=['answers','exams','records','points','days','topics','fixes','rounds'];if(tr==='kids')ax.push('diamonds');return ax;};
D.thr=function(ax,tr){return ax==='topics'?D.topicsT(tr):D.THRESH[ax];};
D.goldSync=function(){if(S.track!=='kids'&&true){}var v=D.values('kids'),dm=rec('diamondMedals'),ch=false;['answers','exams','records','points','days','topics','fixes','rounds'].forEach(function(ax){var t=D.thr(ax,'kids');if(v[ax]>=t[2]&&!dm[ax]){dm[ax]=true;ch=true;}});return ch;};
D.medalCount=function(tr){var v=D.values(tr),c=0;D.axes(tr).forEach(function(ax){D.thr(ax,tr).forEach(function(t){if(v[ax]>=t)c++;});});return c;};
/* ---- hooks ---- */
var oldFinish=null;
function hookFinish(){
  if(typeof root.finishRound!=='function'||root.finishRound.__vc107)return;oldFinish=root.finishRound;
  var f=function(total,isTest){
    var ss=S.session?JSON.parse(JSON.stringify(S.session)):null,examId=S.examId,tr=S.track,topic=S.topic;
    var r=oldFinish.apply(this,arguments);
    try{
      D.award=null;
      if(ss&&!isTest&&!examId&&ss.stage&&!ss.timed&&!ss.followup17&&ss.qs&&ss.qs.length===6){
        D.sync();
        var okc=Number(ss.right)||0,k=tr+'|'+topic+'|'+ss.stage;
        if(okc>=5){var res=markStage(tr,topic,ss.stage);D.award={res:res,near:false,right:okc,kids:tr==='kids'};}
        else if(okc===4){D.award={res:'near',near:true,right:okc,kids:tr==='kids'};}
        else D.award={res:'none',right:okc,kids:tr==='kids'};
      }
      if(examId&&ss){var L=rec0('examLog107');L.push({at:Date.now(),track:tr,id:examId,right:Number(ss.right)||0,total:total,dur:ss.t0?Math.round((Date.now()-ss.t0)/1000):null});}
      if(tr==='kids'){D.goldSync();}
      try{save();}catch(e){}
      D.decorate();
    }catch(err){}
    return r;
  };
  f.__vc107=true;root.finishRound=f;
}
function rec0(k){if(!Array.isArray(S[k]))S[k]=[];return S[k];}
D.decorate=function(){
  try{var a=document.getElementById('app');if(!a||!D.award||a.querySelector('.vc107-award'))return;var A=D.award,t='';
    if(!A.kids)return;
    if(A.res==='new')t='יהלום חדש! 5 מתוך 6 בשלב הזה';else if(A.res==='have')t='את היהלום של השלב הזה כבר אספנו';else if(A.res==='near')t='כמעט! עוד נכונה אחת ליהלום';else t='5 נכונות מתוך 6 מקבלות יהלום';
    var box=document.createElement('div');box.className='card center vc107-award';box.innerHTML='<b>'+(A.res==='new'?'<svg width="22" height="22" viewBox="0 0 24 24" style="vertical-align:-4px"><path d="M6 3h12l4 6-10 13L2 9z" fill="#6EC6FF" stroke="#1F6FD1"/></svg> ':'')+t+'</b>';
    var c=a.querySelector('.card');if(c)c.insertAdjacentElement('afterend',box);else a.appendChild(box);}catch(e){}
};
function hookLog(){
  if(typeof root.log106!=='function'||root.log106.__vc107)return;var old=root.log106;
  var f=function(game,score,right,at,track){
    try{var tr=track||S.track,prev=(S.rounds106||[]).filter(function(x){return x.g===game&&x.t===tr;}).map(function(x){return x.s;});
      var legacy=[];if(game==='math'){legacy=((S.mathScores&&S.mathScores[tr==='kids'?'kids':'older'])||[]).map(function(x){return x.score;});}else{legacy=((S.starScores&&S.starScores[tr])||[]).filter(function(x){return x.rules==='stars10-v1';}).map(function(x){return x.score;});}
      var all=prev.concat(legacy).filter(Number.isFinite);
      if(Number.isFinite(score)){rec('roundsN107');S.roundsN107[tr]=(S.roundsN107[tr]||0)+1;if(all.length&&score>Math.max.apply(null,all)){rec('recordsBroken107');S.recordsBroken107[tr]=(S.recordsBroken107[tr]||0)+1;}}
    }catch(e){}
    return old.apply(this,arguments);
  };
  f.__vc107=true;root.log106=f;
}
D.hook=function(){hookFinish();hookLog();};
/* shop: spend diamonds */
D.spendDiamonds=function(id,price){if(D.diamonds()<price)return false;var sp=rec('diamondSpend');sp[id]=price;try{save();}catch(e){}return true;};
root.vc107ready=true;
function boot(){D.hook();D.sync();D.retro();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,50);});else setTimeout(boot,50);
/* a late-loading module could have wrapped finishRound/log106 after us: re-check on every home render */
var gh=root.goHome;if(typeof gh==='function'&&!gh.__vc107){var g2=function(){D.hook();D.sync();return gh.apply(this,arguments);};g2.__vc107=true;root.goHome=g2;}
})(window);
