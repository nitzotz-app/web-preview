/* Source candidate. No registration, child Auth, consent-write, practice or purchases. */
(function(root){'use strict';
function make({account,mount,enabled=false,pendingStore,requestId=()=>crypto.randomUUID()}){
 if(enabled!==true||!account||typeof account.run!=='function'||!mount||!pendingStore||!['read','begin','finish'].every(k=>typeof pendingStore[k]==='function'))throw Error('family128 disabled');
 let epoch=0,busy=false,pending=null,owner=null,disposed=false,rows=[];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const signed=()=>{const s=account.snapshot();if(s.phase!=='signed-in'||s.role!=='parent'||s.user?.emailVerified!==true)throw Error('verified parent required');return s.user.id;};
 function note(s){const el=mount.querySelector('[data-status]');if(el)el.textContent=s;}
 function render(){
  if(disposed)return;
  mount.innerHTML='<section class="card" dir="rtl"><h2>המשפחה שלי</h2><p>כל ילד מתאמן בתיק נפרד, גם כששני ילדים באותו מסלול. התרגול המקומי הישן אינו משויך אוטומטית לאף ילד.</p>'+rows.map(c=>'<div class="card"><h3><bdi dir="auto">'+esc(c.nickname)+'</bdi></h3><p>'+esc(c.track==='kids'?'מסלול ב׳-ג׳':'מסלול לקראת ז׳')+'</p><p>'+esc(c.cloud_consent?'קיים אישור ענן בשרת; המסלול הזה אינו שולח תרגול לשרת גם אם קיים אישור ענן.':'אין אישור לתרגול בענן.')+'</p><button class="btn secondary" data-local-child="'+esc(c.id)+'" '+(root.GaonLocalChild130?.enabled()?'':'disabled')+'>' +(root.GaonLocalChild130?.practice?.()?'פתיחת התנסות בתרגול מקומי':'פתיחת התיק המקומי והחבר שלי')+'</button></div>').join('')+(!rows.length?'<p>אין עדיין פרופילים בחשבון הזה.</p>':'')+'<h3>הוספת פרופיל</h3><p>בלחיצה על שמירה יישמרו בשרת החשבונות כינוי ומסלול גיל. השתמשו בכינוי, לא בשם מלא. אין כאן חשבון כניסה לילד. פתיחת תיק מקומי דורשת סיסמת הורה; תוצאות התרגול והחבר נשמרים במכשיר ולא נשלחים לשרת. יצירת פרופיל אינה אישור לשיתוף תרגול, דירוג או AI, ואינה מפעילה מנוי או תשלום.</p><label>כינוי בלבד<input data-nickname maxlength="32" autocomplete="off" '+(pending?'disabled':'')+'></label><label>מסלול<select data-track '+(pending?'disabled':'')+'><option value="kids">ב׳-ג׳</option><option value="older">לקראת ז׳</option></select></label><label>סיסמת ההורה לאימות מחדש<input data-password type="password" autocomplete="off"></label><button class="btn primary" data-create '+(busy?'disabled':'')+'>'+(pending?'בדיקת ושמירת אותה בקשה':'שמירת הפרופיל בשרת')+'</button><p data-status role="status" aria-live="polite"></p></section>';
  if(pending){mount.querySelector('[data-nickname]').value=pending.nickname;mount.querySelector('[data-track]').value=pending.track;}
  mount.querySelector('[data-create]').onclick=submit;
  mount.querySelectorAll('[data-local-child]').forEach(b=>{b.onclick=()=>openChild(b.dataset.localChild);});
 }
 async function openChild(child){if(busy||disposed||pending||!rows.some(c=>c.id===child))return;const g=epoch,actor=signed(),field=mount.querySelector('[data-password]'),password=field.value;field.value='';busy=true;try{note('מאמתים הורה ופותחים תיק מקומי. תוצאות התרגול אינן עולות לשרת.');await account.reauthenticate(password);if(disposed||g!==epoch||signed()!==actor)return;await account.run('localChild130',{child});}catch(e){if(!disposed&&g===epoch)note('התיק לא נפתח. נדרשים הורה מאומת ופרופיל ששייך לחשבון.');}finally{if(!disposed&&g===epoch)busy=false;}}
 async function load(){const g=++epoch;owner=signed();rows=[];try{pending=pendingStore.read();}catch(e){mount.textContent='לא ניתן לבדוק בקשה קודמת בבטחה. לא תישלח בקשת יצירה חדשה.';return;}mount.textContent='טוענים פרופילים מהחשבון המאומת...';try{const r=await account.run('familyList126',{});if(disposed||g!==epoch||signed()!==owner)return;rows=r;render();if(pending)note('קיימת בקשת שמירה קודמת. ייתכן שכבר נשמרה. נדרשת סיסמת ההורה כדי להשלים ולבדוק רק את אותה בקשה.');}catch(e){if(!disposed&&g===epoch){mount.textContent='לא התקבלה רשימה מאומתת. לא מוצגים פרופילים ישנים.';}}}
 async function submit(){if(busy||disposed)return;const g=epoch,actor=signed();if(actor!==owner)throw Error('account changed');
  if(!pending){const nickname=mount.querySelector('[data-nickname]').value.trim(),track=mount.querySelector('[data-track]').value;if(!nickname||Array.from(nickname).length>32||/[\u0000-\u001f\u007f]/.test(nickname)||!['kids','older'].includes(track)){note('נדרש כינוי תקין עד32תווים ומסלול.');return;}pending={request:requestId(),nickname,track};}
  const password=mount.querySelector('[data-password]').value;mount.querySelector('[data-password]').value='';busy=true;render();note('מאמתים הורה ושומרים את הבקשה...');
  try{pendingStore.begin(pending);await account.reauthenticate(password);if(disposed||g!==epoch||signed()!==actor)return;await account.run('familyCreate126',pending);if(disposed||g!==epoch||signed()!==actor)return;pendingStore.finish(pending);pending=null;busy=false;await load();note('הפרופיל נשמר. תרגול ענן, דירוג ותשלום לא הופעלו.');}
  catch(e){if(!disposed&&g===epoch){busy=false;render();note('לא התקבל אישור שמירה. ייתכן שהפרופיל נשמר. אל תיצרו בקשה אחרת: הכפתור יבדוק וינסה רק את אותה בקשה.');}}
  finally{if(!disposed&&g===epoch)busy=false;}
 }
 const unsubscribe=account.onChange(s=>{if(s.phase!=='signed-in'||s.user?.id!==owner){epoch++;pending=null;rows=[];busy=false;mount.textContent='נדרשת כניסת הורה כדי להציג את המשפחה.';}});
 return{load,dispose(){disposed=true;epoch++;pending=null;rows=[];mount.textContent='';unsubscribe();}};
}
root.GaonFamily128UI={make};if(typeof module!=='undefined')module.exports=root.GaonFamily128UI;
})(typeof window==='undefined'?globalThis:window);
