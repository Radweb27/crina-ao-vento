import * as T from './three.module.js?v=270102022936';
const OU='#cf8a22',PR='#aeb2b8',CR='#efe0c4';
export const TIPOS={freio:[{a:'#562a15',b:CR,m:OU},{a:'#1d1d20',b:PR,m:PR},{a:'#a9561a',b:CR,m:OU},{a:'#5c1424',b:CR,m:OU}],
 sela:[{a:'#74381a',b:'#74381a',m:OU},{a:'#202023',b:'#202023',m:PR},{a:'#a8662a',b:'#a8662a',m:OU},{a:'#40291f',b:'#8c171d',m:OU}],
 manta:[{a:CR,b:'#a5161d',c:'#a5161d'},{a:'#1d3b82',b:'#1d3b82',c:CR},{a:'#115232',b:'#efab1e',c:'#efab1e'},{a:'#b85a7b',b:'#472170',c:'#b85a7b'}],
 canela:[{a:'#1b2849',b:CR},{a:'#124228',b:'#d99a33'}],touca:[{a:'#98161d',b:CR},{a:'#532080',b:'#dccbf0'}]};
const BASE={freio:10,sela:20,manta:30,canela:40,touca:50};
let R=null;const G={},I4=new T.Matrix4();export const poeArreios=j=>{R=j};
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const molde=(nome,leve)=>{const k=(leve?'m_':'')+nome;if(G[k])return G[k];const q=R[k];if(!q)return null;const g=new T.BufferGeometry(),s=(a,v,t,z)=>g.setAttribute(a,new T.BufferAttribute(v,t,z)),W=dec(q.w,Uint8Array);
  s('position',Float32Array.from(dec(q.p,Int16Array),v=>v*1e-4),3);s('normal',dec(q.q,Int8Array),3,true);s('pa',dec(q.c,Uint8Array),1);s('lc',dec(q.l,Uint16Array),2,true);s('skinIndex',dec(q.s,Uint8Array),4);s('skinWeight',W,4,true);g.setIndex(new T.BufferAttribute(dec(q.i,Uint16Array),1));g.computeBoundingSphere();return G[k]=g};
const mat=(u,RUIDO)=>{const m=new T.MeshStandardMaterial({roughness:.6});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float pa;attribute vec2 lc;varying vec3 vL;varying float vQ;varying vec2 vU;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vQ=pa;vU=lc;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vL;varying float vQ;varying vec2 vU;uniform vec3 uPa,uPb,uPc,uMe;uniform float uD,uSo;float brP,meP;`+RUIDO)
  .replace('#include <color_fragment>',`float p=floor(vQ+.5),n=mod(uD,10.);vec3 c=uPa;brP=.46;meP=0.;
   if(p>30.5&&p<31.5&&uSo<.5)discard;
   if(p>22.5&&p<23.5||p>30.5&&p<31.5){c=uMe;brP=.26;meP=.8;}
   else if(uD<20.){float v=abs(vU.y-.5);c*=(.84+.28*n3(vL*vec3(80.)))*(.95+.1*n3(vL*vec3(520.)));if(v>.40)c*=.74;
    if(p>20.5&&p<22.5){if(v<.20){c=uPb*(.94+.1*n3(vL*vec3(300.)));if(n>1.5&&n<2.5){brP=.3;meP=.5;}}else if(v<.25)c*=.6;}}
   else if(uD<30.){float x=vU.x*.8-.3,s=vU.y*.65;if(uSo<.5&&p>29.5)discard;c=(p>27.5&&p<29.5?uPb:uPa);c*=(.84+.28*n3(vL*vec3(46.)))*(.95+.1*n3(vL*vec3(520.)));
    if(p>26.5&&p<27.5){if(abs(x-.175)<.0015||abs(x-.215)<.0015)c*=.7;}
    if(p>29.5&&p<30.5){c*=.72;float k=fract(s*34.);if(abs(x-.11)<.0035&&abs(k-.5)<.16&&s>.2)c*=.25;}}
   else if(uD<40.){float x=vU.x*.8-.3,s=vU.y*.65,g=(x+.245)/.655*4.;brP=.92;
    if(p>26.5)c=uPb;
    else{if(n>1.5&&n<2.5){if(g>1.&&g<2.||g>3.)c=uPc;}
     else if(n>2.5&&n<3.5){if(abs(s-.50+abs(x-.083)*1.18)<.036)c=uPc;}
     else if(n<1.5){vec2 q=vec2((x+.172)*sign(-vL.z),s-.415);q.x*=-1.;if(abs(q.x)<.013&&abs(q.y)<.042||abs(q.y-.036)<.0085&&abs(q.x)<.028||abs(q.x+.014+(q.y+.030)*.55)<.0085&&q.y<-.018&&q.y>-.042)c=uPc;}
     if(abs(fract(g+.5)-.5)<.012&&g>.5&&g<3.5)c*=.72;}
    c*=.92+.16*n3(vL*vec3(320.));}
   else if(uD<50.){brP=.88;if(p>40.5)c=uPb;if(p>41.5){vec2 q=abs(vU-.5);if(q.y>.40&&q.y<.43||q.x>.472&&q.x<.480)c*=.70;}c*=.92+.16*n3(vL*vec3(340.));}
   else{brP=.92;float a=(vL.x-1.)*.8-(vL.y-1.98)*.6,f=min(min(.190-1.25*abs(vL.z)-a,vL.y-1.885),vL.x-.935);if(f<0.)discard;
    if(n<1.5){if(f<.0125)c=uPb;else if(f<.0145)c*=.6;}else if(f>.006&&f<.0115||f>.0175&&f<.023)c=uPb;c*=.92+.16*n3(vL*vec3(340.));}
   diffuseColor.rgb=c;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=brP;').replace('#include <metalnessmap_fragment>','float metalnessFactor=meP;')};m.customProgramCacheKey=()=>'arreio';return m};
export class Arreio{constructor(ruido,tipo){const u=this.u={uD:{value:0},uSo:{value:0}};for(const k of['uPa','uPb','uPc','uMe'])u[k]={value:new T.Color()};this.tipo=tipo;this.m=new T.SkinnedMesh(new T.BufferGeometry(),mat(u,ruido));this.m.bindMode='detached';this.m.castShadow=false;this.m.receiveShadow=true;this.m.frustumCulled=false}
  veste(n,leve,sk){const q=TIPOS[this.tipo][n-1];if(!q||!R)return null;const u=this.u;u.uPa.value.set(q.a);u.uPb.value.set(q.b);u.uPc.value.set(q.c||q.b);u.uMe.value.set(q.m||OU);u.uD.value=BASE[this.tipo]+n;this.nivel(leve,sk,false);return q}
  nivel(leve,sk,so){this.u.uSo.value=so?1:0;const g=molde(this.tipo,leve);if(g)this.m.geometry=g;if(sk&&this.m.skeleton!==sk)this.m.bind(sk,I4)}}
