/* One fixed printable training form per track. No network access. */
(function(){
 'use strict';
 const valid=/^(kids|older)-(questions|answer-sheet|key)\.pdf$/;
 const exams=goExams;
 window.goExams=function(){exams();document.querySelector('#app>.card')?.insertAdjacentHTML('afterend','<button class="btn" onclick="printMenu15()">מבחן אחד להדפסה · שלושה קבצים נפרדים</button>');};
 window.printMenu15=function(){
  const track=S.track==='kids'?'kids':'older',young=track==='kids';
  view(topbar('מבחן אימון להדפסה','goExams()')+'<div class="card"><h2>טופס קבוע 1 · '+(young?'ב׳–ג׳':'ו׳ לקראת ז׳')+'</h2><p>מבחן אחד להדפסה למסלול הזה, בשלושה קבצים נפרדים. שאר מבחני הנושא והסימולציות נפתרים בטלפון.</p><p>'+(young?'50':'60')+' שאלות. השאלות מתוך מאגר ההערכה ועלולות לחזור גם במבחנים בטלפון. זהו אימון, לא מבחן רשמי ולא העתק מאומת של המבנה, הזמן או הקושי הרשמי.</p><p>בטופס הנייר מסמנים בחירה אחת בכל שאלה. שאלות הקלדה וסידור מהטלפון הותאמו כאן לבחירה מתוך אפשרויות.</p></div><div class="card"><h3>שלושת החלקים</h3>'+[
   ['questions','1. חוברת שאלות',young?'19 עמודים':'20 עמודים'],
   ['answer-sheet','2. דף סימון ריק לילד','עמוד אחד · בלי פתרונות'],
   ['key','3. פתרונות והסברים להורה',young?'17 עמודים · להורה בלבד':'21 עמודים · להורה בלבד']
  ].map(x=>'<button class="btn" onclick="savePrint15(\''+track+'-'+x[0]+'.pdf\')">'+x[1]+'</button><p class="small">'+x[2]+'</p>').join('')+'<p id="printStatus15" role="status"></p></div><div class="card"><h3>שמירה והדפסה</h3><p>באנדרואיד בוחרים היכן לשמור כל PDF בחלונית המערכת. לאחר השמירה פותחים אותו באפליקציית הקבצים, ובוחרים הדפסה או מעבירים למחשב. אין חובה להקליד שם ואין העלאת נתונים.</p><p>לפני התחלה הורה בוחר זמן אימון. שומרים את הפתרונות בנפרד עד שהילד מסיים. דף הסימון ריק ומיועד לתרגול סימון בלבד.</p><p class="small">ההדפסה תלויה במכשיר, ביישום ה־PDF ובמדפסת. מסלול השמירה וההדפסה במכשיר אנדרואיד פיזי עדיין לא נבדק.</p></div>');
 };
 window.savePrint15=function(name){
  if(!valid.test(name))return;
  if(name.endsWith('-key.pdf')&&!confirm('זהו קובץ הפתרונות להורה. לפתוח רק לאחר סיום האימון?'))return;
  const status=document.getElementById('printStatus15');
  if(window.GaonPracticeFiles?.savePdf){window.GaonPracticeFiles.savePdf(name);if(status)status.textContent='בחרו מיקום בחלונית השמירה. הודעת המערכת תודיע אם נשמר או בוטל.';return;}
  if(status){status.textContent='';const a=document.createElement('a');a.href='print/'+name;a.download='gaon-practice-'+name;a.target='_blank';a.rel='noopener';a.className='btn';a.textContent='פתיחת PDF בדפדפן';status.appendChild(a);status.appendChild(document.createTextNode('פתחו את ה־PDF ושמרו מתפריט הדפדפן. שמירה אוטומטית אינה נתמכת בכל דפדפן.'));}
 };
})();
