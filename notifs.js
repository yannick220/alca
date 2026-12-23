/* Haut du profil : réglages à gauche, amis puis messages à droite. Les pastilles rouges comptent les nouveautés. */
const pastille=(b,n)=>{if(!b)return;let e=$('.pip',b);if(!n)return e&&e.remove();if(!e){e=document.createElement('i');e.className='pip';b.append(e);gulp(e,.4)}e.textContent=n};
function hautProfil(v,am,plus){const h=v.previousElementSibling;if(h)h.classList.add('cache');$('.who',v).insertAdjacentHTML('beforeend',`<div class="pb l"><button class="rnd soft press" id="pa" aria-label="Paramètres">${icon('gear')}</button>${plus?`<button class="rnd soft press" id="${plus[0]}" aria-label="${plus[1]}">${plus[2]}</button>`:''}</div><div class="pb r">${am?`<button class="rnd soft press" id="am" aria-label="Mes amis">${icon('people')}</button>`:''}<button class="rnd soft press" id="ibx" aria-label="Mes messages">${icon('chat')}</button></div>`);
  const on=(i,f)=>{const b=$('#'+i,v);if(b)b.onclick=()=>{gulp(b,.2);f()}};on('pa',params);on('am',()=>friends());on('ibx',inbox);plus&&on(plus[0],plus[3]);pastilles();adminBtn()}
function pastilles(){pastille($$('#am').pop(),reqIn().length);pastille($$('#ibx').pop(),nbMsgs());$$('.stat[data-s]').forEach(b=>pastille(b,neufs(b.dataset.s).length))}
/* infos de l'appli (annonce supprimée, partenaire…) : gardées avec les messages */
const infos=()=>(st.nots||[]).filter(n=>n.i),infosLues=()=>{(st.nots||[]).forEach(n=>n.lu=1);save()};
const infoRow=n=>`<div class="row" data-in><span class="dot">${icon('notif')}</span><span class="tx"><b>alca</b><small>${esc(n.t)}</small></span>${n.lu?'':'<i class="pip nw st"></i>'}</div>`;
/* les trois boutons de statut : la liste s'ouvre dessous, avec ce qui est neuf depuis la dernière ouverture */
function volets(v,P,row,vide,open){const O=$('#ls',v),B=$$('[data-s]',v),ouvre=(k,vite)=>{B.forEach(b=>{const on=b.dataset.s===k;b.classList.toggle('on',on);b.setAttribute('aria-expanded',on)});if(k){if(!vite){v._n=neufs(k);vuS(k)}const N=v._n||[];$('.stack',O).innerHTML=[...P[k]].sort((a,b)=>N.includes(String(b.id))-N.includes(String(a.id))).map(x=>row(x,k,N.includes(String(x.id)))).join('')||`<div class="none">${vide[k]}</div>`;$$('[data-id]',O).forEach(b=>b.onclick=()=>open(b.dataset.id));if(!vite){$$('.stack>*',O).forEach((e,i)=>from(e,{transform:'translateY(-16px)'},{delay:i*45}));pastilles();avatar();setTimeout(()=>{const f=$('.stack>*',O);f&&v._o===k&&f.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})},calm()?0:430)}}v._o=k;O.inert=!k;O.classList.toggle('on',!!k)};
  ouvre(v._o,true);B.forEach(b=>b.onclick=()=>{snd.pop();buzz(5);gulp(b,.12);ouvre(v._o===b.dataset.s?null:b.dataset.s)})}
const notif=(d,o)=>{d.nots=[{d:Date.now(),...o},...(d.nots||[])].slice(0,40)};
/* st.vu : ce qui a déjà été montré, par statut */
const neufs=k=>{const L=SUIVI[k];if(!L||!ses)return[];const S=(st.vu||{})[k]||[];return L().map(x=>String(x.id)).filter(i=>!S.includes(i))};
const vuS=k=>{if(!SUIVI[k])return;st.vu={...(st.vu||{}),[k]:SUIVI[k]().map(x=>String(x.id))};save()};
/* première fois : l'existant n'est pas une nouveauté, sauf ce qui vient d'être annoncé */
const vuInit=neuf=>{if(st.vu)return;st.vu={};Object.keys(SUIVI).forEach(k=>st.vu[k]=SUIVI[k]().map(x=>String(x.id)).filter(i=>i!==String(neuf)))};
const SUIVI={va:()=>st.role==='student'?avenir('ok'):[],pa:()=>st.role==='student'?passees():[]};
const nbMsgs=()=>newMsgs()+infos().filter(n=>!n.lu).length;
const nbNotifs=()=>ses?reqIn().length+nbMsgs()+Object.keys(SUIVI).reduce((a,k)=>a+neufs(k).length,0):0;
