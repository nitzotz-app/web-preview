window.GAON_VOIDED96=window.GAON_VOIDED96||Object.freeze(new Set(["x321", "x326", "lv22-0131", "lv22-0188", "lv27-0190", "lv27-0195", "lv27-0197", "lv27-0365", "lv27-0366", "lv27-0372", "lv27-0199", "lv23-1055", "lv23-1069", "lv23-1071", "lv23-1065", "lv23-1076", "lv22-0148", "lv27-0150", "lv27-0193", "lv23-1068", "lv22-0174", "lv23-1063", "lv23-1066", "q167", "lv22-0146", "h0016", "h0024", "lv22-0149", "lv22-0177", "q70", "lv27-0361", "lv27-0378", "lv22-0154", "x322", "x334", "lv27-0367", "lv27-0373", "h0004"]));window.gaonEvents96=window.gaonEvents96||function(){return(S.learning&&S.learning.events||[]).filter(function(e){return!GAON_VOIDED96.has(e.q);});}; /* void-v1: results of replaced/retired analogy IDs are kept but not counted */
// Source-only next revision. Local learning path, assessments, and parent view.
// This module does not use a server, analytics SDK, login or network request.
(function(){
 const OLD={home:window.goHome,track:window.goTrack,answer:window.answer,show:showQuestion,glyph:glyph,seq:seqHTML,finish:finishRound};
 HINTS['קשרים בין מילים']={kids:'נסו לומר במילים מה הקשר בזוג הראשון, ואז חפשו את אותו הקשר בזוג השני.'};
 HINTS['חשבון בצורות']={kids:'בדקו בשורה השלמה מה הקשר בין שני המספרים הראשונים לשלישי. נסו את אותו כלל בשורה החסרה.'};
 HINTS['חשיבה צורנית']={older:'במטריצה בדקו מה משתנה לאורך כל שורה. בסדרת חצים בדקו אם כיוון וגודל הסיבוב נשמרים.'};
 const oldHint=window.showHint;window.showHint=function(){LocalEvidence.usedHint();const q=window.__cur;if(q?.hint){document.getElementById('hint').innerHTML='<div class="hintcard"><b>רמז:</b> '+esc(q.hint)+'</div>';return;}oldHint();};
 const topicExtra=[['kids','קשרים בין מילים','link','מוצאים קשר דומה'],['kids','חשבון בצורות','abacus','מגלים את הכלל בין מספרים'],['older','חשיבה צורנית','pattern','מטריצות וסיבובים']];
 topicExtra.forEach(([track,id,ic,desc])=>{const a=track==='kids'?KIDS_TOPICS:OLDER_TOPICS;if(!a.some(t=>t.id===id))a.push({id,name:id,icon:ic,desc});});
 const topics=()=>S.track==='kids'?KIDS_TOPICS:OLDER_TOPICS;
 const qBy=id=>BANK.find(q=>q.id===id);
 const js=s=>JSON.stringify(s).replace(/"/g,'&quot;');
 const action=(fn,s)=>`${fn}(${js(s)})`;
 const key=t=>S.track+':'+t;
 let testTimer=null;
 function stopTimer(){clearInterval(testTimer);testTimer=null;}
 function halt(){LocalEvidence.pause();stopTimer();clearInterval(window.__qtm);clearInterval(window.__tm);if(typeof mgStop==='function')mgStop();}
 function tracked(q,ok,mode,run,skipped=false,context={}){
  S.learning=S.learning||{since:new Date().toISOString(),events:[]};
  const id=run+':'+q.id;
  if(S.learning.events.some(e=>e.id===id))return;
  if(ok&&!skipped&&mode!=='baseline')PlayRewards.bank(q,true);if(!ok&&!skipped&&['stage','practice','timed-practice'].includes(mode)&&window.mistakeFeedback25)mistakeFeedback25();
  S.learning.events.push({id,q:q.id,track:q.track,topic:q.topic,sub:q.subtopic||'תרגול משולב',ok:!!ok,skipped:!!skipped,mode,run,at:Date.now(),...LocalEvidence.snapshot(q,run),timed:mode==='timed-practice',instrument:mode==='stage'||mode==='practice'||mode==='timed-practice'?'practice':mode,timingUnit:mode==='timed-practice'?'question':'none',...context});save();
  if(window.GAON_SYNTHETIC_MODE22===true)window.dispatchEvent(new CustomEvent('gaon-answer22',{detail:JSON.parse(JSON.stringify(S.learning.events[S.learning.events.length-1]))}));
 }
 function events(track=S.track){return gaonEvents96().filter(e=>e.track===track);}
 function runID(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);}
 // New figures are generated SVG primitives, with explicit colors on both themes.
 glyph=function(token){
  if(/^compound:[0-7]$/.test(token)){const v=Number(token.split(':')[1]);return `<svg viewBox="0 0 44 44" width="44" height="44" role="img" aria-label="חץ ${['מעלה','ימינה','מטה','שמאלה'][Math.floor(v/2)]} ${v%2?'מלא':'ריק'}"><g transform="rotate(${Math.floor(v/2)*90} 22 22)"><path d="M22 5 L37 21 H28 V38 H16 V21 H7 Z" fill="${v%2?'#1465a8':'#fff'}" stroke="#123c62" stroke-width="2"/></g></svg>`;}

  if(typeof CARPET_PATCHES!=='undefined'&&CARPET_PATCHES[token])return carpetPatch(token);
  if(/^tile:\d+$/.test(token)){const mask=Number(token.split(':')[1]);return `<span class="shapeglyph"><svg viewBox="0 0 42 42" width="42" height="42" role="img" aria-label="דגם של תשע משבצות">${Array.from({length:9},(_,i)=>`<rect x="${1+i%3*13.5}" y="${1+Math.floor(i/3)*13.5}" width="12.5" height="12.5" fill="${mask&(1<<i)?'#1465a8':'#fff'}" stroke="#667788" stroke-width="0.7"/>`).join('')}</svg></span>`;} 
  if(/^arrow:\d+$/.test(token)){const a=Number(token.split(':')[1]);return `<span class="shapeglyph"><svg viewBox="0 0 40 40" width="34" height="34"><g transform="rotate(${a} 20 20)"><path d="M20 4L32 17H25V35H15V17H8Z" fill="#1971c2" stroke="#103c69" stroke-width="1.2"/></g></svg></span>`;}
  return OLD.glyph(token);
 };
 function figure(q){
  if(q.diagram12)return '<div class="center source-diagram">'+q.diagram12+'</div>';
  if(q.math)return '<div class="card math-formula" dir="ltr">'+esc(q.math)+'</div>';
  if(q.visual==='carpet')return carpetBoard(q);
  if(q.visual==='equations')return `<div class="equations" aria-label="משוואות לקריאה משמאל לימין">${q.equations.map(row=>`<div class="equationrow">${row.map(t=>/^[a-z]+:[a-z]+$/.test(t)?glyph(t):`<span>${esc(t)}</span>`).join('')}</div>`).join('')}</div>`;
  if(q.visual==='pairs')return `<div class="matrixpairs" aria-label="שלושה זוגות, בכל זוג קוראים משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join('')}</div>`;
  if(q.visual==='matrix')return `<div class="matrix3" aria-label="מטריצת צורות, משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join('')}</div>`;
  if(q.visual==='numbergrid')return `<div class="numbergrid" aria-label="שתי שורות מספרים, משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v}</span>`).join('')}</div>`;
  if(q.visual==='rotation')return `<div class="seqrow">${q.seq.map(v=>`<span class="seqbox shape">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join(FLOW_ARROW)}</div>`;
  return q.visual?seqHTML(q.seq,q.visual):'';
 }
 showQuestion=function(q,idx,total,isTest){
  if(!targetEligible(q))return goHome();
  if(S.session){S.session.idx=idx;S.session.runId=S.session.runId||runID();}
  // The base renderer handles existing formats. Add the new diagram in the same location.
  if(q.diagram12||q.math||['matrix','numbergrid','rotation','equations','pairs','carpet'].includes(q.visual)){
   const v=q.visual;q.visual=null;OLD.show(q,idx,total,isTest);q.visual=v;
   document.querySelector('.qcard').insertAdjacentHTML('beforebegin',figure(q));
  }else OLD.show(q,idx,total,isTest);
  if(S.session?.subtopic){document.querySelector('.qcard').insertAdjacentHTML('beforebegin','<div class="small center">'+esc(S.session.subtopic)+'</div>');}
  if(S.session){S.session.idx=idx;S.session.runId=S.session.runId||runID();LocalEvidence.begin(q,S.session.runId);save();}
  if(S.session&&S.session.attempts25&&S.session.attempts25[idx])window.completeLearning25(S.session,idx,q,isTest,true); // v81: repair completes event/levelAttempts/evidence after begin (repair: marks evidence interrupted)
  if(q.response12&&S.session?.answered?.[idx]){document.getElementById('fb').innerHTML='<div class="card"><b>התשובה נשמרה.</b>'+teachingHTML(q)+`<button class="btn primary" onclick="nextQ(${idx},${total},${isTest})">${idx+1<total?'הבא':'לסיכום'}</button></div>`;}
  document.querySelectorAll('#opts .opt').forEach((el,i)=>{if(/^(arrow|tile|compound):\d+$/.test(q.options[i])){el.innerHTML=glyph(q.options[i]);el.classList.add('shapeopt');}});
 };
 // v80: the accepted attempt is fixed FIRST (choice + timeout, one save). Every side
 // effect below is idempotent and derived from the fixed record; a retry or a resume
 // after a crash re-runs them safely and can never change the choice or double-count.
 window.completeLearning25=function(ss,idx,q,isTest,repair){
  const rec=ss.attempts25&&ss.attempts25[idx];if(!rec)return;
  const run=ss.runId||(ss.runId=runID());
  // Local-evidence answer count: idempotent per accepted attempt. Runs here (answer
  // flow, after the question's begin) and from the showQuestion repair path (after
  // the wrapper's begin), so a crash between the acceptance save and this write is
  // completed on resume instead of silently skipping the count.
  // S4/R2: the flag is set BEFORE markAnswer; when markAnswer finds no run record
  // it returns false WITHOUT saving, so no intermediate state persists the flag
  // without a count. The caller-side revert below stays as defense in depth.
  // S3: a mark from the repair path flags the evidence record as interrupted, so a
  // partially flushed ms never enters compare() as a clean timing.
  if(!rec.marked){rec.marked=true;if(LocalEvidence.markAnswer(q,run,repair===true)===false){rec.marked=false;save();}}
  if(!(S.learning&&S.learning.events&&S.learning.events.some(e=>e.id===run+':'+q.id))){
   // S2/R1: the event keeps the answer's own timestamp, not the resume time; a
   // pre-v82 record has no `at`, so fall back to now (a finite timestamp is
   // required by validStorage20 and by every STATE_STORE37 store). S5: a
   // deterministic exception in the learning side effects (e.g. captureResponse19)
   // is caught and recorded in learningFault25, so scoring and rendering still
   // run; a deterministic failure leaves the event absent for good - it is
   // retried on each showQuestion pass and learningFault25 is overwritten.
   try{tracked(q,rec.i===q.answer,ss.timed?'timed-practice':ss.stage?'stage':'practice',run,rec.timeout,{at:Number.isFinite(rec.at)?rec.at:Date.now(),response19:window.captureResponse19?window.captureResponse19(q,'practice',run,rec.i,rec.timeout):null});}catch(e){ss.learningFault25={q:q.id,at:Date.now()};save();}
  }
  // Level-progression attempt recording (22 Nov rule): every distinct question answered
  // outside tests/exams counts as an attempt in its topic+level band, right or wrong.
  // Moved BEFORE the render so a render failure cannot skip it; idempotent by question id.
  if(!isTest&&!S.examId&&q.topic&&q.pool!=='assessment'){S.levelAttempts=S.levelAttempts||{};const ak=q.track+':'+q.topic+':'+(q.level||1);const arr=S.levelAttempts[ak]=S.levelAttempts[ak]||[];if(arr.indexOf(q.id)<0){arr.push(q.id);save();}}
 };

 // vc99: praise after a first correct answer. Grades 2-3: the mascot's own speech bubble next to the mascot (same look as its tip bubble).
 // Falls back to a line in the feedback card when the mascot is hidden or absent (and always for grade 7, which has no mascot).

 // vc99: rendered award text with correct Hebrew number agreement (points, coins).
 window.vc99RewardText=function(p,c){
  const pt=p===1?'נקודה אחת':p===2?'שתי נקודות':p+' נקודות';
  const co=c===1?'מטבע':c===2?'שני מטבעות':c+' מטבעות';
  if(p>0&&c>0)return pt+(c===1?' ו':c===2?' ו':' ו-')+co;
  if(p>0)return pt;
  return c===1?'מטבע אחד':co;
 };
 window.vc99Praise=function(text,track){
  function esc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function line(){const fbx=document.getElementById("fb");if(!fbx||fbx.querySelector('.vc99-praise'))return;const host=fbx.querySelector(".card")||fbx;host.insertAdjacentHTML("afterbegin",'<p class="vc99-praise" role="status"><b>'+esc(text)+'</b></p>');}
  function vis(m){try{const r=m.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight;}catch(e){return true;}}
  if(track!=='kids'){line();return;}
  setTimeout(function(){
   try{
    const msg=document.querySelector('#local-avatar-space-current [data-local-avatar-message],#device-avatar-space-current [data-device-avatar-message]');
    if(msg){msg.textContent=text;if(!vis(msg))line();return;}
    const dock=document.getElementById('local-avatar-dock-current')||document.getElementById('device-avatar-dock-current');const tg=dock&&dock.querySelector('[data-local-avatar-toggle],[data-device-avatar-toggle]');
    if(!tg||getComputedStyle(dock).visibility==='hidden'){line();return;}
    tg.click();
    let n=0;const iv=setInterval(function(){n++;const m=document.querySelector('#local-avatar-space-current [data-local-avatar-message],#device-avatar-space-current [data-device-avatar-message]');
     if(m){clearInterval(iv);m.textContent=text;if(!vis(m))line();return;}
     if(n>12){clearInterval(iv);line();}},150);
   }catch(e){line();}
  },450);
 };
 window.answer=function(i,idx,total,isTest){
  const ss=S.session;if(!ss)return;
  const q=qBy(ss.qs[idx]);if(!q)return;
  const acc=window.acceptAnswer25(ss,idx,i);
  if(acc.legacy)return; // legacy answered question: no new record, event, reward or score
  const rec=acc.rec;
  const pointsBefore=PlayRewards.points(q.track),coinsBefore=PlayRewards.totals(q.track).coinsEarned||0;
  window.completeLearning25(ss,idx,q,isTest);
  OLD.answer(rec.i,idx,total,isTest);
  if(q.response12){const el=document.querySelector('.response12');if(el)el.outerHTML=responseHTML12(q,'practice');}
  const added=PlayRewards.points(q.track)-pointsBefore;
  if(added>0){
    // vc99: short praise with the real amounts actually awarded (points and coins). Nothing is shown on a repeat (no award).
    const coinsGot=Math.max(0,(PlayRewards.totals(q.track).coinsEarned||0)-coinsBefore);
    const PR=['כל הכבוד! קיבלת {r}.','בול! הרווחת {r}.','מעולה! נוספו לך {r}.','יפה מאוד! קיבלת {r}.','איזה יופי! הרווחת {r}.','נהדר! קיבלת {r}.','מצוין! נוספו לך {r}.','כל הכבוד על התשובה! קיבלת {r}.','בדיוק ככה! הרווחת {r}.','עבודה יפה! קיבלת {r}.','יופי של חשיבה! נוספו לך {r}.','וואו, נכון! הרווחת {r}.','חשבת נכון! קיבלת {r}.','מדהים! נוספו לך {r}.','ממש יפה! הרווחת {r}.','התשובה נכונה! קיבלת {r}.','אחלה תשובה! נוספו לך {r}.','כל הכבוד על ההתמדה! קיבלת {r}.','פתרת את זה! הרווחת {r}.','ממשיכים ככה! קיבלת {r}.','זו הייתה תשובה חכמה! קיבלת {r}.','עבודה מעולה! נוספו לך {r}.'];
    let k;do{k=Math.floor(Math.random()*PR.length);}while(PR.length>1&&k===window.__vc99LastPraise);window.__vc99LastPraise=k;
    const r=window.vc99RewardText(added,coinsGot);
    window.vc99Praise(PR[k].replace('{r}',r),q.track);
  }
 };
 // Difficulty-level progression (Yotam, 22 Nov): three real levels per topic.
 // The next level opens only after the learner attempts at least 20% of the previous
 // level's question pool. Attempts = questions answered, not correct-answer percentage.
 // The same gates apply to everyone, including testers with free access.
 const LEVEL_ORDER22=['הפרש קבוע','סדרות יורדות','יחס קבוע','הפרשים משתנים','סדרות שזורות','חיבור וחיסור','קבוצות שוות','בעיות בשני צעדים'];
 function subOrder(pool){
  const seen=[];for(const q of pool){const s=q.subtopic||'';if(seen.indexOf(s)<0)seen.push(s);}
  return seen.sort((a,b)=>{const ai=LEVEL_ORDER22.indexOf(a),bi=LEVEL_ORDER22.indexOf(b);return (ai<0?99:ai)-(bi<0?99:bi);});
 }
 function levelPoolOrdered(topic,lv){
  const pool=bank(S.track,topic).filter(q=>q.pool!=='assessment'&&(q.level||1)===lv);
  const ord=subOrder(pool);
  return pool.slice().sort((a,b)=>ord.indexOf(a.subtopic||'')-ord.indexOf(b.subtopic||''));
 }
 function levelSize(topic,lv){return levelPoolOrdered(topic,lv).length;}
 function levelThreshold(topic,lv){return Math.max(1,Math.ceil(0.2*levelSize(topic,lv)));}
 function attemptsOf(topic,lv){S.levelAttempts=S.levelAttempts||{};return (S.levelAttempts[key(topic)+':'+lv]||[]).length;}
 function levelsUnlocked(topic){if(window.GAON_OPEN_ALL_LEVELS===true)return 3;let n=1;for(let lv=1;lv<3;lv++){if(levelSize(topic,lv)&&attemptsOf(topic,lv)>=levelThreshold(topic,lv))n=lv+1;else break;}return n;}
 window.levelsUnlocked=levelsUnlocked; // finishRound (app.js) reads the live unlock state.
 stageCount=function(topic){return 3;};
 stagesOpen=function(topic){return levelsUnlocked(topic);};
 window.goPlanet=function(topic){
  halt();S.topic=topic;S.examId=null;save();const unlocked=levelsUnlocked(topic);
  let rows='';
  for(let lv=1;lv<=3;lv++){
   const n=levelSize(topic,lv),at=Math.min(attemptsOf(topic,lv),n),open=lv<=unlocked;
   // A locked row shows progress on the PRECEDING level: that is what opens this one.
   const pt=levelThreshold(topic,lv-1),pa=attemptsOf(topic,lv-1);
   const note=open?(n+' שאלות במאגר · ענית על '+at):('ענו על עוד '+(pt-pa)+' שאלות ברמה '+levelName(lv-1)+' כדי לפתוח, גם אם טעיתם');
   rows+=`<button class="pathstop ${open?'':'locked'}" ${open?'':'disabled'} onclick="goStage(${js(topic)},${lv})"><span class="pathnum">${open?lv:icon('lock',20)}</span><span><b>רמה ${levelName(lv)}</b><small>${note}</small></span></button>`;
  }
  view(topbar(topic,'goHome()')+`<div class="learningpath">`+rows+'</div>'+`<button class="btn primary" onclick="summarySetup(${js(topic)})">מבחן סיכום בנושא</button>`+
   `<button class="btn secondary" onclick="mixedPractice(${js(topic)})">תרגול משולב מכל הנושא</button>`);
 };
 window.startLevelSession=function(){const ss=S.session;if(!ss||!ss.qs||!ss.qs.length)return goHome();showQuestion(qBy(ss.qs[ss.idx||0]),ss.idx||0,ss.qs.length,false);};
 window.goStage=function(topic,st){
  halt();if(st>levelsUnlocked(topic))return goPlanet(topic);
  const pool=levelPoolOrdered(topic,st);if(!pool.length)return goPlanet(topic);
  S.topic=topic;S.examId=null;S.replays=S.replays||{};const k=key(topic)+':'+st,n=S.replays[k]||0;
  // Rotate through the level pool on replay, so the whole band is actually reachable.
  const start=(n*6)%pool.length,qs=Array.from({length:Math.min(6,pool.length)},(_,i)=>pool[(start+i)%pool.length]);S.replays[k]=n+1;
  S.levelsSeen=S.levelsSeen||{};const firstEntry=st>1&&!S.levelsSeen[k];if(firstEntry)S.levelsSeen[k]=true;
  S.session={qs:qs.map(q=>q.id),idx:0,right:0,stage:st,level:st,runId:runID(),recapShown:false};save();
  if(firstEntry){
   view(topbar(topic,'goPlanet('+js(topic)+')')+`<div class="card center"><b>${S.track==='kids'?'כל הכבוד! נפתחה רמה '+levelName(st)+'!':'נפתחה רמה '+levelName(st)}</b><p class="small">${window.GAON_OPEN_ALL_LEVELS===true?'גרסת ניסיון של הבעלים: הרמה פתוחה ללא תנאי, ועכשיו מחכות שאלות':'ענית על מספיק שאלות ברמה הקודמת, ועכשיו מחכות שאלות'} ${st===2?'קצת יותר מאתגרות':'מאתגרות באמת'}.</p><button class="btn primary" onclick="startLevelSession()">${S.track==='kids'?'מתחילים!':'להתחיל'}</button></div>`);
   return;
  }
  showQuestion(qs[0],0,qs.length,false);
 };
 window.mixedPractice=function(topic){halt();S.topic=topic;S.examId=null;const qs=shuffleCopy(bank(S.track,topic).filter(q=>q.pool!=='assessment')).slice(0,6);S.session={qs:qs.map(q=>q.id),idx:0,right:0,runId:runID()};save();showQuestion(qs[0],0,qs.length,false);};
 finishRound=function(total,isTest){clearInterval(window.__tm);clearInterval(window.__qtm);return OLD.finish(total,isTest);};
 // Newly authored assessment questions stay out of every legacy practice mode too.
 const fullBank=bank;
 bank=function(track,topic){return fullBank(track,topic).filter(q=>q.pool!=='assessment');};
 function assessmentPool(topic){return BANK.filter(q=>targetEligible(q)&&q.track===S.track&&q.topic===topic&&q.pool==='assessment');}
 function section(topic,count){return {name:topic,ids:assessmentPool(topic).slice(0,count).map(q=>q.id)};}
 function readySections(mode,topic){
  const ts=topic?[{id:topic}]:topics();
  const per=ts.map(t=>{
   const groups=new Map();assessmentPool(t.id).forEach(q=>{const k=q.subtopic||'תרגול משולב';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q);});
   const counts={...(S.evidence?.seen||{})};(S.learning?.events||[]).forEach(e=>counts[e.q]=(counts[e.q]||0)+1);const passageCounts=new Map();BANK.forEach(q=>{if(q.passage)passageCounts.set(q.passage,(passageCounts.get(q.passage)||0)+(counts[q.id]||0));});const exposure=q=>q.passage?passageCounts.get(q.passage)||0:counts[q.id]||0;
   groups.forEach(a=>a.sort((x,y)=>exposure(x)-exposure(y)));
   const arrays=[...groups.values()],out=[],n=mode==='baseline'?3:10;let round=0;
   while(out.length<n&&arrays.some(a=>a[round])){for(const a of arrays)if(a[round]&&out.length<n)out.push(a[round].id);round++;}
   return {name:t.id,ids:out};
  }).filter(s=>s.ids.length);
  if(mode==='baseline'){const all=per.flatMap(x=>x.ids);return all.length?[{name:'כל הנושאים',ids:all}]:[];}
  return per;
 }
 window.goTrack=function(track){halt();S.track=track;document.body.className=track;save();if(!S.onboarding?.[track])return placementOffer();goHome();};
 window.placementOffer=function(){halt();view(topbar('מאיפה מתחילים?','goHome()')+`<div class="card center"><div class="hero-art">${icon('compass',64)}</div><h2>מיפוי פתיחה לבחירה</h2><p>כמה שאלות בכל תחום (לפחות שתיים בכל נושא), עם אפשרות לשעון וחזרה לשאלות קודמות, כדי לקבל תמונת פתיחה.</p><p class="small">זו הערכה ראשונית מהתשובות בלבד, לא אבחון, דירוג מחוננות או תחזית למבחן. אפשר לדלג ולהתחיל לתרגל.</p></div><button class="btn primary" onclick="assessmentSetup('baseline')">רוצה לנסות את המיפוי</button><button class="btn secondary" onclick="skipPlacement()">מדלגים ומתחילים לתרגל</button>`);};
 window.skipPlacement=function(){S.onboarding=S.onboarding||{};S.onboarding[S.track]=true;save();goHome();};
 window.goHome=function(){halt();OLD.home();const root=document.getElementById('app');
  root.querySelectorAll('button[onclick="goTest()"],button[onclick="goMath()"]').forEach(x=>x.remove());
  const banner=document.createElement('button');banner.className='gamesbanner';banner.onclick=goGames;banner.innerHTML=`<span>${icon('rocket',58)}</span><span><strong>משחקים</strong><small>בוחרים משחק ויוצאים להרפתקה</small></span><span class="gamearrow">←</span>`;
  root.querySelector('.planetgrid').insertAdjacentElement('afterend',banner);
  root.insertAdjacentHTML('beforeend',`<button class="btn secondary" onclick="placementOffer()">מיפוי פתיחה</button><button class="btn secondary" onclick="goParents()">אזור הורים · תמונת התרגול</button>${S.assessment&&!S.assessment.done&&targetAssessment(S.assessment)?'<button class="btn primary" onclick="resumeAssessment()">להמשיך את המבחן שהתחלנו</button>':''}`);
  
 };
 window.goGames=function(){halt();view(topbar('משחקים','goHome()')+`<div class="card center"><h2>במה משחקים היום?</h2><p class="small">המשחקים שכבר זמינים באפליקציה</p></div><div class="gamecards"><button class="gamecard" onclick="goMath()"><div class="gamepic rainpic">${icon('bolt',70)}<span>3 + 4</span><span>2 + 8</span></div><b>גשם של חשבון</b><p>פותרים תרגילים נופלים, והקצב עולה עם ההתקדמות.</p></button><button class="gamecard" onclick="goTest()"><div class="gamepic starpic">${starSVG(true,76)}${icon('rocket',46)}</div><b>אתגר הכוכבים</b><p>סבב מהיר של שאלות מעורבות מהנושאים.</p></button></div>`);};
 window.summarySetup=function(topic){assessmentSetup('summary',topic);};
 window.goExams=function(){halt();view(topbar('מבחנים','goHome()')+`<div class="card"><b>בוחרים דרך לתרגל</b><p>במבחנים ההסברים בסוף, ואפשר לחזור לשאלות באותו פרק עד שמסיימים.</p></div><button class="btn primary" onclick="assessmentSetup('extended')">מבחן תרגול מורחב</button><div class="card small">אורך ופרקי המבחן הרשמי העדכני עדיין לא אומתו במלואם. המבחן המורחב אינו מוצג כמבחן מלא באורך הרשמי. זמניו הם הגדרות אימון לבחירה, לא זמנים רשמיים.</div><h3>מבחן סיכום לכל נושא</h3>`+topics().map(t=>`<button class="btn secondary" onclick="summarySetup(${js(t.id)})">${esc(t.name)}</button>`).join('')+`<button class="btn secondary" onclick="legacyExams()">מקבצי התרגול הקצרים הקודמים</button>`);};
 window.legacyExams=function(){const list=EXAMS.filter(e=>e.track===S.track&&targetExam(e));view(topbar('מקבצי תרגול קצרים','goExams()')+`<div class="card small">10 שאלות מהמאגר הוותיק, עם משוב מיידי. אינם באורך מבחן רשמי ואינם מאגר נפרד מהתרגול.</div>`+(list.length?list.map(e=>`<button class="btn secondary" onclick="goExam(${js(e.id)})">${esc(e.title)}</button>`).join(''):'<div class="card"><b>במסלול הזה אין כרגע מקבצי תרגול קצרים.</b><p>המבחן המורחב, מבחני הסיכום והמיפוי במסך הקודם פתוחים ופעילים.</p></div>'));};
 window.assessmentSetup=function(mode,topic){
  halt();const ss=readySections(mode,topic);if(!ss.length)return;
  window.__assessmentDraft={mode,topic,sections:ss};const recordedSeen=new Set([...(S.learning?.events||[]).map(e=>e.q),...Object.keys(S.evidence?.seen||{})]);const repeat=ss.flatMap(s=>s.ids).filter(id=>{const q=qBy(id);return recordedSeen.has(id)||(q?.passage&&BANK.some(x=>x.passage===q.passage&&recordedSeen.has(x.id)));}).length;const n=ss.reduce((a,s)=>a+s.ids.length,0);
  view(topbar(mode==='baseline'?'מיפוי פתיחה':mode==='summary'?'מבחן סיכום: '+topic:'מבחן תרגול מורחב','goExams()')+`<div class="card"><b>${n} שאלות · ${ss.length} פרקים</b><p class="small">${ss.map(s=>esc(s.name)+' ('+s.ids.length+')').join(' · ')}</p><p>שאלות מקוריות נפרדות מהתרגול הרגיל. מעדיפים שאלות שלא הוצגו מאז תחילת המעקב. ${repeat} מתוך ${n} שאלות במקבץ, או קטעי הקריאה שלהן, כבר הוצגו לפי הרישום המקומי; ייתכנו חזרות בין המיפוי למבחנים. אי אפשר לשחזר חשיפה לפני המעקב, ושיפור אינו מדד תקני.</p></div>`+
   ((mode==='extended'||mode==='baseline')?`<div class="card"><b>לפני שמתחילים: בוחרים זמן</b><label class="setting"><input type="radio" name="clock" value="off" ${mode==='baseline'?'':'checked'}> בלי שעון, בקצב שלכם</label><label class="setting"><input type="radio" name="clock" value="training" ${mode==='baseline'?'checked':''}> עם שעון לפרק · הגדרת אימון</label><label class="setting">${mode==='baseline'?'דקות לכל המיפוי':'דקות לכל פרק'} <input id="sectionMins" type="number" min="1" max="60" value="${mode==='baseline'?n:10}"></label><p class="small">10 דקות הן ברירת מחדל לאימון שלנו, לא הנחיה של משרד החינוך. בשעון פעיל הזמן נעצר אם יוצאים מהמבחן או מהאפליקציה, וממשיך מאותה נקודה כשחוזרים. כל פרק חדש מתחיל רק בלחיצה.</p><div class="small">מצב לפי זמנים רשמיים: עדיין לא זמין עד אימות כל פרק, כיתה ושנת בחינה.</div></div>`:`<div class="card small">בלי שעון. ${mode==='baseline'?'אפשר לדלג בכל רגע. מעט שאלות נותנות רמז ראשוני בלבד.':'משוב מלא בסוף, לא אחרי כל שאלה.'}</div>`)+
   (S.assessment&&!S.assessment.done&&targetAssessment(S.assessment)?'<div class="card"><b>יש מבחן שטרם הסתיים.</b><p>אפשר להמשיך אותו במקום להתחיל חדש.</p><button class="btn secondary" onclick="resumeAssessment()">להמשיך את הקודם</button><label class="setting"><input type="checkbox" id="replaceAssessment"> להחליף את הקודם במבחן הזה (התשובות שלא הוגשו לא ייספרו)</label></div>':'')+
   `<button class="btn primary" onclick="beginAssessment()">מתחילים</button><div id="setupError" role="alert"></div>`);
 };
 window.beginAssessment=function(){
  if(S.assessment&&!S.assessment.done&&!document.getElementById('replaceAssessment')?.checked){document.getElementById('setupError').textContent='בחרו להמשיך את הקודם או סמנו במפורש להחליף אותו.';return;}
  const d=window.__assessmentDraft;if(!d)return;
  const timed=(d.mode==='extended'||d.mode==='simulation'||d.mode==='baseline')&&document.querySelector('input[name=clock]:checked')?.value==='training';
  const min=timed?Number(document.getElementById('sectionMins').value):0;
  if(timed&&(!Number.isFinite(min)||min<1||min>60)){document.getElementById('setupError').textContent='בחרו בין דקה אחת ל-60 דקות.';return;}
  S.assessment={...d,track:S.track,id:runID(),answers:{},sec:0,idx:0,seconds:min*60,timed,started:Date.now(),locked:[],done:false};save();sectionIntro();
 };
 window.resumeAssessment=function(){if(!targetAssessment(S.assessment))return goExams();const a=S.assessment;if(!a||a.done)return goExams();halt();if(window.resumeTimed25)resumeTimed25({assessment:true});S.track=a.track;document.body.className=a.track;if(a.deadline||a.activeSection17===a.sec)renderAssessment();else sectionIntro();};
 function sectionIntro(){
  halt();const a=S.assessment,sec=a.sections[a.sec];if(!sec)return completeAssessment();if(a.mode==='simulation')a.seconds=sec.trainingSeconds15;
  view(topbar('לקראת פרק '+(a.sec+1),'goHome()')+`<div class="card center"><h2>${esc(sec.name)}</h2><p>${sec.ids.length} שאלות</p><p>${a.timed?a.seconds/60+' דקות · זמן אימון, לא רשמי':'ללא שעון'}</p><p class="small">ניתן לנוע בין השאלות בפרק. סיום פרק נועל את התשובות בו. אין משוב לפני הגשת המבחן.</p></div><button class="btn primary" onclick="startSection()">להתחיל את הפרק</button>`);
 }
 window.startSection=function(){const a=S.assessment;if(window.resumeTimed25)resumeTimed25({assessment:true});a.flagFilter17=false;a.activeSection17=a.sec;if(a.timed&&!a.deadline)a.deadline=Date.now()+a.seconds*1000;a.idx=0;save();renderAssessment();};
 function renderAssessment(){
  stopTimer();const a=S.assessment;if(!a||a.done)return;if(window.resumeTimed25)resumeTimed25({assessment:true});if(a.timed&&Number.isFinite(a.deadline)&&a.deadline<=Date.now())return endSection(true);
  const sec=a.sections[a.sec],q=qBy(sec.ids[a.idx]);const selected=a.answers[q.id];LocalEvidence.begin(q,a.id);
  view(topbar((a.mode==='baseline'?'מיפוי פתיחה':'מבחן · '+sec.name),'assessmentExit()')+`<div class="testmeta">פרק ${a.sec+1}/${a.sections.length} · שאלה ${a.idx+1}/${sec.ids.length}<b id="examClock"></b></div>`+
   (q.passage?`<div class="card passage">${esc(q.passage)}</div>`:'')+figure(q)+`<div class="card qcard"><b>${String(q.q).includes(" :: ")?String(q.q).split(" :: ").map(p=>'<span class="anapair" style="display:block">'+esc(p)+'</span>').join(""):esc(q.q)}</b></div><div id="assessmentOptions">`+
   (q.response12?responseHTML12(q,'assessment'):q.options.map((o,i)=>`<button class="opt ${/^(tile|arrow):/.test(o)?'shapeopt':''} ${selected===i?'selected':''}" onclick="selectAssessment(${i})" aria-pressed="${selected===i}">${/^[a-z]+:[a-z0-9]+$/.test(o)?glyph(o):optionText(o)}</button>`).join(''))+`</div>${flagControls17(a,q)}<div class="testnav"><button class="btn secondary" ${navStep17(a,-1)==null?'disabled':''} onclick="moveAssessment(-1)">הקודמת</button><button class="btn secondary" ${navStep17(a,1)==null?'disabled':''} onclick="moveAssessment(1)">הבאה</button></div><div class="qnav">`+
   sec.ids.map((id,i)=>({id,i})).filter(x=>!a.flagFilter17||a.flags17?.[x.id]).map(({id,i})=>`<button class="qnavitem ${a.answers[id]!=null?'answered':''} ${a.idx===i?'active':''}" aria-label="שאלה ${i+1}${a.flags17?.[id]?', מסומנת לחזרה':''}${a.answers[id]!=null?', נענתה':', ללא מענה'}" ${a.idx===i?'aria-current="true"':''} onclick="jumpAssessment(${i})">${i+1}${a.flags17?.[id]?' ★':''}</button>`).join('')+`</div><button class="btn primary" onclick="confirmSection()">${a.sec+1===a.sections.length?'להגשת המבחן':'לסיום הפרק'}</button>`);
  if(a.timed){const tick=()=>{if(!Number.isFinite(a.deadline))return;const left=Math.max(0,Math.ceil((a.deadline-Date.now())/1000));const el=document.getElementById('examClock');if(el)el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left)endSection(true);};tick();if(a.deadline)testTimer=setInterval(tick,500);}
 }
 window.selectAssessment=function(i){const a=S.assessment;if(a.timed&&a.deadline<=Date.now())return endSection(true);const q=qBy(a.sections[a.sec].ids[a.idx]);LocalEvidence.markAnswer(q,a.id);a.answers[q.id]=i;save();renderAssessment();};
 window.moveAssessment=function(n){if(n!==1&&n!==-1)return;const a=S.assessment;if(!activeSection17(a))return;const next=navStep17(a,n);if(next!=null)a.idx=next;save();renderAssessment();};
 window.jumpAssessment=function(n){const a=S.assessment;if(!activeSection17(a))return;if(Number.isInteger(n)&&n>=0&&n<a.sections[a.sec].ids.length&&(!a.flagFilter17||a.flags17?.[a.sections[a.sec].ids[n]])){a.idx=n;save();renderAssessment();}};
 function activeSection17(a){if(!a||a.done||!a.sections[a.sec]||a.locked.some(x=>x.sec===a.sec))return false;if(a.timed&&a.deadline&&a.deadline<=Date.now()){renderAssessment();return false;}return true;}
 function navStep17(a,dir){const ids=a.sections[a.sec].ids;for(let i=a.idx+dir;i>=0&&i<ids.length;i+=dir){if(!a.flagFilter17||a.flags17?.[ids[i]])return i;}return null;}
 function flagControls17(a,q){const n=a.sections[a.sec].ids.filter(id=>a.flags17?.[id]).length;return `<div class="card flag17"><button class="btn secondary" aria-pressed="${!!a.flags17?.[q.id]}" onclick="toggleFlag17()">${a.flags17?.[q.id]?'★ מסומנת לחזרה · הסרת סימון':'☆ סימון לחזרה'}</button><button class="btn secondary" aria-pressed="${!!a.flagFilter17}" onclick="filterFlags17()">${a.flagFilter17?'הצגת כל השאלות':'רק המסומנות לחזרה'} (${n})</button><p role="status" class="small">${a.flagFilter17&&!n?'אין כרגע שאלות מסומנות בפרק. אפשר להסיר את הסינון ולחזור לכולן.':a.flagFilter17?'הניווט מציג רק מסומנות. הסינון לא מוחק תשובות ולא משנה את השעון.':'הסימון נשמר רק למבחן הזה. הוא אינו תשובה ואינו משנה ציון.'}</p></div>`;}
 window.toggleFlag17=function(){const a=S.assessment;if(!activeSection17(a))return;a.flags17=a.flags17||{};const ids=a.sections[a.sec].ids,id=ids[a.idx];a.flags17[id]=!a.flags17[id];if(a.flagFilter17&&!a.flags17[id]){const next=ids.findIndex(x=>a.flags17[x]);if(next>=0)a.idx=next;}save();renderAssessment();};
 window.filterFlags17=function(){const a=S.assessment;if(!activeSection17(a))return;a.flagFilter17=!a.flagFilter17;if(a.flagFilter17){const next=a.sections[a.sec].ids.findIndex(x=>a.flags17?.[x]);if(next>=0)a.idx=next;}save();renderAssessment();};
 window.assessmentExit=function(){LocalEvidence.pause();stopTimer();if(window.pauseTimed25)pauseTimed25();view(topbar('המבחן נשמר','goHome()')+`<div class="card"><b>אפשר לחזור מהמסך הראשי.</b><p>${S.assessment.timed?'עצרת את המבחן. הוא לא נספר, ותוכל להמשיך ממנו כשתחזור.':'אין שעון. המשיכו כשתרצו.'}</p><p>תשובות ייכללו בסטטיסטיקה רק לאחר הגשת כל המבחן.</p></div><button class="btn primary" onclick="resumeAssessment()">חזרה למבחן</button><button class="btn secondary" onclick="goHome()">למסך הראשי</button>`);};
 window.confirmSection=function(){
  LocalEvidence.pause();stopTimer();const a=S.assessment,sec=a.sections[a.sec],missing=sec.ids.filter(id=>a.answers[id]==null).length;
  view(topbar('לפני סיום הפרק','resumeAssessment()')+`<div class="card"><b>${missing?'נותרו '+missing+' שאלות ללא תשובה.':'עניתם על כל השאלות בפרק.'}</b><p>לאחר הסיום לא ניתן לחזור לפרק הזה.</p></div><button class="btn primary" onclick="submitSection()">כן, מסיימים את הפרק</button><button class="btn secondary" onclick="resumeAssessment()">חוזרים לבדוק</button>`);
  if(a.timed)testTimer=setInterval(()=>{if(a.deadline<=Date.now())endSection(true);},500);
 };
 window.submitSection=function(){endSection(false);};
 function endSection(timeout){
  LocalEvidence.pause();stopTimer();const a=S.assessment;if(!a||a.done)return;
  a.locked.push({sec:a.sec,timeout:!!timeout});a.deadline=null;a.sec++;a.idx=0;delete a.activeSection17;a.flagFilter17=false;save();
  if(a.sec>=a.sections.length)return completeAssessment();
  sectionIntro();if(timeout)document.querySelector('.card').insertAdjacentHTML('afterbegin','<p><b>זמן הפרק הקודם הסתיים.</b></p>');
 }
 function completeAssessment(){
  stopTimer();const a=S.assessment;if(!a)return;
  a.done=true;a.ended=Date.now();S.onboarding=S.onboarding||{};if(a.mode==='baseline')S.onboarding[a.track]=true;
  a.sections.flatMap(s=>s.ids).forEach(id=>{const q=qBy(id),v=a.answers[id];tracked(q,v===q.answer,a.mode,a.id,v==null,{timed:!!a.timed,instrument:a.mode,timingUnit:a.timed?'section':'none',response19:window.captureResponse19?window.captureResponse19(q,'assessment',a.id,v,v==null):null});});save();assessmentResults();
 }
 window.assessmentResults=function(){
  halt();const a=S.assessment;if(!a?.done)return;S.track=a.track;document.body.className=a.track;save();
  const secsView=a.mode==='baseline'?[...new Set(a.sections.flatMap(s=>s.ids).map(id=>qBy(id).topic))].map(tp=>({name:tp,ids:a.sections.flatMap(s=>s.ids).filter(id=>qBy(id).topic===tp)})):a.sections;
  const counts=secsView.map(s=>{const qs=s.ids.map(qBy);return {...s,n:qs.length,correct:qs.filter(q=>a.answers[q.id]===q.answer).length,skipped:qs.filter(q=>a.answers[q.id]==null).length};});
  const n=counts.reduce((s,c)=>s+c.n,0),right=counts.reduce((s,c)=>s+c.correct,0);
  const ranked=counts.filter(c=>c.n).slice().sort((x,y)=>x.correct/x.n-y.correct/y.n),start=ranked[0];
  const topicTag=c=>{const ans=c.n-c.skipped;if(ans===0)return {tag:'לא נענה',tip:'לא נענו שאלות בנושא הזה, לכן אין מסקנה עליו. זה יכול להיות חוסר זמן.'};if(c.correct===0)return {tag:'לחיזוק',tip:'אף תשובה במה שנענה לא הייתה נכונה. כדאי לתרגל את הנושא.'};if(c.correct===ans)return c.skipped?{tag:'נכון בכל מה שנענה',tip:'כל מה שנענה נכון, ויש שאלות שלא נענו.'}:{tag:'חוזקה במיפוי',tip:'כל השאלות בנושא נענו נכון.'};return {tag:'הבנה חלקית',tip:'חלק מהתשובות נכונות. כדאי לחזור על סוגי השאלות שטעו בהם.'};};
  const topicCard=c=>{const ans=c.n-c.skipped,t=topicTag(c);return `<div class="card"><b>${esc(c.name)}</b> · ${t.tag}<p>${c.correct} נכונות מתוך ${ans} שנענו${c.skipped?' · '+c.skipped+' לא נענו (מוצג בנפרד, לא נספר כחוסר ידע)':''}</p><div class="small">${t.tip}${c.n<5?' מעט מדי שאלות למסקנה על התחום.':''}</div><button class="btn secondary" onclick="goPlanet(${js(c.name)})">מתרגלים את התחום</button></div>`;};
  const suggestion=start&&start.correct<start.n?`<div class="card"><b>הצעת פתיחה זמנית</b><p>אפשר להתחיל ב${esc(start.name)}, ולחזור על סוגי השאלות שלא נענו נכון במקבץ הזה.</p><p class="small">ההצעה מבוססת על ${start.n} שאלות בלבד בתחום. היא אינה קביעה שזה התחום החלש של הילד; כדאי לבדוק גם בשאלות חדשות.</p><button class="btn secondary" onclick="goPlanet(${js(start.name)})">מתחילים לתרגל</button></div>`:'<div class="card small">אפשר לבחור כל תחום ולהמשיך לשאלות חדשות. אין צורך להסיק דירוג יכולות מהמקבץ הזה.</div>';
  view(topbar('תמונת התשובות','goHome()')+`<div class="card center"><h2>${right} מתוך ${n}</h2><p>תשובות נכונות במקבץ הזה בלבד</p><p class="small">מיפוי לא תקני, לא אבחון ולא חיזוי של מבחן מחוננים. גם קושי בסוג שאלות חדש או היכרות קודמת עם השאלה משפיעים.</p></div>`+
   (a.mode==='baseline'?`<div class="card small">כל הכבוד על ההשלמה! במיפוי לא מקבלים נקודות או מטבעות על תשובות נכונות, כדי שהתוצאה תשקף את הרמה ולא את המשחק.</div>`:`<div class="card small">נקודות המשחק המצטברות במסלול: ${PlayRewards.points(a.track)}. פרס מקומי ניתן רק לנכונה ראשונה לכל שאלה, ולא שוב כשחוזרים למקבץ.</div>`)+suggestion+counts.map(topicCard).join('')+`<p class="small">כל נושא נבדק במספר שאלות קטן. זה מה שנראה במקבץ הזה, לא אבחון ולא קביעה על רמת השליטה.</p>`+
   `<button class="btn primary" onclick="reviewAssessment()">הסברים לכל השאלות</button><button class="btn secondary" onclick="goParents()">לתמונת התרגול להורים</button>`);
 };
 window.reviewAssessment=function(){halt();const a=S.assessment;if(!a?.done)return;view(topbar('בדיקת המבחן','assessmentResults()')+a.sections.flatMap(s=>s.ids).map(id=>{const q=qBy(id),v=a.answers[id];return `<div class="card"><small>${esc(q.topic)} · ${esc(q.subtopic)}</small>${q.passage?'<p class="small">'+esc(q.passage)+'</p>':''}${figure(q)}<b>${(window.gaonQText||esc)(q.q)}</b><p>נבחר: ${q.response12?responseReview12(q,'assessment',a.id):v==null?'ללא מענה':/^[a-z]+:[a-z0-9]+$/.test(q.options[v])?glyph(q.options[v]):optionText(q.options[v])}</p><p>נכון: ${/^[a-z]+:[a-z0-9]+$/.test(q.options[q.answer])?glyph(q.options[q.answer]):optionText(q.options[q.answer])}</p>${teachingHTML(q)}</div>`;}).join(''));};
 function summaryStats(ev){
  const answered=ev.filter(e=>!e.skipped),correct=answered.filter(e=>e.ok).length,unique=new Set(answered.map(e=>e.q)).size;
  return {n:answered.length,correct,wrong:answered.length-correct,skipped:ev.length-answered.length,unique,rate:answered.length?Math.round(correct/answered.length*100):null};
 }
 function statsLine(st){return `${st.correct} נכונות · ${st.wrong} שגויות · ${st.skipped} ללא מענה <small>(${st.unique} שאלות שונות)</small>`;}
 function insight(st){return st.unique<10?'אין עדיין מספיק שאלות שונות למסקנה.':st.rate<60?'כרגע כדאי לתרגל כאן יותר. זו אינדיקציה מהתרגול בלבד.':st.rate>=85?'דיוק גבוה בתרגול שנרשם. כדאי לבדוק גם שאלות חדשות.':'כדאי להמשיך לתרגל ולבדוק מה השתנה לאורך זמן.';}
 function trend(ev){
  const now=Date.now(),week=7*86400000,a=summaryStats(ev.filter(e=>e.at>=now-week)),b=summaryStats(ev.filter(e=>e.at<now-week&&e.at>=now-2*week));
  return a.unique>=10&&b.unique>=10?`שבוע אחרון: ${a.rate}% לעומת ${b.rate}% בשבוע הקודם. המדגמים אינם זהים ברמה או בסוג השאלות, ולכן זו מגמת תרגול בלבד.`:'עדיין אין מספיק מידע להשוואה בין שני השבועות האחרונים (לפחות 10 שאלות שונות בכל שבוע).';
 }
 window.goParents=function(topic){
  halt();const ev=events(),all=summaryStats(ev),subset=topic?ev.filter(e=>e.topic===topic):ev;
  const grouped=topic?[...new Set(BANK.filter(q=>q.track===S.track&&q.topic===topic).map(q=>q.subtopic||'תרגול משולב'))].map(name=>({name,ev:subset.filter(e=>e.sub===name)})):topics().map(t=>({name:t.id,ev:subset.filter(e=>e.topic===t.id)}));
  view(topbar(topic?'הורים · '+topic:'אזור הורים',topic?'goParents()':'goHome()')+`<div class="card"><b>תמונת תרגול מקומית${topic?' לפי תת־נושא':''}</b><p>${statsLine(summaryStats(subset))}</p><p class="small">הנתונים מתחילים עם העדכון הזה. כוכבים ושיאים ישנים נשמרים, אך לא הומרו להיסטוריית תשובות. חזרות נספרות כניסיונות, לא כשאלות חדשות. ניחושים, חזרות ורמת השאלות משפיעים על הדיוק.</p><p class="small">${trend(subset)}</p><p class="small">ההיסטוריה נשמרת מקומית באפליקציה. גיבוי והעברת מכשיר של Android טרם נבדקו. זה מסך צפייה, לא נעילה בסיסמה ולא אבחון.</p></div>`+
   `<div class="card small"><b>עדכונים שבועיים להורים · עדיין לא פעיל</b><p>הרשמת הורה עם מייל ומשלוח סיכום שבועי נמצאים בתכנון. בגרסת הבדיקה הזו אין הרשמה, לא נאסף מייל ולא נשלחים דוחות. הנתונים זמינים כאן במכשיר בלבד.</p></div>`+
   `<button class="btn primary" onclick="goDeepParents(${topic?js(topic):''})">פירוט סוגי שאלות, קצב ומוקדי תרגול</button>`+
   grouped.map(g=>{const st=summaryStats(g.ev);return `<div class="card"><b>${esc(g.name)}</b><p>${statsLine(st)}</p><div class="accuracybar"><span style="width:${st.rate||0}%"></span></div><p class="small">${insight(st)}</p>${topic?'':`<button class="btn secondary" onclick="goParents(${js(g.name)})">פירוט תת־נושאים</button>`}</div>`;}).join('')+
   (S.assessment?.done?'<button class="btn secondary" onclick="assessmentResults()">המיפוי / המבחן האחרון</button>':'')+`<div class="card small">אין כאן שמות ילדים או העלאה לענן. מכשיר משותף מציג היסטוריה משותפת; עדיין אין פרופיל נפרד לכל ילד. שמרו על המכשיר כדי להגן על פרטיות הנתונים.</div>`);
 };
 // Expose only pure helpers for deterministic local QA; no network or device data.
 window.learningQA={levelPoolOrdered,levelsUnlocked,attemptsOf,levelThreshold,summaryStats,insight,tracked,readySections,figure};
 // Preserve the existing entry screen, update only the older target label.
 const welcome=window.goWelcome;window.goWelcome=function(){halt();welcome();const b=document.querySelector('button[onclick="goTrack(\'older\')"]');if(b)b.innerHTML=`<span class="btnicon">${icon('gradcap',34)}</span> לקראת כיתה ז׳<div class="small" style="color:#fff">לתלמידי ו׳ לקראת ז׳ · הכנה למחוננים</div>`;};
 goWelcome();
})();
