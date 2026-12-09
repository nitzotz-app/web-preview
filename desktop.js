/* Web preview desktop helpers. Active only at 1024px and wider;
   below that this file does nothing and the phone flow is untouched. */
(function(){
  if(window.__desktopPeek)return;window.__desktopPeek=1;
  var mq=window.matchMedia('(min-width:1024px)');
  function app(){return document.getElementById('app');}

  /* Wrap each run of answer buttons in .optgrid so CSS can make the 2x2 grid.
     The app re-renders with innerHTML, so re-wrap after every render. */
  function wrapOpts(){
    if(!mq.matches)return;var a=app();if(!a)return;
    var parents=[];
    a.querySelectorAll('.opt').forEach(function(o){
      if(o.closest('.optgrid'))return;
      var p=o.parentElement;
      if(p&&parents.indexOf(p)===-1)parents.push(p);
    });
    parents.forEach(function(p){
      var run=[];
      function flush(){
        if(run.length>=2){
          var g=document.createElement('div');g.className='optgrid';
          p.insertBefore(g,run[0]);
          run.forEach(function(o){g.appendChild(o);});
        }
        run=[];
      }
      Array.prototype.slice.call(p.children).forEach(function(el){
        if(el.classList&&el.classList.contains('opt')&&!el.closest('.optgrid'))run.push(el);else flush();
      });
      flush();
    });

  }
  var lastMetuk='';
  function enhance(){
    wrapOpts();
    calmHome();
    if(!mq.matches)return;var a=app();if(!a)return;
    /* progress: fill starts at question 1, and "X of Y" stays on the feedback screen */
    var m=a.querySelector('.small.center');
    if(m&&/\u05de\u05ea\u05d5\u05da/.test(m.textContent)){
      lastMetuk=m.textContent.trim();
      if(a.querySelector('.opt[disabled]')&&getComputedStyle(m).display==='none')m.style.setProperty('display','block','important');
    }
    var mm=lastMetuk.match(/(\d+)\s*\u05de\u05ea\u05d5\u05da\s*(\d+)/);
    var bar=a.querySelector('.pbar .fill');
    if(bar&&mm)bar.style.width=(+mm[1]/+mm[2]*100)+'%';
    if(lastMetuk&&a.querySelector('.opt[disabled]')&&!(m&&/\u05de\u05ea\u05d5\u05da/.test(m.textContent))){
      var pb=a.querySelector('.pbar');
      if(pb){var d=document.createElement('div');d.className='small center';d.textContent=lastMetuk;pb.insertAdjacentElement('afterend',d);}
    }
  }
  /* The one-window fitters (vc107-fit, vc108-fit, summary-fit114) shrink or hide
     game pictures, topic icons and answer padding so a screen fits a phone.
     On a desktop window that is never needed: undo those classes as soon as they
     are added. Layout-only; s108q/s108list (the test question list) are kept. */
  var FIT=/^(g108[a-z]|t108[a-z]|s108[a-c]?|q108[a-z]|f107[a-z]|sf114[a-z])$/;
  function isWeb(){return document.documentElement.classList.contains('is-web');}
  function unfit(){
    if(!mq.matches||!isWeb())return;
    var cl=document.body.classList,rm=[];
    for(var i=0;i<cl.length;i++){if(FIT.test(cl[i]))rm.push(cl[i]);}
    if(rm.length)cl.remove.apply(cl,rm);
  }

  function watchFit(){
    unfit();
    new MutationObserver(unfit).observe(document.body,{attributes:true,attributeFilter:['class']});
  }
  if(document.body)watchFit();else document.addEventListener('DOMContentLoaded',watchFit);

  /* Home: layout105 spreads the mascot strip over the free window height so a phone
     screen looks full. On a tall desktop window that floats it far from the cards,
     so keep it a fixed 24px under the content (runs after layout105's own passes). */
  function calmHome(){
    if(!mq.matches||!isWeb()||!document.body.classList.contains('vc97-homebody'))return;
    var d=document.querySelector('#local-avatar-dock-current,#device-avatar-dock-current');
    if(!d)return;
    if(d.style.getPropertyValue('margin-top')!=='24px')d.style.setProperty('margin-top','24px','important');
    if(d.style.getPropertyValue('margin-bottom')!=='0px')d.style.setProperty('margin-bottom','0px','important');
  }
  window.addEventListener('resize',function(){setTimeout(calmHome,700);});
  window.addEventListener('load',function(){setTimeout(calmHome,700);});
  var tok=0;
  function enhanceLater(){var t=++tok;[250,800].forEach(function(ms){setTimeout(function(){if(t===tok)enhance();},ms);});}
  function boot(){
    var a=app();if(!a)return;
    new MutationObserver(enhanceLater).observe(a,{childList:true,subtree:true});
    enhance();
    enhanceLater();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

  /* Keyboard: 1-4 answer, Enter = next, Esc = close dialog / back.
     Never while typing, and only on a question screen. */
  document.addEventListener('keydown',function(e){
    if(!mq.matches)return;

    var t=e.target;
    if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
    var dlg=document.querySelector('.tour80-dialog,.vc97-modal');
    if(dlg){
      if(e.key==='Escape'){var c=dlg.querySelector('[data-skip],.btn.secondary');if(c)c.click();}
      return;
    }
    var a=app();if(!a)return;
    var grid=a.querySelector('.optgrid');if(!grid)return;
    if(e.key>='1'&&e.key<='9'){
      var opts=grid.querySelectorAll('.opt:not([disabled])');
      var o=opts[+e.key-1];
      if(o){o.click();e.preventDefault();}
    }else if(e.key==='Enter'&&(t===document.body||t===document.documentElement)){
      var prims=a.querySelectorAll('.btn.primary'),nxt=null;
      for(var i=0;i<prims.length;i++){if(grid.compareDocumentPosition(prims[i])&Node.DOCUMENT_POSITION_FOLLOWING){nxt=prims[i];break}}
      if(nxt){nxt.click();e.preventDefault();}
    }else if(e.key==='Escape'){
      var back=a.querySelector('.topbar .iconbtn');
      if(back)back.click();
    }
  });
})();
