import*as T from './three.module.js?v=270102013121';import{aperto}from'./curva.js?v=270102013121';
const $=i=>document.getElementById(i);
export const ESTILO=['velocista','técnico','estrategista','cauteloso','imprevisível','especialista'];
const TRIO=[[1,12,21,28],[5,14,24,37],[22,34,47,50]];
const EV={
 larga:{p:5,c:0,i:2,t:['Vamos lá!','É agora!']},
 perf:{p:4,c:.4,i:2,k:1,f:.11,t:['Salto perfeito!','Que salto!','Voou bonito!']},
 bom:{p:1,c:.8,i:1,f:.04,t:['Bom salto!','Limpo!']},
 sens:{p:5,c:3,i:3,t:['Sensacional!','Espetacular!','Que talento!']},
 passa:{p:2,c:2.2,i:1,k:1,f:.05,t:['Ultrapassou!','Que ultrapassagem!','Ficou para trás!']},
 combo3:{p:6,c:2,i:2,t:['Combo triplo!','Três seguidos!']},
 combo5:{p:7,c:3,i:3,t:['Inacreditável!','Ninguém segura!']},
 pouco:{p:3,c:1.4,i:2,k:1,f:.09,t:['Por um triz!','Passou raspando!','Foi por pouco!']},
 volta:{p:5,c:1,i:2,t:['Você voltou!','De pé e na disputa!']},
 virada:{p:7,c:12,i:3,t:['Que virada!','Virada incrível!']},
 maxv:{p:2,c:16,i:1,t:['Velocidade máxima!']},
 lider:{p:7,c:9,i:3,t:['Você é líder!','Assumiu a ponta!']},
 dentro:{p:2,c:5,i:1,k:1,f:.07,t:['Curva por dentro!','Que curva!']},
 vacuo:{p:1,c:9,i:1,t:['Pegou o vácuo!']},
 feno:{p:1,c:1.5,i:1,t:['Fôlego!']},
 atalho:{p:7,c:2,i:3,k:2,f:.3,t:['Atalho perfeito!']},
 etapa:{p:6,c:0,i:2,t:['Nova etapa!']},
 final:{p:8,c:0,i:3,t:['Arrancada final!']},
 foto:{p:9,c:0,i:3,t:['Que chegada!']},
 vitoria:{p:10,c:0,i:3,t:['Vitória!']},recorde:{p:9,c:0,i:3,t:['Novo recorde!']}};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export function emocao(K){const{FX,NR,FIM,som,P,po,cena}=K,LX=FX[1]-FX[0],rnd=a=>(Math.random()-.5)*a,calmo=()=>!!(P.op&&P.op.mv);
  if(!P.gp||typeof P.gp!=='object')P.gp={};const R=P.gp;R.n=cl(+R.n||.25);R.j=R.j|0;R.v=R.v|0;R.t=+R.t||0;
  let g=null,ultTrio='';
  const ob=[];let gF=null,mF=null,mP=null,gFe=null;
  const pecas=()=>{if(gF)return;const tx=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
    gF=new T.PlaneGeometry(2.1,7.5,1,8);gF.rotateX(-Math.PI/2);
    const t=tx(128,256,(x,w,h)=>{x.fillStyle='rgba(255,176,32,.30)';x.fillRect(4,0,w-8,h);x.fillStyle='#ffe9a8';for(let i=0;i<4;i++){const y=i*64+8;x.beginPath();x.moveTo(64,y);x.lineTo(114,y+30);x.lineTo(114,y+48);x.lineTo(64,y+20);x.lineTo(14,y+48);x.lineTo(14,y+30);x.fill()}x.fillStyle='#ffb020';x.fillRect(0,0,6,h);x.fillRect(w-6,0,6,h)});
    mF=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
    mP=new T.MeshLambertMaterial({map:tx(512,128,(x,w,h)=>{x.fillStyle='#7a1022';x.fillRect(0,0,w,h);x.strokeStyle='#f2b632';x.lineWidth=10;x.strokeRect(6,6,w-12,h-12);x.fillStyle='#fff0c8';x.textAlign='center';x.textBaseline='middle';x.font='84px Titulo,Arial';x.fillText('ATALHO',w/2,h/2+6)})});
    gFe=K.feno()};
  const bota=(o,d,x,t)=>{o.position.set(x,o.position.y,-d);o.visible=false;cena.add(o);const q={o,d,x,t,ok:false};ob.push(q);return q};
  const tira=()=>{for(const q of ob)cena.remove(q.o);ob.length=0};
  const faixa=(d,l)=>{const m=new T.Mesh(gF,mF);m.position.y=.05;m.renderOrder=1;m.frustumCulled=false;return bota(m,d,FX[l],'faixa')};
  const feno=(d,l)=>{const o=gFe.clone();o.position.y=1.0;return bota(o,d,FX[l],'feno')};
  const portal=(d,l)=>{const G=new T.Group(),mt=new T.MeshLambertMaterial({color:'#f2b632'});for(const s of[-1,1]){const p=new T.Mesh(new T.BoxGeometry(.18,4,.18),mt);p.position.set(s*LX*.5,2,0);p.frustumCulled=false;G.add(p)}const b=new T.Mesh(new T.BoxGeometry(LX+.1,.72,.16),[mt,mt,mt,mt,mP,mt]);b.position.y=3.9;b.frustumCulled=false;G.add(b);return bota(G,d,FX[l],'portal')};
  const monta=()=>{tira();if(!g)return;pecas();const F=K.fila,ale=K.ale,v=vel0(g.e,.5),livre=(d,l,m=6)=>!F.some(f=>Math.abs(f.d-d)<m+f.fr&&f.o[l]);
    g.at=null;const gap=Math.max(24,v*1.34);for(let n=0;n<40&&!g.at;n++){const l=ale()*NR|0,a=300+ale()*520;let ok=true;
      for(const f of F)if(f.d>a-16&&f.d<a+gap*2+20&&(f.fr>2||f.o[0]&&f.o[0].fenda||f.o[l]&&(f.o[l].copia||f.o[l].mexe||f.o[l].larg>1.5)||f.o.some(q=>q&&q.mexe&&q.mexe.includes(FX[l]))))ok=false;if(!ok)continue;
      for(const f of F)if(f.d>a-16&&f.d<a+gap*2+20&&f.o[l]){cena.remove(f.o[l].g);f.o[l]=null}
      portal(a-15,l);for(let i=0;i<3;i++){const d=a+i*gap,o=Array(NR).fill(null);o[l]=K.faz1('vara',FX[l],d);F.push({d,o,fr:.3,at:1});faixa(d+gap*.52,l)}
      feno(a+gap*2+gap*.9,l);g.at={l,a,b:a+gap*2+6,n:0}}
    F.sort((a,b)=>a.d-b.d);
    const vagas=[];for(let i=0;i<F.length-1;i++){const q=F[i+1].d-F[i].d;if(q>21&&!(g.at&&F[i].d>g.at.a-30&&F[i].d<g.at.b+20))vagas.push(F[i].d+q*.5)}
    const tira1=()=>vagas.splice(ale()*vagas.length|0,1)[0];for(let i=0;i<5&&vagas.length;i++)feno(tira1(),ale()*NR|0);for(let i=0;i<4&&vagas.length;i++){const d=tira1(),l=ale()*NR|0;faixa(d,l)}
    ob.sort((a,b)=>a.d-b.d)};
  const vel0=(e,q)=>15+13*Math.pow(cl((e+q)/3),.62);
  const reta=h=>Math.abs(aperto(h.d))<.0018,fim=h=>g.e===2&&h.d>FIM-270;
  const vel=(h,al,dt)=>{al=vel0(g.e,h.d/FIM)*(h.eu?K.treino():1);const F=K.prox(h),ds=F?F.d-h.d:99;let m=h.eu?1:h.hab;
    if(!h.eu){const s=h.est;if(s===0)m*=reta(h)?1.014:.982;else if(s===1)m*=reta(h)?.993:1.02;else if(s===4){h.tI-=dt;if(h.tI<0){h.tI=4+Math.random()*5;h.mI=.968+Math.random()*.066}m*=h.mI}else if(s===5)m*=h.fav===g.e?1.028:.987}
    h.fol=cl(h.fol+dt*.030);const quer=h.eu?K.pede():h.fol>(h.corre?.04:fim(h)?.1:h.est===2?(g.e===2?.3:.85):h.est===0?.4:.5)&&(ds>h.v*.9||fim(h));
    if(h.eu){if(h.fol<=.005)h.seco=true;if(h.seco&&h.fol>.22)h.seco=false}
    h.corre=!!quer&&h.queda<0&&!(h.eu&&h.seco);if(h.corre){h.fol=cl(h.fol-dt*(fim(h)?.13:.205));m*=fim(h)?1.24:1.19;if(h.v<al*m)h.v+=4*dt}
    h.vac=Math.max(0,h.vac-dt);if(h.queda<0&&h.v>10)for(const o of K.todos)if(o!==h&&o.queda<0&&!o.fora){const q=o.d-h.d;if(q>2.8&&q<9.5&&Math.abs(o.x-h.x)<1.1){h.vac=.5;break}}
    if(h.vac>0){m*=1.035;h.fol=cl(h.fol+dt*.07);if(h.eu&&(g.tv+=dt)>1.1){g.tv=-6;ev('vacuo')}}else if(h.eu&&g.tv>0)g.tv=0;
    if(h.turbo>0){h.turbo-=dt;m*=1.13}if(h.emb>0){h.emb-=dt;m*=1.12}
    return al*m};
  const avanca=h=>{const k=aperto(h.d);return 1+cl(h.x*k*.85,-.05,.05)};
  const levanta=h=>{h.emb=3.2;h.fol=Math.max(h.fol,.75);if(h.eu){ev('volta');faz(h,14)}};
  const faz=(h,n,c=3)=>{if(calmo())n=n>>1;for(let i=0;i<n;i++)po(h.x+rnd(1.6),.3+Math.random()*1.5,-h.d+rnd(1.8),rnd(5),1.5+Math.random()*3.5,rnd(4)-h.v*.45,.03+Math.random()*.05,.8,c)};
  const cruza=(h,d0)=>{if(h.queda>=0||h.fim)return;const F=K.fila;
    while(h.iF<F.length&&F[h.iF].d<d0-.01)h.iF++;
    while(h.iF<F.length&&F[h.iF].d<=h.d){const f=F[h.iF++];if(f.on===false)continue;
      if(h.eu){if(f.at&&g.at&&Math.abs(h.x-FX[g.at.l])<1.2&&h.y>.2){if(++g.at.n===3){ev('atalho');h.turbo=2.2;faz(h,26)}}
        if(h.y>.3&&!h.usou&&f.o.some(o=>o&&Math.abs(h.x-o.x)<o.larg))ev('bom');if(h.y<.5)for(const o of f.o){if(!o||o.copia)continue;const q=Math.abs(h.x-o.x)-o.larg;if(q>0&&q<.72){ev('pouco');g.r.triz++;break}}}
      else if(h.y>.3&&Math.random()<h.mao){h.fol=cl(h.fol+.13);h.boost=1.05}}
    for(const q of ob){if(q.d<d0-3.9)continue;if(q.d>h.d+4)break;if(Math.abs(h.x-q.x)>1.15)continue;
      if(q.t==='faixa'){if(h.y<.35&&Math.abs(h.d-q.d)<3.7&&h.turbo<.5){h.turbo=1.25;if(h.eu){som.impulso();K.treme(16);faz(h,8)}}}
      else if(q.t==='feno'&&Math.abs(h.d-q.d)<1.5&&h.y<1.3&&h.fe!==q&&!(h.eu&&q.ok)){h.fe=q;h.fol=cl(h.fol+.34);if(h.eu){q.ok=true;som.feno();ev('feno');faz(h,8,1)}}}};
  const perfeito=h=>{h.boost=1.05;g.r.perf++;ev(h.combo>2&&Math.random()<.6?'sens':'perf');if(h.combo>2)conta(EV.perf);faz(h,18)};
  const conta=e=>{if(e.k){g.cb.n+=e.k;g.cb.t=6.5;g.r.combo=Math.max(g.r.combo,g.cb.n);const n=g.cb.n;if(n===3||n===4&&e.k>1)setTimeout(()=>g&&ev('combo3'),420);else if(n>=5&&n%5<e.k)setTimeout(()=>g&&ev('combo5'),420);pintaCombo()}if(e.f)K.eu.fol=cl(K.eu.fol+e.f+Math.min(.05,.006*g.cb.n))};
  const pintaCombo=()=>{const c=$('combo'),n=g?g.cb.n:0;c.hidden=n<2;if(n>1){c.querySelector('b').textContent='x'+n;c.classList.remove('bate');void c.offsetWidth;c.classList.add('bate')}};
  const perde=()=>{g.cb.n=0;pintaCombo();$('hype').className=''};
  const ev=id=>{if(!g||K.rep||K.est!=='corre')return;const e=EV[id],a=K.agora();if(a-(g.ult[id]||-99)<e.c)return;g.ult[id]=a;if(e.k||e.f)conta(e);if(id==='passa')g.r.ult++;
    if(e.i>1&&g.q.length)marca(e.p+e.i);if(g.fala&&a<g.fala.ate&&e.p<g.fala.p)return;
    g.fala={p:e.p,ate:a+(e.i>2?1.1:.75)};const u=g.vez[id]=((g.vez[id]===undefined?Math.random()*9|0:g.vez[id])+1)%e.t.length,h=$('hype');h.textContent=e.t[u];som.fala(e.t[u],e.p);h.className='';void h.offsetWidth;h.className='vai i'+e.i;
    if(e.i>2){som.torcida(.9);K.sacode(.16)}else if(e.i>1)som.torcida(.4)};
  const marca=n=>{const p=n+g.cb.n*.5;if(p>=g.best.p)g.best={p,i:g.q.length,e:g.e}};
  const grava=dt=>{if((g.tg-=dt)>0)return;g.tg=.066;g.q.push({e:g.e,t:K.tempo,h:K.todos.map(h=>[h.d,h.x,h.y,h.v,h.queda,h.ar,h.incl,h.abismo?1:0])})};
  const S={EV,
    get on(){return!!g},get g(){return g},get fator(){return g?g.ts:1},df:()=>[.10,.34,.55][g.e]+.18*R.n,
    novo(){const t=TRIO.map(l=>l[Math.random()*l.length|0]);if(t.join()===ultTrio)t[1]=TRIO[1][(TRIO[1].indexOf(t[1])+1)%4];ultTrio=t.join();g={e:0,et:t,ts:1,ult:{},vez:{},cb:{n:0,t:0},q:[],tg:0,best:{p:0,i:0,e:0},r:{perf:0,ult:0,triz:0,combo:0},hp:[],tv:0,tc:0,at:null,rec:false};return t[0]},
    fecha(){g=null;tira();for(const i of['hype','combo','duelo'])$(i)&&($(i).hidden=i!=='hype',$(i).className='');document.documentElement.classList.remove('gp','turbo');$('vento').style.opacity=0},
    larga(){const l=K.todos.filter(h=>!h.eu),o=l.map((_,i)=>i).sort(()=>Math.random()-.5);K.todos.forEach(h=>{h.fol=h.eu?.6:.35+Math.random()*.4;h.vac=h.turbo=h.emb=0;h.iF=0;h.corre=h.seco=false});
      l.forEach((h,i)=>{const k=o[i]/13;h.est=i%6;h.hab=.962+.045*R.n+(.05+.01*R.n)*Math.pow(k,1.1);h.mao=cl([.40,.72,.55,.58,.45,.55][h.est]*(.75+.5*k),0,.9);h.erro=[.10,.05,.08,.03,.12,.07][h.est]*(1.3-.6*k);h.fav=i%3;h.tI=0;h.mI=1});
      document.documentElement.classList.add('gp');$('combo').hidden=$('duelo').hidden=true;$('fol').style.setProperty('--f',.6)},
    alvo:d=>vel0(g.e,d/FIM),monta,vel,avanca,cruza,levanta,perfeito,perde,ev,
    calado(v){K.rep=v},
    levantaJa(h){if(h.queda<1.5&&!h.abismo&&h.vidas>0){h.queda+=.13;som.estalo()}},
    passo(dt){if(!g)return;const eu=K.eu,a=K.agora();
      for(const q of ob){const e=q.d-eu.d;q.o.visible=e>-9&&e<(K.leve?95:150)&&!q.ok;if(q.t==='feno'){q.o.rotation.y=a*2;q.o.position.y=1+Math.sin(a*3+q.d)*.1}}
      if(mF)mF.opacity=.75+.25*Math.sin(a*9);
      if(K.est!=='corre'||K.rep){g.ts=1;return}
      if(!eu.fim&&!eu.fora)grava(dt);
      if(g.e<2&&eu.d>=FIM-4&&eu.queda<0&&!g.tr){g.tr=.0001;$('tunel').classList.add('fecha')}
      if(g.tr){g.tr+=dt;if(g.tr>.24&&!g.fez){g.fez=true;K.troca(++g.e)}if(g.tr>.42){g.tr=0;g.fez=false;$('tunel').classList.remove('fecha');ev('etapa')}}
      if(g.cb.n&&(g.cb.t-=dt)<0){g.cb.n=0;pintaCombo()}
      if(!eu.fim&&!eu.fora&&K.tempo>2.5){const p=K.pos(eu);if(g.p!==undefined&&p<g.p&&eu.queda<0){if(p===1)ev('lider');else ev('passa')}g.p=p;g.hp.push([K.tempo,p]);while(g.hp[0][0]<K.tempo-14)g.hp.shift();if(Math.max(...g.hp.map(x=>x[1]))-p>=5)ev('virada'),g.hp=[[K.tempo,p]];
        if(eu.v>28.5)ev('maxv')}
      const k=aperto(eu.d);if(Math.abs(k)>.003&&eu.x*k>0&&Math.abs(eu.x)>2.2&&eu.queda<0){if((g.tc+=dt)>1.5){g.tc=-3;ev('dentro')}}else g.tc=Math.min(0,g.tc+dt);
      let ts=1;if(g.e===2&&!calmo()){const d=eu.fim?0:FIM-eu.d;if(d<20&&(!eu.fim||K.tempo-eu.fim<.35)&&K.todos.some(h=>h!==eu&&!h.fora&&Math.abs(h.d-eu.d)<2.8&&(!h.fim||K.tempo-h.fim<.5)))ts=.36}g.ts+=(ts-g.ts)*Math.min(1,dt*14);
      const f=$('fol');f.style.setProperty('--f',eu.fol.toFixed(3));f.classList.toggle('vazio',!!eu.seco);const tb=eu.turbo>0||eu.emb>0||eu.boost>0;if(tb!==g.tb){g.tb=tb;document.documentElement.classList.toggle('turbo',tb)}
      $('vento').style.opacity=calmo()?0:cl((eu.v-21)/12+(tb?.25:0),0,.85);
      if((g.td=(g.td||0)-dt)<0){g.td=.2;let r=null;for(const h of K.todos)if(h!==eu&&!h.fora&&!h.fim&&h.d>eu.d&&(!r||h.d<r.d))r=h;const q=$('duelo'),m=r?Math.round(r.d-eu.d):0;q.hidden=!r||m>45||!!eu.fim||K.tempo<3;if(!q.hidden){q.children[0].textContent=r.nome;q.children[1].textContent=ESTILO[r.est];q.children[2].textContent=m+' m';q.style.setProperty('--c',K.cor(r))}}
      const perto=K.todos.some(h=>h!==eu&&!h.fora&&Math.abs(h.d-eu.d)<5)?1:0;g.in=(g.in||0)+((eu.fim?0:fim(eu)?3:g.e+.3+perto*.9)-(g.in||0))*Math.min(1,dt*.8);som.camada(eu.fim?0:g.in);som.nivel.v=cl(g.in/3)},
    acaba(l,t){R.j++;if(l===1)R.v++;const rec=!R.t||t<R.t;if(rec){R.t=t;g.rec=R.j>1}R.n=cl(R.n+(l===1?.14:l<=3?.07:l<=6?0:-.09));return rec},
    r:R,tira};
  return S}
