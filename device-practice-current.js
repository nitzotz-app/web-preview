/* Source-only isolated local topic practice. Existing trial limits retained; no paid access or server history. */
(function(root){'use strict';const selected=S.track;if(!root.GAON_CHILD82||!root.GAON_STATE_STORE37||root.GAON_STORAGE_FAULT18||!['kids','older'].includes(selected))throw Error('isolated practice bootstrap required');
let locked=false;const ar=()=>S.settings28?.language==='ar',say=(he,a)=>ar()?a:he;
function fault(){locked=true;clearInterval(root.__qtm);try{root.LocalEvidence?.pause();}catch(e){}app.innerHTML='<section class="card" role="alert"><h2>השמירה לא אושרה</h2><p>נדרשת פתיחה מחדש דרך ההורה. לא בוצע איפוס או יבוא נתונים.</p><button class="btn" onclick="NativeWorkspace47Store.exit()">חזרה</button></section>';}
root.addEventListener('gaon-storage-fault18',fault);const draw=view;view=function(html){if(!locked&&!root.GAON_STORAGE_FAULT18){draw(html);document.querySelectorAll(".side28,.progress25,.today28").forEach(x=>x.remove());}else fault();};
function exit(){try{root.NativeWorkspace47Store.exit();}catch(e){fault();}}
root.goParents=root.goWelcome=exit;
topbar=function(title,back){return '<div class="topbar"><button class="iconbtn" onclick="'+back+'">'+say('חזרה','رجوع')+'</button><b>'+esc(title)+'</b><span></span></div>';};
root.goTrack=function(t){if(t!==selected)throw Error('child track immutable');root.goHome();};
root.goHome=function(){if(locked)return;clearInterval(root.__qtm);root.LocalEvidence?.pause();document.body.className=selected;document.documentElement.lang=ar()?'ar':'he';const topics=selected==='kids'?KIDS_TOPICS:OLDER_TOPICS;view(topbar(say('התרגול המקומי שלי','تدريبي المحلي'),'goParents()')+'<section class="card" data-device-practice-current><h2>'+esc(root.GaonDevicePracticeLabelCurrent())+'</h2><p>'+say('בדיקת מקור פרטית: שאלת התנסות אחת בכל נושא. התשובות נשמרות רק בתיק הילד במכשיר. אין סנכרון, דירוג, תשלום או יבוא התקדמות משותפת.','فحص تطوير خاص: سؤال تجريبي واحد في كل موضوع. تُحفظ الإجابات في ملف الطفل على الجهاز فقط. لا مزامنة أو تصنيف أو دفع أو استيراد تقدّم مشترك.')+'</p></section><div class="planetgrid">'+topics.map(t=>'<button class="planet" onclick="goPlanet('+esc(JSON.stringify(t.id))+')"><b>'+esc(t.name)+'</b></button>').join('')+'</div>');};
function limited(){if(locked)return;view(topbar(say('ההתנסות בנושא הסתיימה','انتهت التجربة في هذا الموضوع'),'goHome()')+'<section class="card" data-device-practice-limit><p>'+say('התשובות נשמרות רק במכשיר. אפשר לבחור נושא אחר. אין כאן רכישה או פתיחת מנוי.','تُحفظ الإجابات على الجهاز فقط. يمكن اختيار موضوع آخر أو العودة لولي الأمر. لا شراء أو فتح اشتراك هنا.')+'</p><button class="btn" onclick="goHome()">'+say('לבחירת נושא','اختيار موضوع')+'</button></section>');}
root.trialParent30=root.trialPlans30=root.goPacks=limited;
// This narrow trial enters the actual topic path without an automatic media prelude.
const planet=root.goPlanet;root.goPlanet=function(topic){return planet(topic,true);};
root.topicExplain14=function(topic){return root.goRecapView(topic);};root.openTopicClip14=limited;
for(const name of ['goTest','goTimed','goMath','goGames','goShop','goExams','printMenu15','savePrint15','goCompanion82','goReport','goParentReport','goStars','goRain','goMissions25','goSettings28'])root[name]=limited;
const style=document.createElement('style');style.textContent='.topbar{display:grid;grid-template-columns:70px minmax(0,1fr) 70px;align-items:center;gap:6px}.topbar>b{min-width:0;text-align:center;overflow-wrap:anywhere;font-size:18px}.topbar .iconbtn{width:70px;min-width:0;font-size:14px;padding:6px;box-sizing:border-box}';document.head.appendChild(style);
root.goHome();
})(window);
