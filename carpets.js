// Original vector wave-weave textures. No official image assets.
// Read-only deterministic drawing shared by practice, assessments, games and reviews.
function carpetArt(c,dx=0,dy=0){
 const colors=['#155e75','#9d174d','#325b25'];let s='<rect x="-500" y="-500" width="1400" height="1400" fill="#fffdf5"/>';
 const path=(d,color,w)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
 for(let row=-2;row<9;row++){
  const pts=[];for(let x=-4;x<=364;x+=2){const y=row*c.period+c.amp*Math.sin((x+dx)*Math.PI*2/c.wave)+dy;pts.push(`${x},${y.toFixed(3)}`);}
  s+=path('M'+pts.join('L'),colors[0],4);
 }
 for(let col=-2;col<12;col++){
  const pts=[];for(let y=-4;y<=220;y+=2){const x=col*c.cross+c.amp2*Math.sin((y+dy)*Math.PI*2/c.wave2)+dx;pts.push(`${x.toFixed(3)},${y}`);}
  s+=path('M'+pts.join('L'),colors[1],3);
 }
 if(c.dots)for(let row=-8;row<15;row++)for(let col=-8;col<15;col++)s+=`<circle cx="${col*c.cross+dx+c.cross/2}" cy="${row*c.period+dy+c.period/2}" r="3.5" fill="${colors[2]}"/>`;
 return s;
}
function carpetBoard(q){const c=q.carpet;return `<div class="carpetboard"><svg viewBox="0 0 360 216" role="img" aria-label="אריג גלי מקורי עם ריבוע חסר; בחרו את החלק שממשיך את הקווים בכל ארבעת הצדדים">${carpetArt(c)}<rect x="${c.hx}" y="${c.hy}" width="72" height="72" fill="white" stroke="#111827" stroke-width="2"/><text x="${c.hx+36}" y="${c.hy+49}" text-anchor="middle" font-size="42" fill="#111827">?</text></svg></div>`;}
function carpetPatch(token){const p=CARPET_PATCHES[token];if(!p)return '';return `<span class="carpetpatch"><svg viewBox="${p.c.hx} ${p.c.hy} 72 72" width="96" height="96" role="img" aria-label="חלק אריג אפשרי">${carpetArt(p.c,p.dx,p.dy)}</svg></span>`;}
