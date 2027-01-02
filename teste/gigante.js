import*as T from'./three.module.js?v=270102013121';import{un,geo}from'./apresentador.js?v=270102013121';import{MS}from'./mundo.js?v=270102013121';import{LEVE}from'./curva.js?v=270102013121';
const E=10,LB=.36,LC=.34,TOR=.10,PC=1.2; // escala, coxa, canela, altura do tornozelo, distancia do tornozelo ao meio da pegada
const PAI={tor:'raiz',cab:'tor',mand:'cab',palp:'cab',olhE:'cab',olhD:'cab',sobE:'cab',sobD:'cab',braE:'tor',antE:'braE',maoE:'antE',braD:'tor',antD:'braD',maoD:'antD',coxE:'raiz',canE:'coxE',peE:'canE',coxD:'raiz',canD:'coxD',peD:'canD'};
const N=18,POSE={
 para:[.06,0,.05,.22,.30,.05,.22,.30,.05,0,.06,.45,0,0,0,0,0,0],
 acena:[-.04,0,.05,.20,.35,.5,2.35,.35,0,0,.55,-.3,0,0,0,0,0,0],
 impulso:[.50,0,-1.0,.30,.3,-1.0,.30,.3,-.35,0,.15,.3,0,0,0,0,0,0],
 voo:[.10,0,2.1,.9,.35,2.1,.9,.35,.45,0,.95,-.4,.20,.34,-.12,.26,-.5,-.6],
 passoE:[.22,-.25,-.95,.35,.9,1.05,.2,1.1,-.12,.1,.35,.2,.36,.16,-.34,.34,.25,-1.0],
 passoD:[.22,.25,1.05,.2,1.1,-.95,.35,.9,-.12,-.1,.35,.2,-.34,.34,.36,.16,-1.0,.25],
 apoioE:[.30,0,.2,.95,.5,.2,.95,.5,-.2,0,.5,.5,0,0,-.10,.30,0,-.7],
 apoioD:[.30,0,.2,.95,.5,.2,.95,.5,-.2,0,.5,.5,-.10,.30,0,0,-.7,0],
 pega:[.95,0,.95,.10,.15,.95,.10,.15,.1,0,.1,.3,0,0,0,0,0,0],
 ergue:[-.22,0,2.75,.25,.35,2.75,.25,.35,-.1,0,.75,.6,0,0,0,0,0,0],
 lanca:[.55,0,1.15,.15,.05,1.15,.15,.05,-.3,0,.9,.6,0,0,0,0,0,0],
 levanta:[-.16,0,.5,1.75,.6,.5,1.75,.6,.25,0,.95,.9,0,0,0,0,0,0],
 pisa:[.42,0,-.5,.9,.4,-.5,.9,.4,.15,0,.7,1,0,0,0,0,0,0],
 ri:[-.14,0,.35,.45,1.5,.35,.45,1.5,-.25,0,.9,-.5,0,0,0,0,0,0],
 festaA:[-.08,.18,2.5,.55,.5,2.5,.55,.5,-.2,0,.95,-.6,0,0,0,.14,0,-.3],
 festaB:[-.08,-.18,1.5,.95,1.3,1.5,.95,1.3,-.2,0,.6,-.6,0,.14,0,0,-.3,0]};
const mix=(a,b,k,o=[])=>{for(let i=0;i<N;i++)o[i]=a[i]+(b[i]-a[i])*k;return o},sm=T.MathUtils.smoothstep,cl=T.MathUtils.clamp;
export const reserva=(pl,d)=>{for(const[a,b]of pl.res)if(d>a&&d<b)return b;return 0};
export const planeja=({ale,FIM,FX,faz1,poe,ap})=>{
  const pl={at:[],res:[],pes:[],fora:[]},vz=()=>Array(5).fill(null);let ult=2,lado=ale()<.5?-1:1,pe=ale()<.5?'E':'D',n=0;
  const pegada=(q,l,x,d,re)=>{q.gig={k:'pe',l,re:!!re};pl.pes.push({s:d,x,l,re:!!re,q});if(re)q.g.rotation.y=Math.PI;return q};
  const copia=(o,a,q)=>{for(const l of a)if(!o[l])o[l]={...q,g:null,copia:true}};
  const dois=(d,re)=>{const c=1+(ale()*2|0),x=(FX[c]+FX[c+1])/2,o=vz(),A=re?'D':'E',C=re?'E':'D',a=pegada(faz1('pegada'+A,FX[c],d),A,FX[c],d,re),b=pegada(faz1('pegada'+C,FX[c+1],d),C,FX[c+1],d,re);o[c]=a;o[c+1]=b;poe(d,o);ult=pe==='E'?c:c+1;return{k:'dois',s:d,x,q:[a,b]}};
  const um=d=>{pe=pe==='E'?'D':'E';let l=ult;while(l===ult)l=cl(ult+[-2,-1,1,2][ale()*4|0],0,4);ult=l;const o=vz(),q=o[l]=pegada(faz1('pegada'+pe,FX[l],d),pe,FX[l],d);poe(d,o);
    if(ale()<.5){const m=l>2?l-2:l+2;for(let i=-2;i<3;i++)ap.push({s:d+i*2.5,x:FX[m],y:1.35})}return{k:'um',s:d,x:FX[l],l:pe,q:[q]}};
  const joga=(d,t,sT,xT)=>{const o=vz(),q=[];
    if(t==='fardao'){const m=n>1?2:1,c=ale()*4|0,p=[c];if(m===2){const r=[0,1,2,3].filter(k=>Math.abs(k-c)===2);p.push(r[ale()*r.length|0])}for(const k of p){if(o[k]||o[k+1])continue;const a=o[k]=faz1('fardao',(FX[k]+FX[k+1])/2,d);copia(o,[k+1],a);q.push(a)}}
    else if(t==='cocao')for(let l=0;l<5;l++)q.push(o[l]=faz1('cocao',FX[l],d));
    else{const r=[0,1,2,3,4];for(let i=4;i>0;i--){const j=ale()*(i+1)|0;[r[i],r[j]]=[r[j],r[i]]}for(let i=0;i<(n>1?3:2);i++)q.push(o[r[i]]=faz1('caixote',FX[r[i]],d));for(let i=0;i<5;i++)ap.push({s:d-3+i*2.6,x:FX[r[4]],y:1.35})}
    q.forEach((a,i)=>a.gig={k:'voa',t,i,n:q.length,gi:(ale()-.5)*1.4});poe(d,o);return{k:'joga',t,s:sT,x:xT,d,q}};
  const fora=(s,x)=>['E','D'].map(l=>{const q={t:'pegada'+l,x:x+(l==='E'?-1.5:1.5),s,l,re:false,q:{}};pl.fora.push(q);pl.pes.push(q);return q.q});
  const ciclo=s0=>{n++;pl.at.push(dois(s0,n===1),um(s0+32),um(s0+64),um(s0+96));lado=-lado;const sT=s0+233,xT=lado*9.8;
    pl.at.push({k:'vai',s:sT,x:xT,q:fora(sT,xT)});const ts=['fardao','cocao','caixote'],i=ale()*3|0;[130,163,196].forEach((e,j)=>pl.at.push(joga(s0+e,ts[(i+j)%3],sT,xT)));
    const l=lado<0?(ale()<.5?0:1):(ale()<.5?4:3),p=lado<0?'E':'D',o=vz(),q=o[l]=pegada(faz1('pegada'+p,FX[l],s0+228,{alto:true,h:9,larg:1.5}),p,FX[l],s0+228,true);q.gig.pisao=true;poe(s0+228,o,{pisao:true});pl.at.push({k:'pisa',s:sT,x:xT,d:s0+228,px:FX[l],l:p,q:[q]},{k:'ri',s:sT,x:xT,d:s0+236});pl.res.push([s0-24,s0+262])};
  let s=92;while(s+262<FIM-90){ciclo(s);s+=360}
  pl.at.push(dois(s));let k=1;while(s+32*k<FIM-50){pl.at.push(um(s+32*k));k++}pl.res.push([s-24,FIM]);pl.at.push({k:'vai',s:FIM+40,x:-lado*12.5,fim:true,q:fora(FIM+40,-lado*12.5)},{k:'festa',s:FIM+40,x:-lado*12.5});return pl};
const tecido=m=>{m.onBeforeCompile=s=>{s.vertexShader='attribute float aK;varying float vK;varying vec3 vB;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK;vB=vec3(position.x,-position.z,position.y);');
  s.fragmentShader=`varying float vK;varying vec3 vB;
vec3 xadrez(float u,float v){float a=abs(fract(u/.085)-.5),b=abs(fract(v/.085)-.5),k=(smoothstep(.22,.25,a)+smoothstep(.22,.25,b))*.5,f=max(smoothstep(.035,.018,a),smoothstep(.035,.018,b));return mix(mix(vec3(.838,.694,.434),vec3(.451,.018,.014),k),vec3(.26,.012,.01),f*.7);}
float ponto(float r,float s){return smoothstep(.0042,.0026,abs(r+.0125))*smoothstep(-.45,-.2,sin(s*330.));}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float k=floor(vK+.5);vec3 c=diffuseColor.rgb;if(k==1.)c*=xadrez(atan(vB.y,vB.x-.01)*.25702,vB.z);
else if(k==2.){vec3 q=vec3(vB.x+.03,abs(vB.y)-.425,vB.z-1.06),e=vec3(-.0662,.4138,-.9079);float s=dot(q,e);if(s>-.054)c*=vec3(.838,.694,.434)*(.9+.1*smoothstep(.002,.005,abs(s+.045)));else{q-=e*s;c*=xadrez(atan(q.x,q.y*.91+.0)*.10822,s);}}
else if(k==3.){float y=abs(vB.y),z=vB.z-1.085,a=y-.078,b=max(z-.060,-z-.072+y*.30),r=max(a,b);c=mix(c,vec3(.694,.366,.042),ponto(r,a>b?z:vB.y));c*=1.-.35*smoothstep(.004,.001,abs(z-.036))*step(r,-.014);}
else if(k==4.){vec2 p=abs(vec2(vB.y+.150,vB.z-.475))-vec2(.066,.068);c=mix(c,vec3(.838,.694,.434),ponto(max(p.x,p.y),p.x>p.y?vB.z:vB.y));}
else if(k==5.){float z=abs(vB.z-.198);c=mix(c,c*vec3(6.6,4.0,2.15),smoothstep(.027,.0245,z));c=mix(c,vec3(.694,.366,.042),.8*smoothstep(.0032,.0018,abs(vB.z-.238))*smoothstep(-.45,-.2,sin(atan(abs(vB.y)-.15,vB.x)*26.)));}
diffuseColor.rgb=c;}`)};m.customProgramCacheKey=()=>'gig1';return m};
let M=null,pede=null;export const buscaGigante=()=>pede||(pede=fetch('./gigante.json').then(async r=>{if(!r.ok)throw Error('gigante');M=await r.json()}).catch(()=>{pede=null}));
export const gigante=({cena,po,som,abala,diz,sombra,calmo,peca})=>{
  const GRI={urro:2.0,ataque:1.0,pisa:.85,rosna:1.5};let gr=0,gF='',jaUrrou=false;const grita=(n,v=1)=>{const k=cl(1.25-Math.abs(R.s-eu.d)/190,.35,1)*v;som.ogro(n,k);gr=GRI[n];gF=n;if(n==='urro')abala(calmo()?.12:.34)};
  let B=null,g=null,pl=null,i=0,u=0,t=0,pis=2,pf=-1,R={s:92,x:0,y:0,w:-1},pos=POSE.para.slice(),de=pos.slice(),r0=null,acao=null,T_=1,bateu=false,falou={},som1=0,parado=0,aba=.1;const pl0={E:null,D:null},V=new T.Vector3(),W=new T.Vector3(),Q=new T.Quaternion(),Q2=new T.Quaternion(),MX=new T.Matrix4(),XX=new T.Vector3(),YY=new T.Vector3(),ZZ=new T.Vector3(),HM={E:new T.Vector3(),D:new T.Vector3()};
  const bl=[];for(let k=0;k<2;k++){const o=new T.Mesh(sombra[0],sombra[1].clone());o.renderOrder=1;o.frustumCulled=false;o.visible=false;cena.add(o);bl.push(o)}bl[1].material.color.set('#7a0c0c');
  const monta=()=>{if(g||!M)return!!g;g=new T.Group();B={};const L=[],os=M.os;for(const n in os){const b=new T.Bone(),p=PAI[n]?os[PAI[n]]:[0,0,0];b.position.set(os[n][0]-p[0],os[n][1]-p[1],os[n][2]-p[2]);B[n]=b;L.push(b);if(PAI[n])B[PAI[n]].add(b)}B.raiz.y0=B.raiz.position.y;
    const q=geo(M.c);q.deleteAttribute('rm');q.setAttribute('skinIndex',new T.BufferAttribute(un(M.c.si,Uint8Array),4));q.setAttribute('skinWeight',new T.BufferAttribute(un(M.c.sw,Uint8Array),4,true));
    if(M.c.k)q.setAttribute('aK',new T.BufferAttribute(un(M.c.k,Uint8Array),1));const o=new T.SkinnedMesh(q,tecido(MS({vertexColors:true,roughness:.78})));o.add(B.raiz);o.updateMatrixWorld(true);o.bind(new T.Skeleton(L));o.frustumCulled=false;o.castShadow=!LEVE;g.add(o);g.scale.setScalar(E);g.rotation.order='YXZ';g.visible=false;cena.add(g);return true};
  const perna=(l,A,ponta,plano)=>{const c=B['cox'+l],k=B['can'+l],p=B['pe'+l],h=M.os['cox'+l],by=B.raiz.position.y-B.raiz.y0;V.set(A[0]-h[0]-B.raiz.position.x,A[1]-h[1]-by,A[2]-h[2]);let d=V.length();const m=LB+LC-.004;if(d>m){V.multiplyScalar(m/d);d=m}if(d<.36){V.multiplyScalar(.36/d);d=.36}
    const a=(LB*LB-LC*LC+d*d)/(2*d),f=Math.sqrt(Math.max(0,LB*LB-a*a));YY.copy(V).divideScalar(d);XX.set(1,0,0).addScaledVector(YY,-YY.x).normalize();W.copy(YY).multiplyScalar(a).addScaledVector(XX,f); // joelho
    const osso=(o,v)=>{YY.copy(v).negate().normalize();XX.set(1,0,0).addScaledVector(YY,-YY.x);if(XX.lengthSq()<.02)XX.set(0,-Math.sign(YY.x)||1,0).addScaledVector(YY,-YY.y*-Math.sign(YY.x));XX.normalize();ZZ.crossVectors(XX,YY);MX.makeBasis(XX,YY,ZZ);o.setFromRotationMatrix(MX)};
    osso(Q,W);c.quaternion.copy(Q);V.sub(W);osso(Q2,V);k.quaternion.copy(Q).invert().multiply(Q2);Q.setFromAxisAngle(W.set(0,0,1),ponta);p.quaternion.copy(Q2).invert().multiply(Q)};
  const aplica=(dt)=>{const p=pos,b=B;b.tor.rotation.set(0,p[1],-p[0]*.75);b.raiz.rotation.set(0,0,0);b.cab.rotation.set(0,p[9]-p[1]*.6,p[8]+p[0]*.35);b.braE.rotation.set(p[3],0,p[2],'XYZ');b.antE.rotation.set(0,0,p[4]);b.braD.rotation.set(-p[6],0,p[5],'XYZ');b.antD.rotation.set(0,0,p[7]);b.maoE.rotation.z=b.maoD.rotation.z=.12;
    if(gr>0){gr-=dt;const k=Math.min(1,gr*5)*(gF==='rosna'?.45:1)*(.9+.1*Math.sin(t*41));p[10]+=(1.25*k-p[10])*Math.min(1,dt*14);p[11]+=(1-p[11])*Math.min(1,dt*9);if(gF==='urro')p[8]+=(-.30-p[8])*Math.min(1,dt*6)}b.mand.rotation.z=-.50*cl(p[10],0,1.25);b.sobE.position.y=b.sobE.y0-.012*p[11];b.sobD.position.y=b.sobD.y0-.012*p[11];b.sobE.rotation.x=.42*p[11];b.sobD.rotation.x=-.42*p[11];
    if(pf<0&&(pis-=dt)<0)pf=0;if(pf>=0&&(pf+=dt/.2)>=1){pf=-1;pis=1.6+Math.random()*3}b.palp.rotation.z=-(.10+.10*Math.max(0,p[11]))-(pf>=0?Math.sin(Math.PI*pf)*1.05:0)+.34*(p[10]>.8&&p[11]<.5?1:0)};
  const local=(l,s,x,y)=>{V.set(x-R.x,y-R.y,-(s-R.s)).divideScalar(E).applyAxisAngle(ZZ.set(0,1,0),-g.rotation.y);return[V.x,V.y,V.z]}; // ponto da pista visto do corpo
  const pes=()=>{B.raiz.position.y=B.raiz.y0+R.ag;for(const l of['E','D']){const z=M.os['cox'+l][2],k=l==='E'?12:14,f=pl0[l];if(f&&f.liv===undefined){const a=local(l,f.s,f.x,f.y||0);a[1]+=TOR;perna(l,a,f.pt||0)}else if(f)perna(l,f.liv,f.pt||0);else perna(l,[pos[k],TOR+pos[k+1],z],pos[l==='E'?16:17])}};
  const planta=(l,c,x,re)=>{pl0[l]={s:c+(re?PC:-PC),x}},solta=l=>{pl0[l]=null};
  const terra=(x,s,n,f=1)=>{const m=LEVE?n>>1:n;for(let k=0;k<m;k++){const a=Math.random()*6.3,r=1.2+Math.random()*1.2;po(x+Math.cos(a)*r,.2,-s+Math.sin(a)*r*1.6,Math.cos(a)*(3+Math.random()*6)*f,3+Math.random()*8*f,Math.sin(a)*(3+Math.random()*6)*f,k%3?.20+Math.random()*.25:.16+Math.random()*.22,1.1,k%3?0:1)}};
  const bate=(c,x,f)=>{const e=c-eu.d;terra(x,c,26,f);if(e>-30&&e<170){const k=cl(1.15-e/150,.15,1)*f;abala((calmo()?.2:.46)*k);som.pisada(k)}};
  let eu={d:0,v:0};
  const abre=q=>{if(!q.pronto){q.pronto=true;q.g.visible=true}};
  const lanca=(q,k)=>{const a=q.gig;a.u=0;a.p0=new T.Vector3();const m=k%2?HM.E:HM.D;a.p0.copy(a.n===1?W.copy(HM.E).add(HM.D).multiplyScalar(.5).setY(HM.E.y+1.6):m);a.solto=true};
  const gatilho=a=>a.k==='dois'?a.s-72:a.k==='um'?a.s-82:a.k==='vai'?a.fim?a.s-130:a.s-168:a.k==='joga'?a.d-37-eu.v*.55:a.k==='pisa'?a.d-9-eu.v*.34:a.k==='ri'?a.d:0;
  const dura=a=>a.k==='um'?1.0:a.k==='dois'?1.75:a.k==='vai'?1.5:a.k==='joga'?1.18:a.k==='pisa'?.95:a.k==='ri'?.25:1e9;
  const comeca=a=>{acao=a;u=0;bateu=false;de=pos.slice();r0={...R};const falta=(gatilho(a)-eu.d)/Math.max(9,eu.v);T_=cl(falta,dura(a)*(a.k==='joga'||a.k==='pisa'?.85:.62),dura(a)*(a.k==='dois'?1.5:1.12));if(a.k==='pisa')T_=dura(a);if(a.k==='dois')grita('urro');else if(a.k==='vai')grita(a.fim?'urro':'rosna')};
  const ALT={fardao:1.72,cocao:.62,caixote:0};
  const passo=(a,dt)=>{u=Math.min(1,u+dt/T_);const f=R.w>0;
    if(a.k==='um'||a.k==='dois'||a.k==='vai'){const sl=a.k!=='um',p0=.20,p1=.84,alt=a.k==='um'?3.4:a.k==='vai'?5.5:15+Math.max(0,(a.s-r0.s)-90)*.04,ds=a.k==='um'?PC*.2:PC,lx=a.k==='um'?a.x+(a.l==='E'?1.5:-1.5):a.x,ls=a.s-ds,k=cl((u-p0)/(p1-p0),0,1),q=sm(u,.0,p0),v=Math.sin(Math.PI*k);
      if(u<p0){mix(de,POSE.impulso,q,pos);R.ag=-.17*q+(1-q)*r0.ag}
      else{if(!a.solto){a.solto=true;solta('E');solta('D');R.w=1;de=pos.slice();r0.ag=R.ag;g.rotation.y=R.gy}
        R.s=r0.s+(ls-r0.s)*k;R.x=r0.x+(lx-r0.x)*k;R.y=alt*v*(k<1?1:0);const ar=a.k==='um'?POSE['passo'+a.l]:POSE.voo,ch=a.k==='um'?POSE['apoio'+a.l]:POSE.impulso;
        if(u<p1){mix(de,ar,sm(k,0,.45),pos);if(k>.7&&sl)mix(pos,POSE.para,sm(k,.7,1)*.8,pos);if(a.k==='um'&&k>.72){const m=sm(k,.72,1),j=a.l==='E'?12:14;pos[j]+=(.10-pos[j])*m;pos[j+1]*=1-m}R.ag=r0.ag*(1-sm(k,0,.25))}
        else{if(!bateu){bateu=true;de=pos.slice();R.y=0;if(a.k==='um')planta(a.l,a.s,a.x);else{const o=a.k==='dois'?1.375:1.5;planta('E',a.s,a.x-o);planta('D',a.s,a.x+o)}(a.q||[]).forEach(abre);bate(a.s,a.x,a.k==='um'?.8:a.k==='dois'?1.5:.9)}
          const m=(u-p1)/(1-p1);mix(de,ch,sm(m,0,.6),pos);R.ag=-.20*Math.sin(Math.PI*Math.min(1,m*.75+.1));R.y=0}}
      bl[0].visible=u<p1&&k>0;if(bl[0].visible){const e=a.k==='dois'?sm(k,.15,1):1;bl[0].position.set(R.x+(a.x-R.x)*(a.k==='dois'?1:0),0,-(a.k==='dois'?a.s:R.s));bl[0].scale.set(3.6*(.5+.5*e),1,3.6*(.5+.5*e));bl[0].material.opacity=.46*(a.k==='dois'?e:1-.5*v)}}
    else if(a.k==='joga'){const m=u;if(R.w>0)R.w=-1;if(m<.30)mix(de,POSE.pega,sm(m,0,.28),pos);else if(m<.66)mix(POSE.pega,POSE.ergue,sm(m,.30,.60),pos);else mix(POSE.ergue,POSE.lanca,sm(m,.68,.82),pos);if(m>.84)mix(POSE.lanca,POSE.para,sm(m,.86,1),pos);R.ag=-.10*Math.sin(Math.PI*cl(m/.6,0,1));
      if(m>.24&&!a.pego){a.pego=true;a.q.forEach(q=>{q.gig.mao=true;q.g.visible=true});diz(a.t,falou)}if(m>.77&&!a.foi){a.foi=true;a.q.forEach(lanca);som.sopro(1);grita('ataque')}}
    else if(a.k==='pisa'){if(R.w>0)R.w=-1;const l=a.l,z=M.os['cox'+l][2];if(!a.y0){a.y0={...pl0[l]};solta(l)}const k=sm(u,.0,.50),q=u>.70?cl((u-.70)/.16,0,1):0;
      mix(de,POSE.levanta,k,pos);if(q)mix(POSE.levanta,POSE.pisa,q,pos);const X=a.px,cs=a.d+PC,A=local(l,a.y0.s,a.y0.x,0),C=local(l,cs,X,0),h=3.9*k*(1-q*q)/E,fr=.26*k*(1-q),w=sm(u,.10,.62);pl0[l]={liv:[A[0]+(C[0]-A[0])*w+fr,TOR+A[1]+h,A[2]+(C[2]-A[2])*w],pt:.35*k*(1-q)};R.x=r0.x+(a.x+(X-a.x)*.40-r0.x)*sm(u,.1,.9);R.ag=-.05*k-.13*q;
      bl[1].visible=true;bl[1].position.set(X,.03,-a.d);bl[1].scale.set(1.5+.1*Math.sin(t*22),1,2.5+.1*Math.sin(t*22));bl[1].material.opacity=.25+.4*sm(u,0,.7);if(!a.disse){a.disse=true;diz('pisa',falou);grita('pisa',1.1)}
      if(q>=1&&!bateu){bateu=true;planta(l,a.d,X,true);a.q.forEach(abre);bate(a.d,X,1.4);bl[1].visible=false}if(bateu){planta(l,a.d,X,true)}}
    else if(a.k==='ri'){mix(de,POSE.ri,sm(u,0,.6),pos);bl[1].visible=false}
    else if(a.k==='festa'){if(R.w>0)R.w=-1;const c=.5-.5*Math.cos(t*6.2);mix(POSE.festaA,POSE.festaB,c,pos);if(t<a.t0+.4||!a.t0){a.t0=a.t0||t;mix(de,pos,cl((t-a.t0)/.4,0,1),pos)}solta('E');solta('D');R.y=Math.abs(Math.sin(t*6.2))*.9;R.ag=-.05}
    if(u>=1)return true};
  const espera=dt=>{const a=acao;parado+=dt;let P_=POSE.para;if(est==='conta'||i===1&&eu.d<14)P_=POSE.acena;else if(a&&a.k==='um')P_=POSE['apoio'+a.l];else if(a&&a.k==='ri')P_=POSE.ri;const k=Math.min(1,dt*6);mix(pos,P_,k,pos);R.ag+=(-.03-R.ag)*k;const s=Math.sin(t*2.1);pos[0]+=s*.004;if(P_===POSE.acena)pos[7]=.35+.5*Math.sin(t*7);if(a&&a.k==='um'){pos[3]+=Math.sin(t*5)*.05;pos[6]-=Math.sin(t*5)*.05}if(!gr&&Math.random()<dt*.22&&est==='corre')grita('rosna',.8);if(a&&a.k==='ri')pos[0]-=Math.abs(Math.sin(t*11))*.035};
  let est='menu';
  return{get g(){return g},get alto(){const d=R.s-eu.d;if(!pl||!g||!g.visible||d<10||d>120)return 0;const s=T.MathUtils.smoothstep;return s(d,10,20)*(1-s(d,66,120))},get R(){return R},get i(){return i},get acao(){return acao},get perto(){const d=R.s-eu.d;return pl&&g?cl(1.35-Math.abs(d)/95,0,1):0},buracos:()=>pl?pl.pes:[],
    comeca(p){if(pl)for(const q of pl.fora)if(q.q.g)cena.remove(q.q.g);pl=p;i=0;u=0;acao=null;falou={};jaUrrou=false;gr=0;bl.forEach(b=>b.visible=false);solta('E');solta('D');pos=POSE.para.slice();if(!p){if(g)g.visible=false;return}for(const q of pl.fora){const o=q.q.g=peca(q.t);o.position.set(q.x,0,-q.s);o.visible=false;cena.add(o)}const a=pl.at[0];R={s:a.s+PC,x:a.x,y:0,w:-1,ag:0,gy:-Math.PI/2};
      a.q.forEach(abre);planta('E',a.s,a.x+1.375,true);planta('D',a.s,a.x-1.375,true);i=1;acao={k:'dois'}},
    passo(dt,h,e){if(!pl)return;if(!monta())return;if(!B.sobE.y0){B.sobE.y0=B.sobE.position.y;B.sobD.y0=B.sobD.position.y;R.gy=-Math.PI/2}eu=h;est=e;t+=dt;dt=Math.min(dt,.05);
      if(acao&&acao.viva){if(passo(acao,dt)){if(acao.k!=='festa'){acao.viva=false;parado=0}}}
      else{const a=pl.at[i];if(a&&(a.k==='festa'||e!=='conta'&&eu.d>gatilho(a)-Math.max(9,eu.v)*dura(a))){i++;comeca(a);a.viva=true}else{espera(dt);if(e==='corre'&&!jaUrrou){jaUrrou=true;grita('urro')}}}
      const al=R.w>0?Math.PI/2:-Math.PI/2;let df=al-R.gy;const sp=dt*(acao&&acao.viva&&acao.k!=='joga'?7:5);if(Math.abs(df)>.001&&R.gy!==al){R.gy+=cl(df,-sp,sp);if(R.w<0&&(!acao||acao.k!=='pisa')){const c=Math.cos(R.gy),s=Math.sin(-R.gy);if(pl0.E&&pl0.D){pl0.E.x=R.x+1.5*-Math.sin(R.gy);pl0.E.s=R.s+1.5*-Math.cos(R.gy);pl0.D.x=R.x-1.5*-Math.sin(R.gy);pl0.D.s=R.s+1.5*Math.cos(R.gy)}}}
      g.rotation.y=R.gy;g.position.set(R.x,R.y,-R.s);const d=R.s-eu.d;g.visible=d>-14&&d<(LEVE?210:300);for(const q of pl.fora){const k=q.s-eu.d;q.q.g.visible=!!q.q.pronto&&k>-16&&k<230}if(acao&&!acao.viva&&!(acao.k==='um'))bl[0].visible=!(R.y>0)&&g.visible;if(!acao||!acao.viva){bl[0].position.set(R.x,0,-R.s);bl[0].scale.set(3.4,1,2.6);bl[0].material.opacity=.34}
      aplica(dt);pes();g.updateMatrixWorld(true);for(const l of['E','D'])HM[l].set(0,-.12,0).applyMatrix4(B['mao'+l].matrixWorld)},
    coisa(q,e,F,dt){const a=q.gig,p=q.g.position,esc=a.t==='cocao'?.7:1;
      if(a.k==='pe'){if(!q.pronto&&e<(a.pisao?-2:22))abre(q);q.g.visible=q.g.visible&&!!q.pronto;return}
      if(!a.solto&&e<15){a.solto=true;a.u=9;a.p0=new T.Vector3(q.x,3,-F.d)}if(!a.al){a.al=new T.Mesh(sombra[0],sombra[1]);a.al.renderOrder=1;a.al.frustumCulled=false;a.al.visible=false;q.g.parent.add(a.al);q.g.al=a.al;q.g.scale.setScalar(esc)}
      const yc=ALT[a.t]*(a.t==='cocao'?1:1);
      if(!a.solto){q.g.visible=q.g.visible&&!!a.mao&&!!g&&g.visible;if(q.g.visible){const m=a.n===1?null:a.i%2?HM.E:HM.D;if(m)p.copy(m);else p.copy(HM.E).add(HM.D).multiplyScalar(.5);p.y+=a.t==='caixote'?-.4:a.n===1?1.2:.3;if(a.n>2){p.x+=Math.sin(a.i*2.4)*.9;p.y+=Math.cos(a.i*2.4)*.7}}a.al.visible=false;return}
      a.u+=dt/.80;const k=Math.min(1,a.u),b=a.u>1?a.u-1:0,x1=q.x,z1=-F.d;a.al.visible=q.g.visible&&k<1;a.al.position.set(x1,.02,z1);a.al.scale.setScalar((a.t==='fardao'?2.3:a.t==='cocao'?.9:1.6)*(.45+.55*k));
      if(k<1){p.set(a.p0.x+(x1-a.p0.x)*k,a.p0.y+(yc-a.p0.y)*k+Math.sin(Math.PI*k)*5.5,a.p0.z+(z1-a.p0.z)*k);q.g.rotation.set((1-k)*(a.t==='caixote'?5:9),(1-k)*a.gi*2+a.gi*(a.t==='caixote'?.25:1),(1-k)*a.gi*3);return}
      if(!a.caiu){a.caiu=true;const pt=e>-5&&a.u<8;if(pt){const n=LEVE?8:18;for(let j=0;j<n;j++)po(x1+(Math.random()-.5)*2.4,.3,z1+(Math.random()-.5)*2,(Math.random()-.5)*9,2+Math.random()*6,(Math.random()-.5)*8,a.t==='fardao'?.12:.16,1.1,a.t==='caixote'?j%2:a.t==='fardao'?3:0);if(a.i===0||a.t!=='cocao'){som.tombo();if(a.t==='caixote')som.estalo();abala((calmo()?.1:.28)*cl(1.2-e/60,.2,1))}}}
      const bo=b*.8<1?Math.abs(Math.sin(b*.8*Math.PI*2))*Math.exp(-b*3.2)*(a.t==='caixote'?.35:1.1):0;p.set(x1,yc+bo,z1);q.g.rotation.set(a.t==='caixote'?0:Math.exp(-b*3)*Math.sin(b*9)*.35,a.gi*(a.t==='caixote'?.25:1),0)}}};
