/* Restore original narrated topic entry, without interrupting an existing source-bound round. */
(function(root){'use strict';if(!root.GAON_CHILD82)return;const planet=root.goPlanet;
root.goPlanet=function(topic,skipIntro25){const clip=root.TOPIC_CLIPS14?.[S.track+':'+topic];const k96=S.track+':'+topic;if(!skipIntro25&&!S.stage93?.id&&!S.stage93?.start&&clip?.narrated&&typeof root.topicIntro25==='function'&&!(S.introSeen96&&S.introSeen96[k96])){S.introSeen96=Object.assign({},S.introSeen96,{[k96]:true});save();return root.topicIntro25(topic,()=>planet(topic));}return planet(topic);};
})(window);
