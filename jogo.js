import * as T from './three.module.js?v=261231024025';
import{carrega,Cavalo,vento as uVento,uSol}from'./cavalo.js?v=261231024025';
import{mundo,obstaculo,maca,podio,TEMAS,BAIXOS,ALTOS,FIM,uT,uC,semente,ale}from'./mundo.js?v=261231024025';
import{LEVE,TOQUE,GL,uK,uZ,traca,reta,olha,desvio,giro,rumo,aperto}from'./curva.js?v=261231024025';
import{conta as P,salva,usa,codigo as meuVisual,aparencia,NOMES,PEL}from'./perfil.js?v=261231024025';
import{telas}from'./telas.js?v=261231024025';
import*as som from'./som.js?v=261231024025';
import{entra,texto as motivo,ABERTA,limpaCodigo}from'./sala.js?v=261231024025';
const $=i=>document.getElementById(i),leve=LEVE,LX=2.75,NR=5,FX=[-2,-1,0,1,2].map(i=>i*LX),NC=35,QUEDAS=5,ZP=-(FIM+31);
export async function comeca(modelo){
  const TT=[performance.now()],tt=n=>TT.push(n,Math.round(performance.now()-TT[0]));
  try{await Promise.race([document.fonts.load('40px Titulo'),new Promise(f=>setTimeout(f,2500))])}catch(e){}
  tt('letra');carrega(modelo);tt('modelo');
  const r=new T.WebGLRenderer({canvas:$('tela'),antialias:true,powerPreference:leve?'low-power':'high-performance'});r.shadowMap.enabled=!leve;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;
  const nitido=Math.min(devicePixelRatio,leve?1.75:2);let dpr=Math.min(devicePixelRatio,leve?1.25:1.75),qual=leve?1:2;const piso=Math.min(devicePixelRatio,leve?.85:1);
  const cena=new T.Scene();cena.matrixAutoUpdate=false;cena.fog=new T.Fog('#d9b88e',leve?70:90,leve?250:360);
  const dir=new T.Vector3(-.62,.44,-.50).normalize();
  const hemi=new T.HemisphereLight('#bcd4f2','#8a6a42',1.25);cena.add(hemi);
  const sol=new T.DirectionalLight('#ffd9a6',3.5);sol.castShadow=true;sol.shadow.mapSize.setScalar(leve?1536:2048);Object.assign(sol.shadow.camera,{left:-20,right:20,top:22,bottom:-16,near:1,far:120});sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;cena.add(sol,sol.target);
  const cheia=new T.DirectionalLight('#ffe2c4',.95);cena.add(cheia,cheia.target); // luz de frente, tira o cavalo da contraluz
  const M=mundo(cena,dir,leve),dirT=(tt('mundo'),dir.clone()),EY=new T.Vector3(0,1,0);let faseJ=P.fase;const tema=()=>M.tema((faseJ-1)%TEMAS.length,sol,hemi);tema();
  const cam=new T.PerspectiveCamera(50,1,.1,1500);let est='menu';const corrido=()=>est==='corre'||est==='conta';
  const tam=()=>{r.setPixelRatio(corrido()?dpr:nitido);r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',tam);tam();
  const NP=leve?150:520,pp=new T.InstancedBufferGeometry();pp.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));pp.setIndex([0,1,2,0,2,3]);const pa=new T.InstancedBufferAttribute(new Float32Array(NP*4),4),pb=new T.InstancedBufferAttribute(new Float32Array(NP*2),2);pp.setAttribute('a',pa);pp.setAttribute('b',pb);pp.instanceCount=NP;
  const pm=new T.Mesh(pp,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uK,uZ},vertexShader:GL+'attribute vec4 a;attribute vec2 b;varying vec2 q;varying vec2 k;void main(){q=position.xy;k=b;vec4 p=viewMatrix*vec4(a.x+curva(a.z),a.yz,1.);p.xy+=position.xy*a.w;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec2 q;varying vec2 k;void main(){float d=length(q);float a=k.y>.5?step(d,.8)*step(.01,k.x):smoothstep(1.,.1,d)*k.x*.30;if(a<.004)discard;gl_FragColor=vec4(k.y>.5?vec3(.13,.07,.035):vec3(.66,.47,.30),a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));pm.frustumCulled=false;pm.renderOrder=5;cena.add(pm);
  const gr=Array.from({length:NP},()=>({v:0}));let ip=0;
  const po=(x,y,z,vx,vy,vz,s,v,t)=>{Object.assign(gr[ip=(ip+1)%NP],{x,y,z,vx,vy,vz,s,v,v0:v,t})};
  const poeira=dt=>{gr.forEach((g,i)=>{if(g.v>0){g.v-=dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;if(g.t){g.vy-=12*dt;if(g.y<.03)g.v=0}else{g.s+=dt*1.0;g.vx*=1-dt*2;g.vz*=1-dt*2;g.vy*=1-dt*2}}pa.setXYZW(i,g.x||0,g.y||0,g.z||0,g.s||0);pb.setXY(i,g.v>0?g.v/g.v0:0,g.t?1:0)});pa.needsUpdate=pb.needsUpdate=true};
  const rnd=a=>(Math.random()-.5)*a;
  const roupaPC=i=>({p:PEL[(i*5+3)%PEL.length],j:['#174a94','#d08f14','#1b6b42','#5b2a78','#c93a77','#e6e0d2','#1b1b20','#a3122a','#d9601a','#2a8c98'][(i*7+1)%10],j2:['#f2efe6','#241512','#f3e4b8','#f0d9f2'][i%4],h:i%2,sk:['','#6b3d25','#a8683f','#d99a78','#4f2c1a'][i%5]||null,cb:['','#0c0806','#100a08'][i%3]||null});
  const todos=Array.from({length:NC},(_,i)=>{const h=new Cavalo(i?roupaPC(i):aparencia(meuVisual()));cena.add(h.g);h.detalhe(i?2:0);return Object.assign(h,{nome:i?NOMES[i-1]:P.nome,eu:!i,id:null,espera:0})});let eu=todos[0];
  tt('cavalos');
  const cor=h=>'#'+h.u.uJ.value.getHexString();
  let tdet=0;const detalhes=()=>{const l=todos.filter(h=>h!==eu).map(h=>[Math.abs(h.d-eu.d+3),h]).sort((a,b)=>a[0]-b[0]);eu.detalhe(leve&&est!=='menu'&&!pod.length?1:0);eu.sombra(true);l.forEach(([d,h],k)=>{h.detalhe(pod.includes(h)?0:leve?(k<(qual?2:1)&&d<9?1:k<(qual?6:4)&&d<20?2:3):qual===2&&k<1&&d<8?0:k<(leve?(qual?4:2):qual?9:5)&&d<(leve?16:30)?1:2,true);h.sombra(pod.includes(h)||d<(qual?26:8)&&k<(leve?4:12))})};
  const mod={};let fila=[];const alvo=d=>13+14.5*Math.pow(Math.min(1,Math.max(0,d/FIM)),.75)*(1+Math.min(.18,.02*(faseJ-1)));const AP=maca(300);AP.castShadow=!leve;AP.count=0;cena.add(AP);let ap=[],iap=0;const MA=new T.Matrix4(),QA=new T.Quaternion(),VA=new T.Vector3(),VS=new T.Vector3();
  const limpa1=()=>{fila.forEach(f=>f.o.forEach(q=>q&&cena.remove(q.g)));fila=[];ap=[];iap=0;AP.count=0};
  const pista=s=>{limpa1();semente(s);traca(ale,FIM,faseJ);tema();let d=78,n0=Math.min(.22,.03*(faseJ-1));
    while(d<FIM-45){const o=Array(NR).fill(null),pr=d/FIM,q=ale()-n0;let n=q<.30-.15*pr?2:q<.80-.25*pr?3:q<.97-.1*pr?4:5,al=0;const ord=[0,1,2,3,4];for(let i=NR-1;i>0;i--){const j=ale()*(i+1)|0;[ord[i],ord[j]]=[ord[j],ord[i]]} // igual em todo navegador
      for(let i=0;i<n;i++){const l=ord[i],alto=al<(pr<.12?1:3)&&ale()<.44;if(alto)al++;const t=(alto?ALTOS:BAIXOS)[ale()*(alto?2:4)|0];mod[t]=mod[t]||obstaculo(t);const g=mod[t].clone();g.position.set(FX[l],0,-d);if(alto)g.rotation.y=(ale()-.5)*.2;g.visible=false;cena.add(g);g.updateMatrixWorld(true);g.matrixWorldAutoUpdate=false;o[l]={g,t,alto,h:mod[t].userData.h,fundo:mod[t].userData.fundo||.3}}
      fila.push({d,o});const dd=Math.max(25,alvo(d)*(1.72-.34*pr))+ale()*8;
      {const bx=ord.filter(l=>o[l]&&!o[l].alto),l=bx[0],v=alvo(d);if(l!==undefined&&ale()<.55)for(let i=-2;i<3;i++)ap.push({s:d+i*v*.13,x:FX[l],y:3.42-i*i*.26});
       if(dd>25&&ale()<.62){const L=ale()*NR|0,m=d+dd*.5,L2=ale()<.35?Math.min(NR-1,Math.max(0,L+(ale()<.5?-1:1))):L;for(let i=0;i<5;i++)ap.push({s:m-5+i*2.5,x:FX[L]+(FX[L2]-FX[L])*i/4,y:1.35})}
       else if(ale()<.5){const L=ale()*NR|0,m=d+dd*.5;for(let i=-1;i<2;i++)ap.push({s:m+i*3,x:FX[L],y:3.35-i*i*.2})}}
      d+=dd}
    ap.sort((a,b)=>a.s-b.s);ap.length=Math.min(ap.length,300)};
  const nm=h=>h.eu?P.nome:h.nome,EMP=(p,q)=>p.fim-q.fim||(p.tipo==='pc')-(q.tipo==='pc')||(nm(p)<nm(q)?-1:1);let pago=false,pod=[],faz=0,seq=0,tseq=0,tempo=0,cont=0,ult=4,rank=[],bot=false,tremor=0,aviso=0,fimT=0,cd=0;
  const VAGA=[];for(const f of[3,2,4,5])for(const l of[2,0,4])VAGA.push([f,l]);for(const f of[1,0,6,7,8])for(let l=0;l<5;l++)VAGA.push([f,l]);
  const zera=()=>{pago=false;pod=[];podG.visible=conf.visible=false;todos.forEach((h,i)=>{const[fl,l]=VAGA[i];h.d=-fl*3.5;h.f=l;h.x=FX[l];h.v=0;h.queda=-1;h.ar=0;h.pulo=0;h.y=0;h.boost=0;h.fim=0;h.fora=false;h.imune=0;const k=(i*13%34)/33;h.hab=.875+.135*Math.pow(k,.8)+Math.min(.025,.004*(faseJ-1))+rnd(.008);h.erro=.12-.07*k;h.gal=0;h.vel=0;h.incl=0;h.vis=null;h.quer=null;h.querP=0;h.cede=0;h.quedas=0;h.solta=false;h.troca=0;h.vidas=QUEDAS+(h.eu?P.vidas:0);h.g.rotation.set(0,0,0);h.torto=true});vidas()};
  const podG=podio();podG.position.set(0,0,ZP);podG.visible=false;cena.add(podG);
  const conf=(()=>{const n=leve?220:420,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-.6,0,1,-.6,0,1,.6,0,-1,.6,0],3));g.setIndex([0,1,2,0,2,3]);const o=new Float32Array(n*4);for(let i=0;i<n*4;i++)o[i]=Math.random();g.setAttribute('o',new T.InstancedBufferAttribute(o,4));g.instanceCount=n;
    const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{uT},vertexShader:'attribute vec4 o;uniform float uT;varying vec3 c;void main(){float t=uT*(.5+.5*o.w)+o.z*20.;float a=t*5.;vec3 p=vec3(position.x*cos(a),position.y,position.x*sin(a))*.09;p+=vec3((o.x-.5)*17.+sin(t*1.7)*.5,9.-mod(t*1.5+o.y*9.,9.),(fract(o.w*17.)-.5)*9.);c=o.w<.25?vec3(.75,.02,.06):o.w<.5?vec3(.9,.5,.03):o.w<.75?vec3(.03,.14,.45):vec3(.9,.85,.7);gl_Position=projectionMatrix*viewMatrix*vec4(p+modelMatrix[3].xyz,1.);}',fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`}));m.position.set(0,0,ZP+1);m.frustumCulled=false;m.visible=false;cena.add(m);return m})();
  let sala=null,on=null,relogio=0,ultS=0,mudou=false,ultG=null,entrando=false;const MAX=10;
  const num=(v,a,b,p=0)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):p,limpa=n=>String(typeof n==='string'?n:'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,'').trim().slice(0,14)||'Alguém';
  const gente=()=>sala?sala.gente().filter(p=>p.e&&typeof p.e.t0==='number').sort((a,b)=>a.e.t0-b.e.t0||(a.id<b.id?-1:1)):[];
  const guia=()=>{const g=gente().map(p=>p.id);return on&&on.ordem.find(i=>g.includes(i))};
  const pacote=h=>[+h.d.toFixed(2),+h.x.toFixed(2),h.f,+h.v.toFixed(2),+h.ar.toFixed(3),+h.queda.toFixed(2),h.fim?+h.fim.toFixed(2):0,h.quedas,h.fora?2:h.boost>0?1:0];
  const pacotePC=h=>[+h.d.toFixed(1),h.f,+h.v.toFixed(1),h.queda<0?-1:+h.queda.toFixed(1),h.fim?+h.fim.toFixed(2):0],abrePC=b=>Array.isArray(b)?[b[0],FX[num(b[1],0,NR-1,2)|0],b[1],b[2],0,b[3],b[4],0,0]:null;
  const recebe=(h,a)=>{if(!Array.isArray(a)||h.ult===a)return;const n={d:num(a[0],-20,FIM+400),x:num(a[1],-6,6),f:num(a[2],0,NR-1,2)|0,v:num(a[3],0,45),ar:num(a[4],0,1),q:num(a[5],-1,2.2,-1),fim:num(a[6],0,900),k:num(a[7],0,99)};
    const igual=h.ult&&h.ult.join()===a.join();h.ult=a;if(!igual)h.rec=performance.now();h.al=n;h.f=n.f;h.quedas=n.k;if(a[8]===2)h.fora=true;
    if(n.ar>0&&h.ar<=0&&n.ar<.8){h.ar=n.ar;h.dur=.86}if(n.q>=0&&h.queda<0&&n.q<1.6){h.queda=n.q;h.ar=0;h.y=0}
    if(n.fim&&!h.fim){h.fim=n.fim;rank.push(h);rank.sort(EMP);if(est==='fim'){if(pod.length&&rank.slice(0,3).some((p,i)=>p!==pod[i])){pod=[];sobe()}lista()}}};
  const remoto=(h,dt)=>{const n=h.al;if(!n){h.v=0}else{const at=Math.min(.7,(performance.now()-h.rec)/1000+(sala&&sala.atraso||0)),parado=performance.now()-h.rec>900;h.v+=((parado&&h.tipo!=='pc'||performance.now()-h.rec>2500?0:n.v)-h.v)*Math.min(1,dt*8);if(h.tipo==='pc'&&h.queda<0&&h.ar<=0){const F=fila.find(f=>f.d>h.d+.5),o=F&&F.o[h.f];if(o&&!o.alto&&F.d-h.d<h.v*.43)pula(h)}const alvoD=n.d+n.v*at,er=alvoD-h.d;h.d+=h.v*dt;if(Math.abs(er)>12)h.d=alvoD;else h.d+=er*Math.min(1,dt*5);
      const x0=h.x;h.x+=(n.x-h.x)*Math.min(1,dt*12);const vx=(h.x-x0)/Math.max(dt,.001);h.incl+=(T.MathUtils.clamp(vx*.028,-.26,.26)-h.incl)*Math.min(1,dt*10)}
    if(h.ar>0){h.ar+=dt/h.dur;if(h.ar>=1){h.ar=0;h.y=0}else h.y=Math.sin(Math.PI*h.ar)*1.42}
    if(h.queda>=0){h.queda+=dt;if(h.queda>2.1){h.queda=-1;h.solta=false}}mostraH(h,dt,0)};
  let ultB=0,pacB=null;const envia=()=>{const t=performance.now();if(t-ultS<60)return;ultS=t;if(t-ultB>280){ultB=t;pacB=[on.id,...todos.map(h=>h.tipo==='pc'?pacotePC(h):0)]}const o={s:[on.id,...pacote(eu)],e:est==='fim'?'fim':'corre'};o.b=guia()===sala.eu?pacB:null;sala.poe(o)};
  const redor=()=>{const g=new Map(gente().map(p=>[p.id,p.e])),gu=guia();todos.forEach((h,i)=>{if(h.eu)return;const e=h.id&&g.get(h.id);
      if(e){h.tipo='gente';if(e.s&&e.s[0]===on.id)recebe(h,e.s.slice(1).length?(h.cru===e.s?h.ult:(h.cru=e.s,e.s.slice(1))):null)}
      else{h.tipo='pc';if(gu!==sala.eu){const b=g.get(gu);if(b&&b.b&&b.b[0]===on.id&&b.b[i+1]&&h.cru!==b.b){h.cru=b.b;recebe(h,abrePC(b.b[i+1]))}}}})};
  const olhaSala=()=>{mudou=false;if(!sala)return;const g=gente(),d=g[0];
    for(const p of g){const G=p.e.g;if(G&&typeof G.id==='string'&&G.id!==ultG&&Array.isArray(G.ordem)&&G.ordem.includes(sala.eu)&&G.ordem[0]===p.id){ultG=G.id;larga(G);return}}
    if(document.body.className!=='sala')return;
    const l=$('sl');l.textContent='';g.slice(0,MAX).forEach((p,i)=>{const li=document.createElement('li'),b=document.createElement('i'),n=document.createElement('span');b.style.background=aparencia(p.e.p).j;n.textContent=limpa(p.e.n)+(p.id===sala.eu?' (você)':'');li.className=p.id===sala.eu?'eu':'';li.append(b,n);l.append(li)});
    $('conv').hidden=!sala.codigo;$('codv').textContent=sala.codigo||'';$('temcod').hidden=!ABERTA||g.length>1;
    const dono=d&&d.id===sala.eu,oc=g.slice(0,MAX).find(p=>p.e.e==='corre'),dentro=g.slice(0,MAX).some(p=>p.id===sala.eu);
    $('largar').hidden=!dono||g.length<2||!!oc;
    $('sm').textContent=!dentro?'A sala está cheia. Espere alguém sair.':oc?`Esperando ${limpa(oc.e.n)} terminar a corrida.`:g.length<2?(sala.convidado?'Você já está na sala. A outra pessoa aparece aqui quando estiver com o jogo aberto. Se demorar, confira o código.':ABERTA?'Toque em Convidar e mande o link. Esta tela avisa quando a pessoa entrar.':'Esperando a outra pessoa. Ela precisa abrir este mesmo link e tocar em “Com amigos”.'):dono?'Todo mundo aqui? Dê a largada.':`Esperando ${limpa(d.e.n)} dar a largada.`};
  const larga=G=>{const g=new Map(gente().map(p=>[p.id,p.e]));on={id:G.id,ordem:G.ordem.slice(0,MAX)};todos.forEach((h,i)=>{h.id=on.ordem[i]||null;h.eu=h.id===sala.eu;h.nome=h.id?limpa((g.get(h.id)||{}).n):NOMES[(i+NC-1)%NC];h.veste(h.id?aparencia((g.get(h.id)||{}).p):roupaPC(i||NC));h.tipo=h.eu?'eu':h.id?'gente':'pc';h.al=h.ult=h.cru=null;h.rec=performance.now();if(h.eu)eu=h});faseJ=num(G.fase,1,999,1)|0;inicia(num(G.seed,1,2e9,7)|0)};
  const largar=()=>{const g=gente().slice(0,MAX);if(!sala||g.length<2||g[0].id!==sala.eu)return;const G={id:Math.random().toString(36).slice(2,9),seed:1+Math.random()*1e6|0,ordem:g.map(p=>p.id),fase:P.fase};ultG=G.id;sala.poe({g:G,e:'corre'});setTimeout(()=>{if(sala)larga(G)},120)};
  const soEu=()=>{todos.forEach((h,i)=>{h.eu=!i;h.id=null;h.tipo=i?'pc':'eu';h.nome=i?NOMES[i-1]:P.nome;h.veste(i?roupaPC(i):aparencia(meuVisual()))});eu=todos[0]};
  const descansa=c=>{est='menu';on=null;soEu();limpa1();reta();faseJ=P.fase;tema();zera();som.musica(false);som.descansa();document.body.className=c;tam();detalhes();camera(0,true)};
  const naSala=()=>{descansa('sala');sala.poe({e:'sala',s:null,b:null,n:P.nome||'Alguém',p:meuVisual()});olhaSala()};
  const saiSala=()=>{if(sala){sala.sai();sala=null}ultG=null;descansa('menu');T2.menu()};
  const comAlguem=async()=>{if(entrando)return;som.liga();$('sl').textContent='';$('largar').hidden=true;$('sm').textContent='Abrindo a sala…';document.body.className='sala';if(sala)return naSala();
    const cod=ABERTA?codigo:'';$('conv').hidden=$('temcod').hidden=true;if(cod)$('sm').textContent='Entrando na sala '+cod+'…';
    entrando=true;try{const s=await entra(()=>{mudou=true},()=>{caiu=true;if(!on)foiSala()},cod);if(document.body.className!=='sala'){s.sai();return}caiu=false;sala=s;sala.poe({t0:Date.now(),n:P.nome||'Alguém',p:meuVisual(),e:'sala'});if(ABERTA){codigo=sala.codigo;try{history.replaceState(null,'','#'+codigo)}catch(e){}}naSala()}
    catch(e){console.warn(e);$('sm').textContent=motivo(e.message);if(ABERTA){$('temcod').hidden=false;codigo=''}}finally{entrando=false}};
  let codigo=ABERTA?limpaCodigo(location.hash.slice(1)):'',caiu=false;const pintaCod=()=>{$('alguem').textContent=codigo?'Sala '+codigo:'Com amigos'};pintaCod();
  addEventListener('hashchange',()=>{const c=limpaCodigo(location.hash.slice(1));if(!ABERTA||!c||sala&&sala.codigo===c||est!=='menu')return;if(sala){sala.sai();sala=null}codigo=c;pintaCod();comAlguem()});
  const foiSala=()=>{caiu=false;codigo='';saiSala();pintaCod();T2.aviso('A sala fechou. Para correr de novo com amigos, abra outra sala.')};
  const convida=async()=>{if(!sala||!sala.codigo)return;const url=location.origin+location.pathname+'#'+sala.codigo,b=$('convidar');
    if(navigator.share&&TOQUE){try{await navigator.share({title:'Crina ao Vento',text:'Vem correr comigo! Sala '+sala.codigo,url});return}catch(e){if(e.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(url);b.textContent='Link copiado'}catch(e){$('elo').textContent=url;$('elo').hidden=false}setTimeout(()=>{b.textContent='Convidar'},2500)};
  if(codigo&&P.nome)setTimeout(comAlguem,0);addEventListener('pointerup',()=>{if(sala)som.liga()});
  $('convidar').onclick=convida;$('fcod').onsubmit=e=>{e.preventDefault();const c=limpaCodigo($('cod').value);if(c.length!==5){$('sm').textContent='O código tem 5 letras ou números.';return}if(sala){sala.sai();sala=null}codigo=c;$('cod').value='';comAlguem()};
  const vai=()=>{if(caiu)return foiSala();if(sala)return naSala();on=null;soEu();faseJ=P.fase;inicia(1+Math.random()*1e6|0)};
  const inicia=sm=>{const agora=performance.now();som.liga();est='conta';tam();pista(sm);zera();detalhes();relogio=agora+3800-(on&&sala&&on.ordem[0]!==sala.eu?(sala.atraso||0)*1000:0);barra();$('bp').hidden=!!on;est='conta';cont=4;ult=4;tempo=0;rank=[];fimT=0;faz=0;seq=0;macas();$('fj').textContent='Fase '+faseJ;document.body.className='jogo';som.musica(false);foco()};
  const foco=()=>{if(document.activeElement)document.activeElement.blur()};
  const texto=(t,s=1.1,p)=>{const e=$('grita');e.textContent=t;e.style.fontSize=p?'clamp(24px,3.2vw,40px)':'';e.className='';void e.offsetWidth;e.className='vai';aviso=s};
  const lado=(s,re)=>{if(est!=='corre'&&est!=='conta'||eu.queda>=0||eu.fim)return;const n=eu.f+s;eu.quer=null;if(n<0||n>=NR)return;
    const b=todos.find(h=>h!==eu&&h.f===n&&Math.abs(h.d-eu.d)<1.9&&h.queda<0&&!h.fora);
    const n2=n+s,vaga=b&&b.tipo==='pc'&&!on&&est==='corre'&&n2>=0&&n2<NR&&!todos.some(h=>h!==b&&h.f===n2&&Math.abs(h.d-b.d)<2.6);if(vaga){b.f=n2;b.cede=.35;eu.f=n;return}
    if(b){if(!re){som.esbarra();eu.incl=-s*.22;tremor=.2}b.cede=.35;eu.quer={s,ate:re||tempo+1.4};return}eu.f=n};
  const pula=h=>{if(h.eu&&h.ar>.6&&est==='corre'){h.querP=tempo+.3;return}if(h.queda<0&&h.ar<=0&&(est==='corre'||est==='conta'||h.fim)){h.ar=.001;h.dur=.86;h.usou=false;if(h.eu)som.salto()}};
  const cai=h=>{h.queda=0;h.ar=0;h.v*=.35;h.quedas++;h.vidas--;if(h.eu){if(h.quedas>QUEDAS&&P.vidas>0){P.vidas--;salva()}vidas()}for(let i=0;i<26;i++)po(h.x+rnd(1.6),.2+rnd(.3),-h.d-1+rnd(2),rnd(4),Math.random()*2.5,rnd(4),.25,1.1,0);if(h.eu){som.batida();tremor=1;texto(h.vidas>0?'Caiu!':'Última queda!')}};
  const move=(h,dt)=>{
    if(h.eu&&h.quer){const q=h.quer;if(tempo>q.ate||h.queda>=0)h.quer=null;else lado(q.s,q.ate)}if(h.eu&&h.querP&&h.ar<=0){if(tempo<h.querP)pula(h);h.querP=0}
    const pr=h.d;let al=alvo(pr);
    if(!h.eu){const dif=h.d-(on?Math.max(...todos.filter(o=>o.tipo!=='pc').map(o=>o.d)):eu.d);al*=h.hab*(dif>40?.90:dif>18?.965:h.hab>.965?(dif<-35?1.06:dif<-12?1.03:1):1)}else if(h.eu&&usa('e1'))al*=1.014;
    if(h.boost>0){h.boost-=dt;al*=1.11}if(h.cede>0){h.cede-=dt;al*=h.d<eu.d?.5:1.35;h.v+=(h.d<eu.d?-9:7)*dt}
    if(h.fim)al=Math.max(h.d>FIM+46-(h.f+rank.indexOf(h))*.9?0:6,h.v-9*dt);if(h.fora)al=0;
    if(h.queda>=0){h.queda+=dt*(h.eu&&usa('e2')?1.4:1);h.v=h.queda<.7?Math.max(0,h.v-22*dt):0;if(h.queda>1.55)h.v=2.5;if(h.vidas<=0&&h.eu&&h.queda>1.45){h.queda=1.45;h.v=0;if(!h.fora){h.fora=true;fimT=.001}}if(h.queda>2.1){h.queda=-1;h.imune=1.6;h.solta=false}}
    else{ // preso atras de alguem
      const fr=todos.find(o=>o!==h&&o.f===h.f&&o.d>h.d&&o.d-h.d<3.6&&o.queda<0&&Math.abs(o.x-h.x)<1.6);if(fr){al=Math.min(al,fr.v*(fr.d-h.d<3?.93:.99));if(!h.eu&&!h.fim&&(h.troca-=dt)<0){h.troca=.5+Math.random();const F=fila.find(f=>f.d>h.d-1);for(const n of Math.random()<.5?[h.f-1,h.f+1]:[h.f+1,h.f-1])if(n>=0&&n<NR&&!(F&&F.o[n]&&F.d-h.d<h.v*1.1)&&!todos.some(o=>o!==h&&o.f===n&&Math.abs(o.d-h.d)<3.6)){h.f=n;break}}}
      h.v+=T.MathUtils.clamp(al-h.v,-14*dt,(h.v<10?9:5)*dt)}
    if(h.imune>0)h.imune-=dt;
    if(!h.eu&&!h.fim&&h.queda<0||h.eu&&bot&&est==='corre'){ // quem o computador conduz
      const F=fila.find(f=>f.d>h.d+.5);if(F){const ds=F.d-h.d;
        if(h.vis!==F&&ds<h.v*1.35){h.vis=F;h.erra=!h.eu&&Math.random()<h.erro;let m=-1,best=1e9;for(let l=0;l<NR;l++){const o=F.o[l];let c=Math.abs(l-h.f)*.9+(o?(o.alto?99:.8):0)+Math.random()*.8;for(let k=Math.min(l,h.f);k<=Math.max(l,h.f);k++)if(todos.some(t=>t!==h&&t.f===k&&k!==h.f&&Math.abs(t.d-h.d)<3.2))c+=k===l?30:12;if(c<best){best=c;m=l}}if(!h.eu||h.queda<0)h.f=m}
        const o=F.o[h.f];if(o&&!o.alto&&h.ar<=0&&ds<h.v*.43&&!h.erra)pula(h)}}
    const d0=h.d;h.d+=h.v*dt;const dx=FX[h.f]-h.x,vx=T.MathUtils.clamp(dx*9,-11,11)*(h.queda>=0?0:1);h.x+=vx*dt;h.incl+=(T.MathUtils.clamp(vx*.028+aperto(h.d)*h.v*h.v*.03,-.28,.28)-h.incl)*Math.min(1,dt*10);
    if(h.ar>0){h.ar+=dt/h.dur;if(h.ar>=1){h.ar=0;h.y=0;for(let i=0;i<9;i++)po(h.x+rnd(.8),.1,-h.d+rnd(1.4),rnd(3),.8+Math.random(),2+rnd(2),.2,.7,0);if(h.eu){som.pouso();tremor=Math.max(tremor,.22)}}else h.y=Math.sin(Math.PI*h.ar)*1.42}
    if(h.queda<0&&h.imune<=0&&!h.fim)for(const F of fila){if(F.d<d0-2)continue;if(F.d>h.d+3)break;for(let l=0;l<NR;l++){const o=F.o[l];if(!o||Math.abs(h.x-FX[l])>1.36)continue;const fr=h.d+.75,tr=h.d-.35;if(fr>F.d-o.fundo&&tr<F.d+o.fundo){if(h.y<o.h*.62){if(h.eu||h.erra||o.alto===false){cai(h);h.d=Math.min(h.d,F.d-o.fundo-.4);h.passou=F}break}
        if(h.eu&&!h.usou&&h.ar>.40&&h.ar<.60&&Math.abs(h.d-F.d)<.6){h.usou=true;h.boost=1.7;texto('Salto perfeito!',.8,1)}}}}
    if(h.queda>.7&&h.passou){h.passou=null}
    if(h.queda<0&&h.d>=FIM&&!h.fim){h.fim=+tempo.toFixed(2);rank.push(h);rank.sort(EMP);if(est==='fim')lista();if(h.eu){fimT=0.001;som.nivel.v=.2;if(!on){pago=true;premia()}}}
    if(h.eu&&!h.fim&&!h.fora&&h.queda<0)come(h,d0);
    mostraH(h,dt,vx)};
  const mostraH=(h,dt,vx)=>{
    h.vel=h.v;h.gal+=((h.v>.6?1:0)-h.gal)*Math.min(1,dt*(h.v>.6?5:3));
    h.g.position.set(h.x,h.y,-h.d);h.g.rotation.y=-vx*.022-Math.atan(giro(h.d));h.g.visible=h.eu||h.d-eu.d>(Math.abs(h.x-eu.x)<2?-2.6:-5.4)&&h.d-eu.d<(leve?150:230);
    {const lj=Math.abs(h.d-eu.d);h.espera+=dt;if(h.g.visible&&(leve?h.eu||h.espera>(lj<14?.03:lj<40?.045:.11):lj<45||h.espera>(lj<90?.05:.10))){h.anima(h.espera);h.espera=0}else if(lj>=45)h.passos.length=0}
    if(h.passos.length&&h.v>4&&Math.abs(h.d-eu.d)<45){if(h.eu)som.casco(Math.min(1,h.v/27));else if(Math.abs(h.d-eu.d)<12&&h.passos[0]==='fD')som.casco(.4,.35);
      for(const p of h.passos){const tz=p[0]==='t',lx=(p[1]==='E'?-.15:.15);for(let i=0;i<2;i++)po(h.x+lx+rnd(.2),.08,-h.d+(tz?.4:-.5),rnd(1),.5+Math.random()*.7,1.5+rnd(1.5),.13+Math.random()*.1,.55+Math.random()*.4,0);if(tz)for(let i=0;i<3;i++)po(h.x+lx,.06,-h.d+.5,rnd(2.4),1.6+Math.random()*2.6,2.5+Math.random()*3-h.v*.25,.018+Math.random()*.03,.8,1)}}
  };
  const pos=h=>h.fora?NC:h.fim?rank.indexOf(h)+1:1+todos.filter(o=>o!==h&&(o.fim||!o.fora&&o.d>h.d)).length,tf=t=>`${t/60|0}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  const come=(h,d0)=>{while(iap<ap.length&&ap[iap].s<h.d-6)iap++;const lg=usa('e3')?LX+.9:1.15;for(let i=iap;i<ap.length;i++){const a=ap[i];if(a.s>h.d+1.6)break;if(a.ok||a.s<d0-.6)continue;if(Math.abs(a.x-h.x)<lg&&Math.abs(a.y-1.35-h.y*1.35)<.85){a.ok=true;P.macas++;seq=tempo-tseq<.7?seq+1:0;tseq=tempo;som.maca(seq);for(let k=0;k<7;k++)po(a.x+rnd(.3),a.y,-a.s,rnd(4),1+Math.random()*2,rnd(4)-h.v*.6,.03,.5,1);
      if(P.macas>=100){P.macas-=100;P.vidas++;h.vidas++;texto('+1 vida!');som.vida();vidas();salva()}macas()}}};
  const giraMacas=()=>{const t=uT.value;let q=0;for(let i=Math.max(0,iap-2);i<ap.length;i++){const a=ap[i];if(a.s>eu.d+95)break;if(a.ok)continue;if(a.s<eu.d-1.2){a.ok=true;continue}QA.setFromAxisAngle(EY,t*2.4+a.s);MA.compose(VA.set(a.x,a.y+Math.sin(t*3+a.s)*.07,-a.s),QA,VS.setScalar(.25));AP.setMatrixAt(q++,MA)}AP.count=q;if(q)AP.instanceMatrix.needsUpdate=true};
  const macas=()=>{$('nm').textContent=P.macas},vidas=()=>{const e=$('vd'),n=Math.max(0,eu?eu.vidas:QUEDAS);e.innerHTML='<svg><use href="#coracao"/></svg>'.repeat(Math.min(n,7))+(n>7?'<b>+'+(n-7)+'</b>':'');e.dataset.n=n};
  let ganho=null;const premia=()=>{const l=pos(eu);ganho={l,moedas:[300,200,120][l-1]||0,passou:false};if(l<=3){P.moedas+=ganho.moedas;P.podios++;if(faseJ>=P.fase){P.fase=faseJ+1;ganho.passou=true}}P.hist.unshift({f:faseJ,l,t:+eu.fim.toFixed(1),q:eu.quedas});P.hist.length=Math.min(P.hist.length,40);salva()};
  const ordem=()=>{const falta=todos.filter(h=>!h.fim).sort((a,b)=>(a.fora-b.fora)||b.d-a.d);return[...rank,...falta]};
  const result=()=>{const fora=eu.fora;est='fim';if(!on&&!fora){todos.forEach(h=>{if(!h.fim){h.fim=tempo+Math.max(.2,(FIM-h.d)/(alvo(FIM)*h.hab));rank.push(h)}});rank.sort(EMP)}
    if(fora){ganho=null;P.hist.unshift({f:faseJ,l:0,t:+tempo.toFixed(1),q:eu.quedas});P.hist.length=Math.min(P.hist.length,40);salva()}
    $('denovo').textContent=on?'Voltar para a sala':fora?'Nova partida':ganho&&ganho.passou?'Fase '+P.fase:'Tentar de novo';lista();document.body.className='fim';tam();som.musica(false);if(!fora&&eu.fim)som.festa();sobe();$('denovo').focus({preventScroll:true})};
  const sobe=()=>{if(est!=='fim'||eu.fora||pod.length||rank.length<3)return;pod=rank.slice(0,3);podG.visible=conf.visible=true;todos.forEach(h=>{if(!pod.includes(h))h.g.visible=false});pod.forEach((h,i)=>{h.queda=-1;h.ar=0;h.gal=0;h.vel=0;h.incl=0;h.torto=true});detalhes();camera(0,true)};
  const lista=()=>{const l=ordem(),p=l.indexOf(eu)+1;
    $('rt').textContent=eu.fora?'Fora da corrida':['Você venceu!','Segundo lugar!','Terceiro lugar!'][p-1]||p+'º lugar';
    $('rs').textContent=eu.fora?`Foram ${eu.quedas} quedas. Entre em outra partida para tentar a fase ${faseJ} de novo.`:p<=3?`Subiu ao pódio e ganhou ${[300,200,120][p-1]} moedas para a loja.${ganho&&ganho.passou?' Fase '+P.fase+' liberada!':''}`:`Só os 3 primeiros passam de fase. ${p<=6?'Faltou pouco! ':''}Tente a fase ${faseJ} de novo.`;
    const pd=$('rp');pd.textContent='';if(!eu.fora||rank.length>=3)rank.slice(0,3).forEach((h,i)=>{const d=document.createElement('div'),n=document.createElement('b'),q=document.createElement('span'),t=document.createElement('em');d.className='lug'+(i+1)+(h.eu?' eu':'');d.style.setProperty('--c',cor(h));n.textContent=i+1+'º';q.textContent=h.eu?P.nome||'Você':h.nome;t.textContent=tf(h.fim);d.append(n,q,t);pd.append(d)});
    const ol=$('rl');ol.textContent='';l.forEach((h,i)=>{if(i<3&&pd.children.length)return;const li=document.createElement('li'),b=document.createElement('b'),c=document.createElement('i'),n=document.createElement('span'),t=document.createElement('em');li.className=h.eu?'eu':'';b.textContent=i+1+'º';c.style.background=cor(h);n.textContent=h.eu?(P.nome||'Você'):h.nome;if(h.id&&h.tipo==='pc')n.textContent+=' (saiu)';t.textContent=h.fora?'caiu fora':h.fim?tf(h.fim):'correndo';li.append(b,c,n,t);ol.append(li)});const m=ol.querySelector('.eu');if(m)ol.scrollTop=m.offsetTop-ol.offsetTop-60};
  const cp=new T.Vector3(0,3,8),ca=new T.Vector3(0,1.5,0),A=new T.Vector3(),B=new T.Vector3();let fov=40,ct=0,cx=0;
  const camera=(dt,ja)=>{const em=cam.aspect<.8;ct+=dt;let F,k=Math.min(1,dt*5);
    if(est==='fim'&&pod.length){A.set(Math.sin(ct*.25)*1.1,2.5,ZP+(em?20:11.5));B.set(0,em?-2.9:1.75,ZP);if(!em){A.x+=2.9;B.x+=2.9}F=em?46:40}
    else if(est==='menu'&&(document.body.className==='pessoa'||document.body.className==='cavalo')){const pe=document.body.className==='pessoa',a=pe?.8+Math.sin(ct*.4)*.3:1.12+Math.sin(ct*.3)*.35,z=-eu.d,fx=innerHeight<480?.40:em?.27:.30;F=34;const alt=pe?1.25:3.05,H=Math.max(alt/(1-fx-.13),em?(pe?1.2:3.5)/cam.aspect:0),D=Math.min(6.6,H/2/Math.tan(F*Math.PI/360)),my=pe?2.02:1.22;F=Math.atan(H/2/D)*360/Math.PI;A.set(eu.x+Math.sin(a)*D,my+(pe?.12:.45),z-Math.cos(a)*D);B.set(eu.x,my-H*(fx-.10)/2,z-(pe?.32:.1))}
    else if(est==='menu'&&em){const loja=document.body.className!=='menu',a=.95+Math.sin(ct*.13)*.25,H=loja?7.4:10,cy=loja?.215:.41,D=7,z=-eu.d;F=Math.atan(H/2/D)*360/Math.PI;A.set(eu.x+Math.sin(a)*D,1.6,z-Math.cos(a)*D);B.set(eu.x,1.24-H*(.5-cy),z-.2)}
    else if(est==='menu'){const z=-eu.d,a=.62+Math.sin(ct*.13)*.32;const D=em?7.2:5.6;A.set(eu.x+Math.sin(a)*D+(em?0:.2),1.75,z-Math.cos(a)*D-.2);B.set(eu.x,em?.75:1.42,z-.35);
        if(!em){const s=new T.Vector3().subVectors(B,A).cross(new T.Vector3(0,1,0)).normalize();B.addScaledVector(s,-1.35)}F=em?46:34}
    else{const v=eu.v/27;let D=7.6+(em?2.4:0),H=3.55+(em?.9:0);A.set(eu.x*.72,H+eu.y*.35,-eu.d+D-v*.7);B.set(eu.x*.82,.95+eu.y*.3,-eu.d-7);F=(em?58:50)+15*v*v+(eu.boost>0?5:0);
      if(est==='conta'){const u=T.MathUtils.smoothstep(cont,2.7,3.95);A.x+=u*5.5;A.y-=u*1.5;A.z-=u*7.5;B.z+=u*6.4}
      if(eu.fim){const u=T.MathUtils.smoothstep(fimT,.3,2.6);A.x+=u*4.6;A.y-=u*1.2;A.z-=u*10.5;B.z+=u*(em?6.6:4.7);B.y-=u*.1;F-=u*14}k=Math.min(1,dt*9)}
    if(ja)k=1;cp.x+=(A.x-cp.x)*k;cp.y+=(A.y-cp.y)*k;if(est==='menu'||pod.length)cp.z+=(A.z-cp.z)*k;else cp.z=A.z;ca.x+=(B.x-ca.x)*k;ca.y+=(B.y-ca.y)*k;ca.z=B.z;
    cam.position.copy(cp);const v=est==='corre'?Math.pow(eu.v/27,2)*.014:0,q=v+tremor*tremor*.16;cx+=((corrido()?aperto(eu.d)*eu.v*eu.v*.022:0)-cx)*Math.min(1,dt*2.5);cam.position.x+=Math.sin(ct*47)*q;cam.position.y+=Math.sin(ct*61+1)*q;cam.lookAt(ca);cam.rotateZ(-cx);fov+=(F-fov)*(ja?1:Math.min(1,dt*3));if(Math.abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}tremor=Math.max(0,tremor-dt*2.2)};
  const passo=dt=>{
    uT.value+=dt;uVento.value+=dt;
    if(est==='conta'){cont=on?.2+(relogio-performance.now())/1000:cont-dt;const n=Math.ceil(cont-.6);if(n<ult&&n>0){texto(''+n,.8);som.bip(false);ult=n}if(cont<=.6&&ult>0){ult=0;texto('Já!');som.bip(true)}if(cont<=.2){est='corre';som.musica(true)}}
    if(est==='corre'||est==='fim'&&on)tempo=on?Math.max(0,(performance.now()-relogio)/1000):tempo+dt;
    if(est==='corre'){if(eu.fim||eu.fora){fimT+=dt;if(eu.fim&&!pago&&fimT>1.5){pago=true;premia()}if(fimT>(eu.fora?1.6:3.4))result()}}
    const roda=est==='corre'||est==='fim';if(mudou)olhaSala();if(on&&sala)redor();const euGuio=!on||!sala||guia()===sala.eu;if((tdet-=dt)<0){tdet=.2;detalhes()}if(est==='fim'&&!pod.length&&on)sobe();todos.forEach(h=>{if(pod.length){const i=pod.indexOf(h);h.g.visible=i>=0;if(i<0){if(on){if(h.tipo==='pc'&&euGuio)move(h,dt);else if(h.al)remoto(h,dt)}h.g.visible=false;return}h.gal=h.vel=0;h.g.position.set(podG.userData.x[i],podG.userData.alt[i],ZP);h.g.rotation.y=Math.PI-(i===1?-.35:i===2?.35:0);h.g.scale.setScalar(.92);h.anima(dt);return}h.g.scale.setScalar(1);if(roda){if(h.eu&&h.fora&&h.queda<0)mostraH(h,dt,0);else if(h.eu||h.tipo==='pc'&&euGuio)move(h,dt);else remoto(h,dt)}else if(h.eu&&est==='conta'){ // na contagem ja da para trocar de raia e saltar
      const vx=T.MathUtils.clamp((FX[h.f]-h.x)*9,-8,8);h.x+=vx*dt;h.v=Math.abs(vx)>.6?3:0;if(h.ar>0){h.ar+=dt/h.dur;if(h.ar>=1){h.ar=0;h.y=0;som.pouso()}else h.y=Math.sin(Math.PI*h.ar)*1.42}mostraH(h,dt,vx)}
    else{h.g.position.set(h.x,0,-h.d);h.g.visible=est!=='menu'||h.eu;h.g.rotation.y=0;if(h.g.visible)h.anima(dt)}});
    if(on&&sala&&est!=='menu')envia();
    if(est==='menu')eu.olha=.18;else eu.olha=0;
    for(const F of fila){const v=F.d>eu.d-14&&F.d<eu.d+(leve?150:230);F.o.forEach(o=>{if(o)o.g.visible=v})}
    poeira(dt);giraMacas();const z=pod.length?ZP+6:-eu.d,th=rumo(-z);olha(-z);M.anda(z,th);dirT.copy(dir).applyAxisAngle(EY,th);uSol.value.copy(dirT);uC.value.set(0,0,est==='menu'?z+6:z+4);
    sol.target.position.set(0,0,z-7);sol.position.copy(sol.target.position).addScaledVector(dirT,60);cheia.target.position.set(eu.x,1,z);cheia.position.set(eu.x+3.5,3.5,est==='menu'?z-7:z+8);if(pod.length)cheia.target.position.set(0,1.5,ZP),cheia.position.set(4,4.5,ZP+10);
    som.nivel.v=eu.fim?.25:Math.min(1,eu.d/FIM*1.15);som.batimento();
    if(est!=='menu'){const p=pos(eu);if($('lug').dataset.p!=p){$('lug').dataset.p=p;$('lug').firstChild.nodeValue=p+'º'}$('kmh').firstChild.nodeValue=Math.round(eu.v*2.5);$('tmp').textContent=tf(eu.fim||tempo);marcas()}
  };
  let mk=[];const barra=()=>{const b=$('barra');b.textContent='';$('placas').textContent='';mk=[];const faz=(h,c)=>{const i=document.createElement('i');i.className=c;b.append(i);let e=null;if(h&&h.id&&!h.eu){e=document.createElement('div');e.className='placa';e.textContent=h.nome;e.hidden=true;$('placas').append(e)}if(h)i.style.background=cor(h);mk.push({h,i,e})};faz(null,'lider');todos.forEach(h=>{if(h.id&&!h.eu)faz(h,'')});faz(eu,'eu')};
  const marcas=()=>{for(const m of mk){const h=m.h||todos.reduce((a,b)=>b.d>a.d?b:a);m.i.style.left=T.MathUtils.clamp(h.d/FIM,0,1)*100+'%'}};
  let par=false;const pausa=p=>{if(on||est!=='corre'&&est!=='conta')return;par=p;$('pausa').hidden=!p;som.pausa(p);if(p)$('segue').focus()};
  $('correr').onclick=$('denovo').onclick=vai;$('amigos').onclick=comAlguem;$('largar').onclick=largar;$('irmenu').onclick=()=>{if(sala){$('sairsala').onclick();return}descansa('menu');T2.menu()};$('sairsala').onclick=()=>{codigo='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}pintaCod();saiSala()};
  const PV=new T.Vector3(),placas=()=>{for(const{h,e}of mk){if(!e)continue;if(!corrido()||!h.g.visible||h.d<eu.d-3||h.d>eu.d+120){e.hidden=true;continue}PV.set(h.x+desvio(h.d),2.85+h.y,-h.d).project(cam);if(PV.z>1||Math.abs(PV.x)>1.1){e.hidden=true;continue}e.hidden=false;e.style.transform=`translate(-50%,-100%) translate(${(PV.x*.5+.5)*innerWidth}px,${(-PV.y*.5+.5)*innerHeight}px)`}};
  $('segue').onclick=()=>{pausa(false);foco()};$('desiste').onclick=()=>{pausa(false);$('irmenu').onclick()};$('bp').onclick=()=>{pausa(!par);if(!par)foco()};$('bs').onclick=()=>{$('bs').textContent=som.mudo()?'Som':'Mudo';foco()};
  addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();if(k==='p'||k==='escape'){pausa(!par);return}if(par||est==='menu'||est==='fim')return;
    if(k==='arrowleft'||k==='a')lado(-1);else if(k==='arrowright'||k==='d')lado(1);else if(k==='arrowup'||k==='w'||k===' ')pula(eu);else if(k!=='arrowdown')return;e.preventDefault()});
  const dedos=new Map(),vale=()=>!par&&(est==='corre'||est==='conta'),toca=()=>{document.documentElement.classList.add('toque')};if(TOQUE)toca();
  for(const[id,f]of[['tE',()=>lado(-1)],['tD',()=>lado(1)],['tP',()=>pula(eu)]]){const b=$(id),so=()=>b.classList.remove('ap');b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();b.classList.add('ap');if(vale())f()});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,so)}
  addEventListener('pointerdown',e=>{if(e.pointerType==='touch')toca();if(!vale()||e.target.closest&&e.target.closest('button,input,.ficha'))return;dedos.set(e.pointerId,{x:e.clientX,y:e.clientY,n:0})});
  addEventListener('pointermove',e=>{const q=dedos.get(e.pointerId);if(!q||!vale())return;const x=e.clientX-q.x,y=e.clientY-q.y,m=q.n?64:20;if(Math.max(Math.abs(x),Math.abs(y))<m)return;if(Math.abs(x)>Math.abs(y))lado(Math.sign(x));else if(y<0)pula(eu);q.x=e.clientX;q.y=e.clientY;q.n++});
  addEventListener('pointerup',e=>{const q=dedos.get(e.pointerId);dedos.delete(e.pointerId);if(q&&!q.n&&vale())pula(eu)});addEventListener('pointercancel',e=>dedos.delete(e.pointerId));
  document.addEventListener('touchmove',e=>{if(vale()&&e.cancelable)e.preventDefault()},{passive:false});document.addEventListener('contextmenu',e=>{if(vale())e.preventDefault()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!manual)pausa(true)});addEventListener('pagehide',e=>{if(sala&&!e.persisted&&!ABERTA)sala.sai()});
  let est3=null;const foto=(v,w,h,tipo)=>{if(!est3){const c=new T.Scene();c.background=new T.Color('#b9d7c4');c.add(new T.HemisphereLight('#e8f3ff','#8a8a5a',1.7));const l=new T.DirectionalLight('#fff0d6',3);l.position.set(3,5,-5);c.add(l);const q=new Cavalo({});q.detalhe(0);q.gal=0;c.add(q.g);const p=new T.Mesh(new T.CircleGeometry(1.5,40),new T.MeshBasicMaterial({color:'#7fae8b'}));p.rotation.x=-Math.PI/2;p.scale.set(.62,1.15,1);c.add(p);est3={c,q,k:new T.PerspectiveCamera(26,1,.1,30)}}
    const{c,q,k}=est3,pr=r.getPixelRatio();q.veste(aparencia(v));q.t=2;q.anima(0);k.aspect=w/h;if(tipo==='cavalo'){k.fov=22;k.position.set(6.1,1.7,-2.7);k.lookAt(0,1.27,-.12)}else if(tipo==='rosto'){k.fov=15;k.position.set(1.7,2.45,-2.5);k.lookAt(0,2.24,-.40)}else if(tipo==='icone'){k.fov=22;k.position.set(3.3,2.05,-4.6);k.lookAt(0,1.92,-.86)}else{k.fov=20;k.position.set(1.9,2.3,-2.4);k.lookAt(0,1.93,-.22)}k.updateProjectionMatrix();
    const sh=r.shadowMap.enabled;r.setViewport(0,0,w/pr,h/pr);r.setScissor(0,0,w/pr,h/pr);r.setScissorTest(true);const z=uZ.value.clone();uZ.value.set(0,0,0);r.render(c,k);uZ.value.copy(z);const e=document.createElement('canvas');e.width=w;e.height=h;e.getContext('2d').drawImage(r.domElement,0,r.domElement.height-h,w,h,0,0,w,h);r.setScissorTest(false);r.setViewport(0,0,innerWidth,innerHeight);return e};
  const T2=telas({foto,eu:()=>todos[0],visual:()=>todos[0].veste(aparencia(meuVisual())),pronto:()=>{todos[0].nome=P.nome;if(codigo)comAlguem()},som});
  let manual=false,ant=performance.now(),me=leve?33:16,nq=0,volta=null,fixo=false;
  zera();limpa1();detalhes();camera(0,true);passo(.016);{const g=new T.Group();[...BAIXOS,...ALTOS].forEach(t=>g.add((mod[t]=obstaculo(t)).clone()));cena.add(g);
    const oc=[];cena.traverse(o=>{if(!o.visible){oc.push(o);o.visible=true}});AP.count=1;r.render(cena,cam);r.getContext().finish();oc.forEach(o=>o.visible=false);AP.count=0;cena.remove(g)}tt('antes');r.render(cena,cam);tt('1o quadro');$('carrega').remove();
  const passoMs=()=>corrido()?(leve?33.3:16.6):leve?50:33.3;let pin=false;
  const quadro=a=>{requestAnimationFrame(quadro);if(manual)return;if(par){if(pin){ant=a;return}pin=true}else pin=false;if(a-ant<passoMs()-4)return;const c=(a-ant)/1000;ant=a;const dt=Math.min(on?1:.12,Math.max(0,c)),np=Math.ceil(dt/.052)||1;if(!par){if(est==='conta'&&c>.12&&!on)cont-=Math.min(.5,c-.12);for(let i=0;i<np;i++)passo(dt/np);camera(Math.min(dt,.1));placas()}r.render(cena,cam);
    if(c<.2&&corrido()){me+=(c*1000-me)*(leve?.06:.03);if(++nq>(leve?45:100)&&me>(leve?39:25)){if(qual>0){qual--;nq=0}else if(volta){ // se baixar a nitidez nao ajudou, devolve a nitidez
      if(me>volta.me*.93){dpr=volta.dpr;tam();fixo=true}volta=null;nq=0}
      else if(dpr>piso&&!fixo){volta={me,dpr};dpr=Math.max(piso,dpr*(leve?.8:.88));tam();nq=0}}else if(nq>100)volta=null}};
  requestAnimationFrame(quadro);
  if(location.search.includes('teste'))window.J={TT,cam,foto,get eu(){return eu},todos,comAlguem,largar,get gente(){return gente()},get guia(){return guia()},r,vai,pula,lado,get fila(){return fila},get est(){return est},get rank(){return rank.map(h=>h.nome)},get tempo(){return tempo},bot:b=>bot=b,sim(s,d=1/60){manual=true;for(let i=0;i<s/d;i++){passo(d);camera(d)}r.render(cena,cam)},solta(){manual=false;ant=performance.now()},cai:()=>cai(eu),get me(){return me},get dpr(){return dpr},get qual(){return qual},set qual(v){qual=v},leve,detalhes,get ap(){return ap},P,uK,naraia:l=>{eu.f=l;eu.x=FX[l]},poe:d=>{todos.forEach(h=>h.d+=d-eu.d+0)},result,get info(){return r.info.render},mede:async(n=60)=>{const g=r.getContext(),p=new Uint8Array(4),lê=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);let t=performance.now();for(let i=0;i<n;i++){passo(1/60);camera(1/60)}const c=(performance.now()-t)/n;r.render(cena,cam);lê();t=performance.now();for(let i=0;i<n;i++)r.render(cena,cam);const d=(performance.now()-t)/n;lê();return{contas:c,envio:d,total:(performance.now()-t)/n}},vidas:n=>eu.vidas=n};
}
