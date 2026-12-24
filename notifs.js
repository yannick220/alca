/* infos de l'appli (annonce supprimée, partenaire…) : gardées avec les messages */
const infoRow=n=>`<div class="row" data-in><span class="dot">${icon('notif')}</span><span class="tx"><b>alca</b><small>${esc(n.t)}</small></span>${n.lu?'':'<i class="pip nw st"></i>'}</div>`;
const SUIVI={va:()=>st.role==='student'?avenir('ok'):[],pa:()=>st.role==='student'?passees():[]};
const nbMsgs=()=>newMsgs()+infos().filter(n=>!n.lu).length;
const nbNotifs=()=>ses?reqIn().length+nbMsgs()+Object.keys(SUIVI).reduce((a,k)=>a+neufs(k).length,0):0;
