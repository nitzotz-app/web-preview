/* Active-child bridge + main-menu chip. Device-local only; inert when the native flag is off.
 * The chip mounts only on the main menu (MainActivity exposes GaonPracticeFiles). */
(function(root){'use strict';
function call(data){try{const raw=root.prompt('gaon-active-child-current',data);return typeof raw==='string'&&raw?raw:null;}catch(e){return null;}}
function available(){return call('available')==='active-child-ready';}
function read(){try{const r=JSON.parse(call('read'));return r&&typeof r==='object'?r:null;}catch(e){return null;}}
function picker(){try{const r=JSON.parse(call('picker'));return Array.isArray(r?.children)?r.children:[];}catch(e){return[];}}
function selectChild(child){try{const r=JSON.parse(call(JSON.stringify({op:'select-child',child})));return!!r&&r.selected===true;}catch(e){return false;}}
function openPractice(){return call('open')==='opening';}
function sync(parent,children){try{const r=JSON.parse(call(JSON.stringify({op:'sync',parent,children})));if(!r||typeof r!=='object'||!('active' in r))return{ok:false,active:null};return{ok:true,active:r.active||null};}catch(e){return{ok:false,active:null};}}
function selectParent(child){try{const r=JSON.parse(call(JSON.stringify({op:'select-parent',child})));return r&&r.active?r.active:null;}catch(e){return null;}}
function clearParent(){try{const r=JSON.parse(call(JSON.stringify({op:'clear-parent'})));return!!r&&'active' in r&&!r.active;}catch(e){return false;}}
root.GaonActiveChildCurrent={available,read,picker,selectChild,open:openPractice,sync,selectParent,clearParent};
const menuOnly=()=>typeof root.GaonPracticeFiles?.savePdf==='function';
function render(){const el=document.getElementById('activeChildCurrent');if(!el)return;el.textContent='';el.style.cssText='max-width:960px;margin:4px auto;padding:6px 8px;box-sizing:border-box;display:flex;gap:8px;align-items:center;direction:rtl;flex-wrap:wrap';
 const state=read();
 if(!state){el.remove();return;}
 const active=state.active;
 if(active&&typeof active.nickname==='string'){
  /* vc87: no chip on the home; the two track cards route by account (welcome-entry-current.js). Only the older-profile switch stays. */
  if(active.track==='older'&&state.canPick){const sw=document.createElement('button');sw.type='button';sw.className='btn secondary';sw.textContent='החלפת פרופיל';sw.onclick=()=>pick(state);el.append(sw);}else{el.remove();}
 }else if(state.canPick){
  const who=document.createElement('button');who.type='button';who.className='btn primary';who.textContent='מי מתאמן עכשיו?';who.onclick=()=>pick(state);el.append(who);
 }else if(state.knownKids){
  const hint=document.createElement('span');hint.style.cssText='font-size:13px;line-height:1.4';hint.textContent='ההורה בוחר את הפרופיל הפעיל מאזור ההורים.';el.append(hint);
 }else{el.remove();}
}
function pick(state){const el=document.getElementById('activeChildCurrent');if(!el)return;el.textContent='';
 const title=document.createElement('span');title.style.cssText='font-size:14px;font-weight:bold';title.textContent='מי מתאמן עכשיו?';el.append(title);
 picker().forEach(c=>{const b=document.createElement('button');b.type='button';b.className='btn secondary';const bdi=document.createElement('bdi');bdi.dir='auto';bdi.textContent=typeof c.nickname==='string'?c.nickname:'';b.append(bdi);b.onclick=()=>{if(typeof c.id==='string')selectChild(c.id);refresh();};el.append(b);});
 const cancel=document.createElement('button');cancel.type='button';cancel.className='btn secondary';cancel.textContent='ביטול';cancel.onclick=()=>refresh();el.append(cancel);
}
function refresh(){if(!menuOnly())return;if(!available()){document.getElementById('activeChildCurrent')?.remove();return;}
 let el=document.getElementById('activeChildCurrent');
 if(!el){const app=document.getElementById('app');if(!app)return;el=document.createElement('nav');el.id='activeChildCurrent';el.setAttribute('aria-label','הפרופיל הפעיל');app.before(el);}
 render();
}
root.GaonActiveChildCurrentUI={refresh};
refresh();
root.setInterval(()=>{if(document.visibilityState==='visible'&&document.getElementById('activeChildCurrent'))refresh();},10000);
})(window);
