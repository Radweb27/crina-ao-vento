import{MAPAS}from'./cenarios.js?v=270101182206';
import{PELAGEM}from'./cavalo.js?v=270101182206';
export const PEL=Object.keys(PELAGEM);
export const PESSOAS=[{n:'Lia',sk:'#cf946c',cb:'#3a1d10',ol:'#6b4423',sd:1},{n:'Dandara',sk:'#74442a',cb:'#0f0906',ol:'#3a2210',cs:1},{n:'Ruiva',sk:'#e0a585',cb:'#8f3410',ol:'#3f7d86',cs:2,sd:1},{n:'Nara',sk:'#a8683f',cb:'#140c08',ol:'#3a2210',cs:1},{n:'Bento',h:1,sk:'#c98a62',cb:'#24140b',ol:'#6b4a26'},{n:'Kauê',h:1,sk:'#a96b43',cb:'#110b08',ba:1},{n:'Zumbi',h:1,sk:'#5b3522',cb:'#0a0706',ba:1},{n:'Otto',h:1,sk:'#d9a280',cb:'#8a5a26',ol:'#3f74a3',ba:.85},
 {n:'Isadora',sk:'#c2855c',cb:'#1c0f09',ol:'#4a2c14'},{n:'Valentina',sk:'#e2b08c',cb:'#b98a45',ol:'#4f7f9c',cs:1},{n:'Ayla',sk:'#5f3722',cb:'#0b0705',ol:'#2e1a0c'},{n:'Cora',sk:'#dba481',cb:'#6b2a12',ol:'#4f7a3c',cs:1,sd:.8},{n:'Rafael',h:1,sk:'#d09a74',cb:'#2a170d',ol:'#3f6a86'},{n:'Lucas',h:1,sk:'#dba885',cb:'#6a4222',ol:'#4a6b34'},{n:'Arthur',h:1,sk:'#8a5433',cb:'#120b07',ol:'#3a2210'},{n:'Breno',h:1,sk:'#c48a64',cb:'#1a0f08',ol:'#4a2c14',ba:.95}];
export const CHAPEUS=['Boné','Capacete','Chapéu'];
export const CABELOS=['Trança','Cabelo solto','Rabo de cavalo'];
export const FARDAS=[['Vermelha','#a3122a','#f1e6cf'],['Azul','#174a94','#f2efe6'],['Verde','#1b6b42','#f3e4b8'],['Dourada','#d08f14','#241512'],['Roxa','#5b2a78','#f0d9f2'],['Preta','#1b1b20','#e2b13c'],['Rosa','#c93a77','#fff0f4'],['Branca','#e6e0d2','#a3122a'],['Vinho','#5a0f1e','#e0b24a'],['Laranja','#d2561a','#fff0dc'],['Turquesa','#137f86','#f2efe6'],['Grafite','#3b3f46','#d8402c']];
export const LOJA=[
 {id:'m1',t:'manta',n:'Manta azul real',p:120,c:['#1f5fa8','#f2b632']},{id:'m2',t:'manta',n:'Manta esmeralda',p:120,c:['#1f7a4d','#fff3d6']},{id:'m3',t:'manta',n:'Manta de campeão',p:300,c:['#e0a21c','#7a1022']},
 {id:'s1',t:'sela',n:'Sela preta',p:200,c:['#0b0a0b']},{id:'s2',t:'sela',n:'Sela caramelo',p:200,c:['#8a4a1c']},{id:'s3',t:'sela',n:'Sela vinho',p:320,c:['#5a0f1c']},
 {id:'e1',t:'equip',n:'Ferraduras de prata',d:'Corre um pouco mais',p:500},{id:'e2',t:'equip',n:'Colete reforçado',d:'Levanta mais rápido da queda',p:450},{id:'e3',t:'equip',n:'Bornal de maçãs',d:'Pega maçãs da raia do lado',p:400},{id:'e4',t:'pena',n:'Penacho de gala',d:'Enfeite para a cabeça do cavalo',p:350,c:['#c01f3a']},
 {id:'m4',t:'manta',n:'Manta real bordada',p:450,c:['#12306e','#d9a437'],or:1},{id:'m5',t:'manta',n:'Manta imperial',p:520,c:['#5a0d1e','#e0b24a'],or:1},{id:'s4',t:'sela',n:'Sela conhaque',p:260,c:['#a85a24']},
 {id:'a1',t:'arreio',n:'Arreio vermelho',p:150,c:['#a3141f']},{id:'a2',t:'arreio',n:'Arreio preto',p:150,c:['#141114']},{id:'a3',t:'arreio',n:'Arreio azul',p:180,c:['#17458f']},{id:'a4',t:'arreio',n:'Arreio dourado',p:380,c:['#c08a22']},{id:'a5',t:'arreio',n:'Arreio branco',p:220,c:['#ded8ca']}];
export const FASES=MAPAS.map(m=>m[1]),EM_OBRA=100-MAPAS.length;
export const VIDA_P=150,PASSAM=5,PONTOS=[10,7,5,3,2];
export const LIVRE=false,VER=(LIVRE||/[?&]ver\b/.test(location.search))&&!/[?&]trava\b/.test(location.search);
const base={melhor:{},vip:false,corridas:0,bonus:'',nbonus:0,nome:'',pel:0,pes:0,far:0,fase:1,macas:0,vidas:0,moedas:0,cofre:0,tem:[],usa:{},hist:[],podios:0,pts:{},aceite:'',cidade:'',uf:'',dia:'',seq:0,mis:[],tr:{},potro:0,lend:[],pres:{d:'',n:0},cdia:null,sem:null,amg:{},ami:[],chv:null,tj:{},blq:[],vis:0,uid:'',cha:0,cab:-1,op:{},resp:null,cidq:0,vit:0};
let P={...base};try{const v=JSON.parse(localStorage.getItem('teste-conta')||'null');if(v&&typeof v==='object')P={...base,...v};else{const n=localStorage.getItem('nome');if(n)P.sugere=n}}catch(e){}
for(const[k,v]of[['tr',{}],['pres',{d:'',n:0}],['amg',{}],['op',{}]])if(!P[k]||typeof P[k]!=='object'||Array.isArray(P[k]))P[k]=v;if(!Array.isArray(P.lend))P.lend=[];if(!Array.isArray(P.blq))P.blq=[];if(![0,1,2].includes(P.cha))P.cha=0;P.potro=Math.max(0,P.potro|0);P.moedas=Math.max(0,Math.floor(+P.moedas)||0);P.cofre=Math.max(0,P.cofre|0)%150;P.pres.n=Math.max(0,P.pres.n|0);
if(!P.resp||typeof P.resp!=='object'||typeof P.resp.h!=='string'||typeof P.resp.s!=='string')P.resp=null;
if(!P.vit)P.vit=P.hist.filter(h=>h.l===1).length;
if(!P.rz){P.rz=1;if(P.fase>=52)P.fase=1}   // quem ja tinha aberto o teste na 52 volta uma vez para a fase 1
if(!P.rz){P.rz=1;if(P.fase>=52)P.fase=1}   // quem ja tinha aberto o teste na 52 volta uma vez para a fase 1
export const conta=P;
if(P.op.mv===undefined)P.op.mv=matchMedia('(prefers-reduced-motion:reduce)').matches?1:0;
export const conforto=()=>{const c=document.documentElement.classList;c.toggle('calmo',!!P.op.mv);c.toggle('grande',!!P.op.bg);c.toggle('canhoto',!!P.op.cn)};conforto();
export const amigosOk=()=>!P.resp||P.resp.on!==0;
const diaL=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const tempoHoje=()=>{if(!P.tj||typeof P.tj!=='object'||Array.isArray(P.tj))P.tj={};const k=Object.keys(P.tj).sort();while(k.length>7)delete P.tj[k.shift()];return Math.max(0,P.tj[diaL()]|0)};
export const somaTempo=s=>{P.tj[diaL()]=tempoHoje()+s;salva()};
export const limiteDia=()=>P.resp&&[30,60,90,120].includes(P.resp.lim)?P.resp.lim:0;
export const faltaTempo=()=>limiteDia()?Math.max(0,limiteDia()*60-tempoHoje()):Infinity;
export const emHoras=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'');
export const apagaAparelho=()=>{for(const k of['teste-conta','teste-lingua','teste-nitidez','teste-graf','teste-visita','teste-sessao','teste-volta','nome'])try{localStorage.removeItem(k)}catch(e){}};
export const salva=()=>{try{localStorage.setItem('teste-conta',JSON.stringify(P))}catch(e){}};
export const usa=id=>Object.values(P.usa).includes(id);
const it=id=>LOJA.find(l=>l.id===id);
export const codigo=()=>[P.pel,P.pes,P.far,...['manta','sela','pena'].map(t=>LOJA.indexOf(it(P.usa[t]))),P.cha,LOJA.indexOf(it(P.usa.arreio)),P.cab];
export const aparencia=a=>{const n=(i,m)=>{const v=Array.isArray(a)?a[i]:0;return Number.isInteger(v)&&v>=0&&v<m?v:0},l=i=>{const v=Array.isArray(a)?a[i]:-1;return Number.isInteger(v)?LOJA[v]:null};
  const q=PESSOAS[n(1,PESSOAS.length)],f=FARDAS[n(2,FARDAS.length)],m=l(3),s=l(4),e=l(5),r=l(7);return{ch:[1,0,2][n(6,3)],cs:Array.isArray(a)&&a[8]>=0&&a[8]<3&&Number.isInteger(a[8])?a[8]:q.cs,sd:q.sd,or:m&&m.or,ar:r&&r.t==='arreio'?r.c[0]:null,p:PEL[n(0,PEL.length)],h:q.h,sk:q.sk,cb:q.cb,ol:q.ol,ba:q.ba,j:f[1],j2:f[2],m:m&&m.t==='manta'?m.c[0]:null,m2:m&&m.t==='manta'?m.c[1]:null,s:s&&s.t==='sela'?s.c[0]:null,pena:e&&e.t==='pena'?e.c[0]:null}};
export const NOMES='Areia,Trovão,Neblina,Relâmpago,Jatobá,Serena,Faísca,Cacique,Estrela,Mandacaru,Lua,Furacão,Canela,Ventania,Pintada,Corisco,Aurora,Barão,Jurema,Tupã,Sereno,Açucena,Rojão,Pérola,Xodó,Valente,Formosa,Guarani,Brasa,Sertão,Candeia,Zéfiro,Moreno,Cigana,Alvorada'.split(',');
