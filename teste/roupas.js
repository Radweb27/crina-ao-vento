import * as T from './three.module.js?v=270102013121';
export const JAQ=[{a:'#efe3c8',b:'#b81d22',g:'#b81d22'},{a:'#7e1528',b:'#efe3c8'},{a:'#1b3899',b:'#efe3c8'},{a:'#105a37',b:'#f0b021'},{a:'#272523',b:'#b9782f'},{a:'#b9782f',b:'#472a1b'},{a:'#a2465f',b:'#cdc5bf'},{a:'#0d7775',b:'#efe3c8'},
 {a:'#e9dcc0',b:'#e9dcc0',g:'#d6c6a4'}]; // 9: a camiseta de quem esta comecando (nao se vende)
export const BOT=[{m:'bota1',a:'#4c2a1b',b:'#3a2016',c:'#efe0c4',t:1.190,k:.23,r:9},{m:'bota2',a:'#232325',b:'#1a1a1c',c:'#e9d9bd',t:1.016,r:.110},{m:'bota3',a:'#a9622a',b:'#43271a',c:'#efe0c4',t:1.112,r:.262},{m:'bota2',a:'#6e4427',b:'#e6d8bb',c:'#5b3820',t:1.016,r:.110,q:1}]; // 4: a botina simples de quem esta comecando
export const LUV=[{m:'punho1',a:'#4a291b',b:'#efe0c4',c:'#4a291b'},{m:'punho2',a:'#a81b20',b:'#efe0c4',c:'#a81b20'},{m:'punho2',a:'#1f3f99',b:'#efe0c4',c:'#222225'}];
let R=null;const G={},I4=new T.Matrix4();export const poeRoupas=j=>{R=j};
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const molde=(nome,corpo,leve)=>{const c=nome==='gola'?corpo:corpo[0]==='r'?'r':nome[0]==='b'?'pF':corpo,homem=nome[0]==='b'&&corpo==='pM',k=(leve?'m_':'')+nome+'_'+c,id=k+homem;if(G[id])return G[id];const q=R[k];if(!q)return null;
  const n=q.n,d=q.par?2:1,p0=dec(q.p,Int16Array),n0=dec(q.q,Int8Array),a0=dec(q.a,Uint8Array),c0=dec(q.c,Uint8Array),l0=dec(q.l,Uint16Array),s0=dec(q.s,Uint8Array),w0=dec(q.w,Uint8Array),i0=dec(q.i,Uint16Array),P=new Float32Array(n*3*d),N=new Int8Array(n*3*d),A=new Uint8Array(n*d),C=new Uint8Array(n*d),L=new Uint16Array(n*2*d),B=new Uint8Array(n*4*d),W=new Uint8Array(n*4*d),X=new Uint16Array(i0.length*d),ss=T.MathUtils.smoothstep;
  for(let e=0;e<d;e++){const o=e*n;for(let i=0;i<n;i++){let x=p0[i*3]*1e-4,y=p0[i*3+1]*1e-4,z=p0[i*3+2]*1e-4;if(homem){x=.436+(x-.436)*(1.02+.06*ss(y,.93,.99));z=-(.094+(-z-.084)*1.08)}const j=o+i,m=e?-1:1;P[j*3]=x;P[j*3+1]=y;P[j*3+2]=z*m;N[j*3]=n0[i*3];N[j*3+1]=n0[i*3+1];N[j*3+2]=n0[i*3+2]*m;A[j]=a0[i];C[j]=c0[i];L[j*2]=l0[i*2];L[j*2+1]=l0[i*2+1];
    for(let t=0;t<2;t++){const b=s0[i*2+t];B[j*4+t]=e?R._d[b]??b:b;W[j*4+t]=w0[i*2+t]}}
   for(let i=0;i<i0.length;i+=3){const f=e*i0.length+i;X[f]=i0[i]+o;X[f+1]=i0[i+(e?2:1)]+o;X[f+2]=i0[i+(e?1:2)]+o}}
  const g=new T.BufferGeometry(),s=(a,v,t,z)=>g.setAttribute(a,new T.BufferAttribute(v,t,z));s('position',P,3);s('normal',N,3,true);s('ao',A,1,true);s('pa',C,1);s('lc',L,2,true);s('skinIndex',B,4);s('skinWeight',W,4,true);g.setIndex(new T.BufferAttribute(X,1));g.computeBoundingSphere();return G[id]=g};
const mat=(u,RUIDO)=>{const m=new T.MeshStandardMaterial({roughness:.6});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,pa;attribute vec2 lc;varying vec3 vL;varying vec2 vQ,vU;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vQ=vec2(ao,pa);vU=lc;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;varying vec2 vQ,vU;uniform vec3 uPa,uPb,uPc;uniform float uD;float brP,meP;'+RUIDO)
  .replace('#include <color_fragment>',`float p=floor(vQ.y+.5),am=mix(.35,1.,smoothstep(.1,.95,vQ.x));vec3 c=uPa;brP=.44;meP=0.;
   if(p<20.5){float u=vU.x*.35-.1,w=vU.y*.45-.12;c*=(.80+.34*n3(vL*vec3(70.)))*(.94+.12*n3(vL*vec3(500.)));
    if(uD>1.5&&uD<2.5&&abs(u)<.027-.006*smoothstep(.05,.0,w)&&w>.008){c=uPc*(.80+.22*step(.45,fract(u*210.)));brP=.9;}}
   else if(p<21.5){c=uPb*(.85+.3*n3(vL*vec3(120.)));brP=.7;}
   else if(p<22.5){c=uPc*(.92+.14*n3(vL*vec3(300.)));brP=.7;}
   else if(p<23.5){c=vec3(.80,.47,.10);brP=.28;meP=.75;}
   else if(p<25.5)c*=.72*(.9+.2*n3(vL*vec3(300.)));
   else if(p<30.5){float v=vU.y,h=abs(vU.x-.5);c*=.88+.2*n3(vL*vec3(260.));brP=.62;
    if(uD<11.5){if(v<.16){c=uPb;brP=.9;}else if(abs(v-.86)<.022)c*=.5;}
    else if(uD<12.5){if(v>.24&&v<.80&&h<.30)c=uPb*(.92+.14*n3(vL*vec3(300.)));}
    else{c=uPc;if(v>.30&&v<.74)c=uPa;}}
   else if(uPc.r<-2.){if(vU.y>.585)discard;if(vU.y<.47)c=uPb*.95;c*=.90+.16*n3(vL*vec3(420.,300.,420.));if(abs(vU.y-.47)<.012)c*=.6;brP=.92;}
   else{float h=abs(vU.x-.5);c*=.9+.2*n3(vL*vec3(300.));brP=.86;if(h<.0055)c*=.42;else if(h<.011)c*=1.12;float l=(vU.y-.62)*.2,b=-.052;if(l<b&&uD<.5){c=uPb;if(h<.0055)c*=.5;if(uPc.r>=0.&&h<.071)c=uPc;c*=.9+.2*n3(vL*vec3(300.));}if(uD<.5&&abs(l-b)<.0016)c*=.5;}
   diffuseColor.rgb=c*am;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=brP;').replace('#include <metalnessmap_fragment>','float metalnessFactor=meP;')};m.customProgramCacheKey=()=>'roupa';return m};
export class Roupa{constructor(ruido,tipo){const u=this.u={uD:{value:0}};for(const k of['uPa','uPb','uPc'])u[k]={value:new T.Color()};this.tipo=tipo;this.m=new T.SkinnedMesh(new T.BufferGeometry(),mat(u,ruido));this.m.bindMode='detached';this.m.castShadow=false;this.m.receiveShadow=true;this.m.frustumCulled=false}
  veste(n,corpo,leve,sk){const t=this.tipo,q=(t==='ja'?JAQ:t==='bt'?BOT:LUV)[n-1];if(!q||!R)return null;this.n=n;const u=this.u,g=t==='ja'?q.g||q.a:q.a;u.uPa.value.set(g);if(t==='ja'){u.uPb.value.set(q.a);if(n===9)u.uPc.value.setRGB(-3,-3,-3);else if(n===8)u.uPc.value.set(q.b);else u.uPc.value.setRGB(-1,-1,-1)}else{u.uPb.value.set(q.b);u.uPc.value.set(q.c)}u.uD.value=t==='ja'?(corpo[0]==='p'?0:1):t==='bt'?n:10+n;this.nivel(corpo,leve,sk);return q}
  nivel(corpo,leve,sk){const t=this.tipo;if(t==='ja')this.u.uD.value=corpo[0]==='p'?0:1;const g=molde(t==='ja'?'gola':(t==='bt'?BOT:LUV)[this.n-1].m,corpo,leve);if(g)this.m.geometry=g;if(sk&&this.m.skeleton!==sk)this.m.bind(sk,I4)}}
