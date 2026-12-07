/* Confirmed trial UX30. Local preview only, not an entitlement or payment security boundary.
 * No paid unlock is exposed. Production must replace with verified account/receipt enforcement.
 */
(function(root){'use strict';
const version=1;
function makeState(){return {version,topics:{},games:{}};}
function valid(s){return !!s&&s.version===version&&s.topics&&s.games&&typeof s.topics==='object'&&typeof s.games==='object';}
root.Trial30QA={makeState,valid};if(typeof module!=='undefined')module.exports=root.Trial30QA;if(typeof document==='undefined')return;
// 22 Nov (Yotam's call): testers get full free access while billing is not connected.
// The trial wall below is disabled so every topic, game, exam, simulation and placement
// stays open. Learning level gates (learning.js, the 20%-attempt rule) still apply to
// everyone, testers included. Re-enable when verified parent accounts and real billing
// are connected.
return;
function state(){S.trial30=S.trial30||{};if(S.trial30[S.track]===undefined)S.trial30[S.track]=makeState();if(!valid(S.trial30[S.track]))throw Error('invalid local trial state');return S.trial30[S.track];}
function used(kind,key){return Object.hasOwn(state()[kind],key);}
function mark(kind,key){if(!used(kind,key)){state()[kind][key]=Date.now();save();}}
root.trialParent30=function(){LocalEvidence.pause();mgStop();clearInterval(window.__qtm);view(topbar('ממשיכים עם הורה','goHome()')+'<div class="card center"><h2>רוצים להמשיך להתאמן?</h2><p>בקשו מהורה להצטרף לבחירת מנוי. ילדים לא יכולים לרכוש בעצמם.</p><p>ההתנסות כוללת תרגיל אחד בכל נושא וסבב אחד בכל משחק. מבחנים, סימולציות, מיפוי והורדת מבחן אינם כלולים.</p><button class="btn primary" onclick="trialPlans30()">להורה: פרטי המנויים</button><button class="btn secondary" onclick="goHome()">לחזרה להתנסות שעדיין פתוחה</button><p class="small">תצוגת פיתוח מקומית. גבייה ופתיחת מנוי בתשלום עדיין אינן מחוברות.</p></div>');};
const packs=goPacks;root.goPacks=function(){return trialParent30();};root.trialPlans30=function(){packs();app.insertAdjacentHTML('afterbegin','<div class="card"><b>מידע להורה בלבד</b><p>אין כאן תשלום או פתיחת גישה. נדרש חשבון הורה מאומת ומערכת חיוב לפני הפעלה.</p></div>');};
// Deny every ordinary and resumed assessment/export entry, not just its menu button.
for(const name of ['goExams','placementOffer','assessmentSetup','summarySetup','simulationSetup15','beginAssessment','resumeAssessment','startSection','printMenu15','savePrint15','reviewAssessment','assessmentResults'])if(typeof root[name]==='function')root[name]=()=>trialParent30();
const track=goTrack;root.goTrack=function(t){S.onboarding=S.onboarding||{};S.onboarding[t]=true;return track(t);};
const show=showQuestion;showQuestion=function(q,idx,total,isTest){if(!q)return;if(isTest||q.pool==='assessment'||used('topics',q.topic))return trialParent30();return show(q,idx,total,false);};
const answer= root.answer;root.answer=function(i,idx,total,isTest){const q=BANK.find(q=>q.id===S.session?.qs?.[idx]);if(!q||isTest||used('topics',q.topic))return trialParent30();const before=(S.learning?.events||[]).length;const result=answer(i,idx,total,false);if((S.learning?.events||[]).length>before)mark('topics',q.topic);return result;};
const next=root.nextQ;root.nextQ=function(idx,total,isTest){const q=BANK.find(q=>q.id===S.session?.qs?.[idx]);if(q&&used('topics',q.topic))return trialParent30();return next(idx,total,isTest);};
const topic=root.goPlanet;root.goPlanet=function(t,...args){if(used('topics',t))return trialParent30();return topic(t,...args);};
const gameStarts={startMath:'math',startStars:'stars',startShape14:'shape',startDetective14:'detective',startPipeline14:'pipeline',startAdvanced14:'advanced',youngPattern14:'pattern',learnKnowledge:'knowledge'};
Object.assign(gameStarts,{resumeShape14:'shape',resumeDetective14:'detective',resumePipeline14:'pipeline',resumeAdvanced14:'advanced',resumeStars:'stars'});
for(const [name,key]of Object.entries(gameStarts)){const f=root[name];if(typeof f!=='function')continue;root[name]=function(...args){if(used('games',key))return trialParent30();return f(...args);};}
function after(name,key,test){const f=root[name];if(typeof f!=='function')return;root[name]=function(...args){const result=f(...args);if(test(...args))mark('games',key);return result;};}
after('showStarsResult','stars',()=>S.starRound?.done&&S.starRound.track===S.track);
after('patternAnswer14','pattern',ok=>ok===true);
after('nextKnowledge','knowledge',()=>S.knowledge?.idx>=S.knowledge?.ids?.length);
const over=mgOver;mgOver=function(){const result=over();mark('games','math');return result;};
after('shapeMove14','shape',()=>{const s=experience14QA.shape;return !!s&&s.current.every((v,i)=>v===s.target[i]);});
after('checkDetective14','detective',()=>{const g=experience14QA.game;return !!g&&g.picked.every((v,i)=>v===g.answer[i]);});
after('pipeTransfer14','pipeline',()=>pipeline14QA.game?.solved&&pipeline14QA.game?.transfer);
after('advancedCheck14','advanced',()=>{const g=advanced14QA.game;return !!g&&new Set(g.picked).size===5&&g.clues.every(c=>advanced14QA.passes(g.picked,c));});
// Menu isn't a sales surface. Keep locked assessment entries discoverable, but unable to open.
const old=view;view=function(html){old(html);document.querySelectorAll('[onclick="goPacks()"]')?.forEach(b=>b.remove());};
})(typeof window==='undefined'?globalThis:window);
