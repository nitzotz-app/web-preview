// Local, transparent evidence collection and descriptive rules. NOT an AI model.
// No network, names, identifiers outside this device, diagnosis or psychometrics.
(function(){
 let active=null;
 function store(){S.evidence=S.evidence||{since:Date.now(),seen:{},runs:{}};return S.evidence;}
 function flush(){if(active?.start!=null){const dt=performance.now()-active.start;active.record.ms+=Math.max(0,dt);active.start=null;}}
 function pause(interrupted=false){flush();if(active&&interrupted)active.record.interrupted=true;active=null;}
 function begin(q,run){
  const key=run+':'+q.id;if(active?.key===key)return;
  pause();const st=store();const known=id=>Math.max(st.seen[id]||0,(S.learning?.events||[]).filter(e=>e.q===id).length);let r=st.runs[key];
  if(!r){r=st.runs[key]={ms:0,interrupted:false,before:q.passage?BANK.filter(x=>x.passage===q.passage).reduce((n,x)=>n+known(x.id),0):known(q.id)};st.seen[q.id]=(st.seen[q.id]||0)+1;}
  active={key,record:r,start:r.answerMs!=null||document.visibilityState==='hidden'?null:performance.now()};save();
 }
 function markAnswer(q,run,interrupted){if(active?.key===run+':'+q.id)flush();const r=store().runs[run+':'+q.id];if(!r)return false;r.answerCount=(r.answerCount||0)+1;if(r.answerMs==null)r.answerMs=r.ms;if(interrupted===true)r.interrupted=true;save();return true;}
 function snapshot(q,run){
  if(active?.key===run+':'+q.id)flush();const r=store().runs[run+':'+q.id];
  const ms=r?.answerMs??r?.ms;return {durationMs:r&&ms>=300&&ms<=600000?Math.round(ms):null,interrupted:r?.interrupted??null,seenBefore:r?.before??null,
   answerRevised:(r?.answerCount||0)>1,hintUsed:r?.hintUsed??false,family:q.family||q.subtopic||null,method:q.method||null,difficulty:q.difficultyBand||('legacy-level-'+q.level),pool:q.pool||'practice',evidenceVersion:1};
 }
 window.addEventListener('blur',()=>{if(active){flush();active.record.interrupted=true;save();}});
 document.addEventListener('visibilitychange',()=>{if(!active)return;if(document.visibilityState==='hidden'){flush();active.record.interrupted=true;save();}else if(active.record.answerMs==null)active.start=performance.now();});
 window.addEventListener('focus',()=>{if(active&&active.record.answerMs==null&&document.visibilityState!=='hidden')active.start=performance.now();});
 window.addEventListener('beforeunload',()=>{if(active){flush();active.record.interrupted=true;save();}});
 function median(values){if(!values.length)return null;const a=values.slice().sort((a,b)=>a-b),n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2;}
 function firsts(ev){const by=new Map();ev.slice().sort((a,b)=>a.at-b.at).forEach(e=>{if(!by.has(e.q))by.set(e.q,e);});return [...by.values()];}
 function groupStats(ev){const a=firsts(ev),answered=a.filter(e=>!e.skipped),dur=answered.filter(e=>e.durationMs!=null&&!e.interrupted).map(e=>e.durationMs);return {n:a.length,answered:answered.length,correct:answered.filter(e=>e.ok).length,skipped:a.length-answered.length,sessions:new Set(a.map(e=>e.run||e.id.slice(0,e.id.lastIndexOf(':')))).size,rate:a.length?Math.round(answered.filter(e=>e.ok).length/a.length*100):null,medianMs:median(dur),durN:dur.length};}
 function familyLabel(f){return BANK.find(q=>q.family===f)?.familyName||f;}
 function compare(ev){
  // Match observed metadata, not a claim of equivalent question difficulty.
  const groups=new Map();for(const e of firsts(ev).filter(e=>e.evidenceVersion===1&&e.seenBefore===0&&!e.hintUsed&&!e.answerRevised&&e.durationMs!=null&&!e.interrupted&&!e.skipped)){
   const k=JSON.stringify([e.family,e.difficulty,e.pool,e.instrument]);if(!groups.has(k))groups.set(k,{family:e.family,difficulty:e.difficulty,timed:[],untimed:[]});groups.get(k)[e.timed?'timed':'untimed'].push(e);
  }
  return [...groups.values()].map(g=>({...g,t:groupStats(g.timed),u:groupStats(g.untimed)})).filter(g=>g.t.n>=10&&g.u.n>=10&&g.t.sessions>=2&&g.u.sessions>=2);
 }
 function escj(t){return JSON.stringify(t).replace(/"/g,'&quot;');}
 window.goDeepParents=function(topic){
  pause();if(typeof mgStop==='function')mgStop();clearInterval(window.__qtm);clearInterval(window.__tm);
  const ev=(window.gaonEvents96?gaonEvents96():(S.learning?.events||[])).filter(e=>e.track===S.track&&(!topic||e.topic===topic));const groups=new Map();
  for(const e of ev){const family=e.family||e.sub||'ללא סיווג מפורט';const k=e.topic+' / '+family;if(!groups.has(k))groups.set(k,{name:family,label:familyLabel(family),topic:e.topic,ev:[]});groups.get(k).ev.push(e);}
  const comps=compare(ev);const methods=new Map(BANK.filter(q=>q.method).map(q=>[q.family,q.method]));
  const recommendations={
   'sum-symbols':'לחלק את הערך של שתי צורות זהות לשניים, ואז להציב בשורה הבאה.',
   'difference-symbols':'לבדוק אילו איברים מתבטלים כשמחברים שתי משוואות.',
   'balanced-bags':'להחליף צורה בערך הידוע שלה לפני שמחשבים את השאר.',
   'digit-place':'להפריד בין ספרת העשרות לספרת היחידות, לא לפרש ריבוע כסימן כפל.',
   'spatial-horizontal':'לסמן שורה אחת ולהחליף בין ימין לשמאל, בלי לשנות למעלה ולמטה.',
   'spatial-vertical':'להחליף בין השורה העליונה לתחתונה בלי להפוך את הכיוון בכל שורה.',
   'spatial-shift':'לעקוב אחר תא אחד ולהמשיך מן הקצה הימני חזרה לשמאלי.',
   'spatial-complement':'לבדוק כל תא, כולל תאים לבנים, ולהחליף מלא וריק.',
   'spatial-diagonal':'לעקוב אחר מיקום בעזרת מספר שורה ומספר טור ולהחליף ביניהם.',
   'undo-operations':'לצייר את השינויים לפי הסדר ואז לבטל כל פעולה מהסוף להתחלה.',
   'count-gaps-not-posts':'לצייר קודם את העצמים ולספור את הרווחים ביניהם בנפרד.',
   'round-up-for-remainder':'למלא קבוצות שלמות ולבדוק אם נשאר פריט שדורש קבוצה נוספת.',
   'equalize-before-halving':'להסיר תחילה את הכמות העודפת ורק אז לחלק לשניים.',
   'subtract-double-count':'לסמן מי נספר בשתי הקבוצות ולהסיר ספירה כפולה.',
   'change-total-then-divide':'לחשב בכמה השתנה הסכום, ואז לחלק את השינוי במספר הפריטים.',
   'combine-visible-features':'לסמן כל מקום כחול ולבדוק אם הוא מופיע באחד משני הדגמים לפחות.',
   'retain-common-features':'לשמור רק מקומות שמופיעים בשני הדגמים.',
   'remove-common-features':'להפריד בין מקומות משותפים למקומות שמופיעים פעם אחת בלבד.',
   'rotate-whole-pattern':'לעקוב אחר ריבוע בולט אחד בסיבוב, ואז לבדוק את יתר הדגם.'
  };
  const cards=[...groups.values()].map(g=>{const st=groupStats(g.ev),enough=st.n>=10&&st.sessions>=2,method=methods.get(g.name),suggest=enough&&st.rate<60?(recommendations[method]||'לחזור להסבר, לפתור בקצב נוח ולבדוק את אותו סוג חשיבה בשאלות אחרות.'):null;
   const timing=st.medianMs!=null?`חציון זמן פעיל עד לתשובה הראשונה: ${Math.round(st.medianMs/1000)} שניות (${st.durN} מענים ללא הפרעה מסומנת).`:'אין עדיין מדידות זמן מתאימות. נתונים ישנים אינם מקבלים זמן משוער.';
   return `<div class="card"><small>${esc(g.topic)}</small><h3>${esc(g.label)}</h3><p>${st.correct} נכונות מתוך ${st.n} שאלות שונות בניסיון הראשון שנרשם · ${st.skipped} ללא מענה · ${st.sessions} סבבים</p><p class="small">${timing}</p><p>${enough?(suggest?'מוקד תרגול אפשרי במידע שנאסף.':'אפשר להמשיך ולבדוק ביצוע בשאלות אחרות.'):'מעט מדי מידע לדפוס יציב. דרושים כאן לפחות 10 שאלות שונות בשני סבבים.'}</p>${suggest?'<p class="small">'+esc(suggest)+'</p>':''}<button class="btn secondary" onclick="goPlanet(${escj(g.topic)})">לתרגול בנושא</button></div>`;
  }).join('');
  view(topbar('פירוט דפוסי תרגול','goParents()')+`<div class="card"><b>ניתוח מקומי לפי כללים גלויים, לא AI</b><p>רואים מה קרה בתרגול ומציעים דרך להתאמן. אין כאן הערכה פסיכולוגית, אבחון קשב או חרדה, או חיזוי מחוננות.</p><p class="small">הפירוט מבדיל בין סוגי כללים ופעולות שסומנו בשאלות, לא בין יכולות פסיכולוגיות. סיווגי הקושי הם סיווגי כתיבה שלנו, לא כיול מחקרי. חשיפה לקטע קריאה משותף נחשבת היכרות גם בשאלה אחרת עליו. מענה ראשון פירושו הראשון שנרשם במכשיר, לא הוכחה שהשאלה מעולם לא נראתה.</p></div>`+
   `<h3>עם שעון ובלי שעון</h3><div class="card small">השוואה תופיע רק לאותו סוג שאלה, סיווג קושי, מאגר וסוג פעילות, עם 10 שאלות שונות ו-2 סבבים לפחות בכל צד. חזרות ידועות, שינויי תשובה, שימוש ברמז, דילוגים ומדידות שהופרעו אינם נכנסים להשוואת זמן. גם אז השאלות אינן מבחן מבוקר: אורך הקריאה, סדר האימון ועזרה מבחוץ עשויים להשפיע, ואי אפשר להסיק סיבה להבדל.</div>`+
   (comps.length?comps.map(g=>`<div class="card"><b>${esc(familyLabel(g.family))}</b><p>עם שעון: ${g.t.rate}% · חציון תשובה ראשונה ${Math.round(g.t.medianMs/1000)} שנ׳ (${g.t.n} שאלות). בלי שעון: ${g.u.rate}% · חציון תשובה ראשונה ${Math.round(g.u.medianMs/1000)} שנ׳ (${g.u.n} שאלות).</p><p class="small">תיאור מדגמים שונים, לא השפעה מוכחת של שעון ולא הסבר פסיכולוגי.</p></div>`).join(''):'<div class="card">אין כרגע מדגמים מתאימים להצגת השוואה. לא מוצג פער שעון מתוך שאלות לא תואמות או מעט תשובות.</div>')+
   '<h3>פעולות וסוגי שאלות</h3>'+(cards||'<div class="card">עדיין אין תשובות שנרשמו במסלול הזה.</div>')+`<div class="card small">החישוב נעשה באפליקציה, בלי שרת משלנו. גיבוי והעברת מכשיר של מערכת ההפעלה טרם נבדקו. מעבר למסך אחר, יציאה מריכוז החלון או יציאה מהאפליקציה עשויים להפוך זמן מענה ללא מתאים. גם מדידה נקייה אינה מדד ליכולת או קשב. היסטוריה משותפת במכשיר אינה מפרידה בין ילדים.</div>`);
 };
 window.LocalEvidence={begin,pause,markAnswer,usedHint:()=>{if(active)active.record.hintUsed=true;},snapshot,compare,groupStats,firsts};
})();
