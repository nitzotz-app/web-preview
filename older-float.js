(function(){'use strict';
const F=['x²−5x+6=0','πr²','a³·a⁴=a⁷','√(a²+b²)','∛27 = 3','sin²x+cos²x=1','∑ n = n(n+1)/2','2⁵ = 32','∫ 2x dx = x² + C','a² + b² = c²','7 × 8 = 56','½ + ¼ = ¾','v = d / t','12 ÷ 3 = 4','x + 7 = 15','180° = π rad','√144 = 12'];
let band=null;
function pick(used){let f;do{f=F[Math.floor(Math.random()*F.length)];}while(used.includes(f));return f;}
function place(s,i,used){
 const W=band.clientWidth,H=band.clientHeight,cols=3,rows=3,cw=W/cols,rh=H/rows;
 const col=i%cols,row=Math.floor(i/cols);
 s.textContent=pick(used);used.push(s.textContent);
 s.style.left='0px';s.style.top='0px';
 const w=s.offsetWidth,h=s.offsetHeight||28;
 const dx=(Math.random()<.5?-1:1)*(4+Math.random()*8),dy=(Math.random()<.5?-1:1)*(2+Math.random()*4);
 const maxX=Math.max(0,cw-w-Math.abs(dx)*1.6-4),minX=dx<0?Math.abs(dx)*1.6:0;
 const x=col*cw+2+Math.min(maxX,Math.max(minX,Math.random()*maxX));
 const y=Math.max(6,Math.min(H-h-8,row*rh+Math.random()*Math.max(0,rh-h)));
 s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',dx+'px');s.style.setProperty('--dy',dy+'px');
}
function build(){
 if(band)return;band=document.createElement('div');band.id='skyband';band.setAttribute('aria-hidden','true');
 document.body.appendChild(band);
 const used=[];
 for(let i=0;i<9;i++){const s=document.createElement('span');s.setAttribute('dir','ltr');band.appendChild(s);s.style.animationDelay=(-(i*1.5))+'s';s.style.animationDuration=(11+Math.random()*4)+'s';band.appendChild(s);
  s.addEventListener('animationiteration',()=>{const u=[...band.children].filter(x=>x!==s).map(x=>x.textContent);place(s,i,u);});}
 [...band.children].forEach((s,i)=>place(s,i,used));
}
function replace_all(){if(!band||!document.body.classList.contains('older'))return;const used=[];[...band.children].forEach((s,i)=>place(s,i,used));}
function init(){build();new MutationObserver(replace_all).observe(document.body,{attributes:true,attributeFilter:['class']});window.addEventListener('resize',replace_all);replace_all();}
if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
