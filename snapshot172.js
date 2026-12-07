/* Progress snapshot v1: pure functions (build, validate, merge, coins). No I/O, no network. */
(function(root){'use strict';
var TOK=/^[A-Za-z0-9:_.\-]{1,64}$/, MAXBYTES=200*1024, MAXDEPTH=8;
var NUMMAP=['stars','stages','stageDone','stageCoins','topicDone','levelsSeen','levelUnlockNoted','examBest','examRewarded','diamondStages','diamondMedals'];
var PIPEMAP=['stageDone','diamondStages']; /* app keys are track|topic|level; '|' is not a legal token char, so it goes out as '.' */
var IDLISTS={mistakes:200,levelAttempts:400};
var ARCH=['stars85History','stage93Archive','exam89Archive','rain87Archive','summary86Archive'];
var TOPICS=Object.freeze({'חשבון':'t01','בעיות כמותיות':'t02','לוגיקה':'t03','דפוסים':'t04','חשיבה צורנית':'t05','הבנת הנקרא':'t06','אנלוגיות':'t07','סדרות':'t08','חשבון בצורות':'t09','מילים':'t10','השלמת משפטים':'t11','קשרים בין מילים':'t12','חזרה על טעויות':'t13'}); /* FIXED: never renumber or reuse a code; changing it breaks merges between devices. New topics get t14+. */
var TOPICS_REV={};Object.keys(TOPICS).forEach(function(k){TOPICS_REV[TOPICS[k]]=k;});
function encKey(k){if(typeof k!=='string')return null;var p=k.split(':'),o=[];for(var i=0;i<p.length;i++){var x=TOPICS[p[i]]||p[i];o.push(x);}var r=o.join(':');return TOK.test(r)?r:null;}
function decKey(k){return k.split(':').map(function(x){return TOPICS_REV[x]||x;}).join(':');}
function encKeyP(k){if(typeof k!=='string')return null;var r=k.split('|').map(function(x){return TOPICS[x]||x;}).join('.');return TOK.test(r)?r:null;}
function decKeyP(k){return k.split('.').map(function(x){return TOPICS_REV[x]||x;}).join('|');}
/* length as the server measures it: Postgres jsonb::text puts a space after every ':' and ','. */
function jbLen(v){if(v===undefined)return 0;if(v===null)return 4;var t=typeof v;if(t==='boolean')return v?4:5;if(t==='number')return String(v).length;if(t==='string')return JSON.stringify(v).length;
 if(Array.isArray(v)){var n=2+(v.length?(v.length-1)*2:0);v.forEach(function(x){n+=jbLen(x);});return n;}
 var ks=Object.keys(v),m=2+(ks.length?(ks.length-1)*2:0);ks.forEach(function(k){m+=JSON.stringify(k).length+2+jbLen(v[k]);});return m;}
function isTok(s){return typeof s==='string'&&TOK.test(s);}
function isNum(n){return typeof n==='number'&&isFinite(n);}
function leaf(v){if(typeof v==='boolean')return v;if(isNum(v))return v;return undefined;}
function cleanMapP(m){var o={};if(!m||typeof m!=='object'||Array.isArray(m))return o;Object.keys(m).forEach(function(k0){var k=encKeyP(k0);if(!k)return;var v=leaf(m[k0]);if(v!==undefined)o[k]=v;});return o;}
function cleanMap(m){var o={};if(!m||typeof m!=='object'||Array.isArray(m))return o;Object.keys(m).forEach(function(k0){var k=encKey(k0);if(!k)return;var v=leaf(m[k0]);if(v!==undefined)o[k]=v;});return o;}
function cleanIds(a,cap){if(!Array.isArray(a))return[];var s=a.filter(isTok);return s.slice(-cap);}
function cleanTrackIds(m,cap){var o={};if(!m||typeof m!=='object')return o;['kids','older'].forEach(function(t){if(m[t])o[t]=cleanIds(m[t],cap);});return o;}
function cleanLedger(l){var o={};if(!l||typeof l!=='object')return o;Object.keys(l).forEach(function(k0){var k=encKey(k0);if(!k)return;var r=l[k0];if(!r||typeof r!=='object')return;var e={};['points','coins','at'].forEach(function(f){if(isNum(r[f]))e[f]=r[f];});['kind','rule'].forEach(function(f){if(isTok(r[f]))e[f]=r[f];});o[k]=e;});return o;}
function cleanRounds(a){if(!Array.isArray(a))return[];return a.map(function(x){if(!x||!isTok(x.g)||!isTok(x.t)||!isNum(x.s)||!isNum(x.at))return null;var e={g:x.g,t:x.t,s:x.s,at:x.at};if(isNum(x.r))e.r=x.r;return e;}).filter(Boolean).slice(-300);}
function cleanCounters(c){var o={};if(!c||typeof c!=='object')return o;Object.keys(c).forEach(function(k){if(!isTok(k))return;var r=c[k];if(r&&isNum(r.n)&&isNum(r.ok)){o[k]={n:r.n,ok:r.ok};if(isNum(r.last_at))o[k].last_at=r.last_at;}});return o;}
function counters(S){var o=cleanCounters(S.learningCounters172);var ev=(S.learning&&S.learning.events)||[],ev2={};ev.forEach(function(e){if(!e||!isTok(e.q))return;var c=ev2[e.q]||(ev2[e.q]={n:0,ok:0});c.n++;if(e.ok)c.ok++;if(isNum(e.at)&&(!c.last_at||e.at>c.last_at))c.last_at=e.at;});Object.keys(ev2).forEach(function(q){var a=o[q]||{n:0,ok:0},b=ev2[q],c={n:Math.max(a.n,b.n),ok:Math.max(a.ok,b.ok)};var la=Math.max(a.last_at||0,b.last_at||0);if(la)c.last_at=la;o[q]=c;});return o;}

var GAMES=[];
var SCALARS=['totalDays','lastDay']; /* dailyN107/dailyLast107 are event-position caches: restoring them would make the app wipe the restored daily. Not sent. */
var V22B=['inv','charsOwned107','diamondSpend'];
/* exact 1:1 with the server's allowed fields list (38 v22 rev2 + 3 v22b = 41). Game round objects are never sent, so only a subset is produced. */
var WIRE_KEYS=Object.freeze(['stars','stages','stageCoins','stageDone','topicDone','levelsSeen','levelUnlockNoted','examBest','examRewarded','diamondStages','diamondMedals','mathScores','mistakes','levelAttempts','learning','rounds106','daily','totalDays','lastDay','dailyN107','dailyLast107','rewards','starScores','stars85History','stage93Archive','exam89Archive','rain87Archive','summary86Archive','exam89','stage93','knowledge101','detective104','shape102','pattern105','pipeline103','transfer100','rain87','lab14','inv','charsOwned107','diamondSpend']);
function deepClean(v,d){if(d>5)return undefined;if(typeof v==='boolean'||isNum(v))return v;if(isTok(v))return v;if(Array.isArray(v)){var a=v.map(function(x){return deepClean(x,d+1);}).filter(function(x){return x!==undefined;});return a.slice(0,200);}if(v&&typeof v==='object'){var o={};Object.keys(v).forEach(function(k0){var k=encKey(k0);if(!k)return;var x=deepClean(v[k0],d+1);if(x!==undefined)o[k]=x;});return o;}return undefined;}
/* daily: app key date|track|topic -> [ok,wrong,skipped]; sent as date.track.tNN */
function cleanDaily(m){var o={};if(!m||typeof m!=='object'||Array.isArray(m))return o;Object.keys(m).forEach(function(k){if(!/^\d{4}-\d{2}-\d{2}\|(kids|older)\|/.test(k))return;var kk=encKeyP(k);if(!kk)return;var v=m[k];if(Array.isArray(v)&&v.length<=3&&v.every(isNum))o[kk]=v.slice();});return o;}
function scalar(v){return isNum(v)||isTok(v)?v:undefined;}
function extras(S,f){var dc=cleanDaily(S.daily);if(dc&&Object.keys(dc).length)f.daily=dc;SCALARS.forEach(function(k){var v=scalar(S[k]);if(v!==undefined)f[k]=v;});GAMES.forEach(function(k){if(S[k]&&typeof S[k]==='object'){var c=deepClean(S[k],0);if(c&&Object.keys(c).length)f[k]=c;}});}
function mergeDaily(a,b){var o={};a=a||{};b=b||{};Object.keys(a).concat(Object.keys(b)).forEach(function(k){var x=a[k]||[],y=b[k]||[];o[k]=[0,1,2].map(function(i){return Math.max(x[i]||0,y[i]||0);});});return o;}
function mergeExtras(L,R,f){if(L.daily||R.daily)f.daily=mergeDaily(L.daily,R.daily);SCALARS.forEach(function(k){var a=L[k],b=R[k];if(a===undefined&&b===undefined)return;f[k]=(typeof a==='number'&&typeof b==='number')?Math.max(a,b):(a===undefined?b:(b===undefined?a:(String(a)>=String(b)?a:b)));});GAMES.forEach(function(k){if(L[k]!==undefined)f[k]=L[k];else if(R[k]!==undefined)f[k]=R[k];});}
/* wire format = what the server's closed key list accepts. v22b keys only when opts.v22b is true. */
function toWire(snap,opts){opts=opts||{};var F=snap.fields,w={};Object.keys(F).forEach(function(k){if(k==='counters'){w.learning={counters:F.counters};}else if(k==='ledger'){w.rewards={ledger:F.ledger};}else if(V22B.indexOf(k)>=0){if(opts.v22b)w[k]=F[k];}else w[k]=F[k];});
 Object.keys(w).forEach(function(k){if(WIRE_KEYS.indexOf(k)<0)delete w[k];});
 var out={v:1,track:snap.track,fields:w};if(opts.savedAt)out.saved_at=opts.savedAt;return out;}
function fromWire(wire){var W=(wire&&wire.fields)||{},F={};Object.keys(W).forEach(function(k){if(k==='learning'){F.counters=(W.learning||{}).counters||{};}else if(k==='rewards'){F.ledger=(W.rewards||{}).ledger||{};}else F[k]=W[k];});return {v:1,track:wire&&wire.track,fields:F};}
function build(S,track){var f={};NUMMAP.forEach(function(k){if(S[k])f[k]=(PIPEMAP.indexOf(k)>=0?cleanMapP:cleanMap)(S[k]);});
 f.mathScores=cleanMath(S.mathScores);
 f.mistakes=cleanTrackIds(S.mistakes,200);f.levelAttempts=cleanMap2(S.levelAttempts);
 ARCH.forEach(function(k){f[k]=cleanIds(S[k],100);});
 f.inv=cleanIds(S.inv,200);f.diamondSpend=cleanMap(S.diamondSpend);f.charsOwned107=cleanMap(S.charsOwned107);
 f.rounds106=cleanRounds(S.rounds106);
 f.ledger=cleanLedger(S.rewards&&S.rewards.ledger);
 f.counters=counters(S);
 f.starScores=cleanTrackNums(S.starScores);
 extras(S,f);
 fit(f);return {v:1,track:track,fields:f};}
/* S.mathScores = {kids:[{nick,score,right,level,date}]}: nick is free text and never sent. */
function cleanMath(m){var o={};if(!m||typeof m!=='object')return o;['kids','older'].forEach(function(t){if(!Array.isArray(m[t]))return;var a=m[t].map(function(x){if(!x||!isNum(x.score))return null;var e={score:x.score};if(isNum(x.right))e.right=x.right;if(isNum(x.level))e.level=x.level;if(isTok(x.date))e.date=x.date;return e;}).filter(Boolean);a.sort(function(p,q){return q.score-p.score;});if(a.length)o[t]=a.slice(0,10);});return o;}
function mathKey172(x){return x.score+'|'+(x.right===undefined?'':x.right)+'|'+(x.date||'');}
function cleanMap2(m){var o={};if(!m||typeof m!=='object')return o;Object.keys(m).forEach(function(k0){var k=encKey(k0);if(k&&Array.isArray(m[k0]))o[k]=cleanIds(m[k0],400);});return o;}
function cleanTrackNums(m){var o={};if(!m||typeof m!=='object')return o;['kids','older'].forEach(function(t){if(!Array.isArray(m[t]))return;var a=m[t].map(function(x){if(!x||x.rules!=='stars10-v1'||!isNum(x.score)||!isNum(x.at))return null;var e={score:x.score,at:x.at};['right','elapsed'].forEach(function(f){if(isNum(x[f]))e[f]=x[f];});if(isTok(x.id))e.id=x.id;return e;}).filter(Boolean);a.sort(function(p,q){return q.score-p.score||p.at-q.at;});o[t]=a.slice(0,10);});return o;}
/* Budget 200 KB measured in jsonb::text format (server limit 262144). Size guard: if the body would pass the limit, drop the oldest learning counters first (a stat, not progress), then oldest rounds. Never touches stars, stages, ledger. */
function fit(f){var lim=MAXBYTES-1000;function sz(){return jbLen(f);}
 var c=f.counters||{},ks=Object.keys(c);if(sz()>lim&&ks.length){ks.sort(function(a,b){return (c[a].last_at||0)-(c[b].last_at||0);});var i=0;while(sz()>lim&&i<ks.length){var cut=Math.max(1,Math.ceil(ks.length*0.05));for(var j=0;j<cut&&i<ks.length;j++,i++)delete c[ks[i]];}}
 while(sz()>lim&&f.rounds106&&f.rounds106.length>50)f.rounds106=f.rounds106.slice(Math.ceil(f.rounds106.length*0.1));
 if(sz()>lim&&f.ledger){Object.keys(f.ledger).forEach(function(k){var e=f.ledger[k];delete e.rule;delete e.at;delete e.kind;});} /* last resort: keep points and coins, drop labels */
 return f;}
function depth(v,d){if(v&&typeof v==='object'){var m=d;(Array.isArray(v)?v:Object.keys(v).map(function(k){return v[k];})).forEach(function(x){m=Math.max(m,depth(x,d+1));});return m;}return d;}
function validate(snap){var errs=[];(function w(v,p){if(v===null||v===undefined){errs.push(p+': null');return;}if(typeof v==='string'){if(!isTok(v))errs.push(p+': bad string');return;}if(typeof v==='number'){if(!isFinite(v))errs.push(p+': nonfinite');return;}if(typeof v==='boolean')return;if(Array.isArray(v)){v.forEach(function(x,i){w(x,p+'['+i+']');});return;}Object.keys(v).forEach(function(k){if(!isTok(k))errs.push(p+'.'+k+': bad key');w(v[k],p+'.'+k);});})(snap,'$');
 if(depth(snap,0)>MAXDEPTH)errs.push('depth');var n=jbLen(snap);if(n>MAXBYTES)errs.push('size '+n);return errs;}
function mergeNum(a,b){var o={};a=a||{};b=b||{};Object.keys(a).concat(Object.keys(b)).forEach(function(k){var x=a[k],y=b[k];if(typeof x==='boolean'||typeof y==='boolean')o[k]=!!(x||y);else o[k]=Math.max(isNum(x)?x:-Infinity,isNum(y)?y:-Infinity);});return o;}
function union(a,b,cap){var s=[],seen={};(a||[]).concat(b||[]).forEach(function(x){if(!seen[x]){seen[x]=1;s.push(x);}});return cap?s.slice(-cap):s;}
function merge(local,remote){var L=local.fields||{},R=(remote&&remote.fields)||{},f={};
 NUMMAP.forEach(function(k){if(L[k]||R[k])f[k]=mergeNum(L[k],R[k]);});
 f.mistakes={};['kids','older'].forEach(function(t){var u=union((L.mistakes||{})[t],(R.mistakes||{})[t],200);if(u.length)f.mistakes[t]=u;});
 f.levelAttempts={};var ks=Object.keys(L.levelAttempts||{}).concat(Object.keys(R.levelAttempts||{}));ks.forEach(function(k){f.levelAttempts[k]=union((L.levelAttempts||{})[k],(R.levelAttempts||{})[k],400);});
 ARCH.forEach(function(k){f[k]=union(R[k],L[k],100);});
 f.inv=union(L.inv,R.inv,200);f.diamondSpend=mergeNum(L.diamondSpend,R.diamondSpend);f.charsOwned107=mergeNum(L.charsOwned107,R.charsOwned107);
 var rs={};(R.rounds106||[]).concat(L.rounds106||[]).forEach(function(x){rs[x.g+'|'+x.t+'|'+x.at]=x;});f.rounds106=Object.keys(rs).map(function(k){return rs[k];}).sort(function(a,b){return a.at-b.at;}).slice(-300);
 f.ledger=Object.assign({},R.ledger||{},L.ledger||{});
 f.counters={};Object.keys(L.counters||{}).concat(Object.keys(R.counters||{})).forEach(function(k){var a=(L.counters||{})[k]||{n:0,ok:0},b=(R.counters||{})[k]||{n:0,ok:0},c={n:Math.max(a.n,b.n),ok:Math.min(Math.max(a.ok,b.ok),Math.max(a.n,b.n))};var la=Math.max(a.last_at||0,b.last_at||0);if(la)c.last_at=la;f.counters[k]=c;});
 mergeExtras(L,R,f);
 f.mathScores={};['kids','older'].forEach(function(t){var seen={},u=[];((L.mathScores||{})[t]||[]).concat((R.mathScores||{})[t]||[]).forEach(function(x){var k=mathKey172(x);if(!seen[k]){seen[k]=1;u.push(x);}});u.sort(function(p,q){return q.score-p.score;});if(u.length)f.mathScores[t]=u.slice(0,10);});
 f.starScores={};['kids','older'].forEach(function(t){var seen={},u=[];((L.starScores||{})[t]||[]).concat((R.starScores||{})[t]||[]).forEach(function(x){var k=(x.id||'')+'|'+x.at;if(!seen[k]){seen[k]=1;u.push(x);}});u.sort(function(p,q){return q.score-p.score||p.at-q.at;});if(u.length)f.starScores[t]=u.slice(0,10);});
 fit(f);return {v:1,track:local.track,fields:f};}
/* Points per track from the merged ledger; coins derived, never added. prices: {shop:{id:price}, chars:{id:price}} */
function pointsFromLedger(ledger,track){var s=0;Object.keys(ledger||{}).forEach(function(k){if(k.indexOf(track+':')===0)s+=(ledger[k].points||0);});return s;}
/* same formula as D107.diamonds(): kids diamondStages + diamondMedals - sum(diamondSpend), never below 0. f maps are the decoded (app) key form. */
function derivedDiamonds(f){var s=Object.keys(f.diamondStages||{}).filter(function(k){return k.indexOf('kids|')===0;}).length,m=Object.keys(f.diamondMedals||{}).length,sp=0;Object.keys(f.diamondSpend||{}).forEach(function(k){sp+=Number(f.diamondSpend[k])||0;});return Math.max(0,s+m-sp);}
function derivedCoins(f,prices){var earned=0,spent=0,k;
 Object.keys(f.stageCoins||{}).forEach(function(x){if(f.stageCoins[x])earned+=10;});
 Object.keys(f.topicDone||{}).forEach(function(x){if(f.topicDone[x])earned+=25;});
 Object.keys(f.stars||{}).forEach(function(x){if(isNum(f.stars[x]))earned+=15*f.stars[x];});
 Object.keys(f.examRewarded||{}).forEach(function(x){if(f.examRewarded[x])earned+=20;});
 Object.keys(f.ledger||{}).forEach(function(x){earned+=(f.ledger[x].coins||0);});
 (f.inv||[]).forEach(function(id){spent+=((prices.shop||{})[id])||0;});
 Object.keys(f.charsOwned107||{}).forEach(function(id){if(f.charsOwned107[id])spent+=((prices.chars||{})[id])||0;});
 return Math.max(0,earned-spent);}
root.GaonSnapshot172={toWire:toWire,fromWire:fromWire,encKey:encKey,decKey:decKey,build:build,validate:validate,merge:merge,derivedCoins:derivedCoins,pointsFromLedger:pointsFromLedger,isTok:isTok,MAXBYTES:MAXBYTES,decKeyP:decKeyP,mergeDaily:mergeDaily,encKeyP:encKeyP,jbLen:jbLen,mathKey:mathKey172,derivedDiamonds:derivedDiamonds,WIRE_KEYS:WIRE_KEYS,TOPICS:TOPICS};
if(typeof module!=='undefined')module.exports=root.GaonSnapshot172;
})(typeof window!=='undefined'?window:globalThis);
