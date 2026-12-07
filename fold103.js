(function(){
if(!document.getElementById('vc106-fold-css')){var st=document.createElement('style');st.id='vc106-fold-css';st.textContent='details.vc103-fold>summary{list-style:none;justify-content:space-between;gap:10px}details.vc103-fold>summary::-webkit-details-marker{display:none}details.vc103-fold>summary::after{content:"";flex:none;width:9px;height:9px;border-right:3px solid currentColor;border-bottom:3px solid currentColor;transform:rotate(45deg);margin-top:-4px;margin-inline-end:4px;transition:transform .15s}details.vc103-fold[open]>summary::after{transform:rotate(-135deg);margin-top:4px}';(document.head||document.documentElement).appendChild(st);}
function app(){return document.getElementById('app');}
function fold(nodes,title,open){nodes=nodes.filter(Boolean);if(!nodes.length||nodes[0].closest('details.vc103-fold'))return;var d=document.createElement('details');d.className='card vc103-fold';if(open)d.open=true;var s=document.createElement('summary');s.textContent=title;s.style.cssText='font-weight:700;cursor:pointer;min-height:44px;display:flex;align-items:center';nodes[0].before(d);d.append(s);nodes.forEach(function(n){d.append(n);var h=n.firstElementChild;if(h&&/^(B|H2|H3)$/.test(h.tagName)&&(h.textContent||'').replace(/\s+/g,' ').trim()===title)h.remove();});}
function kids(){var a=app();return a?Array.prototype.slice.call(a.children):[];}
function txt(e){return(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim();}
function parents(){var k=kids();var topics=k.filter(function(e){return e.classList.contains('card')&&/פירוט תת.נושאים/.test(txt(e))&&e.querySelector('button');});
 if(topics.length>1)fold(topics,'פירוט לפי נושא ('+topics.length+' נושאים)');
 var ai=k.find(function(e){return e.classList.contains('card')&&/^ניסוי AI/.test(txt(e));});if(ai)fold([ai],'ניסוי AI מקומי להורה');}
function exams(){var k=kids();var h=k.find(function(e){return e.tagName==='H3'&&/מבחן סיכום לכל נושא/.test(txt(e));});if(!h)return;var i=k.indexOf(h);var rest=k.slice(i+1).filter(function(e){return e.tagName==='BUTTON';});fold(rest,'מבחן סיכום לכל נושא');h.remove();}
function sim(){var k=kids();var btn=k.find(function(e){return e.tagName==='BUTTON'&&e.classList.contains('primary')&&/מתחילים/.test(txt(e));});if(!btn)return;var cards=k.slice(0,k.indexOf(btn)).filter(function(e){return e.classList.contains('card');});if(cards.length!==2)return;fold([cards[0]],'מה כולל המבחן');fold([cards[1]],'זמן לכל פרק (אפשר לשנות)');}
function rewards(){var c=kids().find(function(e){return e.classList.contains('card')&&/^איך צוברים/.test(txt(e));});if(c)fold([c],'איך צוברים?');}
function wrap(n,f){var o=window[n];if(typeof o!=='function'||o.__f103)return;var w=function(){var r=o.apply(this,arguments);try{f();}catch(e){}return r;};w.__f103=1;window[n]=w;}
wrap('goParents',parents);wrap('goExams',exams);wrap('simulationSetup15',sim);wrap('goRewards',rewards);
})();
