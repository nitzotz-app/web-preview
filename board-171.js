/* 115b boards: web screens only. Every call goes through native (prompt bridge); no token, id or URL here.
   Rows carry only place, alias (animal+number) and points. Server decides track and own place. */
(function(root){'use strict';
if(!root.GAON_CHILD82||typeof root.prompt!=='function'||!root.BoardIcons171)return;
var AN={lion:'🦁',fox:'🦊',owl:'🦉',cat:'🐱',dog:'🐶',bear:'🐻',panda:'🐼',frog:'🐸',rabbit:'🐰',tiger:'🐯',koala:'🐨',pig:'🐷',monkey:'🐵',penguin:'🐧',dolphin:'🐬',turtle:'🐢',whale:'🐳',bee:'🐝',butterfly:'🦋',horse:'🐴'};
var SH={star:'★',circle:'●',triangle:'▲',square:'■',diamond:'◆',heart:'♥',moon:'☾',sun:'☀',cloud:'☁',bolt:'ϟ',flower:'✿',clover:'♣',drop:'💧',leaf:'🍃',gem:'💎',wave:'〰',hex:'⬢',spark:'✦',ring:'◯',cross:'✚'};
var board='questions',period='week',epoch=0,busy=false;
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function bridge(o){var raw=root.prompt('gaon-child82',JSON.stringify(o));if(typeof raw!=='string'||!raw)throw Error('native');var r=JSON.parse(raw);if(!r||typeof r!=='object'||Array.isArray(r))throw Error('native');return r;}
var HID=false;
function nat(k,f,alive){var o={op:'board171',k:k};for(var j in f)o[j]=f[j];
 return new Promise(function(res,rej){
  var s0;try{s0=bridge(o);}catch(x){rej(Error('native'));return;}
  function end(r){if(r.hidden===true){HID=true;rej(Error('hidden'));return;}if(typeof r.error==='string'){rej(Error(r.error.slice(0,24)));return;}if(r.done===true&&r.data&&typeof r.data==='object'){res(r.data);return;}rej(Error('native'));}
  if(s0.done===true||typeof s0.error==='string'){end(s0);return;}
  if(!Number.isInteger(s0.ticket)){rej(Error('native'));return;}
  var t0=Date.now();
  (function step(){
   if(!alive()||document.hidden){rej(Error('cancel'));return;}
   if(Date.now()-t0>12000){rej(Error('timeout'));return;}
   var r;try{r=bridge({op:'board171',k:'poll',ticket:s0.ticket});}catch(x){rej(Error('native'));return;}
   if(r.pending===true){setTimeout(step,250);return;}
   end(r);})();});}
function isInt(x){return Number.isSafeInteger(x)&&x>=0;}
function okId(x){return typeof x==='string'&&/^[a-z][a-z0-9-]{1,23}$/.test(x);}
function okAlias(a){return !!a&&typeof a==='object'&&okId(a.animal_id)&&Number.isInteger(a.number)&&a.number>=1&&a.number<=1000;}
function keysOnly(o,k){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(function(v){return k.indexOf(v)>=0;});}
function validateRead(r,b,p){
 if(!keysOnly(r,['scope','board','period','track','calendar','rows','own','needs_alias','as_of'])||r.scope!=='board-read171'||r.board!==b||r.period!==p||!Array.isArray(r.rows)||r.rows.length>20||typeof r.needs_alias!=='boolean')throw Error('board mismatch');
 var last=0,pts=Infinity;r.rows.forEach(function(w){if(!keysOnly(w,['place','alias','points'])||Object.keys(w).length!==3||!okAlias(w.alias)||!isInt(w.place)||w.place<1||w.place<last||!isInt(w.points)||w.points>pts)throw Error('row mismatch');last=w.place;pts=w.points;});
 if(r.own!=null&&(!keysOnly(r.own,['place','alias','points'])||Object.keys(r.own).length!==3||!okAlias(r.own.alias)||!isInt(r.own.place)||r.own.place<1||!isInt(r.own.points)))throw Error('own mismatch');
 if(r.needs_alias&&r.own!=null)throw Error('own mismatch');
 return r;}
function validateOpts(r){if(!keysOnly(r,['scope','track','animals','suggestions'])||r.scope!=='alias-options171'||!Array.isArray(r.animals)||r.animals.length>40||!r.animals.every(okId)||!Array.isArray(r.suggestions)||r.suggestions.length>12||!r.suggestions.every(okAlias))throw Error('options mismatch');return r;}
function icon(a){return '<span class="b171-al">'+root.BoardIcons171.animal(a.animal_id)+'</span>';}
function aliasHtml(a){return '<span class="b171-aw" dir="rtl">'+icon(a)+'<b class="b171-n">'+a.number+'</b></span>';}
function fmt(n){return n.toLocaleString('he');}
function css(){if(document.getElementById('b171css'))return;var s=document.createElement('style');s.id='b171css';s.textContent='.b171 .hd>span{display:flex;gap:6px;align-items:center}.b171 .hd{display:flex;align-items:center;justify-content:space-between;min-height:48px}.b171 .hd b,.b171 .hd .btn{white-space:nowrap}.b171 .hd b{font-size:16px;min-width:0}.b171 .hd .btn{min-height:44px;font-size:15px!important;padding:8px 12px!important}.b171 .hd{gap:6px}.b171 .hd .btn{width:auto;margin:0;padding:8px 18px;font-size:16px}.b171 .card{margin:6px 0;padding:8px 10px;color:#232733}.b171 .tabs{margin:4px 0}'+
'.b171 .tabs{display:flex;gap:6px;margin:6px 0}.b171 .tabs button{flex:1;min-height:44px;border-radius:14px;border:2px solid #5f3dc4;background:#fff;color:#5f3dc4;font-size:16px;font-weight:700}.b171 .tabs button[aria-pressed=true]{background:#5f3dc4;color:#fff}'+
'.b171 .pod{display:flex;align-items:flex-end;justify-content:center;gap:6px;margin:4px 0}.b171 .pod>div{min-width:0;color:#232733;flex:1;text-align:center;background:#fff;border-radius:16px;padding:4px 2px;box-shadow:0 3px 10px rgba(60,60,120,.10)}.b171 .pod .p1{padding-bottom:18px;border:2px solid #f2b705}'+
'.b171-aw{display:inline-flex;align-items:center;gap:3px;direction:rtl;white-space:nowrap}.b171-an{display:inline-block;width:32px;height:32px}.b171-sh{display:inline-block;width:24px;height:24px}.b171-al{display:inline-flex;align-items:center;gap:2px}.b171-n{font-size:16px}.b171 .pl{font-size:20px;font-weight:800}.b171 .pt{font-size:15px}'+
'.b171 .row{color:#232733;display:flex;align-items:center;gap:10px;min-height:44px;padding:4px 8px;border-radius:12px}.b171 .row.me{background:#efeaff;border:2px solid #7353e6}.b171 .row .pl{width:44px;text-align:center;border-inline-end:2px solid #cfc8f2;padding-inline-end:6px;margin-inline-end:4px}.b171 .row .pt{margin-inline-start:auto}'+
'.b171 .lnkb{min-height:44px;background:none;border:0;color:#5f3dc4;font-size:16px;font-weight:700;text-decoration:underline;padding:0}.b171 summary{min-height:44px;display:flex;align-items:center;font-size:16px;font-weight:700;color:#5f3dc4}'+
'.b171 .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.b171 .grid button{min-height:44px;font-size:24px;border-radius:12px;border:2px solid #cfc8f2;background:#fff}.b171 .grid button[aria-pressed=true],.b171 .sug button[aria-pressed=true]{border-color:#5f3dc4;background:#CABDFF}.b171 .grid button{padding:2px}.b171 .btn.primary{background:#FF8A3D!important;color:#fff!important;box-shadow:0 4px 0 #e06f22!important}.b171 details{border:0;background:none;box-shadow:none;padding:0;margin:0}.b171 .pod .b171-aw{gap:2px;flex-wrap:wrap;justify-content:center}.b171 .pod .b171-an{width:26px;height:26px}.b171 .pod .b171-sh{width:21px;height:21px}.b171 .pod .b171-aw{font-size:13px}.b171 summary.btn2{justify-content:center;border:2px solid #5f3dc4;border-radius:14px;background:#fff;margin:8px 0}'+
'.b171 input{width:100%;min-height:44px;font-size:18px;border-radius:12px;border:2px solid #cfc8f2;padding:4px 10px;direction:ltr;text-align:center}'+
'.b171 .sug{display:flex;flex-wrap:wrap;gap:6px}.b171 .sug button{min-height:44px;border-radius:12px;border:2px solid #cfc8f2;background:#fff;padding:2px 8px}';
s.textContent+='.b171.fest{position:relative}.b171.fest .f171win{position:relative;overflow:hidden;border-radius:22px;padding:8px 8px 10px;background:linear-gradient(180deg,#2b1f6b 0%,#1a1448 100%);border:3px solid #f2b705;box-shadow:0 0 22px rgba(242,183,5,.45);color:#fff;animation:b171pop .5s cubic-bezier(.2,1.4,.4,1)}'+
'.b171.fest .f171win .hd b{color:#ffe08a;display:flex;align-items:center;gap:6px}.b171.fest .f171win .tabs button{background:rgba(255,255,255,.1);border-color:#ffe08a;color:#fff}.b171.fest .f171win .tabs button[aria-pressed=true]{background:#7353e6;border-color:#ffe08a}'+
'.b171 .f171stage{position:relative;height:150px;margin:0 0 4px}.b171 .f171fxl{position:absolute;inset:0;z-index:0;opacity:.85;pointer-events:none;overflow:hidden}'+
'.b171 .f171pdm{position:absolute;inset:0;z-index:1;display:flex;direction:ltr;align-items:flex-end;justify-content:center;gap:4px}.b171 .f171col{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}'+
'.b171 .f171col .f171who{color:#fff;margin-bottom:3px;text-align:center}.b171 .f171col .f171who .b171-aw{color:#fff;font-size:14px;gap:2px;flex-wrap:wrap;justify-content:center}.b171 .f171col .f171who .b171-n{color:#fff}'+
'.b171 .f171blk{width:100%;border-radius:10px 10px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:4px;color:#2a1c05;font-weight:800;transform-origin:bottom;animation:b171rise .7s ease-out both}'+
'.b171 .f171blk .f171num{font-size:24px;line-height:1}.b171 .f171blk .f171pts{font-size:14px;font-weight:700}.b171 .g1 .f171blk{height:92px;background:linear-gradient(#ffe08a,#f2b705);animation-delay:.25s}.b171 .g2 .f171blk{height:66px;background:linear-gradient(#e4e8f0,#aab3c5);animation-delay:.1s}.b171 .g3 .f171blk{height:50px;background:linear-gradient(#e8c29c,#b9824f);animation-delay:.4s}'+
'.b171 .f171crown{width:26px;height:18px;margin-bottom:-2px;animation:b171bob 1.6s ease-in-out 2}'+
'.b171 .f171ray{position:absolute;width:3px;height:11px;border-radius:2px;background:var(--c);transform-origin:50% 0;opacity:0;animation:b171ray 1.3s ease-out 1 both;animation-delay:var(--d)}'+
'.b171 .f171cf{position:absolute;top:-8px;width:7px;height:7px;border-radius:2px;background:var(--c);opacity:0;animation:b171fall 1.6s linear 1 both;animation-delay:var(--d)}'+
'@keyframes b171pop{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}@keyframes b171rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}@keyframes b171bob{50%{transform:translateY(-3px)}}'+
'@keyframes b171ray{0%{opacity:0;transform:rotate(var(--a)) translateY(2px) scaleY(.3)}12%{opacity:1}60%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(20px) scaleY(1)}}@keyframes b171fall{0%{opacity:0;transform:translateY(0) rotate(0)}10%{opacity:1}100%{opacity:0;transform:translateY(42px) rotate(240deg)}}'+
'@media (prefers-reduced-motion:reduce){.b171 .f171fxl{display:none}.b171 .f171crown{animation:none}.b171 .f171blk,.b171.fest .f171win{animation:none}}'+
'.b171.fest .f171rest{background:rgba(255,255,255,.12);border-radius:14px;padding:0 8px;margin:6px 0}.b171.fest .f171rest summary{color:#ffe08a}.b171.fest .f171rest .row{color:#fff}.b171.fest .f171rest .row .pl{border-color:#ffe08a}'+
'.b171.fest .f171meb{border-radius:14px;background:#efeaff;color:#232733;padding:3px;box-shadow:0 0 14px rgba(202,189,255,.7)}.b171.fest .f171meb .row{margin:0}.b171.fest .f171empty{text-align:center;padding:14px 4px;color:#fff}';document.head.appendChild(s);}
function fx(){var C=['#ffe08a','#5fd3ff','#b9a4ff','#6fe3a0','#ff9ad0'],h='',i,j,sp=[[14,9],[86,9],[30,5],[70,5]];sp.forEach(function(p,k){for(j=0;j<8;j++)h+='<i class="f171ray" style="left:'+p[0]+'%;top:'+p[1]+'%;--a:'+(j*45)+'deg;--c:'+C[(k+j)%5]+';--d:'+(k*.42)+'s"></i>';});for(i=0;i<10;i++)h+='<i class="f171cf" style="left:'+(4+i*10)+'%;--c:'+C[i%5]+';--d:'+(i*.12)+'s"></i>';return '<div class="f171fxl" aria-hidden="true">'+h+'</div>';}
var CROWN='<svg class="f171crown" viewBox="0 0 26 18" aria-hidden="true"><path d="M2 16L1 5l7 5 5-8 5 8 7-5-1 11z" fill="#f2b705" stroke="#fff3c4" stroke-width="1"/></svg>';
function fshell(inner){root.view('<div class="b171 fest"><div class="f171win">'+'<div class="hd" style="position:relative"><b>'+'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0zM5 4H2v2a4 4 0 0 0 4 4M19 4h3v2a4 4 0 0 1-4 4M10 13h4v4h3v3H7v-3h3z" fill="#f2b705"/></svg>'+'לוח ההישגים</b><button class="btn secondary" onclick="(window.goAch107||goHome)()">חזרה</button></div>'+inner+'</div></div>');}
function fcol(w,g){if(!w)return '<div class="f171col"></div>';return '<div class="f171col g'+g+'"><div class="f171who">'+(g===1?CROWN:'')+aliasHtml(w.alias)+'</div><div class="f171blk"><span class="f171num">'+w.place+'</span><span class="f171pts">'+fmt(w.points)+' נק׳</span></div></div>';}
function shell(inner){root.view('<div class="b171"><div class="hd"><b>לוח ההישגים</b><button class="btn secondary" onclick="(window.goAch107||goHome)()">חזרה</button></div>'+inner+'</div>');}
function msg(t){shell('<section class="card" role="status">'+esc(t)+'</section>');}
function rowHtml(w,me){return '<div class="row'+(me?' me':'')+'"'+(me?' aria-current="true"':'')+'><span class="pl">'+(me?'<small style="display:block;font-size:12px;font-weight:600">מקום</small>':'')+w.place+'</span>'+aliasHtml(w.alias)+'<span class="pt">'+fmt(w.points)+' נק׳</span></div>';}
function podCell(w,cls){return w?'<div class="'+cls+'"><div class="pl">'+w.place+'</div><div>'+aliasHtml(w.alias)+'</div><div class="pt">'+fmt(w.points)+' נק׳</div></div>':'';}
async function open(nb,np){if(busy)return;if(nb)board=nb;if(np)period=np;css();var e=++epoch;busy=true;msg('טוענים...');
 try{var r=validateRead(await nat('read',{board:board,period:period},function(){return e===epoch;}),board,period);if(e!==epoch)return;busy=false;draw(r);}
 catch(x){busy=false;if(e===epoch)shell('<section class="card" role="alert">הלוח לא נטען. אפשר לנסות שוב מאוחר יותר.</section>');}}
function draw(r){var rows=r.rows,top=rows.slice(0,3),rest=rows.slice(3);
 var tabs='<div class="tabs" role="group" aria-label="לוח">'+[['questions','שאלות'],['games','משחקים']].map(function(b){return '<button data-b="'+b[0]+'" aria-pressed="'+(b[0]===board)+'">'+b[1]+'</button>';}).join('')+'</div>'+
 '<div class="tabs" role="group" aria-label="תקופה">'+[['week','השבוע'],['month','החודש'],['all','כל הזמן']].map(function(p){return '<button data-p="'+p[0]+'" aria-pressed="'+(p[0]===period)+'">'+p[1]+'</button>';}).join('')+'</div>';
 var body;
 if(!rows.length)body='<section class="card" role="status">עדיין אין ניקוד להצגה בתקופה הזאת.</section>';
 else body='<div class="pod">'+podCell(top[1],'p2')+podCell(top[0],'p1')+podCell(top[2],'p3')+'</div>'+(rest.length?'<details class="card"><summary>עוד מקומות ('+rest[0].place+'–'+rest[rest.length-1].place+')</summary>'+rest.map(function(w){return rowHtml(w,false);}).join('')+'</details>':'');
 var own=r.own?'<div class="card">'+rowHtml(r.own,true)+'</div>':(r.needs_alias?'<div class="card"><button class="btn primary" data-pick style="margin:0">בחירת כינוי</button></div>':'');

 if(root.Board171&&root.Board171.classic){shell(tabs+body+own);}else{ var st=rows.length?'<div class="f171stage">'+fx()+'<div class="f171pdm">'+fcol(top[1],2)+fcol(top[0],1)+fcol(top[2],3)+'</div></div>'+(rest.length?'<details class="f171rest"><summary>עוד מקומות ('+rest[0].place+'–'+rest[rest.length-1].place+')</summary>'+rest.map(function(w){return rowHtml(w,false);}).join('')+'</details>':''):'<div class="f171empty">עדיין אין ניקוד להצגה בתקופה הזאת.</div>'; var me=r.own?'<div class="f171meb">'+rowHtml(r.own,true)+'</div>':(r.needs_alias?'<button class="btn primary" data-pick style="margin:0">בחירת כינוי</button>':''); fshell(tabs+st+me);}
 root.app.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){open(b.dataset.b,null);};});
 root.app.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){open(null,b.dataset.p);};});
 var pk=root.app.querySelector('[data-pick]');if(pk)pk.onclick=function(){pick('');};}
async function pick(note){css();var e=++epoch;msg('טוענים כינויים...');
 try{var o=validateOpts(await nat('options',{},function(){return e===epoch;}));if(e!==epoch)return;var sel={a:o.suggestions[0]?o.suggestions[0].animal_id:o.animals[0],n:o.suggestions[0]?o.suggestions[0].number:1};
  var draw2=function(){var cur={animal_id:sel.a,number:sel.n};shell('<section class="card"><b>בחרו כינוי</b><p style="margin:2px 0;font-size:15px">ילדים אחרים רואים רק את הכינוי, הנקודות והמקום שלך. לא רואים שם, כיתה, שאלות או תשובות.</p>'+(note?'<p role="alert">'+esc(note)+'</p>':'')+
   '<div class="sug" style="margin-top:6px">'+o.suggestions.slice(0,6).map(function(g,i){return '<button data-g="'+i+'" aria-pressed="'+(g.animal_id===sel.a&&g.number===sel.n)+'">'+aliasHtml(g)+'</button>';}).join('')+'</div>'+
   '<details'+(sel.open?' open':'')+' data-d><summary class="btn2">לבחור בעצמי</summary>'+
   '<div class="grid">'+o.animals.map(function(a){return '<button data-a="'+a+'" aria-pressed="'+(a===sel.a)+'" aria-label="'+a+'">'+root.BoardIcons171.animal(a)+'</button>';}).join('')+'</div>'+
   '<p style="margin:6px 0 2px">מספר 1–1000</p><input type="number" inputmode="numeric" min="1" max="1000" value="'+sel.n+'" data-n></details>'+
   
   '<button class="btn primary" data-ok style="margin:4px 0">אישור</button></section>');
   root.app.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){var g=o.suggestions[+b.dataset.g];sel.a=g.animal_id;sel.n=g.number;draw2();};});
   root.app.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){sel.a=b.dataset.a;sel.open=true;draw2();};});
   var ni=root.app.querySelector('[data-n]');ni.onchange=function(){var v=parseInt(ni.value,10);if(v>=1&&v<=1000)sel.n=v;sel.open=true;draw2();};
   root.app.querySelector('[data-ok]').onclick=async function(){var btn=this;if(btn.disabled)return;btn.disabled=true;try{var r=await nat('pick',{animal_id:sel.a,number:sel.n},function(){return e===epoch;});if(!r||r.saved!==true||!okAlias(r.alias)||r.alias.animal_id!==sel.a||r.alias.number!==sel.n)throw Error('x');open();}catch(x){if(e!==epoch)return;pick(/^taken$/.test(String(x&&x.message))?'הכינוי הזה כבר תפוס. אפשר לבחור אחר.':'הכינוי לא נשמר. אפשר לבחור שוב.');}};};
  draw2();}
 catch(x){if(e===epoch)shell('<section class="card" role="alert">הכינויים לא נטענו. אפשר לנסות שוב מאוחר יותר.</section>');}}
root.Board171={classic:false,open:open,pick:pick,validateRead:validateRead};
/* entry point: the existing child-home button "לוחות מובילים במשחקים" (goBoards28, child page). The old notice stays
   the only screen unless the server answers the alias read once per launch; flag off, no session or any failure -> old notice. */
var PROBE=null,probing=false;
function entry(orig){return function(){
 var self=this,args=arguments;
 if(PROBE===true)return open('questions','week');
 if(probing)return;
 if(PROBE===false||HID)return orig.apply(self,args);
 probing=true;css();msg('טוענים...');
 nat('alias',{},function(){return true;}).then(function(){PROBE=true;probing=false;open('questions','week');},function(x){probing=false;if(x&&x.message==='hidden')PROBE=false;orig.apply(self,args);});};}
function wire(){try{if(typeof root.goBoards28==='function'&&!root.goBoards28.__b171){var o=root.goBoards28,w=entry(o);w.__b171=true;root.goBoards28=w;}}catch(e){}}
if(document.readyState==='complete')wire();else root.addEventListener('load',wire);

})(window);
