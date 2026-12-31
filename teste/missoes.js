import{conta as P,salva}from'./perfil.js?v=261231204334';
export const NOMEFEIO=/.*(?:p[o0]rr|c[a4]r[a4]lh|b[uo]cet|p[iy]r[o0]c|f[o0]d[aei]|f[u]d[e]|p[u]t[ao4]|v[i]ad[oi]|cuz|\bcu\b|merd|arromb|x[o]x[o]t|r[o]la\b|estupr|nazi|hitler|macac|\d{5,}|@|https?:|www\.|\.com).*/i;
const TIPOS={macas:['Pegue {n} maçãs',[40,60,80],'maca'],perf:['Faça {n} saltos perfeitos',[4,6,8],'cav'],passa:['Ultrapasse {n} cavalos',[15,25,35],'cav'],corre:['Termine {n} corridas',[2,3,4],'mapa'],limpa:['Termine sem cair nenhuma vez',[1],'coracao'],podio:['Suba ao pódio',[1],'taca'],junto:['Corra junto com outra pessoa',[1],'pesq']};
export const PREMIO=20;
const dia=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export const hoje=()=>{const h=dia();if(P.dia!==h||!Array.isArray(P.mis)||P.mis.length!==3||P.mis.some(m=>!m||!TIPOS[m.k]||!(m.n>0))){const o=new Date();o.setDate(o.getDate()-1);P.seq=P.dia===dia(o)?(P.seq||0)+1:1;P.dia=h;let s=[...h].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const k=Object.keys(TIPOS);P.mis=[];while(P.mis.length<3){s=(s*1103515245+12345)>>>0;const q=k.splice((s>>>8)%k.length,1)[0],n=TIPOS[q][1];P.mis.push({k:q,n:n[(s>>>16)%n.length],v:0})}salva()}return P.mis};
export const frase=m=>TIPOS[m.k][0].replace('{n}',m.n),figura=m=>TIPOS[m.k][2];
let avisa=()=>{};export const aoCumprir=f=>avisa=f;
export const soma=(k,n)=>{for(const m of hoje())if(m.k===k&&m.v<m.n){m.v=Math.min(m.n,m.v+n);if(m.v>=m.n){P.macas+=PREMIO;const tudo=P.mis.every(x=>x.v>=x.n);if(tudo)P.vidas++;if(P.macas>=100){P.macas-=100;P.vidas++}salva();avisa(m,tudo)}}};
