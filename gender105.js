/* vc105: neutral address by default; optional boy/girl choice in settings (S.settings28.gender: 'boy'|'girl'|undefined=neutral). Display-time replacement of the few gendered student-facing lines. */
(function(root){'use strict';
var MAP=[
['ניסית יפה! נסה שוב ותרוויח כוכבים','ניסיון יפה! אפשר לנסות שוב ולהרוויח כוכבים','ניסית יפה! נסי שוב ותרוויחי כוכבים'],
['תוצאה מצוינת. המשך כך.','תוצאה מצוינת. ממשיכים כך.','תוצאה מצוינת. המשיכי כך.'],
['בכיוון טוב. שים לב להסברים ונסה שוב.','בכיוון טוב. כדאי לקרוא את ההסברים ולנסות שוב.','בכיוון טוב. שימי לב להסברים ונסי שוב.'],
['>התחל</button>','>מתחילים</button>','>התחילי</button>'],
['אלוף אסטרטגיה','אלופי האסטרטגיה','אלופת אסטרטגיה'],
['שחקן מסתורי','דמות מסתורית','שחקנית מסתורית']];
function g(){try{return (typeof S!=='undefined'&&S.settings28&&S.settings28.gender)||'';}catch(e){return '';}}
function fix(html){var m=g();if(m==='boy'||typeof html!=='string')return html;var k=m==='girl'?2:1;for(var i=0;i<MAP.length;i++){if(html.indexOf(MAP[i][0])>=0)html=html.split(MAP[i][0]).join(MAP[i][k]);}return html;}
root.genderFix105=fix;
var v=root.view;if(typeof v==='function')root.view=function(html){return v.call(this,fix(html));};
root.setGender105=function(x){try{var n=Object.assign({},S.settings28||{});if(x==='boy'||x==='girl')n.gender=x;else delete n.gender;S.settings28=n;try{save();}catch(e){}}catch(e){}};
function add(){try{var a=document.getElementById('app');if(!a)return;var tb=a.querySelector(':scope > .topbar b');if(!tb||tb.textContent.trim()!=='הגדרות האפליקציה')return;if(a.querySelector('.vc105-gender'))return;var card=a.querySelector(':scope > .card');if(!card)return;var box=document.createElement('div');box.className='vc105-gender';box.style.cssText='margin:10px 0';var h=document.createElement('p');h.style.cssText='margin:0 0 6px;font-weight:700';h.textContent='איך לפנות אליך?';box.appendChild(h);var cur=g();[['','ניטרלי'],['boy','בן'],['girl','בת']].forEach(function(o){var l=document.createElement('label');l.className='setting';l.style.cssText='display:inline-flex;align-items:center;gap:6px;margin-inline-end:14px';var r=document.createElement('input');r.type='radio';r.name='gender105';r.checked=(cur===o[0]);r.onchange=function(){setGender105(o[0]);};l.appendChild(r);l.appendChild(document.createTextNode(o[1]));box.appendChild(l);});var s=document.createElement('p');s.className='small';s.textContent='משנה רק את הניסוח באפליקציה. נשמר במכשיר הזה בלבד.';box.appendChild(s);var snd=card.querySelector('.vc105-sound');if(snd&&snd.nextSibling)card.insertBefore(box,snd.nextSibling);else card.appendChild(box);}catch(e){}}
var gs=root.goSettings28;if(typeof gs==='function')root.goSettings28=function(){var r=gs.apply(this,arguments);add();setTimeout(add,0);setTimeout(add,350);return r;};
})(window);
