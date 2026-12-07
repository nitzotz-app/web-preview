/* Renders analogy prompts "A : B :: C : ?" as one pair per line. Output is HTML-escaped. */
(function(root){'use strict';
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
root.gaonQText=function(s){const t=String(s==null?'':s);return t.includes(' :: ')?t.split(' :: ').map(p=>'<span class="anapair" style="display:block">'+e(p)+'</span>').join(''):e(t);};
})(window);
