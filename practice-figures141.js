/* Pure existing question rendering, without legacy local scorer or bank. */
const SHAPES = {
    circle: c => `<svg viewBox="0 0 40 40" width="30" height="30"><circle cx="20" cy="20" r="15" fill="${c}"/></svg>`,
    square: c => `<svg viewBox="0 0 40 40" width="30" height="30"><rect x="6" y="6" width="28" height="28" rx="4" fill="${c}"/></svg>`,
    triangle: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,5 36,34 4,34" fill="${c}"/></svg>`,
    star: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,3 24.5,14.5 37,15 27,22.5 30.5,34.5 20,27.5 9.5,34.5 13,22.5 3,15 15.5,14.5" fill="${c}"/></svg>`,
    diamond: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,4 35,20 20,36 5,20" fill="${c}"/></svg>`,
    heart: c => `<svg viewBox="0 0 40 40" width="30" height="30"><path d="M20 35 C8 26 4 18 6 12 C8 6 15 5 20 12 C25 5 32 6 34 12 C36 18 32 26 20 35Z" fill="${c}"/></svg>`,
    hexagon: c => `<svg viewBox="0 0 40 40" width="30" height="30"><polygon points="20,4 33,12 33,28 20,36 7,28 7,12" fill="${c}"/></svg>`,
};
const SHAPE_COLORS = { red: '#e03131', blue: '#1971c2', green: '#2f9e44', gold: '#f5b301', orange: '#f76707', purple: '#9c36b5', teal: '#0ca678', pink: '#e64980' };
function glyph(tok) {
    const m = /^([a-z]+):([a-z]+)$/.exec(tok);
    if (m && SHAPES[m[1]]) return `<span class="shapeglyph">${SHAPES[m[1]](SHAPE_COLORS[m[2]] || '#666')}</span>`;
    if (tok === '?') return '<span class="shapeglyph qmark">?</span>';
    return esc(tok);
}
const FLOW_ARROW = '<svg class="flowarrow" viewBox="0 0 12 20" width="10" height="16"><polygon points="2,3 10,10 2,17" fill="none" stroke="#8a93a6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function seqHTML(seq, visual) { return '<div class="seqrow">' + seq.map(x => visual === 'shapes' ? `<span class="seqbox shape">${glyph(x)}</span>` : `<span class="seqbox${x === '?' || x === '❓' ? ' q' : ''}">${esc(x)}</span>`).join(FLOW_ARROW) + '</div>'; }
function ltrText(t) { return t.replace(/[0-9][0-9.,+\-×÷=\/\s]*[0-9]/g, m => '\u200E' + m + '\u200E'); }
function pickStr(a) { return a[Math.floor(Math.random() * a.length)]; }
function shuffleCopy(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }


const OLD={glyph};
 glyph=function(token){
  if(/^compound:[0-7]$/.test(token)){const v=Number(token.split(':')[1]);return `<svg viewBox="0 0 44 44" width="44" height="44" role="img" aria-label="חץ ${['מעלה','ימינה','מטה','שמאלה'][Math.floor(v/2)]} ${v%2?'מלא':'ריק'}"><g transform="rotate(${Math.floor(v/2)*90} 22 22)"><path d="M22 5 L37 21 H28 V38 H16 V21 H7 Z" fill="${v%2?'#1465a8':'#fff'}" stroke="#123c62" stroke-width="2"/></g></svg>`;}

  if(typeof CARPET_PATCHES!=='undefined'&&CARPET_PATCHES[token])return carpetPatch(token);
  if(/^tile:\d+$/.test(token)){const mask=Number(token.split(':')[1]);return `<span class="shapeglyph"><svg viewBox="0 0 42 42" width="42" height="42" role="img" aria-label="דגם של תשע משבצות">${Array.from({length:9},(_,i)=>`<rect x="${1+i%3*13.5}" y="${1+Math.floor(i/3)*13.5}" width="12.5" height="12.5" fill="${mask&(1<<i)?'#1465a8':'#fff'}" stroke="#667788" stroke-width="0.7"/>`).join('')}</svg></span>`;} 
  if(/^arrow:\d+$/.test(token)){const a=Number(token.split(':')[1]);return `<span class="shapeglyph"><svg viewBox="0 0 40 40" width="34" height="34"><g transform="rotate(${a} 20 20)"><path d="M20 4L32 17H25V35H15V17H8Z" fill="#1971c2" stroke="#103c69" stroke-width="1.2"/></g></svg></span>`;}
  return OLD.glyph(token);
 };
 function figure(q){
  if(q.diagram12)return '<div class="center source-diagram">'+q.diagram12+'</div>';
  if(q.math)return '<div class="card math-formula" dir="ltr">'+esc(q.math)+'</div>';
  if(q.visual==='carpet')return carpetBoard(q);
  if(q.visual==='equations')return `<div class="equations" aria-label="משוואות לקריאה משמאל לימין">${q.equations.map(row=>`<div class="equationrow">${row.map(t=>/^[a-z]+:[a-z]+$/.test(t)?glyph(t):`<span>${esc(t)}</span>`).join('')}</div>`).join('')}</div>`;
  if(q.visual==='pairs')return `<div class="matrixpairs" aria-label="שלושה זוגות, בכל זוג קוראים משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join('')}</div>`;
  if(q.visual==='matrix')return `<div class="matrix3" aria-label="מטריצת צורות, משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join('')}</div>`;
  if(q.visual==='numbergrid')return `<div class="numbergrid" aria-label="שתי שורות מספרים, משמאל לימין">${q.cells.map(v=>`<span class="matrixcell">${v}</span>`).join('')}</div>`;
  if(q.visual==='rotation')return `<div class="seqrow">${q.seq.map(v=>`<span class="seqbox shape">${v==='?'?'<b>?</b>':glyph(v)}</span>`).join(FLOW_ARROW)}</div>`;
  return q.visual?seqHTML(q.seq,q.visual):'';
 }

window.learningQA={figure};
