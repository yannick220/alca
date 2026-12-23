/* Notifications : ce qui est arrivé (gardé dans st.nots) et ce qui attend une réponse */
const notif=(d,o)=>{d.nots=[{d:Date.now(),...o},...(d.nots||[])].slice(0,40)};
const candN=()=>st.role==='pro'?myAds().flatMap(j=>flat(j).filter(c=>!c.ok&&!(st.vus||[]).includes(j.id+':'+c.k)).map(c=>({j,c}))):[];
function notifs(){const L=[];
  if(st.role==='student'){reqIn().forEach(k=>L.push({pic:pic(person(k)),t:person(k).name,s:'Demande d’ami',nw:1,go:()=>friends()}));
    invites().forEach(t=>L.push({pic:pic(person(t.host)),t:person(t.host).first+' t’invite',s:job(t.job).title,nw:1,go:()=>{K.closeAll();setTimeout(()=>TB.go('missions'),calm()?0:320)}}))}
  candN().forEach(({j,c})=>L.push({pic:pic(person(c.k)),t:c.name+' candidate',s:j.title,nw:1,go:()=>profile(j,c)}));
  const D=people().filter(unread).map(k=>{const m=lastM(k);return{pic:pic(person(k)),t:'Message de '+person(k).name,s:m.t,un:1,d:m.d,nw:1,go:f=>talk(k,f)}});
  (st.nots||[]).forEach(n=>{const j=n.j!=null&&fiche(n.j);D.push({pic:j?`<span class="dot k" style="${cv(j)}">${mini(j.kind,j.art,j.col)}</span>`:`<span class="dot">${icon('notif')}</span>`,t:n.t,s:j?j.title+' · '+short(j):'',d:n.d,nw:!n.lu,go:j?()=>detail(j):null})});
  return L.concat(D.sort((a,b)=>b.d-a.d))}
const nbNotifs=()=>ses?notifs().filter(n=>n.nw).length:0;
const quand=d=>{const n=Date.now()-d,h=Math.floor(n/36e5);return n<36e5?(n<6e4?'À l’instant':'Il y a '+Math.floor(n/6e4)+' min'):h<24?'Il y a '+h+' h':h<48?'Hier':fd(new Date(d),{day:'numeric',month:'long'})};
function notifPip(){const b=$('#nt');if(!b)return;const n=nbNotifs();let e=$('.pip',b);if(!n)return e&&e.remove();if(!e){e=document.createElement('i');e.className='pip';b.append(e)}e.textContent=n}
function notifSheet(){const vus=()=>{(st.nots||[]).forEach(n=>n.lu=1);if(st.role==='pro')st.vus=[...new Set([...(st.vus||[]),...candN().map(({j,c})=>j.id+':'+c.k)])];save();avatar()};
  sheet('<h2 data-in>Notifications</h2><div class="stack" id="nl"></div>',{onclose(){if(TB&&ses){vus();TB.refresh()}},init(el){const draw=()=>{if(!el.isConnected&&el._i)return;el._i=1;const L=notifs();$('#nl',el).innerHTML=L.map((n,i)=>`<button class="row press big" data-in data-i="${i}" ${n.go?'':'tabindex="-1"'}>${n.pic}<span class="tx"><b>${esc(n.t)}</b>${n.s?`<small class="${n.un?'one':''}">${esc(n.s)}</small>`:''}${n.d>1e6?`<small>${quand(n.d)}</small>`:''}</span>${n.nw?'<i class="pip nw st"></i>':''}</button>`).join('')||'<div class="none" data-in>Rien de nouveau</div>';$$('[data-i]',el).forEach(b=>b.onclick=()=>{const n=L[b.dataset.i];n.go&&n.go(draw)})};draw()}})}
