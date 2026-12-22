/* Tuto : un projecteur sur le vrai écran, une main qui montre le geste. Rien n'est modifié. */
const HAND='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 34V13a5.500 5.500 0 0 1 11 0v15l13 3.500c4 1 6 4 5.500 8l-1.500 11c-1 7-6 10.500-13 10.500h-5c-5 0-8-2-11-6L12.500 41c-2-3 0-6.500 3.500-6.500 2 0 3.500.7 5 2z" fill="#fff" stroke="#1D1114" stroke-width="3.500" stroke-linejoin="round"/></svg>';
const TUTO={
student:()=>[
  {el:()=>deck.at(0)&&deck.at(0).el,r:48,t:'Parcours les missions',s:'Glisse à gauche ou à droite',go:[-1,0]},
  {el:()=>TB.btn('missions'),card:1,r:36,t:'Garde vers le bas',s:'La mission va dans Intéressé',go:[0,1]},
  {el:()=>TB.btn('ecartes'),card:1,r:24,t:'Écarte vers le haut',s:'Tu pourras toujours la reprendre',go:[0,-1]},
  {el:()=>TB.btn('missions'),r:36,t:'Candidate depuis Intéressé',s:'Seul, ou à plusieurs avec la tablée',tap:1},
  {el:()=>TB.btn('moi'),r:30,t:'Ton profil',s:'Ta photo, ton CV et tes camarades',tap:1},
  {el:()=>TB.btn('criteres'),r:30,t:'Tes filtres',s:'Métier, lieu et distance',tap:1}],
pro:()=>[
  ...(deck.at(0)?[{el:()=>deck.at(0).el,r:48,t:'Tes annonces',s:'Glisse pour passer de l’une à l’autre',go:[-1,0]},
  {el:()=>$('.b-down'),r:31,t:'Modifie une annonce',s:'Après une réponse, seul le tarif peut monter',tap:1},
  {el:()=>$('.b-up'),r:30,t:'Supprime vers le haut',s:'Les candidats sont prévenus',tap:1}]:[]),
  {el:()=>TB.btn('candidats'),r:36,t:'Choisis ton équipe',s:'Une personne, ou un groupe d’un coup',tap:1},
  {el:()=>$('.dk2'),r:36,t:'Publie une annonce',s:'Le poste, la date et le tarif',tap:1},
  {el:()=>TB.btn('moi'),r:30,t:'Ton établissement',s:'Photo, coordonnées et réglages',tap:1}]};
let tutoOn=null;
function tuto(done){if(tutoOn)return;const L=TUTO[st.role]().filter(s=>s.el());if(!L.length)return done&&done();let i=-1,tm=[],an=null;
  const o=document.createElement('section');o.className='tuto';o.setAttribute('role','dialog');o.setAttribute('aria-label','Tuto');o.tabIndex=-1;o.innerHTML=`<i class="hole"></i><div class="hand">${HAND}</div><div class="tip" aria-live="polite"><h2></h2><p></p><span class="ds">${L.map(()=>'<i></i>').join('')}</span><div class="ft"><button class="btn press skip">Passer</button><button class="btn pri press nx"></button></div></div>`;K.app().append(o);tutoOn=o;
  const hole=$('.hole',o),hand=$('.hand',o),tip=$('.tip',o);const S={};['x','y','w','h','r'].forEach(k=>S[k]=new Spring(0,()=>draw(),{k:210,z:.72}));const draw=()=>{if(!S.r)return;hole.style.cssText=`left:${S.x.x}px;top:${S.y.x}px;width:${Math.max(0,S.w.x)}px;height:${Math.max(0,S.h.x)}px;border-radius:${Math.max(0,S.r.x)}px`};
  const calmCard=()=>{const c=deck&&deck.at(0);if(c){c.b.to({x:0,y:0,r:0,s:1});}TB.pull&&['missions','ecartes'].forEach(k=>TB.pull(k,0))};
  const stop=()=>{tm.forEach(clearTimeout);tm=[];an&&an.cancel();an=null;hand.style.opacity=0};
  function gesture(s){const c=deck&&deck.at(0),src=(s.go&&c?c.el:s.el()),q=rect(src),x=q.cx-20,y=s.go?q.y+q.h*.42:q.cy-6;const[dx,dy]=s.go?[s.go[0]*110,s.go[1]*120]:[0,0];if(calm()){hand.style.cssText=`opacity:1;transform:translate(${x+dx/2}px,${y+dy/2}px)`;return}
    const loop=()=>{an=hand.animate(s.go?[{transform:`translate(${x}px,${y}px) scale(1.25)`,opacity:0},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.18},{transform:`translate(${x+dx}px,${y+dy}px) scale(1) rotate(${dx/9}deg)`,opacity:1,offset:.62},{transform:`translate(${x+dx*1.1}px,${y+dy*1.1}px) scale(1.2)`,opacity:0,offset:.8},{transform:`translate(${x}px,${y}px)`,opacity:0}]:[{transform:`translate(${x+26}px,${y+34}px) scale(1.15)`,opacity:0},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.35},{transform:`translate(${x}px,${y}px) scale(.84)`,opacity:1,offset:.48},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${x+14}px,${y+20}px)`,opacity:0,offset:.85},{transform:`translate(${x+26}px,${y+34}px)`,opacity:0}],{duration:2100,easing:'cubic-bezier(.4,0,.3,1)'});
      if(s.go&&c){tm.push(setTimeout(()=>{c.b.to({x:dx*.8,y:dy*.8,r:dx*.05},{k:70,z:.9});if(dy)TB.pull(dy>0?'missions':'ecartes',1)},420),setTimeout(calmCard,1500))}else tm.push(setTimeout(()=>gulp(s.el(),.1),1000));tm.push(setTimeout(loop,2300))};loop()}
  function step(n){if(n>=L.length)return end(true);stop();calmCard();const first=i<0;i=n;const s=L[i],q=rect(s.el()),p=8,T={x:q.x-p,y:q.y-p,w:q.w+p*2,h:q.h+p*2,r:s.r+p};for(const k in T)first?S[k].set(k==='x'?q.cx:k==='y'?q.cy:0).to(T[k]):S[k].to(T[k]);
    $('h2',tip).textContent=s.t;$('p',tip).textContent=s.s;$('.nx',tip).textContent=i===L.length-1?'C’est parti':'Suivant';$$('.ds i',tip).forEach((d,k)=>d.classList.toggle('on',k===i));
    const H=K.app().offsetHeight,th=tip.offsetHeight,big=q.h>H*.35,low=q.cy>H/2;tip.style.top=(big||(s.go&&s.go[1]<0)?H-th-26:low?Math.max(74,(s.card?H*.5:q.y)-th-34):q.y+q.h+34)+'px';from(tip,{transform:`translateY(${low?30:-30}px) scale(.86)`},{ease:POP});from($('h2',tip),{transform:'translateX(30px)'},{delay:70});from($('p',tip),{transform:'translateX(30px)'},{delay:120});
    snd.pop();buzz(5);tm.push(setTimeout(()=>gesture(s),calm()?0:380))}
  function end(all){if(o._d)return;o._d=1;stop();calmCard();tutoOn=null;document.removeEventListener('keydown',ky,true);if(all&&ses){st.tuto=1;save();snd.win()}const x=()=>{o.remove();done&&done()};if(calm())return x();o.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).onfinish=x}
  const ky=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();end()}if(e.key==='ArrowRight')step(i+1)};document.addEventListener('keydown',ky,true);o._close=()=>end();
  $('.skip',o).onclick=e=>{e.stopPropagation();end()};o.onclick=()=>step(i+1);from(o,{transform:'none'});step(0);o.focus({preventScroll:true})}
