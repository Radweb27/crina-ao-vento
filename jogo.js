import * as T from './three.module.js?v=261231000907';
import{carrega,Cavalo,vento as uVento}from'./cavalo.js?v=261231000907';
import{mundo,obstaculo,BAIXOS,ALTOS,FIM,uT,uC,semente,ale}from'./mundo.js?v=261231000907';
import*as som from'./som.js?v=261231000907';
import{entra,texto as motivo,ABERTA,limpaCodigo}from'./sala.js?v=261231000907';
const $=i=>document.getElementById(i),leve=matchMedia('(pointer:coarse)').matches,LX=3.1,FX=[-LX,0,LX];
export async function comeca(modelo){
  carrega(modelo);
  const r=new T.WebGLRenderer({canvas:$('tela'),antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
  let dpr=Math.min(devicePixelRatio,leve?1.6:2);
  const cena=new T.Scene();cena.fog=new T.Fog('#d9b88e',70,340);
  const dir=new T.Vector3(-.62,.44,-.50).normalize();
  cena.add(new T.HemisphereLight('#bcd4f2','#8a6a42',1.25));
  const sol=new T.DirectionalLight('#ffd9a6',3.5);sol.castShadow=true;sol.shadow.mapSize.setScalar(leve?1024:2048);Object.assign(sol.shadow.camera,{left:-20,right:20,top:22,bottom:-16,near:1,far:120});sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;cena.add(sol,sol.target);
  const cheia=new T.DirectionalLight('#ffe2c4',.95);cena.add(cheia,cheia.target); // luz de frente, tira o cavalo da contraluz
  const mostra=mundo(cena,dir,leve);
  const cam=new T.PerspectiveCamera(50,1,.1,1500);
  const tam=()=>{r.setPixelRatio(dpr);r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',tam);tam();
  const NP=leve?260:520,pp=new T.InstancedBufferGeometry();pp.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));pp.setIndex([0,1,2,0,2,3]);const pa=new T.InstancedBufferAttribute(new Float32Array(NP*4),4),pb=new T.InstancedBufferAttribute(new Float32Array(NP*2),2);pp.setAttribute('a',pa);pp.setAttribute('b',pb);pp.instanceCount=NP;
  const pm=new T.Mesh(pp,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'attribute vec4 a;attribute vec2 b;varying vec2 q;varying vec2 k;void main(){q=position.xy;k=b;vec4 p=viewMatrix*vec4(a.xyz,1.);p.xy+=position.xy*a.w;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec2 q;varying vec2 k;void main(){float d=length(q);float a=k.y>.5?step(d,.8)*step(.01,k.x):smoothstep(1.,.1,d)*k.x*.30;if(a<.004)discard;gl_FragColor=vec4(k.y>.5?vec3(.13,.07,.035):vec3(.66,.47,.30),a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));pm.frustumCulled=false;pm.renderOrder=5;cena.add(pm);
  const gr=Array.from({length:NP},()=>({v:0}));let ip=0;
  const po=(x,y,z,vx,vy,vz,s,v,t)=>{Object.assign(gr[ip=(ip+1)%NP],{x,y,z,vx,vy,vz,s,v,v0:v,t})};
  const poeira=dt=>{gr.forEach((g,i)=>{if(g.v>0){g.v-=dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;if(g.t){g.vy-=12*dt;if(g.y<.03)g.v=0}else{g.s+=dt*1.0;g.vx*=1-dt*2;g.vz*=1-dt*2;g.vy*=1-dt*2}}pa.setXYZW(i,g.x||0,g.y||0,g.z||0,g.s||0);pb.setXY(i,g.v>0?g.v/g.v0:0,g.t?1:0)});pa.needsUpdate=pb.needsUpdate=true};
  const rnd=a=>(Math.random()-.5)*a;
  const defs=[['castanho','#a3122a','#f1e6cf','Você'],['palomino','#1f4a7a','#f2efe6','Areia'],['preto','#d69a22','#1d1a1a','Trovão'],['tordilho','#2f6a48','#f0e7d2','Neblina']];
  const todos=defs.map(([p,a,b,n],i)=>{const h=new Cavalo(p,a,b);cena.add(h.g);return Object.assign(h,{nome:n,eu:!i,id:null})});let eu=todos[0];
  if(leve)todos.slice(1).forEach(h=>{h.malha.resto.castShadow=h.malha.pelo.castShadow=false});
  const mod={};let fila=[];const alvo=d=>13+14.5*Math.pow(Math.min(1,Math.max(0,d/FIM)),.75);
  const pista=s=>{fila.forEach(f=>f.o.forEach(q=>q&&cena.remove(q.g)));fila=[];semente(s);let d=62,livre=1;
    while(d<FIM-45){const o=[null,null,null],pr=d/FIM,q=ale();let n=q<.34-.15*pr?1:q<.82-.2*pr?2:3,al=0;const ord=[0,1,2];for(let i=2;i>0;i--){const j=ale()*(i+1)|0;[ord[i],ord[j]]=[ord[j],ord[i]]} // igual em todo navegador
      for(let i=0;i<n;i++){const l=ord[i],alto=al<(pr<.12?1:2)&&ale()<.42&&!(i===2&&al===2);if(alto)al++;const t=(alto?ALTOS:BAIXOS)[ale()*(alto?2:4)|0];mod[t]=mod[t]||obstaculo(t);const g=mod[t].clone();g.position.set(FX[l],0,-d);if(alto)g.rotation.y=(ale()-.5)*.3;g.visible=false;cena.add(g);o[l]={g,t,alto,h:mod[t].userData.h,fundo:mod[t].userData.fundo||.3}}
      fila.push({d,o});d+=Math.max(24,alvo(d)*(1.62-.36*pr))+ale()*7}};
  let est='menu',tempo=0,cont=0,ult=4,rank=[],bot=false,tremor=0,aviso=0,fimT=0,cd=0;
  const zera=()=>{todos.forEach((h,i)=>{h.d=0;h.v=0;h.f=[1,0,2,1][i];h.x=FX[h.f];if(i===3){h.d=-5}h.queda=-1;h.ar=0;h.pulo=0;h.y=0;h.boost=0;h.fim=0;h.imune=0;h.hab=[1,.985,1.0,.97][i]+rnd(.02);h.gal=0;h.vel=0;h.incl=0;h.vis=null;h.prox=0;h.malha.gente.visible=true;h.quedas=0;h.solta=false})};
  let sala=null,on=null,relogio=0,ultS=0,mudou=false,ultG=null,nomeMeu='',entrando=false;const MAX=4;
  const num=(v,a,b,p=0)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):p,limpa=n=>String(typeof n==='string'?n:'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,'').trim().slice(0,14)||'Alguém';
  const gente=()=>sala?sala.gente().filter(p=>p.e&&typeof p.e.t0==='number').sort((a,b)=>a.e.t0-b.e.t0||(a.id<b.id?-1:1)):[];
  const guia=()=>{const g=gente().map(p=>p.id);return on&&on.ordem.find(i=>g.includes(i))};
  const pacote=h=>[+h.d.toFixed(2),+h.x.toFixed(2),h.f,+h.v.toFixed(2),+h.ar.toFixed(3),+h.queda.toFixed(2),h.fim?+h.fim.toFixed(2):0,h.quedas,h.boost>0?1:0];
  const recebe=(h,a)=>{if(!Array.isArray(a)||h.ult===a)return;const n={d:num(a[0],-20,FIM+400),x:num(a[1],-5,5),f:num(a[2],0,2,1)|0,v:num(a[3],0,45),ar:num(a[4],0,1),q:num(a[5],-1,2.2,-1),fim:num(a[6],0,900),k:num(a[7],0,99)};
    const igual=h.ult&&h.ult.join()===a.join();h.ult=a;if(!igual)h.rec=performance.now();h.al=n;h.f=n.f;h.quedas=n.k;
    if(n.ar>0&&h.ar<=0&&n.ar<.8){h.ar=n.ar;h.dur=.86}if(n.q>=0&&h.queda<0&&n.q<1.6){h.queda=n.q;h.ar=0;h.y=0}
    if(n.fim&&!h.fim){h.fim=n.fim;rank.push(h);rank.sort((p,q)=>p.fim-q.fim);if(est==='fim')lista()}};
  const remoto=(h,dt)=>{const n=h.al;if(!n){h.v=0}else{const at=Math.min(.7,(performance.now()-h.rec)/1000+(sala&&sala.atraso||0)),parado=performance.now()-h.rec>900;h.v+=((parado?0:n.v)-h.v)*Math.min(1,dt*8);const alvoD=n.d+n.v*at,er=alvoD-h.d;h.d+=h.v*dt;if(Math.abs(er)>12)h.d=alvoD;else h.d+=er*Math.min(1,dt*5);
      const x0=h.x;h.x+=(n.x-h.x)*Math.min(1,dt*12);const vx=(h.x-x0)/Math.max(dt,.001);h.incl+=(T.MathUtils.clamp(vx*.028,-.26,.26)-h.incl)*Math.min(1,dt*10)}
    if(h.ar>0){h.ar+=dt/h.dur;if(h.ar>=1){h.ar=0;h.y=0}else h.y=Math.sin(Math.PI*h.ar)*1.42}
    if(h.queda>=0){h.queda+=dt;if(h.queda>2.1){h.queda=-1;h.malha.gente.visible=true;h.solta=false}}mostraH(h,dt,0)};
  const envia=()=>{const t=performance.now();if(t-ultS<60)return;ultS=t;const o={s:[on.id,...pacote(eu)],e:est==='fim'?'fim':'corre'};o.b=guia()===sala.eu?[on.id,...todos.map(h=>h.tipo==='pc'?pacote(h):0)]:null;sala.poe(o)};
  const redor=()=>{const g=new Map(gente().map(p=>[p.id,p.e])),gu=guia();todos.forEach((h,i)=>{if(h.eu)return;const e=h.id&&g.get(h.id);
      if(e){h.tipo='gente';if(e.s&&e.s[0]===on.id)recebe(h,e.s.slice(1).length?(h.cru===e.s?h.ult:(h.cru=e.s,e.s.slice(1))):null)}
      else{h.tipo='pc';if(gu!==sala.eu){const b=g.get(gu);if(b&&b.b&&b.b[0]===on.id&&b.b[i+1]&&h.cru!==b.b){h.cru=b.b;recebe(h,b.b[i+1])}}}})};
  const olhaSala=()=>{mudou=false;if(!sala)return;const g=gente(),d=g[0];
    for(const p of g){const G=p.e.g;if(G&&typeof G.id==='string'&&G.id!==ultG&&Array.isArray(G.ordem)&&G.ordem.includes(sala.eu)&&G.ordem[0]===p.id){ultG=G.id;larga(G);return}}
    if(document.body.className!=='sala')return;
    const l=$('sl');l.textContent='';g.slice(0,MAX).forEach((p,i)=>{const li=document.createElement('li'),b=document.createElement('i'),n=document.createElement('span');b.style.background=defs[i][1];n.textContent=limpa(p.e.n)+(p.id===sala.eu?' (você)':'');li.className=p.id===sala.eu?'eu':'';li.append(b,n);l.append(li)});
    $('conv').hidden=!sala.codigo;$('codv').textContent=sala.codigo||'';$('temcod').hidden=!ABERTA||g.length>1;
    const dono=d&&d.id===sala.eu,oc=g.slice(0,MAX).find(p=>p.e.e==='corre'),dentro=g.slice(0,MAX).some(p=>p.id===sala.eu);
    $('largar').hidden=!dono||g.length<2||!!oc;
    $('sm').textContent=!dentro?'A sala está cheia. Espere alguém sair.':oc?`Esperando ${limpa(oc.e.n)} terminar a corrida.`:g.length<2?(sala.convidado?'Você já está na sala. Agora é só esperar: a outra pessoa aparece aqui quando estiver com o jogo aberto. Se demorar, confira o código.':ABERTA?'Toque em Convidar e mande o link. Esta tela avisa quando a pessoa entrar.':'Esperando a outra pessoa. Ela precisa abrir este mesmo link e tocar em “Correr com alguém”.'):dono?'Todo mundo aqui? Dê a largada.':`Esperando ${limpa(d.e.n)} dar a largada.`};
  const larga=G=>{const g=new Map(gente().map(p=>[p.id,p.e]));on={id:G.id,ordem:G.ordem.slice(0,MAX)};todos.forEach((h,i)=>{h.id=on.ordem[i]||null;h.eu=h.id===sala.eu;h.nome=h.id?limpa((g.get(h.id)||{}).n):defs[i][3];h.tipo=h.eu?'eu':h.id?'gente':'pc';h.al=h.ult=h.cru=null;h.rec=performance.now();if(h.eu)eu=h});inicia(num(G.seed,1,2e9,7)|0)};
  const largar=()=>{const g=gente().slice(0,MAX);if(!sala||g.length<2||g[0].id!==sala.eu)return;const G={id:Math.random().toString(36).slice(2,9),seed:1+Math.random()*1e6|0,ordem:g.map(p=>p.id)};ultG=G.id;sala.poe({g:G,e:'corre'});setTimeout(()=>{if(sala)larga(G)},120)};
  const naSala=()=>{est='menu';on=null;todos.forEach(h=>{h.eu=h===todos[0];h.id=null});eu=todos[0];pista(7);fila.forEach(f=>f.o.forEach(q=>q&&cena.remove(q.g)));fila=[];zera();som.musica(false);document.body.className='sala';sala.poe({e:'sala',s:null,b:null});camera(0,true);olhaSala()};
  const saiSala=()=>{if(sala){sala.sai();sala=null}on=null;ultG=null;est='menu';todos.forEach((h,i)=>{h.eu=!i;h.id=null;h.nome=defs[i][3]});eu=todos[0];zera();som.musica(false);document.body.className='menu';camera(0,true)};
  const comAlguem=async()=>{if(entrando)return;som.liga();try{nomeMeu=localStorage.getItem('nome')||''}catch(e){}$('nome').value=nomeMeu;$('sl').textContent='';$('largar').hidden=true;$('sm').textContent='Abrindo a sala…';document.body.className='sala';if(sala)return naSala();
    const cod=ABERTA?codigo:'';$('conv').hidden=$('temcod').hidden=true;if(cod)$('sm').textContent='Entrando na sala '+cod+'…';
    entrando=true;try{const s=await entra(()=>{mudou=true},()=>{caiu=true;if(!on)foiSala()},cod);if(document.body.className!=='sala'){s.sai();return}caiu=false;sala=s;sala.poe({t0:Date.now(),n:nomeMeu||'Alguém',e:'sala'});if(ABERTA){codigo=sala.codigo;try{history.replaceState(null,'','#'+codigo)}catch(e){}}naSala()}
    catch(e){console.warn(e);$('sm').textContent=motivo(e.message);if(ABERTA){$('temcod').hidden=false;codigo=''}}finally{entrando=false}};
  let codigo=ABERTA?limpaCodigo(location.hash.slice(1)):'',caiu=false;const pintaCod=()=>{$('alguem').textContent=codigo?'Entrar na sala '+codigo:'Correr com alguém'};pintaCod();
  addEventListener('hashchange',()=>{const c=limpaCodigo(location.hash.slice(1));if(!ABERTA||!c||sala&&sala.codigo===c||est!=='menu')return;if(sala){sala.sai();sala=null}codigo=c;pintaCod();comAlguem()});
  const foiSala=()=>{caiu=false;codigo='';saiSala();pintaCod();$('como').textContent='A sala fechou. Para correr de novo com alguém, abra outra sala.'};
  const convida=async()=>{if(!sala||!sala.codigo)return;const url=location.origin+location.pathname+'#'+sala.codigo,b=$('convidar');
    if(navigator.share&&leve){try{await navigator.share({title:'Crina ao Vento',text:'Vem correr comigo! Sala '+sala.codigo,url});return}catch(e){if(e.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(url);b.textContent='Link copiado'}catch(e){$('elo').textContent=url;$('elo').hidden=false}setTimeout(()=>{b.textContent='Convidar'},2500)};
  if(codigo)setTimeout(comAlguem,0);addEventListener('pointerup',()=>{if(sala)som.liga()});
  $('convidar').onclick=convida;$('fcod').onsubmit=e=>{e.preventDefault();const c=limpaCodigo($('cod').value);if(c.length!==5){$('sm').textContent='O código tem 5 letras ou números.';return}if(sala){sala.sai();sala=null}codigo=c;$('cod').value='';comAlguem()};
  const vai=()=>{if(caiu)return foiSala();if(sala)return naSala();on=null;todos.forEach((h,i)=>{h.eu=!i;h.tipo=i?'pc':'eu';h.nome=defs[i][3]});eu=todos[0];inicia(1+Math.random()*1e6|0)};
  const inicia=sm=>{const agora=performance.now();som.liga();pista(sm);zera();relogio=agora+3600-(on&&sala&&on.ordem[0]!==sala.eu?(sala.atraso||0)*1000:0);todos.forEach((h,i)=>{$('p'+i).className=h.eu?'eu':'';$('n'+i).textContent=on&&h.id&&!h.eu?h.nome:'';$('n'+i).hidden=true});$('bp').hidden=!!on;est='conta';cont=3.6;ult=4;tempo=0;rank=[];fimT=0;document.body.className='jogo';som.musica(false);foco()};
  const foco=()=>{if(document.activeElement)document.activeElement.blur()};
  const texto=(t,s=1.1)=>{const e=$('grita');e.textContent=t;e.style.fontSize=t.length>8?'clamp(26px,3.6vw,46px)':'';e.className='';void e.offsetWidth;e.className='vai';aviso=s};
  const lado=s=>{if(est!=='corre'||eu.queda>=0||eu.fim)return;const n=eu.f+s;if(n<0||n>2)return;
    const b=todos.find(h=>h!==eu&&h.f===n&&Math.abs(h.d-eu.d)<2.7&&h.queda<0);if(b){som.esbarra();eu.incl=-s*.22;tremor=.25;b.v*=.93;return}eu.f=n};
  const pula=h=>{if(h.queda<0&&h.ar<=0&&(est==='corre'||h.fim)){h.ar=.001;h.dur=.86;h.usou=false;if(h.eu)som.salto()}};
  const cai=h=>{h.queda=0;h.ar=0;h.v*=.35;h.quedas++;for(let i=0;i<26;i++)po(h.x+rnd(1.6),.2+rnd(.3),-h.d-1+rnd(2),rnd(4),Math.random()*2.5,rnd(4),.25,1.1,0);if(h.eu){som.batida();tremor=1;texto('Caiu!')}};
  const move=(h,dt)=>{
    const pr=h.d;let al=alvo(pr);
    if(!h.eu){const dif=h.d-(on?Math.max(...todos.filter(o=>o.tipo!=='pc').map(o=>o.d)):eu.d);al*=h.hab*(dif>32?.88:dif>14?.95:dif<-35?1.07:dif<-12?1.025:1)}
    if(h.boost>0){h.boost-=dt;al*=1.11}
    if(h.fim)al=Math.max(5,h.v-9*dt);
    if(h.queda>=0){h.queda+=dt;h.v=h.queda<.7?Math.max(0,h.v-22*dt):0;if(h.queda>1.55)h.v=2.5;if(h.queda>2.1){h.queda=-1;h.imune=1.6;h.malha.gente.visible=true;h.solta=false}}
    else{ // preso atras de alguem
      const fr=todos.find(o=>o!==h&&o.f===h.f&&o.d>h.d&&o.d-h.d<3.6&&o.queda<0&&Math.abs(o.x-h.x)<1.6);if(fr)al=Math.min(al,fr.v*(fr.d-h.d<3?.93:.99));
      h.v+=T.MathUtils.clamp(al-h.v,-14*dt,(h.v<10?9:5)*dt)}
    if(h.imune>0)h.imune-=dt;
    if(!h.eu&&!h.fim&&h.queda<0||h.eu&&bot&&est==='corre'){ // quem o computador conduz
      const F=fila.find(f=>f.d>h.d+.5);if(F){const ds=F.d-h.d;
        if(h.vis!==F&&ds<h.v*1.35){h.vis=F;h.erra=!h.eu&&Math.random()<.085;let m=-1,best=1e9;for(let l=0;l<3;l++){const o=F.o[l];let c=Math.abs(l-h.f)*.9+(o?(o.alto?99:.8):0)+Math.random()*.8;for(let k=Math.min(l,h.f);k<=Math.max(l,h.f);k++)if(todos.some(t=>t!==h&&t.f===k&&k!==h.f&&Math.abs(t.d-h.d)<3.2))c+=k===l?30:12;if(c<best){best=c;m=l}}if(!h.eu||h.queda<0)h.f=m}
        const o=F.o[h.f];if(o&&!o.alto&&h.ar<=0&&ds<h.v*.43&&!h.erra)pula(h)}}
    const d0=h.d;h.d+=h.v*dt;const dx=FX[h.f]-h.x,vx=T.MathUtils.clamp(dx*9,-11,11)*(h.queda>=0?0:1);h.x+=vx*dt;h.incl+=(T.MathUtils.clamp(vx*.028,-.26,.26)-h.incl)*Math.min(1,dt*10);
    if(h.ar>0){h.ar+=dt/h.dur;if(h.ar>=1){h.ar=0;h.y=0;for(let i=0;i<9;i++)po(h.x+rnd(.8),.1,-h.d+rnd(1.4),rnd(3),.8+Math.random(),2+rnd(2),.2,.7,0);if(h.eu){som.pouso();tremor=Math.max(tremor,.22)}}else h.y=Math.sin(Math.PI*h.ar)*1.42}
    if(h.queda<0&&h.imune<=0&&!h.fim)for(const F of fila){if(F.d<d0-2)continue;if(F.d>h.d+3)break;for(let l=0;l<3;l++){const o=F.o[l];if(!o||Math.abs(h.x-FX[l])>(o.alto?1.55:1.45))continue;const fr=h.d+.75,tr=h.d-.35;if(fr>F.d-o.fundo&&tr<F.d+o.fundo){if(h.y<o.h*.62){if(h.eu||h.erra||o.alto===false){cai(h);h.d=Math.min(h.d,F.d-o.fundo-.4);h.passou=F}break}
        if(h.eu&&!h.usou&&h.ar>.40&&h.ar<.60&&Math.abs(h.d-F.d)<.6){h.usou=true;h.boost=1.7;texto('Salto perfeito!',.8)}}}}
    if(h.queda>.7&&h.passou){h.passou=null}
    if(h.queda<0&&h.d>=FIM&&!h.fim){h.fim=tempo;rank.push(h);rank.sort((p,q)=>p.fim-q.fim);if(est==='fim')lista();if(h.eu){fimT=0.001;som.nivel.v=.2}}
    mostraH(h,dt,vx)};
  const mostraH=(h,dt,vx)=>{
    h.vel=h.v;h.gal+=((h.v>.6?1:0)-h.gal)*Math.min(1,dt*(h.v>.6?5:3));
    h.g.position.set(h.x,h.y,-h.d);h.g.rotation.y=-vx*.022;h.g.visible=h.eu||h.d-eu.d>-14&&h.d-eu.d<230;{const lg=Math.abs(h.d-eu.d)<32;h.malha.corpo.castShadow=h.malha.gente.castShadow=lg;h.malha.resto.castShadow=h.malha.pelo.castShadow=lg&&(h.eu||!leve)}
    if(h.g.visible&&Math.abs(h.d-eu.d)<130)h.anima(dt);
    if(h.passos.length&&h.v>4&&Math.abs(h.d-eu.d)<45){if(h.eu)som.casco(Math.min(1,h.v/27));else if(Math.abs(h.d-eu.d)<12&&h.passos[0]==='fD')som.casco(.4,.35);
      for(const p of h.passos){const tz=p[0]==='t',lx=(p[1]==='E'?-.15:.15);for(let i=0;i<2;i++)po(h.x+lx+rnd(.2),.08,-h.d+(tz?.4:-.5),rnd(1),.5+Math.random()*.7,1.5+rnd(1.5),.13+Math.random()*.1,.55+Math.random()*.4,0);if(tz)for(let i=0;i<3;i++)po(h.x+lx,.06,-h.d+.5,rnd(2.4),1.6+Math.random()*2.6,2.5+Math.random()*3-h.v*.25,.018+Math.random()*.03,.8,1)}}
  };
  const pos=h=>h.fim?rank.indexOf(h)+1:1+todos.filter(o=>o!==h&&(o.fim||o.d>h.d)).length,tf=t=>`${t/60|0}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  const result=()=>{const falta=todos.filter(h=>!h.fim).sort((a,b)=>b.d-a.d),l=[...rank,...falta],p=l.indexOf(eu)+1;est='fim';if(on)$('denovo').textContent='Voltar para a sala';else $('denovo').textContent='Correr de novo';lista();document.body.className='fim';$('denovo').focus({preventScroll:true})};
  const lista=()=>{const falta=todos.filter(h=>!h.fim).sort((a,b)=>b.d-a.d),l=[...rank,...falta],p=l.indexOf(eu)+1;$('rt').textContent=['Você venceu!','Segundo lugar','Terceiro lugar','Quarto lugar'][p-1];$('rs').textContent=eu.quedas?`${eu.quedas} ${eu.quedas>1?'quedas':'queda'} no caminho. Cada uma custa uns segundos.`:'Corrida limpa, sem nenhuma queda.';
    const ol=$('rl');ol.textContent='';l.forEach((h,i)=>{const li=document.createElement('li'),b=document.createElement('b'),c=document.createElement('i'),n=document.createElement('span'),t=document.createElement('em');li.className=h.eu?'eu':'';b.textContent=i+1+'º';c.style.background=defs[todos.indexOf(h)][1];n.textContent=h.eu?'Você':h.nome;if(h.tipo==='pc'){const m=document.createElement('small');m.textContent=h.id?' saiu, o computador seguiu':' computador';n.append(m)}t.textContent=h.fim?tf(h.fim):'chegando';li.append(b,c,n,t);ol.append(li)})};
  const cp=new T.Vector3(0,3,8),ca=new T.Vector3(0,1.5,0),A=new T.Vector3(),B=new T.Vector3();let fov=40,ct=0;
  const camera=(dt,ja)=>{const em=cam.aspect<.8;ct+=dt;let F,k=Math.min(1,dt*5);
    if(est==='menu'){const a=.62+Math.sin(ct*.13)*.32;const D=em?7.2:5.6;A.set(Math.sin(a)*D+(em?0:.2),1.75,-Math.cos(a)*D-.2);B.set(0,em?1.0:1.42,-.35);
        if(!em){const s=new T.Vector3().subVectors(B,A).cross(new T.Vector3(0,1,0)).normalize();B.addScaledVector(s,-1.45)}F=em?46:34}
    else{const v=eu.v/27;let D=7.3+(em?2.4:0),H=3.25+(em?.9:0);A.set(eu.x*.72,H+eu.y*.35,-eu.d+D-v*.7);B.set(eu.x*.82,.95+eu.y*.3,-eu.d-7);F=(em?58:50)+15*v*v+(eu.boost>0?5:0);
      if(est==='conta'){const u=T.MathUtils.smoothstep(cont,.5,3.6);A.x+=u*5.5;A.y-=u*1.5;A.z-=u*7.5;B.z+=u*6.4}
      if(eu.fim){const u=T.MathUtils.smoothstep(fimT,.3,2.6);A.x+=u*4.6;A.y-=u*1.2;A.z-=u*10.5;B.z+=u*(em?6.6:4.7);B.y-=u*.1;F-=u*14}k=Math.min(1,dt*9)}
    if(ja)k=1;cp.x+=(A.x-cp.x)*k;cp.y+=(A.y-cp.y)*k;if(est==='menu')cp.z+=(A.z-cp.z)*k;else cp.z=A.z;ca.x+=(B.x-ca.x)*k;ca.y+=(B.y-ca.y)*k;ca.z=B.z;
    cam.position.copy(cp);const v=est==='corre'?Math.pow(eu.v/27,2)*.014:0,q=v+tremor*tremor*.16;cam.position.x+=Math.sin(ct*47)*q;cam.position.y+=Math.sin(ct*61+1)*q;cam.lookAt(ca);fov+=(F-fov)*(ja?1:Math.min(1,dt*3));if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}tremor=Math.max(0,tremor-dt*2.2)};
  const passo=dt=>{
    uT.value+=dt;uVento.value+=dt;
    if(est==='conta'){cont=on?.6+(relogio-performance.now())/1000:cont-dt;const n=Math.ceil(cont-.6);if(n<ult&&n>0){texto(''+n,.8);som.bip(false);ult=n}if(cont<=.6){est='corre';texto('Já!');som.bip(true);som.musica(true)}}
    if(est==='corre'||est==='fim'&&on)tempo=on?Math.max(0,(performance.now()-relogio)/1000):tempo+dt;
    if(est==='corre'){if(eu.fim){fimT+=dt;if(fimT>4.2||(rank.length===4&&fimT>2.6))result()}}
    const roda=est==='corre'||est==='fim';if(mudou)olhaSala();if(on&&sala)redor();const euGuio=!on||!sala||guia()===sala.eu;todos.forEach(h=>{if(roda){if(h.eu||h.tipo==='pc'&&euGuio)move(h,dt);else remoto(h,dt)}else{h.g.position.set(h.x,0,-h.d);h.g.visible=est!=='menu'||h.eu;if(h.g.visible)h.anima(dt)}});
    if(on&&sala&&est!=='menu')envia();
    if(est==='menu')eu.olha=.18;else eu.olha=0;
    for(const F of fila){const v=F.d>eu.d-14&&F.d<eu.d+230;F.o.forEach(o=>{if(o)o.g.visible=v})}
    poeira(dt);const z=-eu.d;mostra(z);uC.value.set(0,0,est==='menu'?z+6:z+4);
    sol.target.position.set(0,0,z-7);sol.position.copy(sol.target.position).addScaledVector(dir,60);cheia.target.position.set(eu.x,1,z);cheia.position.set(eu.x+3.5,3.5,est==='menu'?z-7:z+8);
    som.vento(est==='corre'?eu.v/27:0,est==='menu'?0:Math.max(0,1-eu.d/90,1-Math.abs(FIM-eu.d)/110));som.nivel.v=eu.fim?.25:Math.min(1,eu.d/FIM*1.15);som.batimento();
    if(est!=='menu'){const p=pos(eu);if($('lug').dataset.p!=p){$('lug').dataset.p=p;$('lug').firstChild.nodeValue=p+'º'}$('kmh').firstChild.nodeValue=Math.round(eu.v*2.5);$('tmp').textContent=tf(eu.fim||tempo);todos.forEach((h,i)=>{$('p'+i).style.left=T.MathUtils.clamp(h.d/FIM,0,1)*100+'%'})}
  };
  $('barra').innerHTML=defs.map((d,i)=>`<i id="p${i}" style="background:${d[1]}" class="${i?'':'eu'}"></i>`).reverse().join('');
  let par=false;const pausa=p=>{if(on||est!=='corre'&&est!=='conta')return;par=p;$('pausa').hidden=!p;som.pausa(p);if(p)$('segue').focus()};
  $('correr').onclick=$('denovo').onclick=vai;$('alguem').onclick=comAlguem;$('largar').onclick=largar;$('sairsala').onclick=()=>{codigo='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}pintaCod();saiSala()};
  $('nome').oninput=()=>{nomeMeu=$('nome').value.trim().slice(0,14);try{localStorage.setItem('nome',nomeMeu)}catch(e){}if(sala)sala.poe({n:nomeMeu||'Alguém'})};
  const PV=new T.Vector3(),placas=()=>{for(let i=0;i<4;i++){const h=todos[i],e=$('n'+i);if(!on||!e.textContent||est==='menu'||est==='fim'||!h.g.visible||h.d<eu.d-3){e.hidden=true;continue}PV.set(h.x,2.85+h.y,-h.d).project(cam);if(PV.z>1||Math.abs(PV.x)>1.1){e.hidden=true;continue}e.hidden=false;e.style.transform=`translate(-50%,-100%) translate(${(PV.x*.5+.5)*innerWidth}px,${(-PV.y*.5+.5)*innerHeight}px)`}};$('segue').onclick=()=>{pausa(false);foco()};$('bp').onclick=()=>{pausa(!par);if(!par)foco()};$('bs').onclick=()=>{$('bs').textContent=som.mudo()?'Som ligado':'Sem som';foco()};
  addEventListener('keydown',e=>{if(e.target.id==='nome')return;const k=e.key.toLowerCase();if(k==='p'||k==='escape'){pausa(!par);return}if(par||est==='menu'||est==='fim')return;
    if(k==='arrowleft'||k==='a')lado(-1);else if(k==='arrowright'||k==='d')lado(1);else if(k==='arrowup'||k==='w'||k===' ')pula(eu);else if(k!=='arrowdown')return;e.preventDefault()});
  let tq=null;const tl=$('tela');tl.addEventListener('pointerdown',e=>{tq={x:e.clientX,y:e.clientY}});
  tl.addEventListener('pointermove',e=>{if(!tq)return;const x=e.clientX-tq.x,y=e.clientY-tq.y;if(Math.max(Math.abs(x),Math.abs(y))<26)return;if(Math.abs(x)>Math.abs(y))lado(Math.sign(x));else if(y<0)pula(eu);tq=null});
  tl.addEventListener('pointerup',()=>{if(tq){pula(eu);tq=null}});tl.addEventListener('pointercancel',()=>{tq=null});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!manual)pausa(true)});addEventListener('pagehide',e=>{if(sala&&!e.persisted&&!ABERTA)sala.sai()});
  let manual=false,ant=performance.now(),me=16,nq=0;
  zera();camera(0,true);passo(.016);r.render(cena,cam);$('carrega').remove();
  const quadro=a=>{requestAnimationFrame(quadro);if(manual)return;const c=(a-ant)/1000;ant=a;const dt=Math.min(on?1:.12,Math.max(0,c)),np=Math.ceil(dt/.045)||1;if(!par){for(let i=0;i<np;i++)passo(dt/np);camera(Math.min(dt,.1));placas()}r.render(cena,cam);
    if(c<.2){me+=(c*1000-me)*.03;if(++nq>120&&me>24&&dpr>.75){dpr=Math.max(.75,dpr*.85);tam();nq=0}}};
  requestAnimationFrame(quadro);
  if(location.search.includes('teste'))window.J={get eu(){return eu},todos,comAlguem,largar,get gente(){return gente()},get guia(){return guia()},r,vai,pula,lado,get fila(){return fila},get est(){return est},get rank(){return rank.map(h=>h.nome)},get tempo(){return tempo},bot:b=>bot=b,sim(s,d=1/60){manual=true;for(let i=0;i<s/d;i++){passo(d);camera(d)}r.render(cena,cam)},solta(){manual=false;ant=performance.now()},cai:()=>cai(eu),get me(){return me},get dpr(){return dpr}};
}
