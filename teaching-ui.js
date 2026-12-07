// Shared teaching renderer. Math runs keep their reading direction inside Hebrew prose.
function teachingText(value){return esc(String(value).replace(/[\u200e\u200f\u2066-\u2069]/g,'')).replace(/(?:−|(?<![\u0590-\u05FF\w])-)?\(?\d+\)?[²³%]?(?:[ \t]*[+×÷=−/.\-][ \t]*[−-]?\(?\d+\)?[²³%]?)*/g,s=>'<bdi dir="ltr" style="white-space:nowrap">'+s+'</bdi>');}
function teachingHTML(q){
 const p=q.teaching;if(!p)return '<p class="teaching-copy">'+teachingText(q.explain)+'</p>';
 return '<div class="teaching-copy">'+(q.teaching.proseIncluded?'':'<p>'+teachingText(q.explain)+'</p>')+'<b>דרך הפתרון</b><ol>'+p.steps.map(s=>'<li>'+teachingText(s)+'</li>').join('')+'</ol><p><b>דרך קצרה: </b>'+teachingText(p.shortcut)+'</p><p><b>מתי היא מתאימה: </b>'+teachingText(p.when)+'</p><p><b>בדיקה עצמית: </b>'+teachingText(p.verify)+'</p></div>';
}
