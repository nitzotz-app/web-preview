/* v114: settings rows and gender options reach the 44px touch size. Row margins shrink by the same amount, so the opened settings panel keeps about the same height. */
(function(){'use strict';
var st=document.createElement('style');st.id='settings-touch114-css';
st.textContent='#app label.setting{min-height:44px!important;min-width:44px!important;margin-top:6px!important;margin-bottom:6px!important}';
document.head.appendChild(st);
})();
