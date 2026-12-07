/* Cleanup page bootstrap v3 - the ONLY wiring the page needs. Registers the
   native-invoked one-shot entry window.__gaonCleanupStart(ctx); native calls it via
   evaluateJavascript AFTER this exact URL finishes loading and the context is ready.
   No inline script in the HTML: CSP script-src 'self' permits only bundled files. */
(function(){
'use strict';
window.__gaonCleanupStart=window.GaonCleanupPageAdapterCurrent.makeEntry({
 localStorage:window.localStorage,
 prompt:function(name,msg){return window.prompt(name,msg);},
 module:window.GaonParentDeletionCleanupCurrent,
});
var el=document.getElementById('cleanup-status');
if(el)el.setAttribute('data-cleanup-entry','registered'); // CSP/headless proof marker
})();
