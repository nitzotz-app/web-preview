/* vc102: mascot "ידעת?" lines come out in a shuffled order and none repeats until all were shown (per track). */
(function(r){var g=r.GAON_COMPANION_SAYINGS37;if(!g)return;
 ['kids','older'].forEach(function(k){var src=g[k];if(!Array.isArray(src)||src.length<2)return;var items=src.slice(),queue=[],last=null;
  function next(){if(!queue.length){queue=items.slice();for(var i=queue.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=queue[i];queue[i]=queue[j];queue[j]=t;}
   if(last!==null&&queue[queue.length-1]===last){var s=queue[0];queue[0]=queue[queue.length-1];queue[queue.length-1]=s;}}
   last=queue.pop();return last;}
  g[k]=new Proxy(items,{get:function(t,p,rcv){if(typeof p==='string'&&/^\d+$/.test(p))return next();return Reflect.get(t,p,rcv);}});});
})(window);
