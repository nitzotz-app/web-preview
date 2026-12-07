/* Standing device approval, parent area (vc95). Native-only secret: this file never sees or stores the
 * device secret. It re-authenticates with the existing account controller, then asks the native host
 * ('gaon-device138' prompt channel) to approve, list or revoke.
 * Hidden unless the native host answers a list with state ok AND enabled:true. The native host answers enabled:true only
 * in a build whose DEVICE_UI constant is on; in vc95 it is off, so this section never renders and no server call is made.
 * Approval status: the consent text (consentVersion device138-consent-v1) and the look of this section were approved
 * by the account owner on 2026-11-25. Its line 2 uses tester-phase numbers (30/30 days): re-approve when production numbers are set.
 * All other strings in S are wording (no approval needed under the owner's recorded rule for wording; look and consent still need approval).
 * The consent text and version always come from S below; callers cannot override them (the release gate pins the sha256). */
(function(root){'use strict';
const S={
 title:'מכשירים מאושרים לתרגול בענן',
 intro:'אפשר לאשר מכשיר פעם אחת כדי שהילד יוכל לפתוח תרגול בענן בלי סיסמת הורה.',
 approve:'אשר מכשיר זה',
 /* Owner-approved 2026-11-25 13:10 IST (account owner approval). Lines 2 uses tester-phase numbers: re-approve when production numbers are set. */
 consentVersion:'device138-consent-v1',
 consentTitle:'אישור מכשיר לתרגול בענן',
 consent:'1. אחרי אישור חד-פעמי, הילד או הילדה יוכלו לפתוח תרגול בענן במכשיר הזה בלי סיסמת הורה, גם כשההורה לא נמצא ליד המכשיר וגם אם ההורה יצא מהחשבון.\n2. האישור בתוקף ל-30 יום, ופג גם אם לא היה שימוש במשך 30 יום.\n3. אפשר לבטל אישור בכל רגע מאזור ההורים, למכשיר אחד או לכל המכשירים. אם מכשיר אבד, מבטלים את האישור שלו כאן.\n4. האישור מסתיים גם אם מכבים את אישור הענן המשפחתי, אם מוחקים את הפרופיל של הילד או אם מוחקים את חשבון ההורה.\n5. אפשר לאשר עד 3 מכשירים לכל ילד. אישור מכשיר נוסף מסיר את המכשיר הוותיק ביותר.\n6. שינוי סיסמה לא מסיים את האישור. רק ביטול מסיים אותו.\n7. מה נשמר: במכשיר נשמרים מפתח גישה מוצפן, הכינוי של הילד ומסלול הגיל. בשרת נשמרים שם המכשיר (אם נתתם לו שם), מועד האישור, מועד השימוש האחרון והתוקף.',
 passLabel:'סיסמת ההורה',
 labelLabel:'שם למכשיר (לא חובה)',
 revokeEverything:'בטל את האישורים בכל המכשירים',
 revokeEverythingConfirm:'לבטל את כל האישורים של כל הילדים בכל המכשירים? גם המכשיר הזה יפסיק לפתוח תרגול בענן.',
 confirm:'אשר',
 cancel:'ביטול',
 warn4:'כבר יש 3 מכשירים מאושרים לילד הזה. אישור מכשיר נוסף יסיר את הוותיק ביותר.',
 listEmpty:'אין מכשירים מאושרים.',
 device:'מכשיר',
 thisDevice:'המכשיר הזה',
 approvedOn:'אושר ב',
 lastUsed:'שימוש אחרון ב',
 revoke:'בטל אישור',
 revokeAll:'בטל את כל האישורים של הילד',
 revokeConfirm:'לבטל את האישור למכשיר הזה?',
 revokeAllConfirm:'לבטל את כל האישורים של הילד? גם המכשיר הזה יפסיק לפתוח תרגול בענן.',
 yes:'כן, לבטל',
 no:'לא',
 ok:'המכשיר אושר.',
 revoked:'האישור בוטל.',
 badPass:'האימות נכשל. בדקו את הסיסמה ונסו שוב.',
 failed:'הפעולה לא הושלמה. אפשר לנסות שוב.',
 consentNeeded:'צריך קודם לאשר ענן משפחתי.',
 busy:'פעולה אחרת עדיין רצה. נסו שוב בעוד רגע.',
 working:'רגע...'
};
Object.freeze(S);
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function nat(o){try{const r=root.prompt('gaon-device138',JSON.stringify(o));const j=JSON.parse(r);return j&&typeof j==='object'?j:{state:'error'};}catch(e){return {state:'error'};}}
async function call(o){let r=nat(o);if(r.state==='busy'||r.state==='error'&&r.id==null)return r;const id=r.id;if(id==null)return {state:'error'};
 for(let i=0;i<80&&(r.state==='working'||r.id!==id);i++){await sleep(250);r=nat({op:'status'});}
 return r.id===id&&r.state!=='working'?r:{state:'error'};}
function fmt(s){try{const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('he-IL');}catch(e){return '';}}
function el(tag,text,attrs){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);if(tag==='label')e.style.cssText='display:block;margin:12px 0 0;font-weight:700;text-align:start';if(tag==='input')e.style.cssText='display:block;width:100%;box-sizing:border-box;margin:6px 0 0;font-weight:400';if(tag==='h4')e.style.cssText='margin:14px 0 6px';return e;}
function make({account,mount,strings}){
 if(!account||typeof account.run!=='function'||typeof account.reauthenticate!=='function'||!mount)throw Error('device approval needs account and mount');
 const T=Object.assign({},S,strings||{});T.consent=S.consent;T.consentVersion=S.consentVersion;T.consentTitle=S.consentTitle;
 let busy=false,disposed=false,kids=[],lists={},shown=false;
 const owner=()=>{const s=account.snapshot();return s&&s.phase==='signed-in'&&s.role==='parent'?s.user.id:null;};
 const g0=owner();
 async function init(){
  try{
   if(!g0)return;
   if(T.consentVersion!=='device138-consent-v1'||typeof T.consent!=='string'||T.consent.trim().length<40)return; /* hidden until the owner-approved consent text and its version marker are both present */
   const rows=await account.run('familyList126',{});
   if(disposed||owner()!==g0)return;
   kids=(Array.isArray(rows)?rows:[]).filter(c=>c&&UUID.test(c.id)).slice(0,12);
   if(!kids.length)return;
   const first=await call({op:'list',child:kids[0].id});
   if(disposed||first.state!=='ok'||first.enabled!==true)return; /* shown only when the native host reports the feature on */
   lists[kids[0].id]=first;
   shown=true;render();
   for(const c of kids.slice(lists[kids[0].id]?1:0)){const r=await call({op:'list',child:c.id});if(disposed||owner()!==g0)return;if(r.state==='ok'){lists[c.id]=r;render();}}
  }catch(e){}
 }
 function msg(child,text){const m=mount.querySelector('[data-dev-msg="'+child+'"]');if(m)m.textContent=text||'';}
 function render(){
  if(disposed||!shown)return;
  mount.textContent='';
  const card=el('section',null,{'class':'card',dir:'rtl'});
  card.appendChild(el('h2',T.title));card.appendChild(el('p',T.intro));
  for(const c of kids){
   const box=el('div',null,{'class':'dev138-child'});
   box.style.cssText='margin:14px 0;padding-top:10px;border-top:1px solid #d6d3ea';
   box.appendChild(el('h3',String(c.nickname||'')));
   const l=lists[c.id];
   if(l&&Array.isArray(l.devices)){
    if(!l.devices.length)box.appendChild(el('p',T.listEmpty));
    for(const d of l.devices){
     const row=el('div',null,{'class':'dev138-row'});row.style.cssText='display:flex;gap:8px;align-items:center;justify-content:space-between;margin:8px 0;flex-wrap:wrap';
     const label=(d.this_device===true?T.thisDevice:(d.label||T.device))+' · '+T.approvedOn+fmt(d.approved_at)+(d.last_renewed_at?' · '+T.lastUsed+fmt(d.last_renewed_at):'');
     row.appendChild(el('span',label));
     const b=el('button',T.revoke,{type:'button','class':'btn secondary'});b.onclick=()=>confirmRevoke(c.id,{approval:d.id,self:d.this_device===true},T.revokeConfirm);row.appendChild(b);
     box.appendChild(row);
    }
   }
   const act=el('div',null,{'data-dev-act':c.id});
   const ap=el('button',T.approve,{type:'button','class':'btn primary'});ap.onclick=()=>openApprove(c.id);act.appendChild(ap);
   if(l&&l.devices&&l.devices.length){const ra=el('button',T.revokeAll,{type:'button','class':'btn secondary'});ra.onclick=()=>confirmRevoke(c.id,{},T.revokeAllConfirm);act.appendChild(ra);}
   box.appendChild(act);box.appendChild(el('p','',{'data-dev-msg':c.id,role:'status'}));
   card.appendChild(box);
  }
  if(kids.some(c=>lists[c.id]&&lists[c.id].devices&&lists[c.id].devices.length)){
   const all=el('div',null,{'data-dev-all':'1'});all.style.cssText='margin-top:14px;padding-top:10px;border-top:1px solid #d6d3ea';
   const b=el('button',T.revokeEverything,{type:'button','class':'btn secondary'});
   b.onclick=()=>{if(busy)return;all.textContent='';all.appendChild(el('p',T.revokeEverythingConfirm));
    const y=el('button',T.yes,{type:'button','class':'btn primary'}),n=el('button',T.no,{type:'button','class':'btn secondary'});n
    y.onclick=async()=>{if(busy)return;busy=true;let r;try{r=await call({op:'revoke',all:true});}finally{busy=false;}
     if(disposed)return;if(r.state==='ok'){for(const c of kids)await refresh(c.id);render();const m=mount.querySelector('[data-dev-msg="'+kids[0].id+'"]');if(m)m.textContent=T.revoked;}else{render();}};
    n.onclick=()=>render();all.appendChild(y);all.appendChild(n);};
   all.appendChild(b);card.appendChild(all);
  }
  mount.appendChild(card);
 }
 function panel(child){const a=mount.querySelector('[data-dev-act="'+child+'"]');if(!a)return null;a.textContent='';return a;}
 function confirmRevoke(child,target,text){
  if(busy)return;const a=panel(child);if(!a)return;
  a.appendChild(el('p',text));
  const y=el('button',T.yes,{type:'button','class':'btn primary'}),n=el('button',T.no,{type:'button','class':'btn secondary'});n
  y.onclick=async()=>{if(busy)return;busy=true;msg(child,T.working);let r;try{r=await call(target.approval?{op:'revoke',approval:target.approval,self:target.self===true,selfChild:child}:{op:'revoke',child});}finally{busy=false;}
   if(disposed)return;if(r.state==='ok'){await refresh(child);render();msg(child,T.revoked);}else{render();msg(child,r.state==='busy'?T.busy:T.failed);}};
  n.onclick=()=>render();a.appendChild(y);a.appendChild(n);
 }
 async function refresh(child){const r=await call({op:'list',child});if(r.state==='ok')lists[child]=r;}
 function openApprove(child){
  if(busy)return;const a=panel(child);if(!a)return;
  const l=lists[child];
  a.appendChild(el('h4',T.consentTitle));String.prototype.split.call(T.consent,'\n').forEach(t=>{const q=el('p',t);q.style.cssText='margin:6px 0;line-height:1.45;text-align:start';a.appendChild(q);});
  if(l&&l.devices&&l.devices.length>=3)a.appendChild(el('p',T.warn4));
  const ll=el('label',T.labelLabel);const li=el('input',null,{type:'text',maxlength:'60',autocomplete:'off'});ll.appendChild(li);a.appendChild(ll);
  const lab=el('label',T.passLabel);const inp=el('input',null,{type:'password',autocomplete:'current-password',maxlength:'128'});lab.appendChild(inp);a.appendChild(lab);
  const go=el('button',T.confirm,{type:'button','class':'btn primary'}),no=el('button',T.cancel,{type:'button','class':'btn secondary'});no
  no.onclick=()=>{inp.value='';render();};
  go.onclick=async()=>{
   if(busy)return;const kid=kids.find(k=>k.id===child)||{};const pl={op:'approve',child,track:kid.track,nickname:kid.nickname,label:li.value.trim()};let pw=inp.value;inp.value='';if(!pw)return;busy=true;go.disabled=true;msg(child,T.working);
   let r;
   try{
    try{await account.reauthenticate(pw);}catch(e){pw=null;busy=false;render();msg(child,T.badPass);return;}
    r=await call(pl);
    if(r.state==='fresh-password'){ /* one automatic retry: the native session may have just refreshed */
     try{await account.reauthenticate(pw);}catch(e){pw=null;busy=false;render();msg(child,T.badPass);return;}
     r=await call(pl);
    }
   }finally{pw=null;busy=false;}
   if(disposed)return;
   if(r.state==='ok'){await refresh(child);render();msg(child,T.ok);return;}
   render();msg(child,r.state==='consent'?T.consentNeeded:r.state==='busy'?T.busy:r.state==='fresh-password'?T.badPass:T.failed);
  };
  a.appendChild(go);a.appendChild(no);
 }
 init();
 return{dispose(){disposed=true;mount.textContent='';}};
}
root.GaonDeviceApproval={make,strings:S};
if(typeof module!=='undefined')module.exports=root.GaonDeviceApproval;
})(typeof window==='undefined'?globalThis:window);
