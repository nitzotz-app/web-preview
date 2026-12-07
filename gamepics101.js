/* vc101: small self-made pictures (inline SVG) for the game cards that had none. No network, no text from outside. */
(function(root){'use strict';
const P='#6c5ce7',O='#ff922b',G='#40c057',B='#339af0',R='#fa5252',D='#3b3a63';
const box=(x,y,w,t,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="8" fill="#fff" stroke="'+c+'" stroke-width="3"/>'+(t?'<text x="'+(x+w/2)+'" y="'+(y+w/2+8)+'" text-anchor="middle" font-size="24" font-weight="900" fill="'+D+'" font-family="sans-serif" direction="ltr" style="unicode-bidi:bidi-override">'+t+'</text>':'');
const PICS={
 youngPattern14:['linear-gradient(135deg,#fff4e6,#ffe8cc)','<svg viewBox="0 0 300 100" width="100%" height="100%" aria-hidden="true">'+
  '<circle cx="28" cy="50" r="14" fill="'+P+'"/><rect x="58" y="36" width="28" height="28" rx="4" fill="'+O+'"/><polygon points="115,64 129,34 143,64" fill="'+G+'"/>'+
  '<circle cx="172" cy="50" r="14" fill="'+P+'"/><rect x="202" y="36" width="28" height="28" rx="4" fill="'+O+'"/>'+
  '<rect x="248" y="28" width="44" height="44" rx="10" fill="#fff" stroke="'+D+'" stroke-width="3" stroke-dasharray="6 5"/><text x="270" y="59" text-anchor="middle" font-size="30" font-weight="900" fill="'+D+'" font-family="sans-serif" direction="ltr" style="unicode-bidi:bidi-override">?</text></svg>'],
 startShape14:['linear-gradient(135deg,#f3f0ff,#e5dbff)','<svg viewBox="0 0 300 100" width="100%" height="100%" aria-hidden="true">'+
  '<g fill="'+P+'"><rect x="40" y="18" width="20" height="20"/><rect x="40" y="38" width="20" height="20"/><rect x="40" y="58" width="20" height="20"/><rect x="60" y="58" width="20" height="20"/></g>'+
  '<path d="M112 50 C128 22 172 22 188 50" fill="none" stroke="'+D+'" stroke-width="4" stroke-linecap="round"/><polygon points="188,50 176,44 184,36" fill="'+D+'" transform="rotate(20 188 50)"/>'+
  '<g fill="none" stroke="'+D+'" stroke-width="3" stroke-dasharray="5 4"><rect x="216" y="38" width="20" height="20"/><rect x="236" y="38" width="20" height="20"/><rect x="256" y="38" width="20" height="20"/><rect x="216" y="58" width="20" height="20"/></g></svg>'],
 startDetective14:['linear-gradient(135deg,#e6fcf5,#c3fae8)','<svg viewBox="0 0 300 100" width="100%" height="100%" aria-hidden="true">'+box(46,26,48,'4',G)+box(106,26,48,'?',D)+box(166,26,48,'7',G)+
  '<circle cx="246" cy="44" r="18" fill="#fff" fill-opacity=".6" stroke="'+B+'" stroke-width="5"/><line x1="259" y1="57" x2="278" y2="78" stroke="'+B+'" stroke-width="7" stroke-linecap="round"/></svg>'],
 startAdvanced14:['linear-gradient(135deg,#e7f5ff,#d0ebff)','<svg viewBox="0 0 300 100" width="100%" height="100%" aria-hidden="true">'+
  [0,1,2,3,4].map(function(i){return '<circle cx="'+(50+i*50)+'" cy="50" r="17" fill="'+(i===2?G:'#fff')+'" stroke="'+(i===2?G:B)+'" stroke-width="4"/>';}).join('')+
  '<path d="M91 50 l7 8 l13 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="translate(59 0)"/></svg>'],
 startPipeline14:['linear-gradient(135deg,#fff9db,#ffec99)','<svg viewBox="0 0 300 100" width="100%" height="100%" aria-hidden="true">'+box(24,28,44,'3',O)+box(128,28,44,'×4',P)+box(232,28,44,'12',G)+
  '<g stroke="'+D+'" stroke-width="4" stroke-linecap="round" fill="'+D+'"><line x1="76" y1="50" x2="116" y2="50"/><polygon points="122,50 110,43 110,57" stroke="none"/><line x1="180" y1="50" x2="220" y2="50"/><polygon points="226,50 214,43 214,57" stroke="none"/></g></svg>']
};
function add(){try{document.querySelectorAll('.gamecards .lab14card').forEach(function(b){
 if(b.querySelector('.gamepic'))return;var m=(b.getAttribute('onclick')||'').replace(/\(.*$/,''),p=PICS[m];if(!p)return;
 var d=document.createElement('div');d.className='gamepic';d.style.background=p[0];d.innerHTML=p[1];b.insertBefore(d,b.firstChild);});}catch(e){}}
if(typeof root.goGames==='function'){var prev=root.goGames;root.goGames=function(){var r=prev.apply(this,arguments);add();return r;};}
})(window);
