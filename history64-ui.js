/* Source64: unified verified-history surface for the dev52 account shell.
   Lists server pointers only (gaon_history64); every opened entry is revalidated
   from SQL through the game's own audited status route - never from local cache.
   Source65: entry content (game names, states, receipts) localizes he/ar.
   Arabic strings are a MACHINE DRAFT pending native Arabic educator review
   (same status as localization/README-AR.md); dev-shell chrome stays Hebrew. */
(function(root){'use strict';
const STR={
 he:{
  games:{'stars10-v1':'כוכבים','falling-stream51':'גשם חשבון','practice58-v1':'תרגול מאומת'},
  states:{submitted:'הוגש',open:'פתוח',expired:'פג',closed:'נסגר',paused:'מושהה',answered:'נענה'},
  open:'פתיחה ואימות מחדש מהשרת',toAccount:'לחשבון',toList:'לרשימה',title:'היסטוריה מאומתת שרת',
  about:'רשימת מצביעים בלבד מהשרת, לשם החשבון ולאישור הענן הנוכחי. פרטים נפתחים רק באימות מחדש מול SQL; לא מהמטמון ולא מדיווחים מסונכרנים.',
  empty:'אין עדיין פעילות שאושרה בשרת.',
  receipt:'תוצאה שאושרה בשרת: ',right:'נכונה',wrong:'לא נכונה',outOf10:' מתוך 10 נכונות · ',points:' נקודות',
  earned:' · נצברו ',firstCredit:' (זיכוי ראשון)',
  notSubmitted:'הסבב עדיין לא הוגש (',notAnswered:'הסיבוב עדיין לא נענה (',tail:')',
  serverState:'מצב שרת: ',rightAnswers:' תשובות נכונות · רמה ',
  rainClosed:'נסגר',rainPaused:'מושהה',rainActive:'פעיל',
  reread:'הפרטים נקראו כעת משרת הבדיקה ואומתו מחדש.'
 },
 ar:{ /* machine draft - pending native Arabic educator review */
  games:{'stars10-v1':'النجوم','falling-stream51':'مطر الحساب','practice58-v1':'تمرين موثّق'},
  states:{submitted:'سُلّم',open:'مفتوح',expired:'منتهي الصلاحية',closed:'مغلق',paused:'موقوف مؤقتًا',answered:'أُجيب'},
  open:'فتح وإعادة تحقق من الخادم',toAccount:'إلى الحساب',toList:'إلى القائمة',title:'سجل موثّق من الخادم',
  about:'قائمة مؤشرات فقط من الخادم، لهذا الحساب ولموافقة السحابة الحالية. تُفتح التفاصيل فقط بإعادة تحقق من SQL؛ لا من الذاكرة المؤقتة ولا من بلاغات متزامنة.',
  empty:'لا يوجد بعد نشاط مؤكد من الخادم.',
  receipt:'نتيجة مؤكدة من الخادم: ',right:'صحيحة',wrong:'غير صحيحة',outOf10:' من 10 صحيحة · ',points:' نقاط',
  earned:' · حُصدت ',firstCredit:' (رصيد أول)',
  notSubmitted:'الجولة لم تُسلَّم بعد (',notAnswered:'الجولة لم تُجَب بعد (',tail:')',
  serverState:'حالة الخادم: ',rightAnswers:' إجابات صحيحة · المستوى ',
  rainClosed:'مغلق',rainPaused:'موقوف مؤقتًا',rainActive:'نشط',
  reread:'قُرئت التفاصيل الآن من خادم الاختبار وأُعيد التحقق منها.'
 }
};
const GAME_KEYS=['stars10-v1','falling-stream51','practice58-v1'];
const STATE_KEYS=['submitted','open','expired','closed','paused','answered'];
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function checkList(r,child){if(r?.child!==child||!Array.isArray(r.entries)||r.scope!=='current-actor-and-consent-revision')throw Error('history response mismatch');for(const e of r.entries){if(!GAME_KEYS.includes(e.game)||typeof e.id!=='string'||!Number.isFinite(Date.parse(e.at))||!STATE_KEYS.includes(e.state))throw Error('history entry mismatch');}return r;}
function fmt(t,locale){const d=new Date(t),tag=locale==='ar'?'ar-IL':'he-IL';return d.toLocaleDateString(tag)+' '+d.toLocaleTimeString(tag,{hour:'2-digit',minute:'2-digit'});}
function renderList(r,locale){
 const t=STR[locale]||STR.he;
 const rows=r.entries.map((e,i)=>'<div class="card"'+(locale==='ar'?' lang="ar" dir="rtl"':'')+'><p><b>'+esc(t.games[e.game])+'</b> · '+esc(t.states[e.state])+' · '+esc(fmt(e.at,locale))+'</p><button class="btn secondary" onclick="Dev52.histOpen('+i+')">'+esc(t.open)+'</button></div>').join('');
 return '<button class="btn secondary" onclick="Dev52.home()">'+esc(t.toAccount)+'</button><div class="card"'+(locale==='ar'?' lang="ar" dir="rtl"':'')+'><h2>'+esc(t.title)+'</h2><p>'+esc(t.about)+'</p></div>'+(rows||'<div class="card"'+(locale==='ar'?' lang="ar" dir="rtl"':'')+'><p>'+esc(t.empty)+'</p></div>');
}
async function bind(ctx){
 const locale=ctx.locale==='ar'?'ar':'he';
 const r=checkList(await ctx.account.run('history64',{child:ctx.child}),ctx.child);
 ctx.last=r.entries;ctx.screen(renderList(r,locale));return r;
}
async function open(ctx,i){
 const locale=ctx.locale==='ar'?'ar':'he',t=STR[locale];
 const e=ctx.last?.[i];if(!e)throw Error('history entry missing');
 let html;
 if(e.game==='stars10-v1'){
  const s=await ctx.account.run('starsStatus50',{session:e.id});
  if(s?.id!==e.id||s.game!=='stars10-v1')throw Error('stars status mismatch');
  html=s.receipt?'<p>'+esc(t.receipt)+s.receipt.right+esc(t.outOf10)+s.receipt.run_score+esc(t.points)+'</p>':'<p>'+esc(t.notSubmitted)+esc(t.states[e.state])+esc(t.tail)+'</p>';
 }else if(e.game==='falling-stream51'){
  const s=await ctx.account.run('rainStatus51',{session:e.id});
  if(s?.id!==e.id||s.game!=='falling-stream51')throw Error('rain status mismatch');
  html='<p>'+esc(t.serverState)+s.score+esc(t.points)+' · '+s.right+esc(t.rightAnswers)+s.level+' · '+(s.closed?esc(t.rainClosed):s.paused?esc(t.rainPaused):esc(t.rainActive))+'</p>';
 }else{
  const s=await ctx.account.run('practiceStatus58',{session:e.id});
  if(s?.id!==e.id||s.game!=='practice58-v1')throw Error('practice status mismatch');
  html=s.result?'<p>'+esc(t.receipt)+(s.result.correct?esc(t.right):esc(t.wrong))+esc(t.earned)+s.result.earned_points+esc(t.points)+(s.result.new_credit?esc(t.firstCredit):'')+'</p>':'<p>'+esc(t.notAnswered)+esc(t.states[e.state])+esc(t.tail)+'</p>';
 }
 ctx.screen('<button class="btn secondary" onclick="Dev52.history()">'+esc(t.toList)+'</button><div class="card"'+(locale==='ar'?' lang="ar" dir="rtl"':'')+'><h2>'+esc(t.games[e.game])+' · '+esc(fmt(e.at,locale))+'</h2>'+html+'<p>'+esc(t.reread)+'</p></div>');
}
root.History64UI={bind,open,checkList};if(typeof module!=='undefined')module.exports=root.History64UI;
})(typeof window==='undefined'?globalThis:window);
