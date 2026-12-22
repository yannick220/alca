/* Comptes d'alca. Prototype sans serveur : tout reste sur l'appareil, le mot de passe n'est jamais gardé en clair. */
const DEMO={student:'yannick',pro:'marie'};
const blank={student:(p={})=>({apps:{},out:{},f:{q:'',kinds:Object.keys(TR),km:10},msgs:{},news:null,invites:[],me:{first:'',last:'',birth:'',city:'La Rochelle',school:'Lycée Hôtelier',cls:'',exp:[],past:[],...p}}),
  pro:(p={})=>({pro:{name:'',org:'',type:'Restaurant',city:'La Rochelle',...p}})};
const demoSeed={student:()=>({...blank.student({first:'Yannick',last:'Devin',cls:'BTS MHR 1',exp:[['Serveur','Hôtel Les Brises · juin–août 2026'],['Commis','Le Comptoir · avril 2026']],past:[['Service petit-déjeuner','Hôtel Saint-Nicolas · 12 juillet 2026','matin']]}),apps:{1:'sent',5:'ok',6:'sent',7:'sent',9:'sent'},invites:['t-clara']}),
  pro:()=>blank.pro({name:'Marie Dubois',org:'Maison Marin'})};
const baseSeed=()=>({v:3,ads:structuredClone(ADS0),pend:structuredClone(PEND0),extra:[],closed:[],links:[['u:yannick','Clara L.'],['u:yannick','Harold M.'],['u:yannick','Léa R.']],reqs:[{a:'Noé P.',b:'u:yannick'}],teams:{'t-clara':{id:'t-clara',job:8,host:'Clara L.',tog:true,sent:false,seats:[{k:'Clara L.',s:'host'},{k:'u:yannick',s:'wait'}]}},users:{yannick:{demo:1,first:'Yannick',last:'Devin',code:'YAN220'},marie:{demo:1,first:'Marie',last:'Dubois'}}});
const ukey=(u,r)=>'u.'+u+'.'+r,BK=['v','ads','pend','extra','teams','users','closed','links','reqs'];
let base=store.get('base');
if(!base||base.v!==3){base=baseSeed();const o=store.get('state');/* reprise de l'ancienne version */
  if(o&&o.v===2){const s=demoSeed.student();s.apps=o.apps;s.out=o.out;s.msgs=o.msgs||{};s.me={...s.me,...o.me};store.set(ukey('yannick','student'),s);store.set(ukey('marie','pro'),{pro:o.pro});const own=j=>({...j,own:j.by===o.pro.org?'marie':null});base.pend=o.pend.map(own);base.extra=o.extra.map(own);base.ads.push(...o.ads.filter(a=>a.id>200).map(own));store.del('state')}
  store.set('base',base)}
const readU=(u,r)=>store.get(ukey(u,r))||(DEMO[r]===u?demoSeed[r]():null);
let ses=store.get('session'),st={...base,f:blank.student().f,apps:{},out:{},invites:[]};
const load=()=>{base=store.get('base',base);st={...base,...readU(ses.uid,ses.role),role:ses.role}};
const save=()=>{const b={},u={};for(const k in st)if(k!=='role')(BK.includes(k)?b:u)[k]=st[k];base=b;store.set('base',b);if(ses)store.set(ukey(ses.uid,ses.role),u)};
const meK=()=>'u:'+ses.uid,user=()=>st.users[ses.uid]||{},isDemo=()=>!!user().demo;
/* modifie le compte élève de quelqu'un, connecté ou non */
const withStudent=(k,f)=>{if(!k.startsWith('u:'))return;const u=k.slice(2);if(ses&&ses.role==='student'&&ses.uid===u)return f(st);const d=readU(u,'student');if(d){const r=f(d);store.set(ukey(u,'student'),d);return r}};

/* ---------- Mot de passe : empreinte salée ---------- */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function digest(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:150000},k,256))}

/* code personnel : sans 0, O, 1, I pour éviter les confusions */
const newCode=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let c;do{c=[...crypto.getRandomValues(new Uint8Array(6))].map(x=>A[x%32]).join('')}while(Object.values(base.users).some(u=>u.code===c));return c};
/* ---------- Personnes ---------- */
const AMIS=[{k:'Clara L.',code:'CLA482',cls:'BTS MHR 2',busy:[]},{k:'Harold M.',code:'HAR615',cls:'Bac Pro CSR',busy:[]},{k:'Léa R.',code:'LEA937',cls:'BTS MHR 1',busy:[8]},{k:'Noé P.',code:'NOE274',cls:'Bac Pro CSR',busy:[2,16]}];
const sn=(f,l)=>(f+' '+(l?l[0].toUpperCase()+'.':'')).trim();
function person(k){if(k.startsWith('u:')){const u=st.users[k.slice(2)]||{first:'?',last:''},d=k===(ses&&meK())&&st.me?st:readU(k.slice(2),'student');return{k,name:sn(u.first,u.last),first:u.first,photo:u.photo,cls:d&&d.me?d.me.cls:'',cv:d&&d.me?[[d.me.city,d.me.school,d.me.cls].filter(Boolean).join(' · '),d.me.past||[],d.me.exp]:null}}const a=AMIS.find(x=>x.k===k)||{};return{k,name:k,first:k.split(' ')[0],cls:a.cls||'',cv:CV[k]}}
const pic=(p,cls='',css='')=>`<span class="dot ${cls}" style="background:${hue(p.name)};${css}">${p.photo?`<img src="${p.photo}" alt="">`:esc(initials(p.name))}</span>`;
const age=b=>{if(!b)return null;const d=new Date(b+'T00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a>=0&&a<120?a:null};
const isoToday=()=>{const x=new Date();return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
/* le bouton de profil devient la photo */
function avatar(){const b=TB&&TB.btn('moi');if(!b)return;const p=user().photo,h=p?`<img src="${p}" alt="">`:icon('user');if(b._h!==h){const f=b._h!=null;b._h=h;b.innerHTML=h;if(f)gulp(b,.3)}let e=$('.pip',$('.top'));const n=st.role==='student'?reqIn().length:0;if(!n&&e)e.remove();if(n){if(!e){e=document.createElement('i');e.className='pip onlead';e.style.fontStyle='normal';$('.top').append(e);gulp(e,.5)}e.textContent=n}}

/* ---------- Photo : choisir, recadrer ---------- */
function photoPick(){const go=()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>i.files[0]&&crop(i.files[0]);i.click()};
  if(!user().photo)return go();
  sheet(`<h2 data-in>Ma photo</h2><div class="stack"><button class="btn pri wide press big" id="n" data-in>Changer</button><button class="btn wide press big" id="d" data-in>Retirer</button></div>`,{init(el,S){$('#n',el).onclick=()=>{go();S.close()};$('#d',el).onclick=()=>{delete st.users[ses.uid].photo;save();S.close();snd.drop();TB.refresh();avatar()}}})}
async function crop(file){let im;try{im=await createImageBitmap(file)}catch(_){toast('Image illisible','x');return}
  const N=280;let z=1,x=0,y=0;const s0=N/Math.min(im.width,im.height);
  sheet(`<h2 data-in>Recadrer</h2><div class="crop nodrag" data-pop><canvas width="${N*2}" height="${N*2}"></canvas></div><div id="z" data-in style="margin-top:20px"></div><div class="foot"><button class="btn pri wide press big" id="ok">Utiliser</button></div>`,{init(el,S){const c=$('canvas',el),g=c.getContext('2d');
    const draw=(g,n)=>{const k=n/N,s=s0*z,w=im.width*s,h=im.height*s;x=clamp(x,-(w-N)/2,(w-N)/2);y=clamp(y,-(h-N)/2,(h-N)/2);g.clearRect(0,0,n,n);g.imageSmoothingQuality='high';g.drawImage(im,(N/2+x-w/2)*k,(N/2+y-h/2)*k,w*k,h*k)};draw(g,N*2);
    const P=new Map;let pd=0;c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);pd=0});c.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;if(P.size===1){x+=e.clientX-o[0];y+=e.clientY-o[1]}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)z=clamp(z*d/pd,1,4);pd=d}draw(g,N*2)});['pointerup','pointercancel'].forEach(n=>c.addEventListener(n,e=>{P.delete(e.pointerId);pd=0}));
    $('#z',el).append(K.slider({min:100,max:400,val:100,label:'Zoom',fmt:v=>'×'+(v/100).toFixed(1).replace('.',','),on:v=>{z=v/100;draw(g,N*2)}}));
    $('#ok',el).onclick=()=>{const o=document.createElement('canvas');o.width=o.height=320;const q=o.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,320,320);const X=x,Y=y;draw(q,320);x=X;y=Y;q.globalCompositeOperation='destination-over';q.fillStyle='#fff';q.fillRect(0,0,320,320);st.users[ses.uid].photo=o.toDataURL('image/jpeg',.84);save();S.close();snd.pop();TB.refresh();setTimeout(avatar,calm()?0:320)}}})}

/* ---------- Connexion ---------- */
function login(){K.closeAll();deck=null;TB=null;$('.stage').innerHTML='';let role=store.get('lastRole','student'),neu=false;
  const L=document.createElement('section');L.className='login';L.innerHTML=`<div class="lg-top">${scene('salle','','lg')}<b>alca</b></div><form class="lg-card" novalidate><div id="r"></div><div id="more"></div>
    <label class="field"><span>Identifiant</span><input id="uid" autocomplete="username" autocapitalize="none" spellcheck="false"></label><label class="field"><span>Mot de passe</span><input id="pw" type="password"></label><p class="err" role="alert"></p>
    <button class="btn pri wide press big" id="ok"></button><div class="lg-alt"><button type="button" class="press" id="sw"></button><button type="button" class="press" id="demo">Essayer la démo</button></div></form>`;$('.app').append(L);
  const f=$('form',L),err=t=>{$('.err',L).textContent=t;if(t){shake($('.lg-card',L));buzz([20,40,20]);snd.drop()}};
  const draw=a=>{$('#more',L).innerHTML=!neu?'':role==='student'?`<div class="duo">${F('fn','Prénom','','autocomplete="given-name"')}${F('ln','Nom','','autocomplete="family-name"')}</div>${F('bd','Date de naissance','',`type="date" max="${isoToday()}" autocomplete="bday"`)}`:`${F('or','Établissement','','autocomplete="organization"')}<div class="duo">${F('fn','Prénom','','autocomplete="given-name"')}${F('ln','Nom','','autocomplete="family-name"')}</div>`;
    $('#ok',L).textContent=neu?'Créer mon compte':'Se connecter';$('#sw',L).textContent=neu?'J’ai déjà un compte':'Créer un compte';$('#pw',L).autocomplete=neu?'new-password':'current-password';L.classList.toggle('neu',neu);if(a)$$('#more .field',L).forEach((e,i)=>from(e,{transform:'translateY(-20px) scale(.9)'},{delay:i*50,ease:POP}));err('')};
  $('#r',L).append(K.seg([['student','Élève'],['pro','Professionnel']],role,v=>{role=v;draw(neu)},'Je me connecte en tant que'));draw();
  $('#sw',L).onclick=()=>{neu=!neu;snd.pop();draw(true)};
  const enter2=u=>{ses={uid:u,role};store.set('session',ses);store.set('lastRole',role);if(!readU(u,role)){const w=base.users[u];store.set(ukey(u,role),role==='student'?blank.student({first:w.first,last:w.last,birth:w.birth||''}):blank.pro({name:sn(w.first,'')+' '+(w.last||''),org:w.org||sn(w.first,w.last)}))}load();
    document.activeElement&&document.activeElement.blur();snd.bell();buzz([10,30,10]);L.classList.add('open','bye');setTimeout(()=>{start();if(calm())return L.remove();L.animate([{transform:'none'},{transform:'translateY(-105%)'}],{duration:560,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=()=>L.remove()},calm()?0:900)};
  $('#demo',L).onclick=()=>enter2(DEMO[role]);
  f.onsubmit=async e=>{e.preventDefault();const v=i=>{const x=$('#'+i,L);return x?x.value.trim():''},u=v('uid').toLowerCase(),pw=$('#pw',L).value;base=store.get('base',base);if(!u||!pw)return err('Identifiant et mot de passe requis');if(!window.crypto||!crypto.subtle)return err('Connexion sécurisée indisponible ici');const w=Object.hasOwn(base.users,u)?base.users[u]:null,b=$('#ok',L);
    if(neu){if(!/^[a-z0-9._@-]{3,60}$/.test(u))return err('Identifiant : 3 caractères minimum, sans espace');if(w)return err('Cet identifiant est déjà pris');if(pw.length<8)return err('Mot de passe : 8 caractères minimum');if(!v('fn')||!v('ln'))return err('Prénom et nom requis');if(role==='pro'&&!v('or'))return err('Établissement requis');if(role==='student'&&age(v('bd'))==null)return err('Date de naissance à vérifier');
      b.disabled=true;const salt=hex(crypto.getRandomValues(new Uint8Array(16)));base.users[u]={code:newCode(),first:v('fn'),last:v('ln'),birth:v('bd'),org:v('or'),salt,hash:await digest(pw,salt)};store.set('base',base);return enter2(u)}
    if(!w||!w.hash){b.disabled=true;await digest(pw,'x');b.disabled=false;return err('Identifiant ou mot de passe incorrect')}b.disabled=true;const ok=await digest(pw,w.salt)===w.hash;b.disabled=false;ok?enter2(u):err('Identifiant ou mot de passe incorrect')};
  $$('.field,#ok,.lg-alt,#r',L).forEach((e,i)=>from(e,{transform:'translateY(60px)'},{delay:120+i*50}))}
function logout(){if(tutoOn){tutoOn.remove();tutoOn=null}save();ses=null;store.del('session');K.closeAll();setTimeout(login,calm()?0:320)}
function wipe(){confirm('Supprimer ton compte et ses données ?','Supprimer',()=>{const u=ses.uid,k='u:'+u;for(const i in st.teams){const t=st.teams[i];if(t.host===k)delete st.teams[i];else t.seats=t.seats.filter(s=>s.k!==k)}st.ads.forEach(a=>{a.cand=a.cand.filter(c=>c.k!==k);a.cand.forEach(c=>{if(c.members)c.members=c.members.filter(m=>m.k!==k)})});st.links=st.links.filter(l=>!l.includes(k));st.reqs=st.reqs.filter(r=>r.a!==k&&r.b!==k);['ads','pend','extra'].forEach(n=>st[n]=st[n].filter(a=>a.own!==u));delete st.users[u];save();['student','pro'].forEach(r=>store.del(ukey(u,r)));ses=null;store.del('session');K.closeAll();setTimeout(login,calm()?0:320)})}
