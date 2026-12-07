/* Source61: draft subscription/policy panel for the dev52 account shell.
   Renders the server60 entitlement state WITHOUT settling any unresolved policy:
   unresolved parameters are displayed as such, and plan selection is visibly a
   non-live recorded choice (no payment, no activated subscription).
   Source66: chrome localizes he/ar via ctx.locale. Arabic is a MACHINE DRAFT
   pending native Arabic educator review. Customer-facing paywall wording is NOT this. */
(function(root){'use strict';
const STR={
 he:{
  kinds:{practice:'תרגול',stars:'כוכבים',rain:'גשם חשבון',test:'מבחן',simulation:'סימולציה',mapping:'מיפוי','test-download':'הורדת מבחן'},
  plans:{monthly:'חודש','three-month':'שלושה חודשים','six-month':'שישה חודשים','twelve-month':'שנה'},
  policy:{trial_scope:'שיוך מכסת הניסיון: חשבון או ילד',hard_gate_kinds:'סוגים ללא ניסיון חינם',reminder_lead_days:'ימי תזכורת לפני חיוב'},
  locked:'נקבע: ',unresolved:'עדיין לא הוכרע',workValue:' (ערך עבודה: ',tail:')',
  recordedOnly:'בחירה מתועדת בלבד: ',autoRenew:'מתחדש אוטומטית (בטיוטה)',noRenew:'ללא חידוש',recordState:' · מצב רשומה: ',noEntitlement:'אין בחירת חבילה מתועדת.',
  topic:'נושא לתרגיל הראשון',unitNote:'תרגיל אחד לכל נושא וסבב אחד לכל משחק. מבחנים, סימולציות, מיפוי והורדה דורשים מנוי מההתחלה. חסימת ההמשך בתרגול המקוון, כוכבים וגשם מחוברת כעת בשרת הבדיקה בלבד, ללא תשלום אמיתי.',trialConsumed:'ניסיון חינם שנוצל: ',noTrialYet:'עדיין לא נוצל ניסיון',
  toAccount:'לחשבון',title:'מנוי ותשלום - טיוטת מדיניות בלבד',
  warning:'<b>אין חיוב אמיתי, אין מנוי פעיל ואין תשלום.</b> כל הפעולות כאן רושמות בחירת דמה בשרת הבדיקה בלבד. תפריט קבוע ללקוחות לא נבנה; פרטי מדיניות שלא הוכרעו מוצגים כפי שהם.',
  plansTitle:'חבילות (מתוך הטיוטה)',renewsNote:' · מתחדש אוטומטית עם תזכורת במייל ובאפליקציה',oneTime:' · חד-פעמי לתקופה',recordButton:'תיעוד בחירת דמה (לא תשלום)',
  policyTitle:'פרמטרי מדיניות',simTitle:'סימולציית ניסיון',
  trialBlocked:'הניסיון החינם לסוג זה נוצל; מוצגות אפשרויות החבילה (טיוטה בלבד).',trialRecorded:'נרשם ניסיון חינם ראשון (טיוטה בלבד).',
  planRecorded:'נרשמה בחירת דמה בלבד. לא בוצע תשלום ולא הופעל מנוי אמיתי.'
 },
 ar:{ /* machine draft - pending native Arabic educator review */
  kinds:{practice:'تمرين',stars:'النجوم',rain:'مطر الحساب',test:'اختبار',simulation:'محاكاة',mapping:'تخطيط','test-download':'تنزيل اختبار'},
  plans:{monthly:'شهر','three-month':'ثلاثة أشهر','six-month':'ستة أشهر','twelve-month':'سنة'},
  policy:{trial_scope:'نطاق حصة التجربة: حساب أم طفل',hard_gate_kinds:'أنواع بدون تجربة مجانية',reminder_lead_days:'أيام التذكير قبل الدفع'},
  locked:'محدّد: ',unresolved:'لم يُحسم بعد',workValue:' (قيمة عمل: ',tail:')',
  recordedOnly:'اختيار موثَّق فقط: ',autoRenew:'يتجدد تلقائيًا (في المسودة)',noRenew:'بدون تجديد',recordState:' · حالة التسجيل: ',noEntitlement:'لا يوجد اختيار باقة موثَّق.',
  topic:'موضوع التمرين الأول',unitNote:'تمرين واحد لكل موضوع وجولة واحدة لكل لعبة. الاختبارات والمحاكاة والتخطيط والتنزيل تتطلب اشتراكا من البداية. منع المتابعة في التمرين عبر الإنترنت والنجوم ومطر الحساب موصول في خادم الفحص فقط، دون دفع حقيقي.',trialConsumed:'تجربة مجانية مستغلة: ',noTrialYet:'لم تُستغل تجربة بعد',
  toAccount:'إلى الحساب',title:'اشتراك ودفع - مسودة سياسة فقط',
  warning:'<b>لا يوجد دفع حقيقي، لا اشتراك نشط ولا مدفوعات.</b> كل الإجراءات هنا تسجل اختيارًا وهميًا في خادم الفحص فقط. لم تُبنَ قائمة ثابتة للزبائن؛ تفاصيل السياسة غير المحسومة تُعرض كما هي.',
  plansTitle:'باقات (من المسودة)',renewsNote:' · يتجدد تلقائيًا مع تذكير بالبريد وفي التطبيق',oneTime:' · لمرة واحدة للفترة',recordButton:'توثيق اختيار وهمي (ليس دفعًا)',
  policyTitle:'معايير السياسة',simTitle:'محاكاة التجربة',
  trialBlocked:'التجربة المجانية لهذا النوع استُغلت؛ تُعرض خيارات الباقة (مسودة فقط).',trialRecorded:'سُجلت تجربة مجانية أولى (مسودة فقط).',
  planRecorded:'سُجل اختيار وهمي فقط. لم يُنفذ دفع ولم يُفعَّل اشتراك حقيقي.'
 }
};
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
const PLAN_IDS=['monthly','three-month','six-month','twelve-month'];
function priceOf(x){if(!x||!Number.isInteger(x.price_agorot)||x.price_agorot<0)return null;const t=(x.price_agorot/100).toFixed(2);return t.endsWith('.00')?t.slice(0,-3):t;}
function checkState(r,child){if(r?.unit_rule!=='one-question-per-topic-one-round-per-game'||r.server_enforcement_live!==false||!Array.isArray(r.units)||!Array.isArray(r.topics)||r?.non_live!==true||r.recorded_only!==true||!Array.isArray(r.consumed)||!Array.isArray(r.plans)||r.plans.length!==4||!r.plans.every(p=>p&&typeof p==='object'&&PLAN_IDS.includes(p.plan)&&priceOf(p)!==null&&typeof p.auto_renew==='boolean')||typeof r.policy_unresolved!=='object'||r.policy_unresolved===null)throw Error('entitlement response mismatch');if(r.entitlement!==null&&(typeof r.entitlement!=='object'||!PLAN_IDS.includes(r.entitlement.plan)||priceOf(r.entitlement)===null||typeof r.entitlement.auto_renew!=='boolean'))throw Error('entitlement plan mismatch');return r;}
const topicAr71={"אנלוגיות":"مقاييس","בעיות כמותיות":"مسائل كمّية","דפוסים":"أنماط","השלמת משפטים":"إكمال الجمل","חשבון":"حساب","חשבון בצורות":"حساب بالأشكال","חשיבה צורנית":"تفكير شكلي","לוגיקה":"منطق","מילים":"كلمات","סדרות":"متتاليات","קשרים בין מילים":"علاقات بين الكلمات"};
function render(r,L,parent,blocked=false){
 const policyValue=(k,v)=>k==='hard_gate_kinds'&&Array.isArray(v)?v.map(x=>L.kinds[x]||x).join(', '):k==='trial_scope'&&v==='account'?(L===STR.ar?'حساب':'חשבון'):String(v);
 const unresolved=Object.entries(r.policy_unresolved).map(([k,v])=>'<li>'+esc(L.policy[k]||k)+': '+(v.resolved?L.locked+esc(policyValue(k,v.value)):'<b>'+L.unresolved+'</b>'+L.workValue+esc(policyValue(k,v.value))+L.tail)+'</li>').join('');
 const ent=r.entitlement?'<p>'+L.recordedOnly+esc(L.plans[r.entitlement.plan])+' · '+priceOf(r.entitlement)+'₪ · '+(r.entitlement.auto_renew?L.autoRenew:L.noRenew)+L.recordState+esc(r.entitlement.status)+'</p>':'<p>'+L.noEntitlement+'</p>';
 const unitLabel=u=>{const [track,...rest]=u.split(':');const val=rest.join(':');return (track==='kids'?(L===STR.ar?'المسار الأصغر':'מסלול צעיר'):track==='older'?(L===STR.ar?'المسار الأكبر':'מסלול בוגר'):'')+' · '+(val==='round'?(L===STR.ar?'جولة':'סבב'):L===STR.ar?(topicAr71[val]||val):val);};
 const consumed=r.units?.length?r.units.map(k=>esc(L.kinds[k.kind]||k.kind)+' ('+esc(unitLabel(k.unit))+')').join(', '):L.noTrialYet;
 return '<button class="btn secondary" onclick="Dev52.home()">'+esc(L.toAccount)+'</button><div class="card"'+(L===STR.ar?' lang="ar" dir="rtl"':'')+'><h2>'+esc(L.title)+'</h2>'
 +(blocked?'<p role="status"><b>'+esc(L===STR.ar?'انتهت التجربة المجانية لهذا النشاط.':'ההתנסות החינמית בפעילות זו הסתיימה.')+'</b> '+esc(parent?(L===STR.ar?'يمكنكم مراجعة الباقات أدناه. لا يوجد دفع حقيقي هنا.':'אפשר לעיין בחבילות בהמשך. אין כאן תשלום אמיתי.'):(L===STR.ar?'اطلبوا من أحد الوالدين مراجعة الباقات. لا يمكن للأطفال الشراء.':'בקשו מהורה לעיין בחבילות. ילדים לא יכולים לרכוש.'))+'</p>':'')+'<p>'+L.warning+'</p>'
 +ent+'<p>'+L.trialConsumed+consumed+'</p>'
 +'<h3>'+esc(L.plansTitle)+'</h3>'+r.plans.map(p=>'<p>'+esc(L.plans[p.plan])+' · '+priceOf(p)+'₪'+(p.auto_renew?L.renewsNote:L.oneTime)+(parent?' <button class="btn secondary" onclick="Dev52.planRecord(\''+p.plan+'\')">'+esc(L.recordButton)+'</button>':'')+'</p>').join('')
 +'<h3>'+esc(L.policyTitle)+'</h3><ul>'+unresolved+'</ul>'
 +'<h3>'+esc(L.simTitle)+'</h3><p>'+L.unitNote+'</p>'+(blocked?'':'<label for="trialTopic71">'+L.topic+'</label><select id="trialTopic71">'+(r.topics||[]).map(t=>'<option value="'+esc(t)+'">'+esc(L===STR.ar?(topicAr71[t]||t):t)+'</option>').join('')+'</select><p>'+Object.keys(L.kinds).map(k=>'<button class="btn secondary" onclick="Dev52.trialUse(\''+k+'\')">'+esc(L.kinds[k])+'</button>').join(' ')+'</p>')+'</div>';
}
const pick=ctx=>STR[ctx?.locale==='ar'?'ar':'he'];
async function bind(ctx){
 const L=pick(ctx),r=checkState(await ctx.account.run('entitlementState60',{child:ctx.child}),ctx.child);
 ctx.screen(render(r,L,ctx.account.snapshot().role==='parent',ctx.blocked===true));return r;
}
async function consume(ctx,kind){
 const L=pick(ctx),r=checkState(await ctx.account.run('trialConsume60',{child:ctx.child,kind,topic:kind==='practice'?document.getElementById('trialTopic71').value:'',request:crypto.randomUUID()}),ctx.child);
 ctx.screen(render(r,L,ctx.account.snapshot().role==='parent'));ctx.status(r.blocked?L.trialBlocked:L.trialRecorded);return r;
}
async function record(ctx,plan){
 const L=pick(ctx),r=checkState(await ctx.account.run('planSelect60',{child:ctx.child,plan,request:crypto.randomUUID()}),ctx.child);
 ctx.screen(render(r,L,ctx.account.snapshot().role==='parent'));ctx.status(L.planRecorded);return r;
}
root.Entitlements60UI={bind,consume,record,checkState,topicLabel:(t,lang)=>lang==='ar'?(topicAr71[t]||t):t};if(typeof module!=='undefined')module.exports=root.Entitlements60UI;
})(typeof window==='undefined'?globalThis:window);
