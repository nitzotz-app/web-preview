/* Older track home: a short entry screen like the kids flow. Topic tiles open on their own screen.
   Wraps the existing goHome, so all existing screens and handlers stay unchanged. */
(function(root){'use strict';
const prev=root.goHome;
function app(){return document.getElementById('app');}
root.goOlderTopics=function(){view(topbar('בוחרים נושא','goHome()')+'<div class="card center"><b>במה נתחיל?</b></div>'+(root.__olderGrid||''));};
root.goOlderMore=function(){const list=(root.__olderMore||[]).map(x=>'<button class="btn '+x.cls+'" onclick="'+x.on+'">'+x.html+'</button>').join('');view(topbar('עוד אפשרויות','goHome()')+list);};
root.goHome=function(){
 const r=prev.apply(this,arguments);
 if(S.track!=='older')return r;
 const a=app();if(!a)return r;const grid=a.querySelector('.planetgrid');if(!grid)return r;
 root.__olderGrid=grid.outerHTML;
 const keep=new Set(['goToday28()']);const more=[];
 [...a.children].forEach(el=>{
  if(el.tagName!=='BUTTON')return;const on=el.getAttribute('onclick')||'';
  if(el.classList.contains('today28'))return;
  if(on==='goGames()'||el.classList.contains('gamesbanner'))return;
  if(on==='explainSettings14()'||on==='goTimed()'||on==='goShop()'||on==='placementOffer()'||on==='dueReview17()'||on==='goToday28()'||on==='goBoards28()'||on==='goRewards()')more.push({on,cls:el.className.replace(/gamesbanner/,'').trim()||'btn secondary',html:el.innerHTML});
  el.remove();
 });
 const intro=a.querySelector('.card.center>b');if(intro)intro.textContent='מה נרצה לגלות היום?';
 grid.remove();
 root.__olderMore=more.map(x=>({...x,cls:x.cls.replace(/^btn\s*/,'').trim()||'secondary'}));
 const gb=a.querySelector('.gamesbanner');if(gb)gb.remove();
 a.insertAdjacentHTML('beforeend','<div class="entry14"><button class="btn primary" onclick="goOlderTopics()">תרגול<small>בוחרים נושא: אנלוגיות, סדרות ועוד</small></button><button class="btn primary" onclick="goGames()">משחקים<small>לבנות, לבדוק ולשפר</small></button><button class="btn primary" onclick="goExams()">מבחנים ומיפוי<small>מבחני תרגול ומיפוי פתיחה</small></button></div><button class="btn secondary" onclick="goOlderMore()">עוד אפשרויות</button>');
 return r;
};
})(window);
