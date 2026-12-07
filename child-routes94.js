/* Ordinary family navigation. Legacy unassigned app pages remain unchanged. */
(function(root){'use strict';if(!root.GAON_CHILD82)return;
const ar=()=>S.settings28?.language==='ar',t=(he,arabic)=>ar()?arabic:he;
const topics=()=>S.track==='kids'?KIDS_TOPICS:OLDER_TOPICS;
function button(text,click,primary=false){const b=document.createElement('button');b.className='btn '+(primary?'primary':'secondary');b.textContent=text;b.onclick=click;return b;}
// These entrances never invoke the old local game trial/scorer, even on resume.
for(const name of ['goMath','startMath'])root[name]=()=>goChildRain87();
for(const name of ['goTest','startStars','resumeStars','confirmNewStars'])root[name]=()=>goChildStars85();
root.goCompanion82=()=>goCompanion88();
root.goTimed=function(){view(topbar(t('תרגול עם שעון לכל שאלה','تمرين بمؤقّت لكل سؤال'),'goHome()')+'<div class="card"><p>'+t('בוחרים נושא. 45 שניות לשאלה במסלול הצעיר, 60 במסלול הבוגר. זמני אימון, לא זמנים רשמיים. עד שש שאלות; ללא מנוי נשארת רק התנסות בשאלה אחת בכל נושא.','نختار موضوعًا. 45 ثانية لكل سؤال للصغار، 60 للكبار. أوقات تدريب، لا أوقات رسمية. حتى ستة أسئلة؛ بلا اشتراك تبقى تجربة سؤال واحد لكل موضوع فقط.')+'</p></div><div id="timed95-topics"></div>');for(const topic of topics())document.getElementById('timed95-topics').appendChild(button(root.Locale35?.text(topic.name)||topic.name,()=>goStage93(topic.id,'timed')));};
root.startTimed=topic=>goStage93(topic,'timed');
root.placementOffer=()=>goChildExam89('baseline');
root.summarySetup=topic=>goSummary86(topic);
root.simulationSetup15=()=>goChildExam89('simulation');
root.assessmentSetup=(mode,topic)=>mode==='summary'?goSummary86(topic):goChildExam89(mode);
root.goExams=function(){view(topbar(t('מבחנים','اختبارات'),'goHome()')+'<div class="card"><h2>'+t('בוחרים דרך לתרגל','نختار طريقة التمرين')+'</h2><p>'+t('מבחנים דורשים מנוי של הילד הנוכחי ואישור ענן של ההורה. הגישה נבדקת בתחילת הפעילות. אין רכישה כאן.','تتطلب الاختبارات اشتراك الطفل الحالي وإذن السحابة من ولي الأمر. يُفحص الوصول عند البدء. لا شراء هنا.')+'</p><p>'+t('הערכה מהתרגול בלבד, לא אבחון או תחזית. מבנה וזמני האימון אינם הבטחה למתכונת המבחן הרשמי.','تقييم من التمرين فقط، لا تشخيص أو توقّع. بنية التدريب وأوقاته ليست ضمانًا لشكل الامتحان الرسمي.')+'</p></div><div id="assessment94"></div>');const e=document.getElementById('assessment94');
if(S.exam89?.id)e.appendChild(button(t('המשך או תוצאת מבחן הפרקים השמור','متابعة أو نتيجة اختبار الأقسام المحفوظ'),()=>goChildExam89()));
if(S.summary86?.id)e.appendChild(button(t('המשך או תוצאת מבחן הנושא השמור','متابعة أو نتيجة اختبار الموضوع المحفوظ'),()=>goSummary86()));
for(const [mode,name]of [['extended',t('מבחן תרגול מורחב','اختبار تدريبي موسّع')],['simulation',t('סימולציה עם שעון לכל פרק','محاكاة بمؤقّت لكل قسم')],['baseline',t('מאיפה להתחיל? (ללא שעון)','تقييم افتتاحي اختياري، بلا مؤقّت')]])e.appendChild(button(name,()=>goChildExam89(mode),true));
const h=document.createElement('h3');h.textContent=t('מבחן סיכום לכל נושא','اختبار تلخيصي لكل موضوع');e.appendChild(h);for(const topic of topics())e.appendChild(button(root.Locale35?.text(topic.name)||topic.name,()=>goSummary86(topic.id)));
};
// Old fixed/local assessment launchers cannot bypass the family paid/private route.
for(const name of ['goExam','legacyExams','beginAssessment','resumeAssessment','startSection','reviewAssessment','assessmentResults'])root[name]=()=>goExams();
const home=root.goHome;root.goHome=function(){const out=home.apply(this,arguments);document.querySelectorAll('[data-preview-entry94],button[onclick^="dueReview17("]').forEach(e=>e.remove());
const e=document.createElement('section');e.id='family94';e.className='card';const p=document.createElement('p');p.textContent=t('יתרות המכשיר שלמעלה נפרדות מהיתרות שמוצגות בסיום הפעילויות. אין המרה או איחוד ביניהן.','أرصدة الجهاز أعلاه منفصلة عن الأرصدة المعروضة بعد الأنشطة. لا تحويل أو دمج بينهما.');e.appendChild(p);e.appendChild(button(t('חזרה על טעויות מאומתות','مراجعة الأخطاء الموثّقة'),()=>goMistakes()));e.appendChild(button(t('חזרה מאוחרת בדוגמה חדשה','مراجعة مؤجّلة بمثال جديد'),()=>dueReview17()));e.appendChild(button(t('מבחנים ומיפוי','اختبارات وتقييم افتتاحي'),()=>goExams()));if(S.track==='kids')e.appendChild(button(t('אוסף החברים שלי','مجموعة أصدقائي'),()=>goCompanion88()));app.appendChild(e);return out;};
})(window);
