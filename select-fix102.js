/* vc102: answering a test question updates the choice in place instead of rebuilding the whole screen (no flash, no scroll jump, mascot and bubble stay). Falls back to the old full render for anything unusual. */
(function(root){
 const orig=root.selectAssessment;if(typeof orig!=='function')return;
 root.selectAssessment=function(i){
  const app=document.getElementById('app'),realView=root.view;let captured=null;
  if(!app||typeof realView!=='function')return orig.apply(this,arguments);
  root.view=function(html){captured=html;};
  try{orig.apply(this,arguments);}finally{root.view=realView;}
  if(captured==null)return;
  let ok=false;
  try{
   const t=document.createElement('div');t.innerHTML=captured;
   const sel='.opt',cur=[...app.querySelectorAll(sel)],nw=[...t.querySelectorAll(sel)];
   const qc=app.querySelector('.qcard'),nq=t.querySelector('.qcard');
   const cn=[...app.querySelectorAll('.qnavitem')],nn=[...t.querySelectorAll('.qnavitem')];
   const same=cur.length&&cur.length===nw.length&&qc&&nq&&qc.textContent===nq.textContent&&cn.length===nn.length
    &&cur.every((o,k)=>o.innerHTML===nw[k].innerHTML&&o.getAttribute('onclick')===nw[k].getAttribute('onclick'))
    &&!app.querySelector('[data-response12],.response12,[id^=resp12]');
   if(same){
    cur.forEach((o,k)=>{o.className=nw[k].className;o.setAttribute('aria-pressed',nw[k].getAttribute('aria-pressed'));});
    cn.forEach((o,k)=>{o.className=nn[k].className;o.setAttribute('aria-label',nn[k].getAttribute('aria-label'));});
    ok=true;
   }
  }catch(e){ok=false;}
  if(!ok)realView(captured);
 };
})(window);
/* vc102 option A: in a test question the previous/next row sits right under the answer options, so it is visible without scrolling. */
(function(root){
 const base=root.view;if(typeof base!=='function')return;
 root.view=function(){
  const r=base.apply(this,arguments);
  try{const o=document.getElementById('assessmentOptions'),n=document.querySelector('#app .testnav');
   if(o&&n&&o.nextElementSibling!==n)o.insertAdjacentElement('afterend',n);}catch(e){}
  return r;
 };
})(window);
