/* vc84: restore the last top-level screen after a WebView reload (returning from background).
   Rounds and timed states keep their own resume logic; this only restores navigation position. */
(function(root){'use strict';
function rec(store,key,val){try{store[key]=val;}catch(e){}}
/* Main WebView (index.html): S is persisted via save(). */
if(typeof root.save==='function'&&typeof root.goTrack==='function'){
 var KEY='lastScreen84';
 function remember(screen,topic){try{if(!root.S||!S.track)return;S[KEY]={track:S.track,screen:screen,topic:topic||null,at:Date.now()};save();}catch(e){}}
 function wrap(name,screen,topicArg){var f=root[name];if(typeof f!=='function')return;root[name]=function(){var r=f.apply(this,arguments);remember(screen,topicArg?arguments[0]:null);return r;};}
 wrap('goHome','home');wrap('goPlanet','planet',true);wrap('goGames','games');wrap('goKnowledge','knowledge');wrap('goShop','shop');wrap('goSettings28','settings');
 function restore(){try{
  var st=root.S&&S[KEY];if(!st||!st.track||['kids','older'].indexOf(st.track)<0)return;
  if(Date.now()-(st.at||0)>7*86400000)return;
  goTrack(st.track);
  if(st.screen==='planet'&&st.topic&&typeof goPlanet==='function'){goPlanet(st.topic);return;}
  var map={home:'goHome',games:'goGames',knowledge:'goKnowledge',shop:'goShop',settings:'goSettings28'};
  var fn=map[st.screen];if(fn&&typeof root[fn]==='function')root[fn]();
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(restore,0)});else setTimeout(restore,0);
}
/* Signed-in training host (child-training160.html): persist via localStorage. */
else if(root.Stage160&&typeof root.goHome==='function'){
 var KEY160='gaon-last-screen160';
 function remember160(screen){try{localStorage.setItem(KEY160,JSON.stringify({screen:screen,at:Date.now()}));}catch(e){}}
 function wrap160(obj,name,screen){if(!obj||typeof obj[name]!=='function')return;var f=obj[name];obj[name]=function(){var r=f.apply(this,arguments);remember160(screen);return r;};}
 wrap160(root.Stage160,'open','practice');
 wrap160(root.Knowledge168,'open','knowledge');
 var gh=root.goHome;root.goHome=function(){var r=gh.apply(this,arguments);remember160('home');return r;};
 function restore160(){try{
  var raw=localStorage.getItem(KEY160);if(!raw)return;var st=JSON.parse(raw);
  if(Date.now()-(st.at||0)>7*86400000)return;
  if(st.screen==='practice'&&root.Stage160&&typeof Stage160.open==='function')Stage160.open();
  else if(st.screen==='knowledge'&&root.Knowledge168&&typeof Knowledge168.open==='function')Knowledge168.open();
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(restore160,600)});else setTimeout(restore160,600);
}
})(window);
