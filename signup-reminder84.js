/* Sign-up reminder banner, vc84 (approved by Yotam 2026-11-25 07:28 IST).
 * Shows a small dismissible banner at the top of the home screens (welcome + track home)
 * for signed-out devices only, after the first completed practice session, at most once
 * a day (dismissal holds until the next local day). Never blocks practice, never shows
 * for saved/verified accounts, never reads or migrates progress. The sign-up button opens
 * the existing native parent-account screen (same entry as the top-bar icon).
 * Body wording replaced 2026-11-25 07:57 with the corrected cloud-consent wording
 * approved verbatim by the owner (main relay 07:53:16, "מאשר"). Do not edit without a new approval. */
(function(root){'use strict';
var KEY_P='gaon.reminder84.practiced', KEY_D='gaon.reminder84.dismissedOn';
function store(k,v){try{if(v===undefined)return root.localStorage?localStorage.getItem(k):null;localStorage.setItem(k,v);}catch(e){return null;}return null;}
function practiced(){return store(KEY_P)==='1';}
function today(){try{return new Date().toLocaleDateString('en-CA');}catch(e){return String(Date.now()).slice(0,8);}}
function dismissedToday(){return store(KEY_D)===today();}
function accountFree(){
 try{
  if(typeof root.GaonPracticeFiles?.savePdf!=='function')return false;
  if(root.prompt('gaon-parent-account78','available')!=='parent-account78-ready')return false;
  var raw=root.prompt('gaon-parent-account78','status125');
  if(!raw)return true;
  var st=JSON.parse(raw);
  return !(st&&(st.phase==='saved'||st.phase==='verified'));
 }catch(e){return false;}
}
var onHome=false;
function remove(){var el=document.getElementById('signupReminder84');if(el)el.remove();}
function apply(){
 var app=document.getElementById('app');if(!app)return;
 if(!onHome||dismissedToday()||!practiced()||!accountFree()){remove();return;}
 if(document.getElementById('signupReminder84'))return;
 var box=document.createElement('div');
 box.id='signupReminder84';box.setAttribute('role','note');
 box.style.cssText='max-width:960px;margin:8px auto 0;padding:10px 12px;box-sizing:border-box;direction:rtl;background:#f3efff;border:1px solid #6d56dc;border-radius:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center';
 var txt=document.createElement('div');txt.style.cssText='flex:1;min-width:200px';
 var t=document.createElement('b');t.textContent='רוצים שההתקדמות תישמר?';t.style.cssText='display:block;font-size:15px;color:#3c2a8a';
 var p=document.createElement('span');p.textContent='עם חשבון הורה אפשר להפעיל שמירת תרגול בענן (באישור הורה). התרגול נשמר מההפעלה ואילך ומחכה לכם גם אחרי התקנה מחדש. תרגול מקומי שכבר נעשה אינו עובר לענן.';p.style.cssText='display:block;font-size:13px;line-height:1.5;color:#444';
 txt.append(t,p);
 var join=document.createElement('button');join.type='button';join.className='btn primary';join.textContent='הרשמה';join.style.cssText='margin:0;padding:8px 18px;font-size:14px';
 join.onclick=function(){try{if(root.GaonAccountEntry117&&typeof root.GaonAccountEntry117.open==='function'){root.GaonAccountEntry117.open();return;}root.prompt('gaon-parent-account78','open');}catch(e){}};
 var later=document.createElement('button');later.type='button';later.className='btn secondary';later.textContent='לא עכשיו';later.style.cssText='margin:0;padding:8px 14px;font-size:14px';
 later.onclick=function(){store(KEY_D,today());remove();};
 box.append(txt,join,later);
 app.before(box);
}
if(typeof root.view==='function'){var oldView=root.view;root.view=function(){onHome=false;var r=oldView.apply(this,arguments);apply();return r;};}
if(typeof root.goWelcome==='function'){var oldW=root.goWelcome;root.goWelcome=function(){var r=oldW.apply(this,arguments);onHome=true;apply();return r;};}
if(typeof root.goHome==='function'){var oldH=root.goHome;root.goHome=function(){var r=oldH.apply(this,arguments);onHome=true;apply();return r;};}
if(typeof root.finishRound==='function'){var oldF=root.finishRound;root.finishRound=function(){store(KEY_P,'1');return oldF.apply(this,arguments);};}
if(document.getElementById('app')&&(document.querySelector('#app .hero-art')||document.querySelector('#app .planetgrid')))onHome=true;
apply();
})(window);
