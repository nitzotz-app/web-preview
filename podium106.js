/* vc106: local dated round log + own-best podium (trophy screen). Local only: no network, no names. World tab is an honest "coming soon" state. */
(function(root){'use strict';
var CAP=300,DAY=86400000;
function ar(){try{return S.settings28&&S.settings28.language==='ar';}catch(e){return false;}}
root.log106=function(game,score,right,at,track){
 if(!Number.isFinite(score))return;
 S.rounds106=Array.isArray(S.rounds106)?S.rounds106:[];
 S.rounds106.push({g:game,t:track||S.track,s:score,r:Number.isFinite(right)?right:null,at:Number.isFinite(at)?at:Date.now()});
 if(S.rounds106.length>CAP)S.rounds106=S.rounds106.slice(-CAP);
};
function fmt(at){var d=new Date(at);return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2);}
function rows(game,period){
 var tr=S.track,now=Date.now(),out=[];
 var log=(S.rounds106||[]).filter(function(x){return x.g===game&&x.t===tr;});
 var from=period==='week'?now-7*DAY:period==='month'?now-30*DAY:0;
 log.forEach(function(x){if(x.at>=from)out.push({s:x.s,at:x.at});});
 if(period==='all'){
  var seen={};log.forEach(function(x){seen[x.s+'|'+new Date(x.at).toISOString().slice(0,10)]=1;});
  var legacy=[];
  try{
   if(game==='math'){var k=tr==='kids'?'kids':'older';legacy=((S.mathScores&&S.mathScores[k])||[]).map(function(x){return {s:x.score,at:Date.parse(x.date),key:x.score+'|'+x.date};});}
   else{legacy=((S.starScores&&S.starScores[tr])||[]).filter(function(x){return x.rules==='stars10-v1';}).map(function(x){return {s:x.score,at:x.at,key:x.score+'|'+new Date(x.at).toISOString().slice(0,10)};});}
  }catch(e){}
  legacy.forEach(function(x){if(Number.isFinite(x.s)&&Number.isFinite(x.at)&&!seen[x.key])out.push({s:x.s,at:x.at});});
 }
 out.sort(function(a,b){return b.s-a.s||a.at-b.at;});
 return out.slice(0,3);
}
function medal(n,c1,c2){return '<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M9 1h6l3 9h-6z" fill="#c0392b"/><path d="M25 1h-6l-3 9h6z" fill="#2c6fd6"/><circle cx="17" cy="21" r="12" fill="'+c1+'" stroke="'+c2+'" stroke-width="2.5"/><circle cx="17" cy="21" r="8.5" fill="none" stroke="'+c2+'" stroke-width="1" opacity=".6"/><text x="17" y="26.5" text-anchor="middle" font-size="14" font-weight="800" fill="'+c2+'">'+n+'</text></svg>';}
function crown(k){return '<svg width="'+(k?46:36)+'" height="'+(k?30:24)+'" viewBox="0 0 46 30" aria-hidden="true"><path d="M3 26L1 7l12 9L23 2l10 14 12-9-2 19z" fill="#ffd34d" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><circle cx="23" cy="20" r="2.6" fill="#e5484d"/><circle cx="11" cy="21" r="2" fill="#4aa3ff"/><circle cx="35" cy="21" r="2" fill="#4aa3ff"/></svg>';}
function step(kids,h,c1,c2,m,sc,dt,big,extra){
 return '<div style="flex:1;text-align:center;position:relative">'+(extra||'')+'<div style="font-weight:900;font-size:'+(big?34:26)+'px;line-height:1;'+(kids?'text-shadow:0 2px 8px rgba(0,0,0,.35)':'color:#12376b')+'">'+sc+'</div><div style="font-size:12px;opacity:.85;margin:2px 0 6px">'+dt+'</div><div style="height:'+h+'px;background:linear-gradient(180deg,'+c1+','+c2+');border-radius:12px 12px 0 0;display:flex;flex-direction:column;align-items:center;padding-top:8px;box-shadow:'+(kids?'inset 0 3px 0 rgba(255,255,255,.45),inset 0 -14px 20px rgba(0,0,0,.18)':'inset 0 2px 0 rgba(255,255,255,.7)')+'">'+m+'</div></div>';
}
function confetti(){var cs=['#ff6b6b','#ffd34d','#4aa3ff','#7bd88f','#c792ea'],xs=[8,22,40,58,76,90,14,50,70,32,84,62],h='';cs.forEach(function(c,i){xs.forEach(function(x,j){h+='<i style="position:absolute;left:'+x+'%;top:'+((j*17+i*9)%70)+'px;width:'+(5+(i+j)%4)+'px;height:'+(8+(i*j)%5)+'px;background:'+c+';border-radius:2px;transform:rotate('+((i*37+j*53)%180)+'deg);opacity:.85"></i>';});});return h;}
function podium(list){
 var kids=S.track==='kids';
 if(!list.length)return '<div class="card" style="text-align:center"><p>עוד אין שיאים. משחקים סבב ורואים כאן את השלושה הטובים שלך.</p></div>';
 var sc=function(i){return list[i]?String(list[i].s):'';},dt=function(i){return list[i]?fmt(list[i].at):'';};
 var G=kids?[['#e3e6ea','#a9afb8','#dfe3e8','#6f7782'],['#ffe27a','#e5a800','#ffd34d','#a87a00'],['#e0a877','#b06a35','#e0a877','#7a4417']]:[['#dbe9fb','#b9d3f3','#f3f6fa','#7d8fa6'],['#7fb0ef','#2f6fd6','#ffe08a','#b8860b'],['#e9f2fd','#cfe1f7','#f0c9a4','#9a5b2a']];
 var p='';
 if(list[1])p+=step(kids,92,G[0][0],G[0][1],medal(2,G[0][2],G[0][3]),sc(1),dt(1),false);
 p+=step(kids,130,G[1][0],G[1][1],medal(1,G[1][2],G[1][3]),sc(0),dt(0),true,'<div style="margin:0 auto -4px;'+(kids?'filter:drop-shadow(0 0 8px rgba(255,211,77,.9))':'')+'">'+crown(kids)+'</div>');
 if(list[2])p+=step(kids,66,G[2][0],G[2][1],medal(3,G[2][2],G[2][3]),sc(2),dt(2),false);
 if(list.length===1)p=p.replace('flex:1;text-align:center','flex:0 0 42%;text-align:center');
 return '<div class="card" style="position:relative;overflow:hidden;padding-top:14px">'+(kids?'<div style="position:absolute;inset:0;pointer-events:none">'+confetti()+'</div><div style="position:absolute;left:50%;top:40px;width:230px;height:230px;margin-left:-115px;background:radial-gradient(circle,rgba(255,211,77,.45),rgba(255,211,77,0) 68%);pointer-events:none"></div>':'')+'<div style="position:relative;display:flex;gap:8px;align-items:flex-end;direction:ltr;margin-top:6px'+(list.length===1?';justify-content:center':'')+'">'+p+'</div><p class="small" style="position:relative;margin:12px 0 0;text-align:center">'+(list.length>1?list.length+' הניקודים הכי גבוהים שלי':'הניקוד הכי גבוה שלי')+'. נשמר במכשיר הזה בלבד.</p></div>';
}
var st={tab:'me',period:'week',game:'math'};
function chip(t,on,fn){return '<button type="button" class="btn '+(on?'primary':'secondary')+'" onclick="'+fn+'" style="flex:1;margin:0;min-height:40px;padding:6px 4px;font-size:15px">'+t+'</button>';}
root.goTrophy106=function(tab,period,game){
 if(ar()){return root.goHome();}
 if(tab)st.tab=tab;if(period)st.period=period;if(game)st.game=game;
 var me=st.tab==='me';
 var top='<div style="display:flex;margin:6px 0 10px;border-radius:14px;overflow:hidden;border:2px solid #6c63ff"><button type="button" class="btn '+(me?'primary':'secondary')+'" onclick="goTrophy106(\'me\')" style="flex:1;margin:0;border-radius:0;min-height:44px">השיאים שלי</button><button type="button" class="btn '+(me?'secondary':'primary')+'" onclick="goTrophy106(\'world\')" style="flex:1;margin:0;border-radius:0;min-height:44px">מול כל העולם</button></div>';
 var body;
 if(me){
  body='<div style="display:flex;gap:8px;margin:8px 0">'+chip('כל הזמנים',st.period==='all',"goTrophy106('me','all')")+chip('החודש',st.period==='month',"goTrophy106('me','month')")+chip('השבוע',st.period==='week',"goTrophy106('me','week')")+'</div>'
  +'<div style="display:flex;gap:8px;margin:0 0 10px">'+chip('גשם חשבון',st.game==='math',"goTrophy106('me',null,'math')")+chip('אתגר הכוכבים',st.game==='stars',"goTrophy106('me',null,'stars')")+'</div>'
  +podium(rows(st.game,st.period))
  +(st.period!=='all'?'<p class="small" style="text-align:center">'+(st.period==='week'?'7 הימים האחרונים':'30 הימים האחרונים')+'. סבבים ישנים מופיעים תחת "כל הזמנים".</p>':'');
 }else{
  body='<div class="card" style="text-align:center;padding:26px 16px"><svg width="72" height="72" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><circle cx="36" cy="36" r="30"/><ellipse cx="36" cy="36" rx="13" ry="30"/><path d="M6 36h60M10 22h52M10 50h52"/></svg><h2 style="margin:12px 0 6px">בקרוב</h2><p style="margin:0">לוח מול כל העולם עדיין לא פעיל. לא נשלח שום מידע מהמכשיר, והשיאים שלך נשארים רק כאן.</p></div>';
 }
 view(topbar('הישגים ושיאים','goHome()')+'<div class="vc106-trophy-screen"></div>'+top+body);
 if(me&&S.track==='kids'){var celebrate=function(){try{if(!document.querySelector('.vc106-trophy-screen'))return;var b=document.querySelector('#local-avatar-space-current, #device-avatar-space-current');if(!b)return;var t=[].slice.call(b.querySelectorAll('*')).find(function(x){return x.children.length===0&&x.textContent.trim().length>10;});if(t&&t.textContent!==MSG)t.textContent=MSG;}catch(e){}};var MSG='וואו! כל הכבוד על השיאים!';if(rows(st.game,st.period).length){[0,300,800,1600].forEach(function(ms){setTimeout(celebrate,ms);});}}
};
root.goBoards28=function(){root.goTrophy106('me');};
function addBtn(){
 try{
  var tb=document.querySelector('#app .topbar.vc97-tb');if(!tb||tb.querySelector('.vc106-trophy'))return;
  var b=document.createElement('button');b.type='button';b.className='iconbtn vc106-trophy';b.setAttribute('aria-label','הישגים ושיאים');b.setAttribute('onclick','goTrophy106(\'me\')');b.innerHTML=root.icon('trophy',26);b.style.cssText='display:inline-flex;align-items:center;justify-content:center;color:#f5b301';
  var help=tb.querySelector('.tour80-help');if(help)tb.insertBefore(b,help);else tb.appendChild(b);
 }catch(e){}
}
var gh=root.goHome;if(typeof gh==='function')root.goHome=function(){var r=gh.apply(this,arguments);addBtn();setTimeout(addBtn,0);setTimeout(addBtn,300);return r;};
var gg=root.goGames;if(typeof gg==='function')root.goGames=function(){var r=gg.apply(this,arguments);[].slice.call(document.querySelectorAll('#app button')).forEach(function(b){if((b.getAttribute('onclick')||'').indexOf('goBoards28')>=0)b.remove();});return r;};
})(window);
