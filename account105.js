/* vc105: the top account bar is hidden on every screen. The same account entry now lives in the parent area (behind the parent gate) as a card. */
(function(root){'use strict';
var st=document.createElement('style');st.textContent='#accountEntry117{display:none!important}body.vc105-start #accountEntry117{display:flex!important;direction:rtl!important;justify-content:flex-start!important}';document.head.appendChild(st);
/* The bar stays only on the start (track picker) screen, on the right (RTL). */
var wd=0,gw=root.goWelcome,v0=root.view;
if(typeof gw==='function')root.goWelcome=function(){wd++;try{return gw.apply(this,arguments);}finally{wd--;}};
if(typeof v0==='function')root.view=function(){var r=v0.apply(this,arguments);try{document.body.classList.toggle('vc105-start',wd>0);}catch(e){}return r;};
var prev=root.goParents;if(typeof prev!=='function')return;
root.goParents=function(){var r=prev.apply(this,arguments);try{
 var bar=document.getElementById('accountEntry117');var app=document.getElementById('app');
 if(bar&&app&&!document.getElementById('account105')&&root.GaonAccountEntry117&&typeof root.GaonAccountEntry117.open==='function'){
  try{root.GaonAccountEntry117.refresh125();}catch(e){}
  var lab=bar.querySelector('[data-account-label]');var txt=lab?lab.textContent.trim():'';
  var c=document.createElement('div');c.className='card';c.id='account105';
  var h=document.createElement('h3');h.textContent='חשבון הורים';
  var p=document.createElement('p');p.textContent=txt||'פתיחת מסך החשבון: הרשמה, כניסה ובדיקת החיבור.';
  var b=document.createElement('button');b.className='btn secondary';b.type='button';b.textContent='פתיחת חשבון ההורים';b.onclick=function(){root.GaonAccountEntry117.open();};
  c.append(h,p,b);var tb=app.querySelector(':scope > .topbar');if(tb)tb.after(c);else app.prepend(c);
 }
 var sb=app&&app.querySelector(':scope > button[onclick="weeklyParents19()"]');var tb2=app&&app.querySelector(':scope > .topbar');if(sb&&tb2&&tb2.nextElementSibling!==sb)tb2.after(sb);
}catch(e){}return r;};
})(window);
