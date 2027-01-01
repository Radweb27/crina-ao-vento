import{MAPAS}from'./cenarios.js?v=270101113422';
import{PELAGEM}from'./cavalo.js?v=270101113422';
export const PEL=Object.keys(PELAGEM);
export const PESSOAS=[{n:'Lia',sk:'#d29a78',cb:'#3a1d10',ol:'#5d7f3a'},{n:'Dandara',sk:'#74442a',cb:'#0f0906'},{n:'Ruiva',sk:'#e0a585',cb:'#8f3410',ol:'#3f7d86'},{n:'Nara',sk:'#a8683f',cb:'#140c08'},{n:'Bento',h:1,sk:'#c98a62',cb:'#24140b',ol:'#6b4a26'},{n:'Kauê',h:1,sk:'#a96b43',cb:'#110b08',ba:1},{n:'Zumbi',h:1,sk:'#5b3522',cb:'#0a0706',ba:1},{n:'Otto',h:1,sk:'#d9a280',cb:'#8a5a26',ol:'#3f74a3',ba:.85}];
export const FARDAS=[['Vermelha','#a3122a','#f1e6cf'],['Azul','#174a94','#f2efe6'],['Verde','#1b6b42','#f3e4b8'],['Dourada','#d08f14','#241512'],['Roxa','#5b2a78','#f0d9f2'],['Preta','#1b1b20','#e2b13c'],['Rosa','#c93a77','#fff0f4'],['Branca','#e6e0d2','#a3122a']];
export const LOJA=[
 {id:'m1',t:'manta',n:'Manta azul real',p:120,c:['#1f5fa8','#f2b632']},{id:'m2',t:'manta',n:'Manta esmeralda',p:120,c:['#1f7a4d','#fff3d6']},{id:'m3',t:'manta',n:'Manta de campeão',p:300,c:['#e0a21c','#7a1022']},
 {id:'s1',t:'sela',n:'Sela preta',p:200,c:['#0b0a0b']},{id:'s2',t:'sela',n:'Sela caramelo',p:200,c:['#8a4a1c']},{id:'s3',t:'sela',n:'Sela vinho',p:320,c:['#5a0f1c']},
 {id:'e1',t:'equip',n:'Ferraduras de prata',d:'Corre um pouco mais',p:500},{id:'e2',t:'equip',n:'Colete reforçado',d:'Levanta mais rápido da queda',p:450},{id:'e3',t:'equip',n:'Bornal de maçãs',d:'Pega maçãs da raia do lado',p:400},{id:'e4',t:'pena',n:'Penacho de gala',d:'Enfeite para a cabeça do cavalo',p:350,c:['#c01f3a']}];
export const FASES=MAPAS.map(m=>m[1]),EM_OBRA=100-MAPAS.length;
export const VIDA_P=150,PASSAM=5,PONTOS=[10,7,5,3,2];
export const LIVRE=false,VER=(LIVRE||/[?&]ver\b/.test(location.search))&&!/[?&]trava\b/.test(location.search);
const base={melhor:{},vip:false,corridas:0,bonus:'',nbonus:0,nome:'',pel:0,pes:0,far:0,fase:1,macas:0,vidas:0,moedas:0,tem:[],usa:{},hist:[],podios:0,pts:{},aceite:'',cidade:'',uf:'',dia:'',seq:0,mis:[],tr:{},potro:0,lend:[],pres:{d:'',n:0},cdia:null,sem:null,amg:{},blq:[],vis:0,uid:''};
let P={...base};try{const v=JSON.parse(localStorage.getItem('crina-conta')||'null');if(v&&typeof v==='object')P={...base,...v};else{const n=localStorage.getItem('nome');if(n)P.sugere=n}}catch(e){}
for(const[k,v]of[['tr',{}],['pres',{d:'',n:0}],['amg',{}]])if(!P[k]||typeof P[k]!=='object'||Array.isArray(P[k]))P[k]=v;if(!Array.isArray(P.lend))P.lend=[];if(!Array.isArray(P.blq))P.blq=[];P.potro=Math.max(0,P.potro|0);P.pres.n=Math.max(0,P.pres.n|0);
export const conta=P;
export const salva=()=>{try{localStorage.setItem('crina-conta',JSON.stringify(P))}catch(e){}};
export const usa=id=>Object.values(P.usa).includes(id);
const it=id=>LOJA.find(l=>l.id===id);
export const codigo=()=>[P.pel,P.pes,P.far,...['manta','sela','pena'].map(t=>LOJA.indexOf(it(P.usa[t])))];
export const aparencia=a=>{const n=(i,m)=>{const v=Array.isArray(a)?a[i]:0;return Number.isInteger(v)&&v>=0&&v<m?v:0},l=i=>{const v=Array.isArray(a)?a[i]:-1;return Number.isInteger(v)?LOJA[v]:null};
  const q=PESSOAS[n(1,PESSOAS.length)],f=FARDAS[n(2,FARDAS.length)],m=l(3),s=l(4),e=l(5);return{p:PEL[n(0,PEL.length)],h:q.h,sk:q.sk,cb:q.cb,ol:q.ol,ba:q.ba,j:f[1],j2:f[2],m:m&&m.t==='manta'?m.c[0]:null,m2:m&&m.t==='manta'?m.c[1]:null,s:s&&s.t==='sela'?s.c[0]:null,pena:e&&e.t==='pena'?e.c[0]:null}};
export const NOMES='Areia,Trovão,Neblina,Relâmpago,Jatobá,Serena,Faísca,Cacique,Estrela,Mandacaru,Lua,Furacão,Canela,Ventania,Pintada,Corisco,Aurora,Barão,Jurema,Tupã,Sereno,Açucena,Rojão,Pérola,Xodó,Valente,Formosa,Guarani,Brasa,Sertão,Candeia,Zéfiro,Moreno,Cigana,Alvorada'.split(',');
