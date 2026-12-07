/* vc104 V1: planets screen cleanup + mapping card. Wraps existing screens, no existing handler is replaced. */
(function(root){'use strict';
var later={};
function app(){return document.getElementById('app');}
function mapped(track){
  try{
    if(S.mappingDone103&&S.mappingDone103[track])return true;
    /* Backfill for finished mappings made before this code: baseline events are written all at once when a mapping is
       completed (completeAssessment), never per question, so an abandoned mapping leaves no baseline event. Derived each time, never saved. */
    var ev=(S.learning&&S.learning.events)||[];
    for(var i=0;i<ev.length;i++){var e=ev[i];if(e&&e.track===track&&(e.mode==='baseline'||e.instrument==='baseline'))return true;}
    var a=S.assessment;if(a&&a.done&&a.mode==='baseline'&&a.track===track)return true;
  }catch(x){}
  return false;
}
/* Flag is set at completion only: assessmentResults runs right after completeAssessment marks a baseline run done. */
var ar=root.assessmentResults;
if(typeof ar==='function')root.assessmentResults=function(){
  try{var a=S.assessment;if(a&&a.done&&a.mode==='baseline'&&a.track){S.mappingDone103=S.mappingDone103||{};if(!S.mappingDone103[a.track]){S.mappingDone103[a.track]=Date.now();save();}}}catch(x){}
  return ar.apply(this,arguments);
};
function inProgress(track){
  try{var a=S.assessment;if(!a||a.done||a.track!==track)return false;if(typeof targetAssessment==='function'&&!targetAssessment(a))return false;return true;}catch(x){return false;}
}
function card(track,again){
  var a=app();if(!a)return;var grid=a.querySelector('.planetgrid');
  var c=document.createElement('div');c.className='card vc104-map';c.style.cssText='margin:10px 0;text-align:center';
  if(inProgress(track)){
    var b=document.createElement('button');b.className='btn primary';b.style.cssText='margin:0';b.textContent='להמשיך את המבחן שהתחלנו';b.setAttribute('onclick','resumeAssessment()');c.append(b);
  }else if(!mapped(track)&&!later[track]){
    var m=document.createElement('button');m.className='btn primary';m.style.cssText='margin:0 0 6px';m.textContent='נתחיל במיפוי קצר';m.setAttribute('onclick','placementOffer()');
    var l=document.createElement('button');l.className='btn secondary';l.style.cssText='margin:0;padding:8px';l.textContent='לא עכשיו';
    l.addEventListener('click',function(){later[track]=true;again();});c.append(m,l);
  }else return;
  if(grid)grid.before(c);else{var anchor=a.querySelector('.card.center')||a.querySelector('.topbar');if(anchor)anchor.after(c);else a.append(c);}
}
function clean(){
  var a=app();if(!a)return;
  a.querySelectorAll('.card.center .small').forEach(function(e){if(e.textContent.trim()==='מסלול ב׳-ג׳ · הכנה למבחן המחוננים לאחר הסינון · ללא מסלול איתור')e.textContent='מסלול ב׳-ג׳ · הכנה למבחן המחוננים';});
  a.querySelectorAll('.gamesbanner').forEach(function(e){e.remove();});
  ['goTimed()','goExams()','goShop()','goKnowledge()','placementOffer()','resumeAssessment()'].forEach(function(o){a.querySelectorAll('button[onclick="'+o+'"]').forEach(function(e){if(!e.closest('.topbar,.side28,.vc104-map'))e.remove();});});
}
var t=root.goTopics14;
if(typeof t==='function')root.goTopics14=function(){var r=t.apply(this,arguments);clean();card(S.track,root.goTopics14);return r;};
var o=root.goOlderTopics;
if(typeof o==='function')root.goOlderTopics=function(){var r=o.apply(this,arguments);card(S.track,root.goOlderTopics);return r;};
})(window);
