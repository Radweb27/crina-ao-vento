export const locutor=({som,FIM,raias})=>{
  let H=new Map(),t=0,cont=0,ultF=0,lid=null,lidT=0,par=0,fim2=0,pior=0,usou={},fases={};
  const pc=h=>!h.eu&&!h.id,N=(h,k,sem)=>pc(h)?['@'+h.nome,k]:[sem],vivo=h=>!h.fora&&!h.fim;
  const zera=()=>{H=new Map();t=cont=ultF=lidT=par=fim2=pior=0;lid=null;usou={};fases={}};
  const diz=(k,f,p=2,pausa=16)=>{if(usou[k]>t-pausa||!som.calado())return false;if(!som.fala(f,p))return false;usou[k]=ultF=t;return true};
  const passo=(dt,l,eu,reta)=>{t+=dt;cont+=dt;if(cont<.25)return;cont=0;
    l.forEach((h,i)=>{let a=H.get(h);if(!a)H.set(h,a=[]);a.push({d:h.d,i,t});while(a.length>21)a.shift()});
    if(l[0]&&l[0].fim)return;const c=l.filter(vivo),A=c[0],B=c[1],C=c[2],minha=l.indexOf(eu);if(!A||!B||eu.fora)return;if(t>4)pior=Math.max(pior,minha);
    if(!fases.l&&t>1.1){fases.l=1;som.fala(['largou1','largou2','largou3'][Math.random()*3|0],6);ultF=t;return}
    if(!fases.b&&t>4.2){fases.b=1;if(minha<3&&som.fala('bela',5)){ultF=t;return}}
    if(A!==lid){lid=A;lidT=t;return}
    const falta=FIM-A.d,ga=A.d-B.d,gc=C?A.d-C.d:99;par=ga<1.3?par+.25:0;const vago=t-ultF;
    if(reta&&falta<80&&falta>18&&!fases.f&&ga<3.5){if(diz('fio',gc<5&&Math.random()<.5?'pouco':'fio',8)){fases.f=1;return}}
    if(reta&&falta<175&&falta>=80&&!fases.d&&vago>1.4){const k=ga<4&&gc>11?'dois':ga<2.2?'briga':gc<9?'quem':ga>14?0:'pouco';if(k){if(diz(k,k,7)){fases.d=1;return}}else if(diz('abre',N(A,'abre','corrida'),7)){fases.d=1;return}}
    if(t<6||vago<4.6)return;const ant=h=>{const a=H.get(h);return a&&a[0]};
    if(!fases.u&&pior>=9&&minha<=1){if(diz('fundo','fundo',6)){fases.u=1;return}}
    if(A!==eu&&lidT>t-3&&lidT<t-.7&&lidT>5&&ant(A)&&ant(A).i>0&&diz('ponta',Math.random()<.3||!pc(A)?'novo':['@'+A.nome,'ponta'],3,9))return;
    if(par>1.2&&diz('nariz','nariz',3,20))return;
    for(const h of c.slice(1,7)){if(h===eu)continue;const a=ant(h);if(!a||h.queda>=0)continue;const i=l.indexOf(h);if(a.i-i>=3){const fora=Math.abs(h.f-(raias-1)/2)>=(raias-1)/2-.1;if(diz('vem',fora&&Math.random()<.4?'fora':pc(h)?Math.random()<.55?['vem','@'+h.nome]:['@'+h.nome,'rapido']:'desafia',2,11))return}}
    const a=ant(A);for(const h of c.slice(1,4)){const b=ant(h);if(h===eu||!a||!b||h.queda>=0||A.queda>=0)continue;const antes=a.d-b.d,hoje=A.d-h.d;if(antes-hoje>5&&hoje<15&&hoje>1.5&&diz('perto',N(h,'perto','rapido'),2,14))return}
    const b=ant(B);if(a&&b&&A!==eu&&A.queda<0&&B.queda<0&&ga>11&&ga-(a.d-b.d)>4&&diz('abre',N(A,'abre','ritmo'),2,18))return;
    const q=c[4];if(q&&A.d>FIM*.45&&A.d-q.d<14&&diz('todos',Math.random()<.5?'todos':'aberta',2,26))return;
    if(vago>9&&A.v>19&&diz('vento',['vento','ritmo'][Math.random()*2|0],1,24))return};
  const cruzou=(h,l,rank)=>{if(h===rank[0]&&!h.eu){const s=l[1];if(!fim2&&s&&!s.fora&&h.d-s.d<1.3){fim2=1;som.fala(N(h,'focinho','foto'),9)}return}
    if(!h.eu)return;const i=l.indexOf(h),d=l[i+1],f=l[i-1],gd=d&&!d.fora?h.d-d.d:99,gf=f&&f.fim?h.fim-f.fim:99;setTimeout(()=>som.fala(i===0&&gd>22?'domina':gd<1.3||gf<.07?'foto':i<3&&Math.random()<.4?'sensa':'Que chegada!',9),320)};
  const fecha=i=>som.fala(i===0?'Vitória!':i<3?'No pódio!':'vence',9);
  return{zera,passo,cruzou,fecha}};
