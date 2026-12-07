/* Structural corruption guard, not full data validation or a migration.
   Preserve the exact raw storage on failure. Do not repair records by guessing. */
(function(root){
 'use strict';
 const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 function valid(x){
  if(!record(x))return false;
  const maps=['stars','mistakes','stages','stageCoins','topicDone','examBest','examRewarded','onboarding','curriculumMigrated','responses12','rewards','evidence','learning','followups17','daily','stageDone','diamondStages','diamondMedals','diamondSpend','fixedQ107','wrong107','recordsBroken107','roundsN107'];
  for(const k of maps)if(x[k]!=null&&!record(x[k]))return false;
  if(x.trial30!=null){if(!record(x.trial30)||Object.keys(x.trial30).some(k=>!['kids','older'].includes(k)))return false;for(const s of Object.values(x.trial30)){if(!record(s)||s.version!==1||!record(s.topics)||!record(s.games))return false;for(const m of [s.topics,s.games])if(Object.values(m).some(v=>!Number.isFinite(v)||v<0))return false;}}
  if(x.learning!=null&&(!Array.isArray(x.learning.events)||!x.learning.events.every(e=>record(e)&&typeof e.id==='string'&&typeof e.q==='string'&&Number.isFinite(e.at))))return false;
  if(x.evidence!=null&&(!record(x.evidence.seen)||!record(x.evidence.runs)))return false;
  for(const k of ['points','ledger'])if(x.rewards?.[k]!=null&&!record(x.rewards[k]))return false;
  if(x.followups17!=null&&(!record(x.followups17.processed)||!record(x.followups17.queue)))return false;
  for(const k of ['session','assessment','starRound'])if(x[k]!=null&&!record(x[k]))return false;
  return true;
 }
 root.validStorage20=valid;if(typeof module!=='undefined')module.exports={valid};
})(typeof window==='undefined'?globalThis:window);
