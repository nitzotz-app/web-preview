/* vc97 home: light first screen. Only re-arranges what the vc96 home already renders; no data, network or storage.
   Home keeps: mascot, top bar, gear, parents, the "לומדים משהו חדש" button. The other home entries are moved
   (same functions) to the achievements screen by vc97-nav.js. Games are in the bottom bar. */
(function(){
  'use strict';
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function cleanName(v){v=String(v==null?'':v).replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069<>@]/g,'').replace(/\s+/g,' ').trim();return v.slice(0,16);}
  var NAME_KEY='gaon-local-name97';
  function getName(){try{return cleanName(localStorage.getItem(NAME_KEY));}catch(e){return'';}}
  function setName(v){var n=cleanName(v);try{if(n)localStorage.setItem(NAME_KEY,n);else localStorage.removeItem(NAME_KEY);}catch(e){}try{S.childNameAsked97=true;save();}catch(e){}paintHello();}
  function skipName(){try{S.childNameAsked97=true;save();}catch(e){}}
  function paintHello(){
    document.querySelectorAll('.vc97-hello-live').forEach(function(h){
      var n=getName();h.textContent='';h.appendChild(document.createTextNode('שלום'));
      if(n){h.appendChild(document.createTextNode(' '));var b=document.createElement('bdi');b.dir='auto';b.textContent=n;h.appendChild(b);}
      h.appendChild(document.createTextNode('!'));
    });
  }
  function nameBox(inModal,done){
    var box=document.createElement('div');box.className='vc97-namebox';
    var l=document.createElement('label');l.textContent=inModal?'כינוי, לא חובה':'';l.className='vc97-name-l';
    var i=document.createElement('input');i.type='text';i.maxLength=16;i.autocomplete='off';i.className='vc97-name-i';i.value=getName();i.setAttribute('aria-label','השם שלי');
    l.appendChild(i);box.appendChild(l);
    var p=document.createElement('p');p.className='small';p.textContent='השם נשמר רק במכשיר הזה ולא נשלח לשום מקום. אפשר לשנות או למחוק אותו בכל רגע.';box.appendChild(p);
    var s=document.createElement('button');s.type='button';s.className='btn primary';s.textContent='שמירה';
    s.addEventListener('click',function(){setName(i.value);if(done)done();});box.appendChild(s);
    var d=document.createElement('button');d.type='button';d.className='btn secondary';d.textContent=inModal?'דילוג':'מחיקת השם';
    d.addEventListener('click',function(){if(inModal){skipName();}else{setName('');i.value='';}if(done)done();});box.appendChild(d);
    return box;
  }
  function firstRun(){
    try{if(typeof S!=='object'||!S||S.childNameAsked97)return;}catch(e){return;}
    var a=document.getElementById('app');if(!a||!a.querySelector(':scope > .vc97-hello')||document.querySelector('.vc97-modal,#tour80-title,#tour80-wait'))return;try{if((S.session&&S.session.timed)||S.examId||document.querySelector('#app .qcard'))return;}catch(e){}
    var m=document.createElement('div');m.className='vc97-modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
    m.appendChild(nameBox(true,function(){m.remove();}));document.body.appendChild(m);
  }
  function settingsField(){
    var a=document.getElementById('app');if(!a||a.querySelector('.vc97-set-name'))return;
    var tb=a.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='הגדרות האפליקציה')return;
    var c=document.createElement('div');c.className='card vc97-set-name';var h=document.createElement('h2');h.textContent='השם שלי';c.appendChild(h);
    c.appendChild(nameBox(false,null));var first=a.querySelector(':scope > .card');(first?first:tb).parentNode.insertBefore(c,first||null);
  }
  var touched=false;['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,function(){touched=true;},true);});
  function calm(){try{var e=document.activeElement;if(e&&!touched&&e.closest&&e.closest('#app .topbar'))e.blur();}catch(x){}}
  function settingsText(){
    var a=document.getElementById('app');if(!a)return;
    a.querySelectorAll('p,.small').forEach(function(p){if(p.children.length===0&&p.textContent.indexOf('הבחירה נשמרת במכשיר עבור התרגול המקומי')===0)p.textContent='מציגים או מסתירים את הדמות.';});
  }
  // vc100: "what to practice now" button. Local records only (no request, nothing stored). Picks: due reviews, then weakest topic, then a new topic.
  function nextPick(){
    try{
      var tr=S.track,q=(S.followups17&&S.followups17.queue)||{},now=Date.now(),due=0,k;
      if(typeof window.dueCount100==='function'){due=window.dueCount100();}else{for(k in q){if(q[k]&&q[k].track===tr&&q[k].due<=now)due++;}}
      if(due>0)return {sub:due===1?'יש שאלה אחת לחזרה':'יש '+due+' שאלות לחזרה',run:function(){if(typeof window.dueReview17==='function')window.dueReview17();}};
      var topics=[],byId={};
      BANK.forEach(function(b){if(b.track!==tr||b.pool==='assessment')return;byId[b.id]=b;if(topics.indexOf(b.topic)<0)topics.push(b.topic);});
      var ev=window.gaonEvents96?window.gaonEvents96():((S.learning&&S.learning.events)||[]),st={};
      ev.forEach(function(e){var b=byId[e.q];if(!b||e.skipped)return;var s=st[b.topic]||(st[b.topic]={n:0,ok:0,last:0});s.n++;if(e.ok)s.ok++;if(e.at>s.last)s.last=e.at;});
      var weak=null,wr=2;topics.forEach(function(t){var s=st[t];if(s&&s.n>=5&&s.ok/s.n<0.7&&s.ok/s.n<wr){wr=s.ok/s.n;weak=t;}});
      if(weak)return {sub:'כדאי לחזק: '+weak,run:function(){window.goPlanet(weak);}};
      var fresh=topics.filter(function(t){return !st[t];})[0];
      if(fresh)return {sub:'נושא חדש: '+fresh,run:function(){window.goPlanet(fresh);}};
      var old=topics.slice().sort(function(a,b){return (st[a]?st[a].last:0)-(st[b]?st[b].last:0);})[0];
      if(old)return {sub:'ממשיכים עם: '+old,run:function(){window.goPlanet(old);}};
    }catch(e){}
    return null;
  }
  function nextButton(entry){
    var a=entry.parentNode,b=a.querySelector(':scope > .vc100-next'),p=nextPick();
    if(!p){if(b)b.remove();return;}
    if(!b){b=document.createElement('button');b.type='button';b.className='btn secondary vc97-keep vc100-next';
      b.addEventListener('click',function(){if(typeof window.timedLock25==='function'&&window.timedLock25())return;var pk=nextPick();if(pk)pk.run();});
      var ex=a.querySelector(':scope > .vc97-extra');a.insertBefore(b,ex||entry.nextSibling);}
    b.innerHTML='<b>מה לתרגל עכשיו?</b><span class="small"></span>';b.querySelector('.small').textContent=p.sub;
  }
  function arrange(){
    var a=document.getElementById('app');if(!a)return;
    var entry=a.querySelector(':scope > .entry14');
    if(!entry){a.classList.remove('vc97-home');return;}
    a.classList.add('vc97-home');var older=document.body.classList.contains('older');
    nextButton(entry);
    if(!a.querySelector(':scope > .vc97-extra')){
      var ex=document.createElement('div');ex.className='vc97-extra';
      entry.parentNode.insertBefore(ex,entry.nextSibling);
      var gb=entry.querySelector('button[onclick^="goGames"]');
      if(gb&&!entry.querySelector('.vc97-exams')){
        var eb=gb.cloneNode(false);eb.removeAttribute('onclick');eb.className=gb.className+' vc97-exams';
        eb.innerHTML='<b>מבחנים</b><div class="small">מבחנים ותרגול עם זמן</div>';
        eb.addEventListener('click',function(){if(typeof window.timedLock25==='function'&&window.timedLock25())return;if(typeof window.goExams==='function')window.goExams();});
        gb.parentNode.insertBefore(eb,gb);
      }
    }
    if(older){
      var pb=entry.querySelector('button[onclick^="goOlderTopics"]');
      if(pb&&!pb.classList.contains('vc99-g7')){pb.classList.add('vc99-g7');pb.innerHTML='<b>לומדים משהו חדש</b><div class="small">בוחרים נושא ומנסים</div>';}
      var mb=entry.querySelector('button[onclick="goExams()"]');if(mb)mb.classList.add('vc99-dup');
    }
    if(!a.querySelector(':scope > .vc97-hello')){
      var h=document.createElement('div');h.className='vc97-hello';h.className+=' vc97-hello-live';
      var r=document.createElement('div');r.className='vc97-wallet';
      var c0=a.querySelector('.progress25 [data-coins25]'),p0=a.querySelector('.progress25 [data-points25]');
      r.innerHTML=(S.track==='older'?'':'<span>מטבעות <b data-coins25>'+esc(c0?c0.textContent:'0')+'</b></span>')+'<span>נקודות <b data-points25>'+esc(p0?p0.textContent:'0')+'</b></span>';
      entry.parentNode.insertBefore(r,entry);entry.parentNode.insertBefore(h,r);
    }
    var g=a.querySelector('.side28 button[onclick^="goSettings28"]');
    if(g){g.classList.add('vc97-gear');g.setAttribute('aria-label','הגדרות');}
  }
  function label(){
    var a=document.getElementById('app');if(!a||a.querySelector('.vc97-device'))return;
    var cards=a.querySelectorAll(':scope > .card');
    for(var i=0;i<cards.length;i++){
      var h=cards[i].querySelector('h1,h2,h3,b');
      if(h&&h.textContent.indexOf('תמונת תרגול מקומית')===0){
        var p=document.createElement('p');p.className='small vc97-device';
        p.textContent='המכשיר הזה: כל מי שמתאמן כאן חולק את אותו רישום. הסיכום תיאורי, לא אבחון.';
        h.parentNode.insertBefore(p,h.nextSibling);return;
      }
    }
  }
  function init(){
    var a=document.getElementById('app');if(!a)return;
    new MutationObserver(function(){arrange();label();paintHello();settingsField();settingsText();calm();setTimeout(firstRun,700);}).observe(a,{childList:true});
    arrange();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,0);});else setTimeout(init,0);
})();
