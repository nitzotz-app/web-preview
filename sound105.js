/* vc105: ONE sound switch (game music + read-aloud + videos). Default on for kids, off for grade 6/7. Stored in S.settings28.soundOn. */
(function(root){'use strict';
function on(){try{var m=(typeof S!=='undefined'&&S.settings28)?S.settings28.sound105:null;var v=m&&typeof m==='object'?m[S.track]:undefined;if(typeof v==='boolean')return v;return S.track==='kids';}catch(e){return true;}}
var av=root.appVolume28;if(typeof av==='function')root.appVolume28=function(){return on()?av():0;};
root.soundOn105=on;
root.setSound105=function(v){try{var m=Object.assign({},(S.settings28&&S.settings28.sound105)||{});m[S.track]=!!v;S.settings28=Object.assign({},S.settings28||{},{sound105:m});try{save();}catch(e){}if(!v&&root.speechSynthesis)root.speechSynthesis.cancel();}catch(e){}};
function add(){try{var a=document.getElementById('app');if(!a)return;var tb=a.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='הגדרות האפליקציה')return;if(a.querySelector('.vc105-sound'))return;var card=a.querySelector(':scope > .card');if(!card)return;var l=document.createElement('label');l.className='setting vc105-sound';var c=document.createElement('input');c.type='checkbox';c.checked=on();l.appendChild(c);var st=document.createElement('b');st.className='vc105-state';var upd=function(){st.textContent=c.checked?'פועל':'כבוי';st.style.cssText='display:inline-block;margin-inline-start:8px;padding:2px 10px;border-radius:10px;font-size:14px;'+(c.checked?'background:#1f9d55;color:#fff':'background:#6b7280;color:#fff');};upd();c.onchange=function(){setSound105(c.checked);upd();};l.appendChild(document.createTextNode(' קול באפליקציה (מוזיקה והקראה) '));l.appendChild(st);var h=card.querySelector('h2');if(h&&h.nextSibling)card.insertBefore(l,h.nextSibling);else card.appendChild(l);}catch(e){}}
var g=root.goSettings28;if(typeof g==='function')root.goSettings28=function(){var r=g.apply(this,arguments);add();setTimeout(add,0);setTimeout(add,300);return r;};
})(window);

(function(root){try{var P=root.AudioNode&&root.AudioNode.prototype;if(!P||P.__s105)return;var c=P.connect;P.connect=function(t){try{if(root.AudioDestinationNode&&t instanceof root.AudioDestinationNode&&typeof root.soundOn105==='function'&&!root.soundOn105())return t;}catch(e){}return c.apply(this,arguments);};P.__s105=1;}catch(e){}})(window);
/* Read-aloud button when sound is off: say so, do not speak (covers the native voice path too). */
(function(root){var g=root.readTopic14;if(typeof g!=='function'||g.__s105)return;var w=function(){if(typeof root.soundOn105==='function'&&!root.soundOn105()){var s=document.getElementById('readStatus14');if(s)s.textContent='הקול כבוי. אפשר להפעיל בהגדרות.';return;}return g.apply(this,arguments);};w.__s105=1;root.readTopic14=w;})(window);
/* With the switch off no tone is started at all (the connect hook above is the second line of defence). */
(function(root){try{var P=root.AudioScheduledSourceNode&&root.AudioScheduledSourceNode.prototype;if(!P||Object.prototype.hasOwnProperty.call(P,'__st105'))return;var st=P.start,sp=P.stop;function off(){return typeof root.soundOn105==='function'&&!root.soundOn105();}
P.start=function(){if(off()){this.__m105=1;return;}return st.apply(this,arguments);};
P.stop=function(){if(this.__m105)return;return sp.apply(this,arguments);};P.__st105=1;}catch(e){}})(window);
/* Mid-session: switching off suspends every live audio context at once and switching on resumes them (a closed context could not be reused) (a running game music or the 12-note music stops immediately). Contexts are created again on the next start. */
(function(root){try{var AC=root.AudioContext;if(!AC||AC.__s105)return;var live=[];
var N=function(){var c=Reflect.construct(AC,arguments,N);live.push(c);return c;};N.prototype=AC.prototype;N.__s105=1;
root.AudioContext=N;if(root.webkitAudioContext)root.webkitAudioContext=N;
root.closeAudio105=function(){live=live.filter(function(c){return c.state!=='closed';});live.forEach(function(c){try{c.suspend().catch(function(){});}catch(e){}});};root.resumeAudio105=function(){live=live.filter(function(c){return c.state!=='closed';});live.forEach(function(c){try{c.resume().catch(function(){});}catch(e){}});};
var s=root.setSound105;root.setSound105=function(v){var r=s.apply(this,arguments);try{if(!v)root.closeAudio105();else root.resumeAudio105();}catch(e){}return r;};
}catch(e){}})(window);
