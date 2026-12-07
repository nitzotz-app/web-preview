/* vc105: back from "לומדים משהו חדש" (topics) returns to home, not the track picker. */
(function(root){'use strict';
var g=root.goTopics14;if(typeof g!=='function')return;
function fix(){try{var b=document.querySelector('#app .topbar button');if(b&&/goWelcome\(\)/.test(b.getAttribute('onclick')||''))b.setAttribute('onclick','goHome()');}catch(e){}}
root.goTopics14=function(){var r=g.apply(this,arguments);fix();setTimeout(fix,0);setTimeout(fix,300);return r;};
})(window);
/* Setup screens (simulation, extended/summary, baseline) went back to the track picker; send them to the screen they came from. */
(function(root){'use strict';
function wrap(name,target){var g=root[name];if(typeof g!=='function')return;root[name]=function(){var r=g.apply(this,arguments);var t=typeof target==='function'?target.apply(null,arguments):target;function fix(){try{var b=document.querySelector('#app .topbar button');if(b&&/goWelcome\(\)/.test(b.getAttribute('onclick')||''))b.setAttribute('onclick',t);}catch(e){}}fix();setTimeout(fix,0);setTimeout(fix,300);return r;};}
wrap('assessmentSetup',function(m){return m==='baseline'?'placementOffer()':'goExams()';});
wrap('simulationSetup15','goExams()');
})(window);
