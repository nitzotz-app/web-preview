/* v84: the owner's 00:24-00:26 timer decisions (relayed by main, verified against the
   WhatsApp originals):
   - no silent way out of a timed item; an explicit in-app exit pauses it
   - leaving the app (background / pagehide) pauses every active timed clock until return
   - an explicit exit fails nothing and answers nothing; the item resumes from its
     remaining time
   Mechanism: a paused clock is stored as remaining ms (questionRemaining25 /
   testRemaining25 on the session, remaining25 on the assessment); a deadline exists only
   while the clock is actually running. The exit texts below are the owner-approved
   byte-exact strings (00:26). */
(function(){
 'use strict';
 const PRACTICE_EXIT_TEXT='עצרת את התרגול. השאלה לא נספרה, ותוכל להמשיך ממנה כשתחזור.';
 const TEST_EXIT_TEXT='עצרת את המבחן. הוא לא נספר, ותוכל להמשיך ממנו כשתחזור.';
 // pauseTimed25 converts every RUNNING clock to its remaining time and reports what it
 // paused. resumeTimed25(which) restores ONLY the named clocks; each remaining field lives
 // on the item it belongs to, so a restore is always bound to that item.
 window.pauseTimed25=function(){
  const now=Date.now();const rec={question:false,test:false,assessment:false};let changed=false;const s=S.session;
  if(s){
   if(Number.isFinite(s.questionDeadline)){s.questionRemaining25=Math.max(0,s.questionDeadline-now);delete s.questionDeadline;rec.question=true;changed=true;}
   if(Number.isFinite(s.testDeadline)){s.testRemaining25=Math.max(0,s.testDeadline-now);delete s.testDeadline;rec.test=true;changed=true;}
  }
  const a=S.assessment;
  if(a&&!a.done&&a.timed&&Number.isFinite(a.deadline)){a.remaining25=Math.max(0,a.deadline-now);delete a.deadline;rec.assessment=true;changed=true;}
  if(changed)save();
  return rec;
 };
 window.resumeTimed25=function(which){
  if(!which)return;
  const now=Date.now();let changed=false;const s=S.session;
  if(s){
   if(which.question&&!Number.isFinite(s.questionDeadline)&&Number.isFinite(s.questionRemaining25)){s.questionDeadline=now+s.questionRemaining25;delete s.questionRemaining25;changed=true;}
   if(which.test&&!Number.isFinite(s.testDeadline)&&Number.isFinite(s.testRemaining25)){s.testDeadline=now+s.testRemaining25;delete s.testRemaining25;changed=true;}
  }
  const a=S.assessment;
  if(which.assessment&&a&&!a.done&&a.timed&&!Number.isFinite(a.deadline)&&Number.isFinite(a.remaining25)){a.deadline=now+a.remaining25;delete a.remaining25;changed=true;}
  if(changed)save();
 };
 function currentIsTest(){const s=S.session;return !!(s&&(Number.isFinite(s.testDeadline)||Number.isFinite(s.testRemaining25)));}
 window.timedExitScreen25=function(paused){
  // The wording matches the item that was actually interrupted (v85), not whatever else
  // happens to be paused: an interrupted assessment or star round is a test, an
  // interrupted timed question is practice.
  const isTest=(!!(paused&&(paused.assessment||paused.test)))||currentIsTest();
  // Approved byte-exact texts (00:26); button labels reuse existing app strings.
  view('<div style="padding-top:40px"><div class="card center"><b>'+(isTest?TEST_EXIT_TEXT:PRACTICE_EXIT_TEXT)+'</b></div>'+
   '<button class="btn primary" onclick="resumeTimedItem25()">'+(isTest?'חזרה למבחן':'חזרה לתרגול')+'</button>'+
   '<button class="btn secondary" onclick="goHome()">למסך הראשי</button></div>');
 };
 window.resumeTimedItem25=function(){
  const a=S.assessment;
  if(a&&!a.done){resumeAssessment();return;}
  const ss=S.session;const q=ss&&BANK.find(b=>b.id===(ss.qs||[])[ss.idx]);
  if(!q){goHome();return;}
  showQuestion(q,ss.idx,ss.qs.length,currentIsTest());
 };
 // Explicit in-app exits: going home or to the welcome screen while a timed clock runs
 // pauses it and shows the approved paused wording. Once paused, timedLock25() is false,
 // so navigation away from the paused screen itself passes straight through.
 const oldHome=window.goHome;
 window.goHome=function(){if(window.timedLock25&&timedLock25()){timedExitScreen25(pauseTimed25());return;}return oldHome.apply(this,arguments);};
 const oldWelcome=window.goWelcome;
 window.goWelcome=function(){if(window.timedLock25&&timedLock25()){timedExitScreen25(pauseTimed25());return;}return oldWelcome.apply(this,arguments);};
 // A background pause is transient: remember what was actually playing when hidden and
 // resume exactly that on return. An explicit exit (the goHome/goWelcome wrappers or
 // assessmentExit) is NOT a background pause: it resumes only through the item's own
 // entry point (showQuestion for session clocks, resumeAssessment/startSection/render for
 // the assessment clock). After a process kill bgPaused is empty, so a relaunch also
 // resumes only through those entry points.
 let bgPaused=null;
 function onHidden(){const rec=pauseTimed25();if(rec.question||rec.test||rec.assessment)bgPaused=rec;}
 function onVisible(){if(bgPaused){resumeTimed25(bgPaused);bgPaused=null;}}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')onHidden();else onVisible();});
 window.addEventListener('pagehide',()=>onHidden());
 window.addEventListener('pageshow',()=>onVisible());
 window.timedPause25QA={version:1,PRACTICE_EXIT_TEXT:PRACTICE_EXIT_TEXT,TEST_EXIT_TEXT:TEST_EXIT_TEXT};
})();
