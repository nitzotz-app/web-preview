/* vc107 screens: achievements (two tiles), my statistics, medals, characters shop, my souvenirs. Local only, no network. */
(function(root){'use strict';
var D=root.D107,IC=root.IC107||{};
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function kids(){return S.track==='kids';}
function lock(){return typeof root.timedLock25==='function'&&root.timedLock25();}
function nf(n){return Number(n).toLocaleString('en');}
var AX={
 kids:{answers:['תשובות','תשובות',['ניצוץ','spark'],['להבה','flame'],['לפיד','torch']],exams:['מבחנים','מבחנים',['עיפרון','pencil'],['מחברת','notebook'],['ספרייה','library']],records:['שיאים אישיים','שיאים',['גבעה','hill'],['הר','mount'],['פסגה','peak']],points:['נקודות','נקודות',['כוכב','star'],['שביט','comet'],['גלקסיה','galaxy']],days:['ימי תרגול','ימים',['זרע','seed'],['נבט','sprout'],['עץ','tree']],topics:['נושאים שהושלמו','נושאים',['מפה','map'],['מצפן','compass'],['גלובוס','globe']],fixes:['טעויות שתוקנו','תיקונים',['גשר','bridge'],['דרך','road'],['מגדלור','lighthouse']],rounds:['סבבי משחק','סבבים',['קובייה','dice'],['לוח משחק','board'],['ארגז משחקים','toybox']],diamonds:['יהלומים','יהלומים',['אבן חן','gem'],['יהלום','diamond'],['כתר','crown']]},
 older:{answers:['תשובות','תשובות',['פתיחה','spark'],['קצב','flame'],['מיומנות','torch']],exams:['מבחנים','מבחנים',['ניסיון ראשון','pencil'],['בקיאות','notebook'],['סבולת','library']],records:['שיאים אישיים','שיאים',['צעד קדימה','hill'],['פריצה','mount'],['פסגה','peak']],points:['נקודות','נקודות',['הבזק','star'],['קרן אור','comet'],['זרקור','galaxy']],days:['ימי תרגול','ימים',['שגרה','seed'],['עקביות','sprout'],['התמדה','tree']],topics:['נושאים שהושלמו','נושאים',['חקירה','map'],['העמקה','compass'],['מבט על','globe']],fixes:['טעויות שתוקנו','תיקונים',['תיקון','bridge'],['תפנית','road'],['חוסן','lighthouse']],rounds:['סבבי משחק','סבבים',['התחממות','dice'],['אתגר','board'],['מרתון','toybox']]}
};
/* ---------- medals ---------- */
function medalSvg(t,on,ic,dark){
 var R={b:['#e0a070','#a8683a'],s:['#f7f9ff','#8fa0c8'],g:['#ffe27a','#d9a400']},OFF=dark?['#3b3b60','#9aa3c8']:['#c9d3e6','#5c6b8f'];var c=on?R[t]:OFF;
 return '<div style="position:relative;width:52px;height:52px;margin:0 auto"><svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="'+c[0]+'" stroke="'+c[1]+'" stroke-width="'+(on&&t==='s'?4:3)+'" '+(on?'':'stroke-dasharray="3 3"')+'/>'+(on&&t==='s'?'<path d="M10 16a18 18 0 0 1 14-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>':'')+'<g transform="translate(9 9)" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" style="'+(on?'':'filter:grayscale(1) opacity(.5)')+'"><svg width="34" height="34" viewBox="0 0 24 24">'+(IC[ic]||'')+'</svg></g></svg></div>';
}
root.goMedals107=function(){
 if(lock())return;var tr=S.track,dark=kids(),v=D.values(tr),T=['b','s','g'],axes=D.axes(tr),tot=D.medalCount(tr);
 var best=null;axes.forEach(function(ax){var th=D.thr(ax,tr),i=th.findIndex(function(n){return v[ax]<n;});if(i<0)return;var fr=v[ax]/th[i];if(!best||fr>best.fr)best={ax:ax,i:i,fr:fr};});
 var card=dark?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)',acc=dark?'#4AA3FF':'#1F6FD1';
 var nxt='';if(best){var a=AX[tr][best.ax],th=D.thr(best.ax,tr);nxt='<div style="padding:8px 12px;border-radius:14px;background:'+(dark?'rgba(74,163,255,.18)':'rgba(31,111,209,.14)')+';border:2px solid '+acc+';margin-bottom:6px"><div style="font-size:13px;opacity:.9">המדליה הבאה</div><div style="display:flex;align-items:center;gap:10px"><div style="transform:scale(.8);transform-origin:right center;width:44px">'+medalSvg(T[best.i],false,a[2+best.i][1],dark)+'</div><div style="flex:1"><b style="font-size:16px">'+a[2+best.i][0]+'</b><div style="font-size:13px">'+nf(v[best.ax])+' מתוך '+nf(th[best.i])+' '+a[1]+'</div><div style="height:7px;border-radius:4px;background:rgba(128,128,128,.35);margin-top:3px"><div style="height:7px;border-radius:4px;width:'+Math.min(100,Math.round(best.fr*100))+'%;background:'+acc+'"></div></div></div></div></div>';}
 var rows=axes.map(function(ax){var a=AX[tr][ax],th=D.thr(ax,tr),n=th.findIndex(function(x){return v[ax]<x;});
  return '<div style="padding:3px 10px 4px;border-radius:14px;background:'+card+'"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:16px">'+a[0]+'</b><span style="font-size:13px;opacity:.9">'+(n<0?'הושלם':nf(v[ax])+' מתוך '+nf(th[n]))+'</span></div>'+(ax==='exams'?'<div style="font-size:12px;opacity:.8">מבחנים מלאים ממסך המבחנים</div>':'')+'<div style="display:flex;justify-content:space-around;align-items:flex-end">'+[0,1,2].map(function(i){return '<div style="text-align:center">'+medalSvg(T[i],v[ax]>=th[i],a[2+i][1],dark)+'<div style="font-size:13px;font-weight:700;line-height:1.1">'+a[2+i][0]+'</div><div style="font-size:11px;opacity:.85">'+nf(th[i])+'</div></div>';}).join('')+'</div></div>';}).join('');
 view(topbar('המדליות שלי','goAch107()')+'<div style="text-align:center;font-size:16px;margin:4px 0 6px">אספנו <b>'+tot+'</b> מדליות</div>'+nxt+'<div style="display:grid;gap:5px">'+rows+'</div><div style="font-size:12px;opacity:.75;text-align:center;margin:8px 0 12px">נשמר במכשיר הזה</div>');
 retroNote();
};
function retroNote(){
 try{var m=S.retroMsg107;if(!m||!m.pending)return;if(!(m.d>0||D.answers(S.track)>0)){m.pending=false;save();return;}m.pending=false;save();var a=document.getElementById('app'),b=document.createElement('div');b.className='card small';b.style.textAlign='center';b.textContent='ספרנו את ההתקדמות מהגרסאות הקודמות רק לפי נתונים שנשמרו במכשיר.'+(kids()&&m.d>0?' נוספו '+m.d+' יהלומים.':'');var tb=a.querySelector('.topbar');if(tb)tb.insertAdjacentElement('afterend',b);}catch(e){}
}
/* ---------- statistics ---------- */
var STAB='today';
function dstr(at){var d=new Date(at),p=function(n){return n<10?'0'+n:''+n;};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
function inRange(k,tab){var d=k.split('|')[0];var now=Date.now();if(tab==='all')return true;if(tab==='today')return d===dstr(now);var n=tab==='week'?7:30;var from=dstr(now-(n-1)*86400000);return d>=from;}
root.goStats107=function(tab){
 if(lock())return;if(typeof tab==='string')STAB=tab;D.sync();var tr=S.track,tabs=[['today','היום'],['week','השבוע'],['month','החודש'],['all','הכול'],['exams','מבחנים']];
 var head='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:6px 0">'+tabs.map(function(t){return '<button class="btn '+(STAB===t[0]?'primary':'secondary')+'" style="margin:0;padding:6px 1px;min-height:44px;font-size:14px" onclick="goStats107(\''+t[0]+'\')">'+t[1]+'</button>';}).join('')+'</div>';
 var body='';
 if(STAB==='exams'){
  var L=(S.examLog107||[]).filter(function(x){return x.track===tr;}).slice().reverse();
  if(!L.length){var b=S.examBest||{},best=0;Object.keys(b).forEach(function(k){if(k.indexOf(tr)>=0)best=Math.max(best,b[k]);});body='<div class="card center"><p>'+(best>0?'מבחנים מהגרסאות הקודמות נשמרו כתוצאה הטובה ביותר: '+best+'%. מכאן והלאה כל מבחן יופיע כאן.':'עדיין אין מבחנים שמורים.')+'</p></div>';}
  else body='<div style="display:grid;gap:6px">'+L.map(function(e){var d=new Date(e.at),dt=('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2),pc=e.total?Math.round(e.right*100/e.total):0;return '<div style="display:flex;align-items:center;gap:10px;min-height:56px;padding:4px 10px;border-radius:14px;background:rgba(128,128,128,.14)"><div style="flex:1"><div style="font-size:16px;font-weight:700">'+pc+'%</div><div style="font-size:13px;opacity:.8">'+dt+(e.dur?' · '+Math.round(e.dur/60)+' דק׳':'')+'</div></div><div style="font-size:15px"><b>'+e.right+'</b> מתוך <b>'+e.total+'</b></div></div>';}).join('')+'</div>';
 }else{
  var ok=0,wr=0,sk=0,days={},per={};
  Object.keys(S.daily||{}).forEach(function(k){var p=k.split('|');if(p[1]!==tr||!inRange(k,STAB))return;var a=S.daily[k];ok+=a[0];wr+=a[1];sk+=a[2];if(a[0]+a[1]>0)days[p[0]]=1;var t=per[p[2]]||(per[p[2]]=[0,0]);t[0]+=a[0];t[1]+=a[0]+a[1];});
  var tot=ok+wr,pc=tot?Math.round(ok*100/tot):0,dn=Object.keys(days).length;
  if(!tot&&!sk)body='<div class="card center"><p>עדיין אין תשובות בתקופה הזאת.</p></div>';
  else body='<div style="display:flex;gap:6px;margin:4px 0"><div class="card center" style="flex:1;margin:0;padding:8px"><div style="font-size:24px;font-weight:800">'+tot+'</div><div class="small">תשובות</div></div><div class="card center" style="flex:1;margin:0;padding:8px"><div style="font-size:24px;font-weight:800">'+pc+'%</div><div class="small">נכונות ('+ok+')</div></div><div class="card center" style="flex:1;margin:0;padding:8px"><div style="font-size:24px;font-weight:800">'+dn+'</div><div class="small">ימי תרגול</div></div></div>'+(sk?'<div class="small" style="text-align:center;opacity:.8">'+(sk===1?'שאלה אחת דולגה ולא נספרה כתשובה':sk+' שאלות דולגו ולא נספרו כתשובות')+'</div>':'')+'<div style="display:grid;gap:5px;margin-top:6px">'+Object.keys(per).sort(function(a,b){return per[b][1]-per[a][1];}).map(function(t){var p=per[t],w=p[1]?Math.round(p[0]*100/p[1]):0;return '<div style="padding:4px 10px;border-radius:14px;background:rgba(128,128,128,.14)"><div style="display:flex;justify-content:space-between"><b style="font-size:16px">'+esc(t)+'</b><span style="font-size:13px">'+p[0]+' מתוך '+p[1]+'</span></div><div style="height:6px;border-radius:3px;background:rgba(128,128,128,.35);margin-top:3px"><div style="height:6px;border-radius:3px;width:'+w+'%;background:#4AA3FF"></div></div></div>';}).join('')+'</div>';
 }
 view(topbar('הסטטיסטיקה שלי','goAch107()')+head+body+'<div style="font-size:12px;opacity:.7;text-align:center;margin-top:8px">נתונים שמורים במכשיר</div>');
};
/* ---------- achievements page ---------- */
var SV=function(p){return '<svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';};
var ICON_STATS='<path d="M12 2v10h10a10 10 0 1 1-10-10z" fill="#4AA3FF" stroke="#1f5fa8"/><path d="M14 2a8 8 0 0 1 8 8h-8z" fill="#FFD34D" stroke="#8a6500"/>';
var ICON_PODIUM='<rect x="2" y="12" width="6" height="9" fill="#4AA3FF" stroke="#1f5fa8"/><rect x="9" y="6" width="6" height="15" fill="#FFD34D" stroke="#8a6500"/><rect x="16" y="15" width="6" height="6" fill="#FF8A3D" stroke="#a04a00"/>';var ICON_MEDAL='<path d="M8 2h3l2 6h-3z" fill="#4AA3FF" stroke="#1f5fa8"/><path d="M16 2h-3l-2 6h3z" fill="#2c6fd6" stroke="#1f5fa8"/><circle cx="12" cy="15" r="7" fill="#FFD34D" stroke="#8a6500"/><path d="M12 11l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff" stroke="#8a6500" stroke-width="1"/>';
function tile(ic,tx,fn){return '<button type="button" class="btn secondary" onclick="'+fn+'" style="margin:0;padding:8px 4px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><span style="display:block;margin:0 auto 2px">'+SV(ic)+'</span><span style="display:block;font-size:16px;font-weight:700;line-height:1.2">'+tx+'</span></button>';}
root.goAch107=function(){
 if(lock())return;try{if(root.LocalEvidence)LocalEvidence.pause();}catch(e){}
 var tr=S.track,pts=D.points(tr);
 var line='<div class="card center" style="margin:8px 0"><div style="font-size:22px;font-weight:800">'+nf(pts)+' <span style="font-size:15px;font-weight:600">נקודות משחק</span></div><div class="small" style="opacity:.85">'+(kids()?nf(S.coins||0)+' מטבעות · ':'')+D.medalCount(tr)+' מדליות</div></div>';
 var souv=(S.inv&&S.inv.length&&!kids())?'<button type="button" class="btn secondary" style="margin:0 0 8px" onclick="goMySouv107()">המזכרות שלי</button>':'';
 view(topbar('הישגים','goHome()')+'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:8px 0">'+tile(ICON_STATS,'סטטיסטיקה','goStats107(\'today\')')+tile(ICON_MEDAL,'מדליות','goMedals107()')+tile(ICON_PODIUM,'דירוג','goPodium108(\'week\')')+'</div>'+line+souv);
 retroNote();
};
root.goRewards=root.goAch107;root.goToday28=root.goStats107;
/* ---------- characters shop (kids) and my souvenirs ---------- */
var CH=[['owl',0,'הדמות שלי'],['jerboa',0,''],['turtle',0,''],['fox',150,''],['dolphin',350,''],['polarbear',700,''],['panda',1200,''],['dragon',0,'',5],['phoenix',0,'',10]];
root.GaonCharPrices172=(function(){var o={};CH.forEach(function(c){if(c[1])o[c[0]]=c[1];});return o;})();
function chOwned(id,price,dia){return !price&&!dia||(S.charsOwned107&&S.charsOwned107[id]);}
function imgFor(id){var c=(root.GaonAvatar107&&GaonAvatar107.cast||[]).find(function(x){return x.id===id;});return c?c:null;}
root.goShop=function(msg){
 if(lock())return;if(!kids())return root.goHome();
 var sel=root.GaonAvatar107&&GaonAvatar107.selected(),coins=S.coins||0,dia=D.diamonds();
 var tiles=CH.map(function(c){var a=imgFor(c[0]);if(!a)return '';var own=chOwned(c[0],c[1],c[3]),on=sel===c[0];
  var sub=own?(on?'הדמות שלי':'חינם'===''?'':'שלי'):(c[3]?'<span style="color:#7FE3FF">◆ '+c[3]+' יהלומים</span>':'<span style="color:#FFD34D">● '+nf(c[1])+' מטבעות</span>');
  if(own&&!on&&!c[1]&&!c[3])sub='חינם';
  return '<button type="button" class="btn secondary" onclick="vc107Char(\''+c[0]+'\')" style="margin:0;padding:6px 2px;display:flex;flex-direction:column;align-items:center;min-height:0;'+(on?'border-color:#3DDC97':'')+'"><img src="companions82/'+a.file+'" alt="" style="height:60px;width:auto;max-width:80px;object-fit:contain"><b style="font-size:13px;line-height:1.2;margin-top:2px">'+esc(a.he)+'</b><span style="font-size:12px">'+sub+'</span></button>';}).join('');
 var mine=(S.inv&&S.inv.length)?'<button type="button" class="btn secondary" onclick="goMySouv107()" style="margin:6px 0 0;min-height:40px;padding:4px 8px;font-size:14px">המזכרות שלי</button>':'';
 view(topbar('חנות','goHome()')+'<div style="display:flex;gap:8px;margin:6px 0 8px"><div class="card" style="flex:1;margin:0;padding:8px;text-align:center;font-size:15px">מטבעות <b style="color:#FFD34D">'+nf(coins)+'</b></div><div class="card" style="flex:1;margin:0;padding:8px;text-align:center;font-size:15px">יהלומים <b style="color:#7FE3FF">'+nf(dia)+'</b></div></div>'+(msg?'<div class="card small center" role="status" style="margin:0 0 6px;padding:6px">'+esc(msg)+'</div>':'')+'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">'+tiles+'</div>'+mine);
};
root.vc107Char=function(id){
 if(lock())return;var c=CH.find(function(x){return x[0]===id;});if(!c)return;var a=imgFor(id);if(!a)return;
 if(chOwned(id,c[1],c[3])){if(GaonAvatar107.select(id))return goShop('הדמות '+a.he+' מלווה אותך');return goShop('השמירה לא הצליחה. אולי אין מקום פנוי במכשיר.');}
 var dia=c[3]||0,price=dia||c[1],have=dia?D.diamonds():(S.coins||0);
 var cost=dia?'◆ '+nf(dia)+' יהלומים':'● '+nf(price)+' מטבעות',can=have>=price;
 view(topbar('קונים?','goShop()')+'<div class="card center vc107-pv" style="padding:10px 12px"><img src="companions82/'+a.file+'" alt="" style="height:180px;object-fit:contain"><h2 style="margin:4px 0">'+esc(a.he)+'</h2><p style="margin:2px 0 8px">'+cost+'</p>'+(can?'<button class="btn primary" onclick="vc107Buy(\''+id+'\')">קונים</button>':'<button class="btn primary" disabled aria-disabled="true" style="opacity:1!important;background:#5b6070!important;border-color:#5b6070!important;color:#eef0f6!important;cursor:default">חסרים עוד '+nf(price-have)+(dia?' יהלומים':' מטבעות')+'</button>')+'<button class="btn secondary" onclick="goShop()">חזרה</button></div>');
};
root.vc107Buy=function(id){
 var c=CH.find(function(x){return x[0]===id;});if(!c)return;var a=imgFor(id);if(chOwned(id,c[1],c[3]))return goShop();
 S.charsOwned107=S.charsOwned107&&typeof S.charsOwned107==='object'?S.charsOwned107:{};
 if(c[3]){if(!D.spendDiamonds('char:'+id,c[3]))return goShop('אין מספיק יהלומים');}
 else{if((S.coins||0)<c[1])return goShop('אין מספיק מטבעות');S.coins=(S.coins||0)-c[1];}
 S.charsOwned107[id]=true;try{save();}catch(e){}
 GaonAvatar107.select(id);goShop('הדמות '+(a?a.he:'')+' הצטרפה אליך');
};
root.goMySouv107=function(){
 if(lock())return;var inv=S.inv||[],items=(typeof SHOP_ITEMS!=='undefined'?SHOP_ITEMS:[]).filter(function(i){return inv.indexOf(i.id)>=0;});
 var grid=items.length?'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">'+items.map(function(it){return '<div class="btn secondary" style="margin:0;padding:6px 2px;display:flex;flex-direction:column;align-items:center;min-height:0;pointer-events:none"><div>'+(typeof icon==='function'?icon(it.icon,40):'')+'</div><b style="font-size:13px;margin-top:2px">'+esc(it.name)+'</b><span style="font-size:12px">נשמר במכשיר הזה</span></div>';}).join('')+'</div>':'<div class="card center"><p>עדיין אין מזכרות.</p></div>';
 view(topbar('המזכרות שלי',kids()?'goShop()':'goAch107()')+'<div class="card small center" style="margin:6px 0">מזכרות שקנית בעבר. הן נשארות שלך במכשיר הזה (לא נמכרות יותר).</div>'+grid);
};
})(window);

(function(){var st=document.createElement('style');st.textContent='body.vc107-pvb #local-avatar-space-current{display:none!important}body.vc107-pvb #app{padding-bottom:10px!important}';document.head.appendChild(st);
function sync(){var a=document.getElementById('app');document.body.classList.toggle('vc107-pvb',!!(a&&a.querySelector('.vc107-pv')));}
function arm(){var a=document.getElementById('app');if(!a||a.__v107pv)return;a.__v107pv=true;new MutationObserver(sync).observe(a,{childList:true});sync();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arm,{once:true});else arm();})();
