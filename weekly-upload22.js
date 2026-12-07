/* Weekly parent report, client side. Inert until signup activation supplies an
   authorized session via root.GaonAccountSession. Opt-in is parent-only and
   default OFF; nothing uploads without it. Approved scope (user, 22.11 12:07):
   child nickname/question id/topic/result/timestamp to the existing Supabase
   project; weekly summary email to the registering parent's own address only. */
(function(root){'use strict';
 if(typeof document==='undefined')return;
 const NOTICE='weekly-report-22.11';
 function session(){const s=root.GaonAccountSession;return s&&typeof s.token==='function'&&typeof s.adapter==='function'?s:null;}
 function optedIn(childId){try{return JSON.parse(localStorage.getItem('gaon-weekly22')||'{}')[childId]===true;}catch(e){return false;}}
 function mark(childId,on){try{const m=JSON.parse(localStorage.getItem('gaon-weekly22')||'{}');if(on)m[childId]=true;else delete m[childId];localStorage.setItem('gaon-weekly22',JSON.stringify(m));}catch(e){}}
 async function setOptIn(childId,on){
  const s=session();if(!s)return{offline:true};
  await s.adapter().request('/rest/v1/rpc/gaon_weekly_report_opt_in',{token:s.token(),body:{p_child_id:childId,p_enabled:!!on,p_notice_version:NOTICE}});
  mark(childId,on);return{ok:true};
 }
 // Upload one recorded answer event for an opted-in child. Payload carries only
 // the approved fields; answer jsonb holds topic so the server summary needs
 // no bank lookup. Never throws into practice flow.
 async function upload(childId,q,result){
  const s=session();if(!s||!optedIn(childId))return;
  try{
   const u=await s.adapter().user(s.token());
   await s.adapter().appendEvent(s.token(),{event:{
    event_id:crypto.randomUUID(),child_id:childId,actor_id:u.id,
    question_id:String(q.id).slice(0,128),mode:'practice',
    answer:{choice:q.choice??null,correct:result===true?true:result===false?false:null,skipped:result=='skipped'?true:null,topic:String(q.topic||'').slice(0,64)},
    occurred_at:new Date().toISOString()}});
  }catch(e){/* local record remains the source of truth; retry next session */}
 }
 // Parent-area toggle. Rendered inside the parent screen card; hidden without session.
 function mountToggle(childId,nickname){
  if(!session()||document.getElementById('weekly22'))return;
  const app=document.getElementById('app');if(!app)return;
  const card=document.createElement('div');card.className='card';card.id='weekly22';
  const on=optedIn(childId);
  card.innerHTML='<h3>עדכון שבועי במייל</h3><p>כשמופעל, תשובות התרגול של '+(nickname||'הילד/ה')+' נשמרות בחשבון ופעם בשבוע נשלח סיכום למייל של ההורה שנרשם. כבוי כברירת מחדל. אפשר לכבות בכל רגע.</p>';
  const btn=document.createElement('button');btn.className='btn '+(on?'primary':'secondary');
  btn.textContent=on?'העדכון השבועי פעיל - לכיבוי':'הפעלת עדכון שבועי במייל';
  btn.onclick=async()=>{btn.disabled=true;const r=await setOptIn(childId,!optedIn(childId)).catch(()=>({offline:true}));
   if(r.ok){btn.textContent=optedIn(childId)?'העדכון השבועי פעיל - לכיבוי':'הפעלת עדכון שבועי במייל';btn.className='btn '+(optedIn(childId)?'primary':'secondary');}
   else btn.textContent='אין חיבור לחשבון כרגע - נסו שוב';btn.disabled=false;};
  card.append(btn);app.append(card);
 }
 root.GaonWeekly22={upload,mountToggle,setOptIn,optedIn,NOTICE};
})(window);
