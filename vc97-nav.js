/* vc97 bottom navigation. Shown only on the main tab screens (home, games, achievements, collection);
   hidden on every other screen (exam, parent area, star challenge, math rain, timed practice, questions).
   Adds no data and no network; tabs call the existing entry points. */
(function(){
  'use strict';
  var root=window,app=function(){return document.getElementById('app');};
  var armed=false,bar=null;
  var TABS=[['home','בית','goHome'],['games','משחקים','goGames'],['ach','הישגים','goAch107'],['coll','חנות','goShop']];
  function build(){
    if(bar)return bar;
    bar=document.createElement('nav');bar.id='vc97-nav';bar.setAttribute('aria-label','ניווט ראשי');
    TABS.forEach(function(t){
      var b=document.createElement('button');b.type='button';b.setAttribute('data-tab',t[0]);b.textContent=t[1];
      b.addEventListener('click',function(){if(typeof root.timedLock25==='function'&&root.timedLock25())return;var f=root[t[2]];if(typeof f==='function')f();});
      bar.appendChild(b);
    });
    document.body.appendChild(bar);return bar;
  }
  function show(on,tab){
    build();bar.style.display=on?'flex':'none';document.body.classList.toggle('vc97-hasnav',!!on);
    [].forEach.call(bar.children,function(b){b.classList.toggle('on',b.getAttribute('data-tab')===tab);if(b.getAttribute('data-tab')==='coll')b.style.display=(typeof S!=='undefined'&&S.track==='older')?'none':'';});
  }
  var cur=null,lastTb=null;
  function wrap(name,tab){
    var f=root[name];if(typeof f!=='function'||f.__vc97)return;
    var w=function(){armed=true;cur=tab;return f.apply(this,arguments);};w.__vc97=true;root[name]=w;
  }
  function wrapAll(){TABS.forEach(function(t){wrap(t[2],t[0]);});}
  var MORE=[];
  function addMore(){
    var a=app();if(!a||!MORE.length||a.querySelector('.vc97-ach-more'))return;
    var box=document.createElement('div');box.className='vc97-ach-more';
    var h=document.createElement('div');h.className='vc97-more-h';h.textContent='עוד';box.appendChild(h);
    MORE.forEach(function(m){
      var b=document.createElement('button');b.type='button';b.className='btn secondary';b.textContent=m[0];
      b.addEventListener('click',function(){if(typeof root.timedLock25==='function'&&root.timedLock25())return;var f=root[m[1]];if(typeof f==='function')f();});
      box.appendChild(b);
    });
    a.appendChild(box);
  }
  function byText(scope,txt){var bs=scope.querySelectorAll('button');for(var i=0;i<bs.length;i++){if(bs[i].textContent.trim()===txt)return bs[i];}return null;}
  function byOn(scope,pre){return scope.querySelector('button[onclick^="'+pre+'"]');}
  var REDUNDANT=['מתאמנים ביחד','המתאמנים הקטנים'];
  function topbar(){
    var a=app();if(!a)return;
    var tb=a.querySelector(':scope > .topbar');if(!tb)return;
    var side=a.querySelector(':scope > .side28');
    var title=tb.querySelector('b');
    if(title&&REDUNDANT.indexOf(title.textContent.trim())>=0)title.classList.add('vc97-hide');
    if(title&&title.textContent.trim()==='מבחנים'&&!a.querySelector('.vc97-timed-entry')){
      var tbtn=document.createElement('button');tbtn.type='button';tbtn.className='btn secondary vc97-timed-entry';tbtn.innerHTML='תרגול עם זמנים<div class="small">בוחרים נושא · לכל שאלה זמן אימון קבוע</div>';
      tbtn.addEventListener('click',function(){if(typeof root.timedLock25==='function'&&root.timedLock25())return;if(typeof root.goTimed==='function')root.goTimed();});
      var first=a.querySelector(':scope > .card');(first||tb).insertAdjacentElement(first?'beforebegin':'afterend',tbtn);
    }
    if(title&&title.textContent.trim()==='מבחנים'&&!title.classList.contains('vc97-exams-tidy')){
      title.classList.add('vc97-exams-tidy');
      a.querySelectorAll(':scope > button[onclick]').forEach(function(x){var o=x.getAttribute('onclick')||'';if(o.indexOf('simulationSetup15')===0||o.indexOf('printMenu15')===0||o.indexOf('assessmentSetup')===0)x.className='btn secondary';});
      (function(){var timed=a.querySelector(':scope > .vc97-timed-entry'),ext=a.querySelector(':scope > button[onclick^="assessmentSetup"]'),sim=a.querySelector(':scope > button[onclick^="simulationSetup15"]'),pr=a.querySelector(':scope > button[onclick^="printMenu15"]'),h3=a.querySelector(':scope > h3');
        if(!timed||!ext||!sim||!pr||!h3)return;timed.className='btn primary vc97-timed-entry';
        var cards=[].slice.call(a.querySelectorAll(':scope > .card'));
        [timed,ext,sim,pr].concat(cards).forEach(function(x){a.insertBefore(x,h3);});})();
      a.querySelectorAll(':scope > .card.small,:scope > .small').forEach(function(x){if(x.textContent.indexOf('אורך ופרקי המבחן הרשמי')===0)x.textContent='האימון אינו המבחן הרשמי. האורך והזמנים לבחירה.';});
      if(!a.querySelector('.vc97-adult-note')){var d=document.createElement('details');d.className='card small vc97-adult-note';var sm=document.createElement('summary');sm.textContent='למבוגרים: על אורך המבחן';d.appendChild(sm);var pp=document.createElement('p');pp.textContent='אורך ופרקי המבחן הרשמי העדכני עדיין לא אומתו במלואם. המבחן המורחב אינו מוצג כמבחן מלא באורך הרשמי. זמניו הם הגדרות אימון לבחירה, לא זמנים רשמיים.';d.appendChild(pp);var hh=a.querySelector(':scope > h3');if(hh)a.insertBefore(d,hh);else a.appendChild(d);}
    }
    if(!side||tb.querySelector('.vc97-gearbtn'))return;
    var sw=byText(tb,'\u21c4'),set=byOn(side,'goSettings28');
    tb.classList.add('vc97-tb');
    if(set){
      var gear=document.createElement('button');gear.type='button';gear.className='iconbtn vc97-gearbtn';gear.setAttribute('aria-label','הגדרות');gear.textContent='\u2699';
      gear.addEventListener('click',function(){set.click();});
      tb.appendChild(gear);
    }
    if(sw)sw.classList.add('vc97-hide');
    side.classList.add('vc97-hide');
    if(title&&title.textContent.trim()==='הגדרות האפליקציה'&&!a.querySelector('.vc97-set-more')){
      var par=byOn(side,'goParents');
      var box=document.createElement('div');box.className='vc97-set-more';
      var h=document.createElement('div');h.className='vc97-more-h';h.textContent='עוד';box.appendChild(h);
      [['אזור הורים',par],['החלפת מסלול',sw]].forEach(function(m){
        if(!m[1])return;var b=document.createElement('button');b.type='button';b.className='btn secondary';b.textContent=m[0];
        b.addEventListener('click',function(){if(typeof root.timedLock25==='function'&&root.timedLock25())return;m[1].click();});box.appendChild(b);
      });
      a.appendChild(box);
    }
  }
  function init(){
    wrapAll();build();show(false);
    var a=app();if(!a)return;
    new MutationObserver(function(){
      var home=!!(app()&&app().querySelector(':scope > .entry14'));var tbNow=app()&&app().querySelector(':scope > .topbar');if(armed){armed=false;show(true,home?'home':cur);lastTb=home?null:tbNow;if(!home&&cur==='ach')addMore();}else if(home){show(true,'home');lastTb=null;}else if(lastTb&&tbNow===lastTb){/* same screen, only an insertion: keep the bar */}else{lastTb=null;show(false);}
      wrapAll();topbar();document.body.classList.toggle('vc97-homebody',!!(app()&&app().querySelector(':scope > .entry14')));document.body.classList.toggle('vc97-ach',!!(app()&&app().querySelector('.vc97-ach-more')));
    }).observe(a,{childList:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,0);});else setTimeout(init,0);
})();
