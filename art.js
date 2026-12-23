/* Illustrations d'Alca : une par métier, servie sous cloche */
const TR={salle:{c:'#D3061C',n:'Service'},cuisine:{c:'#F59A00',n:'Cuisine'},bar:{c:'#7A2FA0',n:'Bar'},matin:{c:'#F0623B',n:'Petit-déj'},plonge:{c:'#1787D8',n:'Plonge'},accueil:{c:'#0E8463',n:'Accueil'},patisserie:{c:'#E0457B',n:'Pâtisserie'},vin:{c:'#8A1538',n:'Sommellerie'},mer:{c:'#0F7C9E',n:'Écailler'},grill:{c:'#C2410C',n:'Grill'},pizza:{c:'#2F855A',n:'Pizza'},glace:{c:'#3B9FB8',n:'Glacier'},etages:{c:'#4C5FD5',n:'Étages'},vestiaire:{c:'#4A4458',n:'Vestiaire'}};
const OBJ={patisserie:1,vin:1,mer:1,grill:1,pizza:1,glace:1,etages:1,vestiaire:1,salle:1,cuisine:1,bar:1,matin:1,plonge:1,accueil:1,runner:1};
const scene=(k,art,fit='',col='')=>`<span class="v3 ${fit}" aria-hidden="true"><i class="bl"></i><i class="bl b2"></i><span class="v3i">${K.img('assiette',{c:'pt'})}${K.img(art||k,{a:art||k,c:'ob'})}<span class="pfs">${'<img class="pf" alt="" src="img/vapeur.webp">'.repeat(3)}</span>${K.img('cloche',{c:'cl'})}</span></span>`;
const mini=(k,art)=>`<img class="mi" alt="" draggable="false" src="img/${art||k}-mini.webp">`;
/* le plat seul, pour les grands moments et les écrans vides */
const dish=(k,art,open)=>`<div class="dish ${open?'open':''}">${scene(k,art,'di')}</div>`;
const BITS=['<path d="M7 2v7a2.500 2.500 0 0 0 1.500 2.300V21a1.500 1.500 0 0 0 3 0v-9.700A2.500 2.500 0 0 0 13 9V2h-1.500v6h-1V2h-1v6h-1V2z"/>','<path d="M6 3h12c0 6-2 9-5 9.700V19h3a1.500 1.500 0 0 1 0 3H8a1.500 1.500 0 0 1 0-3h3v-6.300C8 12 6 9 6 3z"/>','<path d="M3 17a9 9 0 0 1 18 0zM11 5.500a1 1 0 0 1 2 0V7h-2zM2 18.500h20v2H2z"/>'];
