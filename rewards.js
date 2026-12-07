// Local play rewards, not an ability ranking or a network score.
// No retroactive conversion of old scores or analysis records.
const PlayRewards=(function(){
 function state(){S.rewards=S.rewards||{points:{kids:0,older:0},ledger:{}};S.rewards.points=S.rewards.points||{};S.rewards.ledger=S.rewards.ledger||{};return S.rewards;}
 function claim(track,kind,id,points,coins){if(!['kids','older'].includes(track)||!id)return false;const e=state(),key=track+':'+kind+':'+id;if(e.ledger[key])return false;e.ledger[key]={points,coins,at:Date.now(),rule:'local-first-correct-v2',kind};e.points[track]=(e.points[track]||0)+points;S.coins=(S.coins||0)+coins;save();return true;}
 function bank(q,ok){if(!q||!ok||!targetEligible(q))return false;return claim(q.track,'question',q.id,100,1);}
 function rain(track,text,ok){if(!ok)return false;const m=String(text).match(/^\s*(\d+)\s*([+×])\s*(\d+)\s*$/);if(!m)return false;const n=[Number(m[1]),Number(m[3])].sort((a,b)=>a-b);return claim(track,'rain',n[0]+m[2]+n[1],10,1);}
 function points(track=S.track){return state().points[track]||0;}
 function totals(track=S.track){const a=Object.entries(state().ledger).filter(([k])=>k.startsWith(track+':'));return {points:points(track),claims:a.length,coinsEarned:a.reduce((s,[,r])=>s+(r.coins||0),0)};}
 return {state,claim,bank,rain,points,totals};
})();
