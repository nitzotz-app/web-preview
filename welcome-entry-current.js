/* Welcome entry, W82 rev2 (Yotam's Q39, Claude ans33 fix set): account-aware main menu, no new strings.
 * The track cards hide ONLY when an active child profile exists on the device, which is
 * exactly when the W81 chip shows "התיק של …" + "פתיחת התרגול". A picker without an
 * active profile (canPick) shows BOTH the picker chip and the cards; knownKids with no
 * active profile shows the hint chip and the cards (Q33: no active child = practice as
 * today). No account on the device: the two track cards are the whole menu; the parent
 * account is reached from the small top-bar icon (parent-entry78.js). The purple
 * "כניסה עם חשבון הורה" button and the "או תרגול ללא חשבון" label are gone in every state.
 * Fail-closed: any bridge error shows the cards. Never reads or migrates progress.
 * apply() runs on every menu render, on the chip refresh, on visibilitychange, and on a
 * 10s visible tick, so a sign-in, selection or clear applies without a reload. */
(function(root){'use strict';
function activeProfile(){
 try{
  const api=root.GaonActiveChildCurrent;
  if(!api||typeof api.available!=='function'||!api.available())return false;
  const st=api.read();
  return !!(st&&st.active);
 }catch(e){return false;}
}

const ENFORCE_OWN_TRACK=false; /* single switch: false = a child may enter both tracks (mismatch opens the local practice of the card's track); true = every card opens the child's own track in the cloud, no new string. */
/* Standing device approval (vc94, owner copy pending): the cloud open ended without a usable parent approval.
 * Stay on the home screen (no local fallback); show one specific message until the next tap. */
const NOTICES={
 'needs-approval':'כדי לפתוח תרגול בענן, הורה צריך לאשר את המכשיר הזה באזור ההורים.',
 'approval-revoked':'האישור למכשיר הזה בוטל. הורה צריך לאשר אותו שוב באזור ההורים.',
 'unavailable':'התרגול בענן לא זמין כרגע. אפשר לנסות שוב מאוחר יותר או להמשיך בתרגול במכשיר.'
};
function notice(kind,btn){
 try{
  const old=document.getElementById('cloud-notice-current');if(old)old.remove();
  const card=btn&&btn.closest?btn.closest('.card'):null;if(!card||!card.parentNode)return;
  const d=document.createElement('p');d.id='cloud-notice-current';d.setAttribute('role','status');
  d.style.cssText='margin:12px 0 0;padding:12px 14px;border-radius:12px;background:#fff;border:2px solid #5b3fc4;color:#1b1b3a;font-size:15px;line-height:1.4;text-align:start';
  d.textContent=NOTICES[kind];card.parentNode.insertBefore(d,card.nextSibling);
 }catch(e){}
}
function cloudRoute(track,btn){
 try{const o=document.getElementById('cloud-notice-current');if(o)o.remove();}catch(e){}
 const local=()=>{if(typeof root.goTrack==='function')root.goTrack(track);};
 try{
  const api=root.GaonActiveChildCurrent;
  if(!api||typeof api.available!=='function'||!api.available()){local();return;}
  const st=api.read(),active=st&&st.active;
  /* mismatch rule: the cloud child's track is fixed; a card for the other track opens the local practice of that track. */
  if(!active){local();return;}
  if(active.track!==track){if(ENFORCE_OWN_TRACK&&(active.track==='kids'||active.track==='older'))track=active.track;else{local();return;}}
  const call=d=>{try{const r=root.prompt('gaon-active-child-current',d);return typeof r==='string'&&r?r:null;}catch(e){return null;}};
  if(call('open-cloud')!=='cloud-launching'){local();return;}
  if(btn)btn.disabled=true;let n=0;
  const tm=root.setInterval(()=>{n++;const s=call('open-cloud-status');
   if(s==='launching'||s==='idle'&&n>2){root.clearInterval(tm);if(btn)btn.disabled=false;return;}
   if(Object.prototype.hasOwnProperty.call(NOTICES,s)){root.clearInterval(tm);if(btn)btn.disabled=false;notice(s,btn);return;}
   if(s==='failed'){root.clearInterval(tm);if(btn)btn.disabled=false;local();return;}if(n>=40){root.clearInterval(tm);if(btn)btn.disabled=false;}},500);
 }catch(e){local();}
}
function wireCards(tracks){tracks.forEach(b=>{if(b.dataset.cloudRoute)return;const m=/goTrack\(\s*['"](kids|older)['"]\s*\)/.exec(b.getAttribute('onclick')||'');if(!m)return;b.dataset.cloudRoute='1';const tr=m[1];b.removeAttribute('onclick');b.onclick=()=>cloudRoute(tr,b);});}
function apply(){
 const app=document.getElementById('app');if(!app)return;
 const card=app.querySelector('.card');if(!card)return;
 const tracks=[...card.querySelectorAll('button')].filter(b=>/goTrack/.test(b.getAttribute('onclick')||''));
 if(tracks.length<2)return; // not the welcome card: leave every other screen untouched
 wireCards(tracks);
 const hide=false; /* vc85 (Yotam 09:19): the track cards stay visible with an active profile, so a signed-in home always has the offline practice/tests entries. */
 // app.js goWelcome renders this card with ONLY the two track buttons (verified in
 // source, W82). If that ever changes, hide just the buttons rather than the card.
 const onlyTracks=[...card.children].every(el=>tracks.includes(el));
 if(onlyTracks)card.style.display=hide?'none':'';
 else tracks.forEach(b=>{b.style.display=hide?'none':'';});
}
if(typeof root.goWelcome==='function'){const old=root.goWelcome;root.goWelcome=function(){const r=old.apply(this,arguments);apply();return r;};}
if(root.GaonActiveChildCurrentUI&&typeof root.GaonActiveChildCurrentUI.refresh==='function'){const oldRefresh=root.GaonActiveChildCurrentUI.refresh;root.GaonActiveChildCurrentUI.refresh=function(){const r=oldRefresh.apply(this,arguments);apply();return r;};}
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')apply();});
apply();
root.setInterval(()=>{if(document.visibilityState==='visible')apply();},10000);
})(window);
