/* Normal app navigation to a separately gated native owner-test activity.
   No account tokens, history import, network transport or live-family activation here. */
(function(root){'use strict';
 if(typeof document==='undefined'||typeof root.goParents!=='function')return;
 function supported(){if(typeof root.GaonPracticeFiles?.savePdf!=='function')return false;try{return root.prompt('gaon-owner-account76','available')==='owner-test-only';}catch(e){return false;}}
 root.openOwnerAccount76=function(){if(supported())root.prompt('gaon-owner-account76','open');};
 const previous=root.goParents;
 root.goParents=function(){previous();if(!supported())return;
  const box=document.createElement('div');box.className='card';box.id='ownerAccount76';
  const title=document.createElement('h3');title.textContent='בדיקת חשבונות נפרדת לבעל האפליקציה';
  const note=document.createElement('p');note.textContent='סביבת דמה בלבד. אין העברת היסטוריית המכשיר לחשבון. התרגול המקומי והקבצים נשארים במקומם.';
  const button=document.createElement('button');button.className='btn secondary';button.textContent='פתיחת בדיקת החשבונות';button.onclick=root.openOwnerAccount76;
  box.append(title,note,button);document.getElementById('app').appendChild(box);
 };
})(window);
