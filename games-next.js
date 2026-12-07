// Source-only game refinement after 1.1.0. No server or global leaderboard.
(function(){
 const ROUND_MS=300000,BOARD='stars10-v1',oldView=view,oldGoMath=window.goMath,oldStartMath=window.startMath,oldStop=mgStop;
 let starTicker=null,music=null,musicHandle=null;
 const melody=[64,67,71,67,62,66,69,66,60,64,67,64,62,66,69,62,64,67,72,71,69,67,64,62,60,64,67,69,67,64,62,0];
 function stopStars(){clearInterval(starTicker);starTicker=null;}
 function stopMusic(){clearInterval(musicHandle);musicHandle=null;if(music){const c=music;music=null;c.close().catch(()=>{});}}
 function musicStart(){
  stopMusic();if(window.appVolume28&&appVolume28()===0)return;if(!S.rainMusic||!window.__mg?.running||document.visibilityState==='hidden')return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return musicStatus('המוזיקה אינה זמינה בדפדפן הזה. המשחק ממשיך בלי קול.');
  try{
   const ctx=music=new AC();let step=0,next=ctx.currentTime+.06;
   function schedule(){if(!music||music!==ctx)return;while(next<ctx.currentTime+.25){const note=melody[step%melody.length];if(note){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(note-69)/12);g.gain.setValueAtTime(0,next);g.gain.linearRampToValueAtTime(.035*(window.appVolume28?appVolume28():1),next+.02);g.gain.exponentialRampToValueAtTime(.00001,next+.28);o.connect(g);g.connect(ctx.destination);o.start(next);o.stop(next+.3);}next+=.36;step++;}}
   ctx.resume().then(()=>{if(ctx===music){schedule();musicHandle=setInterval(schedule,100);}}).catch(()=>{stopMusic();musicStatus('הקול לא הופעל. אפשר לנסות שוב בלחיצה על המתג.');});
  }catch(e){stopMusic();musicStatus('המוזיקה אינה זמינה כאן.');}
 }
 function musicStatus(t){const el=document.getElementById('rainAudioStatus');if(el)el.textContent=t;}
 // Every real screen change stops active loops. The star deadline persists separately.
 view=function(html){stopStars();stopMusic();document.body.classList.remove('rainplaying');return oldView(html);};
 mgStop=function(){stopMusic();return oldStop();};
 function board(){S.starScores=S.starScores||{};return S.starScores[S.track]||(S.starScores[S.track]=[]);}
 function table(){const a=board().filter(r=>r.rules===BOARD).slice(0,10);return a.length?'<table class="mgtable"><tr><th>#</th><th>נקודות</th><th>נכונות</th><th>זמן</th></tr>'+a.map((r,i)=>`<tr><td>${i+1}</td><td>${r.score}</td><td>${r.right}/10</td><td>${Math.ceil(r.elapsed/1000)} שנ׳</td></tr>`).join('')+'</table>':'<p class="small">עדיין אין תוצאות בסבבי עשר השאלות.</p>';}
 function figures(q){return learningQA.figure(q);}
 function selectRound(){
  const topics=S.track==='kids'?KIDS_TOPICS:OLDER_TOPICS;
  const pools=shuffleCopy(topics).map(t=>shuffleCopy(bank(S.track,t.id).filter(q=>q.pool!=='assessment')));const out=[];
  // Mix topics before second question from a topic. No repeated ID within round.
  for(let i=0;out.length<10&&pools.some(p=>p[i]);i++)for(const p of pools)if(p[i]&&out.length<10)out.push(p[i]);
  return shuffleCopy(out).map(q=>q.id);
 }
 window.goTest=function(){
  mgStop();S.examId=null;S.topic=null;save();const r=S.starRound,open=r&&!r.done&&r.track===S.track&&r.ids.every(id=>targetEligible(BANK.find(q=>q.id===id)));
  view(topbar('אתגר הכוכבים','goGames()')+`<div class="card center"><div class="hero-art">${starSVG(true,62)}</div><h2>10 שאלות אקראיות</h2><p>עד 5 דקות לכל הסבב · 100 נקודות לכל תשובה נכונה · ללא בונוס מהירות.</p><p class="small">זה זמן משחק שלנו, לא זמן מבחן רשמי. שעון הסבב ממשיך גם אם יוצאים. הסברים מופיעים בסוף. שילוב הנושאים אקראי, ולכן שיאים אינם דירוג יכולת.</p></div>`+
   (open?'<button class="btn primary" onclick="resumeStars()">להמשיך את הסבב שהתחלנו</button><button class="btn secondary" onclick="confirmNewStars()">לוותר על הסבב ולהתחיל חדש</button>':'<button class="btn primary" onclick="startStars()">מתחילים סבב</button>')+`<div class="card"><b>טבלת כוכבים מקומית · ${S.track==='kids'?'ב׳-ג׳':'לקראת ז׳'}</b><p class="small">נפרדת מגשם החשבון, במכשיר הזה בלבד. 100 נקודות לנכונה; בשוויון נשמר סדר הסיום, לא מהירות.</p>${table()}</div>`);
 };
 window.confirmNewStars=function(){view(topbar('להתחיל מחדש?','goTest()')+'<div class="card">התוצאה של הסבב שטרם הסתיים לא תיכנס לטבלה אם מוותרים עליו.</div><button class="btn primary" onclick="startStars()">כן, מתחילים סבב חדש</button><button class="btn secondary" onclick="goTest()">חזרה</button>');};
 window.startStars=function(){const ids=selectRound();if(ids.length!==10)return;const now=Date.now();S.starRound={id:'star-'+now.toString(36)+'-'+Math.random().toString(36).slice(2,6),track:S.track,ids,answers:{},idx:0,started:now,deadline:now+ROUND_MS,done:false,rules:BOARD};save();renderStar();};
 window.resumeStars=function(){if(!S.starRound||S.starRound.done||!S.starRound.ids.every(id=>targetEligible(BANK.find(q=>q.id===id))))return goTest();S.track=S.starRound.track;document.body.className=S.track;renderStar();};
 function starTick(){const r=S.starRound;if(!r||r.done)return stopStars();const ms=r.deadline-Date.now(),seconds=Math.max(0,Math.ceil(ms/1000));const el=document.getElementById('starClock');if(el)el.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(ms<=0)finishStars(true);}
 function renderStar(){
  const r=S.starRound;if(!r||r.done)return;if(r.deadline<=Date.now())return finishStars(true);
  const q=BANK.find(x=>x.id===r.ids[r.idx]);if(!q)return goTest();const picked=r.answers[q.id],locked=picked!=null;
  view(topbar('אתגר הכוכבים','starsExit()')+`<div class="starhud"><b>שאלה ${r.idx+1}/10</b><b id="starClock" aria-label="זמן שנותר"></b><b>${Object.keys(r.answers).length} תשובות</b></div>`+(q.passage?`<div class="card passage">${esc(q.passage)}</div>`:'')+figures(q)+`<div class="card qcard"><b>${(window.gaonQText||esc)(q.q)}</b></div><div id="starOptions">`+
   (q.response12?responseHTML12(q,'stars'):q.options.map((o,i)=>`<button class="opt ${/^[a-z]+:[a-z0-9]+$/.test(o)?'shapeopt':''} ${picked===i?'selected':''}" ${locked?'disabled':''} onclick="answerStar(${i})">${/^[a-z]+:[a-z0-9]+$/.test(o)?glyph(o):optionText(o)}</button>`).join(''))+'</div>'+
   (locked?`<p class="small center">התשובה נשמרה. ניקוד והסבר בסוף הסבב.</p><button class="btn primary" onclick="nextStar()">${r.idx===9?'לסיכום ולניקוד':'לשאלה הבאה'}</button>`:'<p class="small center">הניקוד נחשף בסוף. אין רמזים בסבב הזה.</p>'));
  if(!locked)LocalEvidence.begin(q,r.id);starTick();if(!r.done)starTicker=setInterval(starTick,250);
 }
 window.answerStar=function(i){const r=S.starRound;if(!r||r.done)return;if(Date.now()>=r.deadline)return finishStars(true);const q=BANK.find(q=>q.id===r.ids[r.idx]);if(!q||!Number.isInteger(i)||i<0||i>=q.options.length||r.answers[q.id]!=null)return;LocalEvidence.markAnswer(q,r.id);r.answers[q.id]=i;save();renderStar();};
 window.nextStar=function(){const r=S.starRound;if(!r||r.done)return;if(Date.now()>=r.deadline)return finishStars(true);if(r.answers[r.ids[r.idx]]==null)return;if(r.idx===9)return finishStars(false);r.idx++;save();renderStar();};
 window.starsExit=function(){LocalEvidence.pause();view(topbar('הסבב נשמר','goGames()')+'<div class="card"><b>השעון ממשיך לרוץ.</b><p>אפשר לחזור לאתגר הכוכבים ולהמשיך כל עוד נשאר זמן. סבב שלא הושלם לא יישמר בטבלה עד לחזרה והגשה או תום הזמן.</p></div><button class="btn primary" onclick="resumeStars()">חזרה לסבב</button><button class="btn secondary" onclick="goGames()">לבחירת המשחקים</button>');};
 function finishStars(timeout){
  const r=S.starRound;if(!r||r.done)return;LocalEvidence.pause();stopStars();r.done=true;r.timeout=!!timeout;r.ended=Date.now();r.elapsed=Math.min(ROUND_MS,Math.max(0,r.ended-r.started));r.right=r.ids.filter(id=>{const q=BANK.find(q=>q.id===id);return r.answers[id]===q.answer;}).length;r.score=r.right*100;
  // These are game observations, not matched practice/assessment evidence.
  r.ids.forEach(id=>{const q=BANK.find(q=>q.id===id),v=r.answers[id];learningQA.tracked(q,v===q.answer,'stars-game',r.id,v==null,{timed:true,instrument:'stars-game',timingUnit:'round'});});
  const previousTrack=S.track;S.track=r.track;const a=board();if(!a.some(x=>x.id===r.id)){a.push({id:r.id,score:r.score,right:r.right,elapsed:r.elapsed,at:r.ended,rules:BOARD});a.sort((x,y)=>y.score-x.score||x.at-y.at);S.starScores[r.track]=a.slice(0,10);try{if(window.log106)window.log106('stars',r.score,r.right,r.ended,r.track);}catch(e){}}S.track=previousTrack;save();showStarsResult();
 }
 window.showStarsResult=function(){const r=S.starRound;if(!r?.done)return goTest();S.track=r.track;document.body.className=r.track;view(topbar('תוצאת אתגר הכוכבים','goGames()')+`<div class="card center"><div class="bigscore">${r.score}</div><h2>נקודות בסבב הזה</h2><p>${r.right} נכונות מתוך 10 · ${10-Object.keys(r.answers).length} ללא מענה</p><p>${r.timeout?'הזמן הסתיים.':'הסבב הושלם.'} זמן: ${Math.ceil(r.elapsed/1000)} שניות</p><p class="small">כל נכונה שווה 100 נקודות, ללא בונוס זמן. שאלות אקראיות שונות אינן מדד השוואתי ליכולת.</p></div><div class="card small">נקודות המשחק המצטברות במסלול: ${PlayRewards.points(r.track)}. נכונה ראשונה לשאלה בלבד מזכה בנקודות מצטברות ובמטבע; ניקוד הסבב מוצג גם בחזרות ואינו אותו סכום.</div><div class="card"><b>טבלת הכוכבים המקומית</b>${table()}</div><button class="btn primary" onclick="startStars()">סבב חדש</button><button class="btn secondary" onclick="reviewStars()">תשובות והסברים</button>`);};
 window.reviewStars=function(){const r=S.starRound;if(!r?.done)return;view(topbar('הסברים לסבב','showStarsResult()')+r.ids.map(id=>{const q=BANK.find(q=>q.id===id),v=r.answers[id];const option=x=>/^[a-z]+:[a-z0-9]+$/.test(x)?glyph(x):optionText(x);return `<div class="card">${q.passage?`<p class="passage">${esc(q.passage)}</p>`:""}${figures(q)}<b>${(window.gaonQText||esc)(q.q)}</b><p>נבחר: ${q.response12?responseReview12(q,'stars',r.id):v==null?'ללא מענה':option(q.options[v])}</p><p>נכון: ${option(q.options[q.answer])}</p>${teachingHTML(q)}</div>`;}).join(''));};
 // Keep the combined young track, but restrict multiplication to grade-2 facts:
 // new official curriculum explicitly covers tables2,4,5,10; grade3 expands to10x10.
 mathCfg=function(){return S.track==='kids'?{ops:['+','×'],kind:'kids',label:'חיבור וכפל בסיסי בכפולות 2,4,5,10',tables:[2,4,5,10]}:{ops:['+','×'],kind:'older',label:'חיבור וכפל'};};
 const oldGen=genMathQ;
 genMathQ=function(cfg,level){if(cfg.kind==='kids'&&level>=6&&Math.random()<.3){const table=[2,3,4,5][Math.floor(Math.random()*4)],n=1+Math.floor(Math.random()*Math.floor(30/table));return {text:table+' × '+n,ans:table*n};}return oldGen({...cfg,ops:cfg.kind==='kids'?['+']:cfg.ops},level);};
 function audioButton(){return `<button id="rainMusicToggle" class="iconbtn rainmusic" aria-pressed="${!!S.rainMusic}" onclick="toggleRainMusic()">${S.rainMusic?'מוזיקה: פעילה':'מוזיקה: כבויה'}</button><span id="rainAudioStatus" class="small" role="status"></span>`;}
 window.toggleRainMusic=function(){S.rainMusic=!S.rainMusic;save();const b=document.getElementById('rainMusicToggle');if(b){b.textContent=S.rainMusic?'מוזיקה: פעילה':'מוזיקה: כבויה';b.setAttribute('aria-pressed',String(S.rainMusic));}if(S.rainMusic)musicStart();else stopMusic();};
 window.goMath=function(){oldGoMath();document.querySelector('.card').insertAdjacentHTML('beforeend','<p class="small">במסלול הצעיר: כפולות 2,4,5,10 בלבד, עם מספרים קטנים בהתחלה. זו בחירת אימון ולא הנחה שכל ילד כבר למד הכול. אפשר לתרגל בקצב נוח גם מחוץ למשחק.</p>'+audioButton());};
 function fitRain(){if(!window.__mg?.running)return;const h=window.visualViewport?.height||innerHeight;document.documentElement.style.setProperty('--rain-height',Math.max(160,Math.min(620,h-238))+'px');}
 window.startMath=function(){if(S.rainMusic===undefined)S.rainMusic=true;oldStartMath();document.body.classList.add('rainplaying');document.querySelector('.mghud').insertAdjacentHTML('afterend','<div class="rainaudio">'+audioButton()+'</div>');fitRain();musicStart();};
 window.addEventListener('resize',fitRain);window.visualViewport?.addEventListener('resize',fitRain);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){stopMusic();if(window.__mg?.running){window.__mg.paused=true;window.__mg.last=performance.now();}}else if(window.__mg?.running){window.__mg.paused=false;window.__mg.last=performance.now();/* sound resumes only from a fresh user gesture */musicStatus(S.rainMusic?'לחזרה למוזיקה, כבו והפעילו את המתג.':'');}});
 const oldTick=mgTick;mgTick=function(now){if(window.__mg?.paused){window.__mg.last=now;window.__mg.raf=requestAnimationFrame(mgTick);return;}oldTick(now);};
 window.gameQA={selectRound,finishStars,starTick,melody,stopMusic,stopStars,fitRain,roundMs:ROUND_MS};
})();
