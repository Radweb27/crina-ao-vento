import{PELAGEM}from'./cavalo.js?v=261231071708';
export const PEL=Object.keys(PELAGEM);
export const PESSOAS=[{n:'Lia'},{n:'Dandara',sk:'#6b3d25',cb:'#0c0806'},{n:'Ruiva',sk:'#d99a78',cb:'#8f2f0c'},{n:'Nara',sk:'#a8683f',cb:'#100a08'},{n:'Bento',h:1},{n:'Kauê',h:1,sk:'#9a5c36',cb:'#0d0907'},{n:'Zumbi',h:1,sk:'#4f2c1a',cb:'#080605'},{n:'Otto',h:1,sk:'#dba386',cb:'#a5702c'}];
export const FARDAS=[['Vermelha','#a3122a','#f1e6cf'],['Azul','#174a94','#f2efe6'],['Verde','#1b6b42','#f3e4b8'],['Dourada','#d08f14','#241512'],['Roxa','#5b2a78','#f0d9f2'],['Preta','#1b1b20','#e2b13c'],['Rosa','#c93a77','#fff0f4'],['Branca','#e6e0d2','#a3122a']];
export const LOJA=[
 {id:'m1',t:'manta',n:'Manta azul real',p:120,c:['#1f5fa8','#f2b632']},{id:'m2',t:'manta',n:'Manta esmeralda',p:120,c:['#1f7a4d','#fff3d6']},{id:'m3',t:'manta',n:'Manta de campeão',p:300,c:['#e0a21c','#7a1022']},
 {id:'s1',t:'sela',n:'Sela preta',p:200,c:['#0b0a0b']},{id:'s2',t:'sela',n:'Sela caramelo',p:200,c:['#8a4a1c']},{id:'s3',t:'sela',n:'Sela vinho',p:320,c:['#5a0f1c']},
 {id:'e1',t:'equip',n:'Ferraduras de prata',d:'Corre um pouco mais',p:500},{id:'e2',t:'equip',n:'Colete reforçado',d:'Levanta mais rápido da queda',p:450},{id:'e3',t:'equip',n:'Bornal de maçãs',d:'Pega maçãs da raia do lado',p:400},{id:'e4',t:'pena',n:'Penacho de gala',d:'Enfeite para a cabeça do cavalo',p:350,c:['#c01f3a']}];
export const FASES=["Largada no Haras", "Túnel Pisca-Pisca", "Praia dos Caranguejos", "Avenida dos Prédios", "Penhascos da Serra", "Noite de Ventania", "Coqueiral", "Mata dos Galhos", "Nado até a Ilha", "Labirinto Verde", "Corredor da Escola", "Campos Dourados", "Túnel da Contramão", "Baía das Orcas", "Centro Velho", "Pico do Vento", "Chuva de Raios", "Chuva de Cocos", "Trilha dos Cajueiros", "Troncos ao Mar", "Jardim Secreto", "Hora do Recreio", "Fazenda do Entardecer", "Rota dos Caminhões", "Costa das Jangadas", "Rua dos Arranha-Céus", "Salto do Gavião", "Olho do Furacão", "Sombra das Palmeiras", "Troncos Caídos", "Travessia das Orcas", "Mil Caminhos", "Cadeiras Voadoras", "Rodeio do Interior", "Apagão na Serra", "Areia Quente", "Quarteirão Perdido", "Garganta do Eco", "Céu Partido", "Vento no Coqueiral", "Coração da Mata", "Ilha Distante", "Labirinto do Rei", "Último Sinal", "Grande Prêmio do Haras", "Túnel Sem Fim", "Ressaca do Mar", "A Metrópole", "Pico da Crina", "Fúria do Tempo"],EM_OBRA=50;
export const VIDA_P=150;
export const LIVRE=true,VER=(LIVRE||/[?&]ver\b/.test(location.search))&&!/[?&]trava\b/.test(location.search);
const base={melhor:{},vip:false,corridas:0,bonus:'',nbonus:0,nome:'',pel:0,pes:0,far:0,fase:1,macas:0,vidas:0,moedas:0,tem:[],usa:{},hist:[],podios:0};
let P={...base};try{const v=JSON.parse(localStorage.getItem('crina-conta')||'null');if(v&&typeof v==='object')P={...base,...v};else{const n=localStorage.getItem('nome');if(n)P.sugere=n}}catch(e){}
export const conta=P;
export const salva=()=>{try{localStorage.setItem('crina-conta',JSON.stringify(P))}catch(e){}};
export const usa=id=>Object.values(P.usa).includes(id);
const it=id=>LOJA.find(l=>l.id===id);
export const codigo=()=>[P.pel,P.pes,P.far,...['manta','sela','pena'].map(t=>LOJA.indexOf(it(P.usa[t])))];
export const aparencia=a=>{const n=(i,m)=>{const v=Array.isArray(a)?a[i]:0;return Number.isInteger(v)&&v>=0&&v<m?v:0},l=i=>{const v=Array.isArray(a)?a[i]:-1;return Number.isInteger(v)?LOJA[v]:null};
  const q=PESSOAS[n(1,PESSOAS.length)],f=FARDAS[n(2,FARDAS.length)],m=l(3),s=l(4),e=l(5);return{p:PEL[n(0,PEL.length)],h:q.h,sk:q.sk,cb:q.cb,j:f[1],j2:f[2],m:m&&m.t==='manta'?m.c[0]:null,m2:m&&m.t==='manta'?m.c[1]:null,s:s&&s.t==='sela'?s.c[0]:null,pena:e&&e.t==='pena'?e.c[0]:null}};
export const NOMES='Areia,Trovão,Neblina,Relâmpago,Jatobá,Serena,Faísca,Cacique,Estrela,Mandacaru,Lua,Furacão,Canela,Ventania,Pintada,Corisco,Aurora,Barão,Jurema,Tupã,Sereno,Açucena,Rojão,Pérola,Xodó,Valente,Formosa,Guarani,Brasa,Sertão,Candeia,Zéfiro,Moreno,Cigana,Alvorada'.split(',');
