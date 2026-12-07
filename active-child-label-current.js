/* Shows the active profile's nickname inside practice. Only renders when the native host
 * supplied a nickname (device-local active child); the regular isolation flow stays unchanged. */
(function(root){'use strict';
let tries=0;const timer=root.setInterval(()=>{
 if(++tries>20){root.clearInterval(timer);return;}
 const name=root.GAON_CHILD_LABEL82;if(typeof name!=='string'||!name)return;
 root.clearInterval(timer);
 if(document.getElementById('activeChildLabelCurrent'))return;
 const bar=document.createElement('div');bar.id='activeChildLabelCurrent';bar.dir='rtl';bar.style.cssText='max-width:960px;margin:2px auto;padding:2px 8px;font-size:13px;line-height:1.4;color:#5940bd;box-sizing:border-box';
 bar.append(document.createTextNode('התיק של '));const bdi=document.createElement('bdi');bdi.dir='auto';bdi.textContent=name;bar.append(bdi);
 const app=document.getElementById('app');if(app)app.before(bar);else document.body.prepend(bar);
},500);
})(window);
