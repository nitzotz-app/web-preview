/* 172 progress snapshot sync (web layer). Local-first: never deletes local data, only merges.
   Everything goes through native (prompt bridge). No token, id or URL here. Off until native meta says so. */
(function(root){'use strict';
var G=root.GaonSnapshot172;
if(!G||!root.GAON_CHILD82||typeof root.prompt!=='function')return;
var V22B=true; /* server accepts inv, charsOwned107, diamondSpend since v22b */
var st={state:'idle',version:0,lastHash:'',timer:null,busy:false,flagRetryAt:0,lastAttempt:0,lastResume:0,roundCount:0};
function bridge(o){var raw=root.prompt('gaon-child82',JSON.stringify(o));if(typeof raw!=='string'||!raw)throw Error('native');var r=JSON.parse(raw);if(!r||typeof r!=='object'||Array.isArray(r))throw Error('native');return r;}
function nat(k,f){return new Promise(function(res,rej){var o={op:'snapshot172',k:k};for(var j in f)o[j]=f[j];var r;try{r=bridge(o);}catch(e){rej(Error('native'));return;}
 if(r.error){res(r);return;}if(!r.job){rej(Error('native'));return;}
 var n=0;(function poll(){var p;try{p=bridge({op:'snapshot172',k:'poll',job:r.job});}catch(e){rej(Error('native'));return;}
  if(p.pending){if(++n>300){rej(Error('timeout'));return;}setTimeout(poll,300);return;}res(p);})();});}
function prices(){var shop={};try{(typeof SHOP_ITEMS!=='undefined'?SHOP_ITEMS:[]).forEach(function(i){shop[i.id]=i.price||0;});}catch(e){}return {shop:shop,chars:root.GaonCharPrices172||{}};}
function local(){return G.build(S,S.track);}
function canon(v){if(Array.isArray(v))return v.map(canon);if(v&&typeof v==='object'){var o={};Object.keys(v).sort().forEach(function(k){o[k]=canon(v[k]);});return o;}return v;}
function hash(o){var s=JSON.stringify(canon(o)),h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)+':'+s.length;}
function wire(snap){return G.toWire(snap,{v22b:V22B,savedAt:new Date().toISOString().replace(/\.\d+Z$/,'Z')});}
function decP(map){var o={};Object.keys(map||{}).forEach(function(k){o[G.decKeyP(k)]=map[k];});return o;}
function dec(map){var o={};Object.keys(map||{}).forEach(function(k){o[G.decKey(k)]=map[k];});return o;}
/* Apply merged fields onto S. Only whitelisted fields, only additions or monotonic changes. */
function apply(m){var F=m.fields;
 ['stars','stages','stageDone','stageCoins','topicDone','levelsSeen','levelUnlockNoted','examBest','examRewarded','diamondStages','diamondMedals'].forEach(function(k){if(F[k]){S[k]=Object.assign(S[k]&&typeof S[k]==='object'?S[k]:{},(k==='stageDone'||k==='diamondStages')?decP(F[k]):dec(F[k]));}});
 if(F.mathScores){S.mathScores=S.mathScores&&typeof S.mathScores==='object'?S.mathScores:{};['kids','older'].forEach(function(t){var R=F.mathScores[t];if(!R)return;var cur=Array.isArray(S.mathScores[t])?S.mathScores[t]:[],seen={};cur.forEach(function(x){seen[G.mathKey(x)]=1;});R.forEach(function(x){if(!seen[G.mathKey(x)]){seen[G.mathKey(x)]=1;cur.push({nick:'שחקן מסתורי',score:x.score,right:x.right,level:x.level,date:x.date});}});cur.sort(function(a,b){return b.score-a.score;});S.mathScores[t]=cur.slice(0,10);});}
 if(F.diamondSpend)S.diamondSpend=Object.assign(S.diamondSpend||{},F.diamondSpend);
 if(F.charsOwned107)S.charsOwned107=Object.assign(S.charsOwned107||{},F.charsOwned107);
 if(F.inv){var inv=S.inv||[];F.inv.forEach(function(x){if(inv.indexOf(x)<0)inv.push(x);});S.inv=inv;}
 if(F.mistakes){S.mistakes=S.mistakes||{};['kids','older'].forEach(function(t){if(F.mistakes[t]){var a=S.mistakes[t]||[];F.mistakes[t].forEach(function(x){if(a.indexOf(x)<0)a.push(x);});S.mistakes[t]=a.slice(-200);}});}
 if(F.levelAttempts){S.levelAttempts=S.levelAttempts||{};var la=dec(F.levelAttempts);Object.keys(la).forEach(function(k){var a=S.levelAttempts[k]||[];la[k].forEach(function(x){if(a.indexOf(x)<0)a.push(x);});S.levelAttempts[k]=a;});}
 ['stars85History','stage93Archive','exam89Archive','rain87Archive','summary86Archive'].forEach(function(k){if(F[k]){var a=S[k]||[];F[k].forEach(function(x){if(a.indexOf(x)<0)a.push(x);});S[k]=a.slice(-100);}});
 if(F.rounds106){var r=Array.isArray(S.rounds106)?S.rounds106:[],seen={};r.forEach(function(x){seen[x.g+'|'+x.t+'|'+x.at]=1;});F.rounds106.forEach(function(x){if(!seen[x.g+'|'+x.t+'|'+x.at])r.push({g:x.g,t:x.t,s:x.s,r:(x.r===undefined?null:x.r),at:x.at});});r.sort(function(a,b){return a.at-b.at;});S.rounds106=r.slice(-300);}
 if(F.ledger){S.rewards=S.rewards||{points:{kids:0,older:0},ledger:{}};S.rewards.ledger=S.rewards.ledger||{};S.rewards.points=S.rewards.points||{};var lg=F.ledger;Object.keys(lg).forEach(function(k0){var k=G.decKey(k0);if(!S.rewards.ledger[k])S.rewards.ledger[k]=lg[k0];});['kids','older'].forEach(function(t){S.rewards.points[t]=G.pointsFromLedger(S.rewards.ledger,t);});}
 if(F.counters)S.learningCounters172=F.counters;
 ['totalDays'].forEach(function(k){if(typeof F[k]==='number')S[k]=Math.max(S[k]||0,F[k]);});
 ['lastDay'].forEach(function(k){if(F[k]!==undefined&&String(F[k])>String(S[k]||''))S[k]=F[k];});
 if(F.daily){S.daily=S.daily&&typeof S.daily==='object'?S.daily:{};Object.keys(F.daily).forEach(function(k){var kk=G.decKeyP(k),v=F.daily[k];if(!Array.isArray(v))return;var c=S.daily[kk]||[0,0,0];S.daily[kk]=[0,1,2].map(function(i){return Math.max(c[i]||0,v[i]||0);});});if(typeof S.dailyN107!=='number'){S.dailyN107=0;}}
 if(F.starScores){S.starScores=S.starScores||{};['kids','older'].forEach(function(t){if(F.starScores[t]){var cur=S.starScores[t]||[],seen={};cur.forEach(function(x){seen[(x.id||'')+'|'+x.at]=1;});F.starScores[t].forEach(function(x){if(!seen[(x.id||'')+'|'+x.at])cur.push(Object.assign({rules:'stars10-v1'},x));});cur.sort(function(a,b){return b.score-a.score||a.at-b.at;});S.starScores[t]=cur.slice(0,10);}});}
 /* coins: derived from earned minus spent, never added (approved rule). Only when merged data came from the server. */
 S.coins=G.derivedCoins(dec2(F),prices());
}
function dec2(F){var o=Object.assign({},F);['stageCoins','topicDone','stars','examRewarded'].forEach(function(k){o[k]=dec(F[k]||{});});o.ledger=F.ledger||{};return o;}
function setState(s){st.state=s;try{root.dispatchEvent(new CustomEvent('gaon-snapshot172',{detail:{state:s}}));}catch(e){}}
function metaOk(m){if(m.error)return m.error;if(!m.cloud_allowed)return 'sync-off';if(!m.sync_notice_ack||!m.snapshot_notice_ack)return 'ack-needed';return null;}
/* One full cycle: meta -> read -> merge -> apply -> write. Max 3 conflict retries. Returns state string. */
function cycle(opts){opts=opts||{};if(st.busy)return Promise.resolve('busy');st.busy=true;
 return nat('meta',{}).then(function(m){var g=metaOk(m);if(g){return g;}
  return nat('read',{}).then(function(r){if(r.error)return r.error;var ver=r.version||0,remote=(r.body&&r.body.fields)?G.fromWire(r.body):null;
   if(remote&&r.body.track&&r.body.track!==S.track)return 'track-mismatch';
   return tryWrite(remote,ver,0,opts);});}).then(function(s){st.busy=false;setState(s);return s;},function(e){st.busy=false;setState('failed');return 'failed';});}
function tryWrite(remote,ver,n,opts){var merged=remote?G.merge(local(),remote):local();
 var loc=local();if(remote&&!opts.pushOnly&&hash(merged.fields)!==hash(loc.fields)){apply(merged);try{save();}catch(e){}} /* no change from remote = local data and coins untouched */
 var w=wire(merged),errs=G.validate({v:1,track:w.track,fields:w.fields});if(errs.length)return Promise.resolve('invalid-local');
 return nat('write',{body:JSON.stringify(w),expected:ver}).then(function(r){
  if(r.stored){st.version=r.version||ver;st.lastHash=hash(local());return 'ok';}
  if(r.error==='conflict'&&n<3){return nat('read',{}).then(function(rr){if(rr.error)return rr.error;var rem=(rr.body&&rr.body.fields)?G.fromWire(rr.body):null;return tryWrite(rem,rr.version||r.current_version||ver,n+1,opts);});}
  return r.error||'failed';});}
/* Push policy (Claude r388): at most one automatic push per 5 min, except when a round ended (rounds106 grew, min 60 s gap)
   or the page goes to background. Becoming visible again after being off/ack-needed re-checks at once (consent given in the parent screen). */
var DEBOUNCE=300000,MINGAP=60000,OFFS=['gate','sync-off','ack-needed','notice-changed'];
function rounds(){try{return (S.rounds106||[]).length;}catch(e){return 0;}}
function fire(force){var now=Date.now();if(st.busy)return;var h=hash(local());if(h===st.lastHash||h===st.badHash)return;
 if(st.state==='off'&&now<st.flagRetryAt)return;
 var rc=rounds(),roundEnded=rc!==st.roundCount;
 if(!force){if(now-st.lastAttempt<(roundEnded?MINGAP:DEBOUNCE))return;}else if(now-st.lastAttempt<MINGAP)return;
 st.lastAttempt=now;st.roundCount=rc;
return cycle({}).then(function(s){if(OFFS.indexOf(s)>=0){st.flagRetryAt=Date.now()+6*3600*1000;st.state='off';}
  else if(['rejected','invalid','invalid-local','track-mismatch','too-large'].indexOf(s)>=0)st.badHash=h; /* rejected / invalid-local / track-mismatch: do not resend the same body */
  else if(s==='ok')st.badHash='';return s;});}
function resume(){var now=Date.now();if(st.busy||now-st.lastResume<30000)return;if(st.state==='off'||st.state==='idle'||OFFS.indexOf(st.state)>=0){st.lastResume=now;st.flagRetryAt=0;st.lastAttempt=now;
 cycle({}).then(function(s){if(OFFS.indexOf(s)>=0){st.flagRetryAt=Date.now()+6*3600*1000;st.state='off';}});}}
function tick(){if(document.hidden===undefined)return;fire(false);}
function start(){if(st.timer)return;st.roundCount=rounds();st.timer=setInterval(tick,60000);document.addEventListener('visibilitychange',function(){if(document.hidden)fire(true);else resume();});}
root.GaonSnapshotSync172={cycle:cycle,state:function(){return st.state;},start:start,_apply:apply,_fire:fire,_hashNow:function(){return hash(local());},_resume:resume,_st:st,_local:local};
setTimeout(function(){try{root.GaonSnapshotSync172.start();}catch(e){}},8000);
})(window);
