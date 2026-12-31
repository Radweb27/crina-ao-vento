import * as T from './three.module.js?v=261231031221';
import{GL,uK,uZ,LEVE}from'./curva.js?v=261231031221';
import{matChao}from'./cavalo.js?v=261231031221';
export const MS=o=>{if(!LEVE)return new T.MeshStandardMaterial(o);const{roughness,metalness,...r}=o;return new T.MeshLambertMaterial(r)};
export const PISTA=7.5,FIM=1300;
let seed=7;export const semente=s=>{seed=s};export const ale=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const alt=(x,z)=>{const a=Math.max(0,Math.abs(x)-9.6),k=Math.min(1,a/26);return k*k*(3-2*k)*(2.6+2.4*Math.sin(z*.021+x*.03)+1.7*Math.sin(z*.047-x*.05+1.3))+Math.max(0,a-34)*.10};
const RU0=`float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float ff(vec2 p){return nn(p)*.5+nn(p*2.03)*.25+nn(p*4.1)*.15+nn(p*8.3)*.1;}`;
export const uR={value:null};export const RU=LEVE?`uniform sampler2D uR;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nn(vec2 p){return texture2D(uR,p/64.).r;}
float ff(vec2 p){return texture2D(uR,p/64.).g;}`:RU0;
if(LEVE){const N=512,d=new Uint8Array(N*N*4),h=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v)},g=[];
  for(let o=0;o<4;o++){const L=64<<o,t=new Float32Array(L*L);for(let i=0;i<L*L;i++)t[i]=h(i%L+o*7,(i/L|0)+o*13);g.push(t)}
  const v=(o,x,y)=>{const L=64<<o,t=g[o],i=x|0,j=y|0,s=a=>a*a*(3-2*a),u=s(x-i),w=s(y-j),a=i%L,b=(i+1)%L,c=j%L*L,e=(j+1)%L*L;return(t[a+c]*(1-u)+t[b+c]*u)*(1-w)+(t[a+e]*(1-u)+t[b+e]*u)*w};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/8,y=j/8,k=(j*N+i)*4,n=v(0,x,y);d[k]=n*255;d[k+1]=(n*.5+v(1,x*2,y*2)*.25+v(2,x*4,y*4)*.15+v(3,x*8,y*8)*.1)*255;d[k+3]=255}
  const x=uR.value=new T.DataTexture(d,N,N);x.wrapS=x.wrapT=T.RepeatWrapping;x.magFilter=T.LinearFilter;x.minFilter=T.LinearMipmapLinearFilter;x.generateMipmaps=true;x.anisotropy=2;x.needsUpdate=true}
const ALT=`float alt(vec2 q){float a=max(0.,abs(q.x)-9.6),k=min(1.,a/26.);return k*k*(3.-2.*k)*(2.6+2.4*sin(q.y*.021+q.x*.03)+1.7*sin(q.y*.047-q.x*.05+1.3))+max(0.,a-34.)*.10;}`;
export const uT={value:0},uC={value:new T.Vector3()};
const V3=c=>{const k=new T.Color(c);return new T.Vector3(k.r,k.g,k.b)};
export const TEMAS=[
 {nome:'Tarde no haras',hor:'#f6e3c4',mei:'#8fc4ea',zen:'#2467b8',nev:'#cfdcda',sol:'#ffe2b4',fs:3.5,ceu:'#cfe4ff',cha:'#7d8a4e',fh:1.35,m1:'#7f9cb8',m2:'#7fa08e',nuv:.88},
 {nome:'Pôr do sol',hor:'#ffb36b',mei:'#e08f86',zen:'#4a5f9e',nev:'#e2ab85',sol:'#ffb36e',fs:3.7,ceu:'#d9c1e0',cha:'#8a6a42',fh:1.15,m1:'#8a7a9c',m2:'#a08a80',nuv:.9},
 {nome:'Manhã no vale',hor:'#fbf6ea',mei:'#b5dbe8',zen:'#4a94c9',nev:'#dbe6e4',sol:'#fff1d2',fs:3.2,ceu:'#dcefff',cha:'#7f9a58',fh:1.5,m1:'#93b2bf',m2:'#8fb39a',nuv:.7},
 {nome:'Dia de praia',hor:'#dff3fa',mei:'#6fc3ea',zen:'#1a6cc4',nev:'#cfeaf2',sol:'#fff0cf',fs:3.7,ceu:'#d6f0ff',cha:'#c9a86a',fh:1.45,m1:'#8fb0c4',m2:'#8fb39a',nuv:.6},
 {nome:'Tempestade',hor:'#6d7a86',mei:'#48535f',zen:'#1f2731',nev:'#66727d',sol:'#b9c9da',fs:1.25,ceu:'#a9bccd',cha:'#46503f',fh:1.25,m1:'#4a5662',m2:'#4c5a55',nuv:1},
 {nome:'Mata',hor:'#c9d6a4',mei:'#9fbf9a',zen:'#5f8f8f',nev:'#a9bd8c',sol:'#ffe9b0',fs:2.6,ceu:'#cfe0b0',cha:'#4a4a26',fh:1.25,m1:'#5d7f5a',m2:'#4f7342',nuv:.3}];
const uH={value:V3('#f6e3c4')},uMe={value:V3('#8fc4ea')},uZe={value:V3('#2467b8')},uNu={value:.88},cm=[{value:new T.Color()},{value:new T.Color()}];
export function mundo(cena,sol,leve){
  const campo=new T.Group(),cerca=new T.Group(),plateia=new T.Group();cena.add(campo,cerca,plateia);let pai=cena;
  const ceu=new T.Mesh(new T.SphereGeometry(900,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uR,uS:{value:sol},uT,uH,uMe,uZe,uNu},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 d;uniform vec3 uS,uH,uMe,uZe;uniform float uT,uNu;${RU}
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);float s=max(dot(v,uS),0.);
    vec3 c=mix(uH,uMe,smoothstep(0.,.20,h));c=mix(c,uZe,smoothstep(.12,.80,h));
    c+=vec3(1.,.55,.22)*pow(s,7.)*.42+vec3(1.,.82,.55)*pow(s,90.)*.8+vec3(8.,6.,4.)*smoothstep(.9992,.9996,s);
    vec2 q=v.xz/(h+.12)*1.5+uT*.006;float n=ff(q*1.3+ff(q*2.)*.5);float k=smoothstep(.50,.74,n)*smoothstep(.02,.16,h);
    float n2=ff((q+uS.xz*.12)*1.3+ff(q*2.)*.5);
    vec3 cl=mix(vec3(1.05,.93,.82),vec3(.62,.60,.68),clamp((n2-.46)*2.6,0.,1.))+vec3(1.,.6,.3)*pow(s,5.)*.35;
    c=mix(c,cl,k*uNu);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));ceu.frustumCulled=false;ceu.renderOrder=-2;cena.add(ceu);
  const mts=new T.Group();[[560,120,'#7f93a8',3],[430,72,'#8b9a8e',8]].forEach(([r,a,c,s],j)=>{const N=720,p=[],ix=[];const rr=(t,f,s)=>{const x=t/6.28318*f,i=Math.floor(x),u=x-i,k=u*u*(3-2*u),q=n=>{const v=Math.sin(((n%f)+f)%f*127.1+s*31.7)*43758.5453;return v-Math.floor(v)};return q(i)*(1-k)+q(i+1)*k};for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,h=a*(.16+.62*Math.pow(rr(t,11,s),1.5)+.26*rr(t,29,s+1)+.13*rr(t,71,s+2)+.06*rr(t,190,s+3));p.push(Math.cos(t)*r,-12,Math.sin(t)*r,Math.cos(t)*r,h,Math.sin(t)*r);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+2,k+1,k+3)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
    const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,fog:false,depthWrite:false,uniforms:{c:cm[j],uH},vertexShader:'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying float y;uniform vec3 c,uH;void main(){gl_FragColor=vec4(mix(uH*.9,c*.8,smoothstep(-8.,${a.toFixed(1)}*.62,y)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));m.renderOrder=-1;m.frustumCulled=false;mts.add(m)});cena.add(mts);
  const g=new T.PlaneGeometry(300,FIM+520,leve?44:90,leve?230:364);g.rotateX(-Math.PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i);x=Math.sign(x)*Math.pow(Math.abs(x)/150,1.7)*150;const z=p.getZ(i)-(FIM/2)-60;p.setXYZ(i,x,alt(x,z),z)}g.computeVertexNormals();
  const mc=MS({roughness:.96});mc.onBeforeCompile=s=>{s.uniforms.uR=uR;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;float gB;'+RU).replace('#include <color_fragment>',`
     vec2 q=vW.xz;float d=abs(q.x)+(ff(q*.8)-.5)*.9;float tr=smoothstep(7.7,7.1,d);
     float a=ff(q*vec2(.45,.09)),b=nn(q*7.),e=nn(q*19.);
     vec3 terra=mix(vec3(.30,.175,.09),vec3(.46,.29,.16),a);terra*=.80+.25*b+.18*e;
     float tri=0.;for(int i=-2;i<3;i++){float x=q.x-float(i)*2.75;tri=max(tri,smoothstep(1.1,.2,abs(x)));}
     vec2 u=vec2(q.x*2.6,q.y*1.25);vec2 id=floor(u),f=fract(u)-.5;float r=hh(id);f+=vec2(r-.5,hh(id+7.)-.5)*.5;float an=length(f*vec2(1.,1.25));
     float ca=smoothstep(.17,.13,an)*smoothstep(.05,.10,an+max(0.,f.y)*.9)*step(.55,r);terra*=1.-.14*tri;
     vec3 gr=mix(vec3(.085,.20,.03),vec3(.22,.36,.06),ff(q*.11));gr=mix(gr,vec3(.36,.38,.10),smoothstep(.55,.8,ff(q*.045+9.))*.45);
     float ax=abs(q.x),fx=smoothstep(-.15,.15,sin(q.y*.3927));gr*=mix(1.,mix(.78,1.18,fx),smoothstep(25.,21.,ax));
     vec2 cel=floor((q+vec2(ff(q*.02)*18.,0.))/vec2(38.,64.));float tp=hh(cel+3.);vec3 pl=tp<.30?vec3(.62,.45,.05):tp<.52?vec3(.30,.19,.42):tp<.72?vec3(.50,.40,.17):vec3(.13,.27,.05);
     float ln=.72+.45*smoothstep(.2,.8,sin(q.x*2.6)*.5+.5);vec2 bd=fract((q+vec2(ff(q*.02)*18.,0.))/vec2(38.,64.));float be=smoothstep(0.,.04,bd.x)*smoothstep(1.,.96,bd.x)*smoothstep(0.,.03,bd.y)*smoothstep(1.,.97,bd.y);
     gr=mix(gr,pl*ln,be*smoothstep(36.,42.,ax)*.9);gr*=.72+.35*nn(q*3.)+.22*nn(q*11.);
     gB=tr;diffuseColor.rgb=mix(gr,terra,tr);`)};
  const chao=new T.Mesh(g,mc);chao.receiveShadow=true;campo.add(chao);
  {const N=leve?5500:26000,L=95,b=new T.InstancedBufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,-.32,.5,0,.32,.5,0,0,1,0],3));b.setIndex([0,1,2,2,1,3,2,3,4]);
   const o=new Float32Array(N*4);for(let i=0;i<N;i++){const s=ale()<.5?-1:1;o[i*4]=s*(7.45+Math.pow(ale(),1.6)*17);o[i*4+1]=ale()*L;o[i*4+2]=ale()*6.28;o[i*4+3]=ale()}b.setAttribute('o',new T.InstancedBufferAttribute(o,4));b.instanceCount=N;
   const m=new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{}]),vertexShader:`attribute vec4 o;uniform float uT;uniform vec3 uC;varying vec3 c;varying float vh;${GL}
    #include <fog_pars_vertex>
    ${ALT}
    void main(){float L=${L}.;float z=uC.z+12.-mod(o.y+uC.z,L);vec2 q=vec2(o.x,z);float h=(.12+.26*o.w*o.w+.2*step(.955,fract(o.w*37.7)))*smoothstep(L-12.,L-35.,uC.z+12.-z);
     float w=.045+.03*o.w;vec3 p=vec3(position.x*w*cos(o.z),position.y*h,position.x*w*sin(o.z));float k=position.y*position.y;
     p.xz+=k*h*(vec2(.35*sin(o.z*3.),.35*cos(o.z*5.))+.35*sin(uT*2.2+q.yx*.35)*vec2(1.,.4));
     float fl=step(.955,fract(o.w*37.7));c=mix(mix(vec3(.07,.18,.02),vec3(.27,.40,.07),fract(o.w*9.1)),sin(q.y*.09+q.x*.2)>.2?vec3(.95,.72,.12):sin(q.y*.05)>0.?vec3(.95,.93,.88):vec3(.80,.22,.30),fl*step(.45,position.y));vh=position.y;
     vec4 mvPosition=viewMatrix*vec4(p.x+q.x+curva(p.z+q.y),p.y+alt(q)-.02,p.z+q.y,1.);gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
    }`,fragmentShader:`varying vec3 c;varying float vh;
    #include <common>
    #include <fog_pars_fragment>
    void main(){gl_FragColor=vec4(c*(.55+1.25*vh)*vec3(1.12,1.,.86),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
    }`});m.uniforms.uT=uT;m.uniforms.uC=uC;m.uniforms.uK=uK;m.uniforms.uZ=uZ;const M=new T.Mesh(b,m);M.frustumCulled=false;campo.add(M)}
  const branco=MS({color:'#e9e2d2',roughness:.6}),mt=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),S=new T.Vector3(1,1,1);
  const inst=(geo,mat,l,som=true)=>{const i=new T.InstancedMesh(geo,mat,l.length);l.forEach((m,k)=>{i.setMatrixAt(k,m.m||m);if(m.c)i.setColorAt(k,m.c)});i.castShadow=som;i.receiveShadow=true;i.frustumCulled=false;pai.add(i);return i};
  const partes=[];const trecho=(geo,mat,l,som)=>{const T0=65,b={};l.forEach(m=>{const z=(m.m||m).elements[14],k=Math.floor(-z/T0);(b[k]=b[k]||[]).push(m)});for(const k in b){const i=inst(geo,mat,b[k],som);partes.push([i,-(+k+.5)*T0,T0/2])}};
  pai=cerca;{const po=[],ra=[];for(let z=100;z>-FIM-150;z-=4)for(const x of[-PISTA,PISTA]){po.push(new T.Matrix4().makeTranslation(x,.62,z));ra.push(new T.Matrix4().makeTranslation(x*.995,1.17,z-2));ra.push(new T.Matrix4().makeTranslation(x*.995,.72,z-2))}
   trecho(new T.CylinderGeometry(.055,.065,1.28,8),branco,po,true);trecho(new T.CylinderGeometry(.048,.048,4.05,8).rotateX(Math.PI/2),branco,ra,true)}
  pai=campo;const doTunel=[];
  {const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');for(let i=0;i<150;i++){const a=ale()*6.28,r=Math.sqrt(ale())*104,px=128+Math.cos(a)*r,py=128+Math.sin(a)*r,l=9+ale()*13;x.save();x.translate(px,py);x.rotate(ale()*6.28);const v=120+ale()*110;x.fillStyle=`rgb(${v},${v},${v*.86})`;x.beginPath();x.ellipse(0,0,l,l*.42,0,0,7);x.fill();x.strokeStyle='rgba(60,60,40,.4)';x.beginPath();x.moveTo(-l,0);x.lineTo(l,0);x.stroke();x.restore()}
   const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
   const mf=MS({map:tx,alphaTest:.45,side:T.DoubleSide,roughness:.8});mf.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz+=.05*sin(uT*1.7+position.y*2.+position.x*3.+instanceMatrix[3].z);');
     s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;')};
   const mm=MS({color:'#5a4330',roughness:.95});
   const copa=(bl,n,tam)=>{const P=[],Nn=[],U=[],I=[];const cy=bl.reduce((a,b)=>a+b[1],0)/bl.length;for(let i=0;i<n;i++){const b=bl[i%bl.length],a=ale()*6.28,u=ale()*2-1,s=Math.sqrt(1-u*u),r=b[3]*(.72+.3*ale()),d=new T.Vector3(Math.cos(a)*s,u,Math.sin(a)*s),c=new T.Vector3(b[0],b[1],b[2]).addScaledVector(d,r),A=new T.Vector3().randomDirection(),B=new T.Vector3().crossVectors(A,d).normalize(),C=new T.Vector3().crossVectors(d,B).lerp(d,.35).normalize(),t=tam*(.75+.5*ale()),n2=c.clone().sub(new T.Vector3(0,cy-.6,0)).normalize().lerp(d,.5).normalize(),k=P.length/3;
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([e,f])=>{P.push(...c.clone().addScaledVector(B,e*t).addScaledVector(C,f*t).toArray());Nn.push(...n2.toArray());U.push(e*.5+.5,f*.5+.5)});I.push(k,k+1,k+2,k,k+2,k+3)}
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g};
   const tronco=l=>{const P=[],Nn=[],I=[];for(const[a,b,r0,r1]of l){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A).normalize(),u=new T.Vector3(.3,.1,1).cross(d).normalize(),w=u.clone().cross(d),k=P.length/3;for(const[p,r]of[[A,r0],[B,r1]])for(let i=0;i<8;i++){const t=i/8*6.283,n=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w,Math.sin(t));P.push(...p.clone().addScaledVector(n,r).toArray());Nn.push(...n.toArray())}for(let i=0;i<8;i++){const j=(i+1)%8;I.push(k+i,k+j,k+8+i,k+j,k+8+j,k+8+i)}}
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setIndex(I);return g};
   mm.side=T.DoubleSide;
   const q=leve?.55:1,tipos=[
    [copa([[0,5.2,0,1.9],[1.7,4.5,.5,1.35],[-1.6,4.6,-.4,1.4],[.3,4.4,1.6,1.3],[-.3,4.7,-1.6,1.3],[.4,6.4,.2,1.2]],420*q|0,.52),tronco([[[0,-.4,0],[.1,2.2,0],.34,.24],[[.1,2.2,0],[0,5,0],.24,.1],[[.1,2.3,0],[1.6,4.4,.5],.15,.06],[[.1,2.1,0],[-1.5,4.4,-.4],.15,.06],[[.1,2.6,0],[.3,4.3,1.5],.12,.05]])],
    [copa([[0,2.2,0,.75],[0,3.4,0,.85],[0,4.7,0,.78],[0,6,0,.6],[0,7.1,0,.38]],330*q|0,.36),tronco([[[0,-.4,0],[0,2,0],.16,.12],[[0,2,0],[0,6.6,0],.12,.03]])],
    [copa([[0,.55,0,.75],[.7,.45,.2,.55],[-.6,.5,-.2,.6]],110*q|0,.34),tronco([[[0,-.2,0],[0,.6,0],.05,.03]])]];
   tipos.forEach(([c,t],k)=>{const l=[],n=[230,90,240][k];for(let i=0;i<n;i++){const s=ale()<.5?-1:1,z=95-ale()*(FIM+275);let X=k===2?10.4+ale()*22:13.8+Math.pow(ale(),1.5)*66;if((z>-128||(z<-FIM+128&&z>-FIM-90))&&X<27)X+=21;const e=k===1?.9+ale()*.6:.8+ale()*.75;Q.setFromAxisAngle(V.set(0,1,0),ale()*6.28);const M=new T.Matrix4().compose(new T.Vector3(s*X,alt(s*X,z)-.1,z),Q,new T.Vector3(e,e*(.9+ale()*.3),e));
      const h=ale();l.push({m:M,c:k===1?new T.Color().setHSL(.27,.42,.17+.05*h):new T.Color().setHSL(h>.93?.07:.17+.11*Math.pow(h,.6),.55,.22+.09*ale())})}
     trecho(c,mf,l,true);trecho(t,mm,l.map(a=>a.m),true)})}
  pai=cena;
  const cor=c=>MS({color:c,roughness:.75});

  const gente=[],viva=[],cab=[],PAL=['#c01f3a','#fff0d2','#1f5fa8','#f2b632','#1f7a4d','#8a3f8f','#ff7a3c','#2b3140','#f7f7f2','#3aa6b9'],PE=['#8d5a3c','#c98d68','#5b3826','#e0ac86','#3f261a'];
  const pessoa=(x,y,z)=>{const e=.9+ale()*.2,M=new T.Matrix4().compose(new T.Vector3(x,y+.60*e,z),Q.setFromAxisAngle(V.set(0,1,0),-Math.sign(x)*Math.PI/2+(ale()-.5)*.7),new T.Vector3(e,e,e));(ale()<.38?viva:gente).push({m:M,c:new T.Color(PAL[ale()*10|0])});cab.push({m:new T.Matrix4().compose(new T.Vector3(x,y+1.32*e,z),Q,new T.Vector3(e,e,e)),c:new T.Color(PE[ale()*5|0])})};
  const cheio=leve?.4:.9;
  const junta=l=>{const P=[],Nn=[],C=[],I=[];for(const[g,c]of l){const k=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));C.push(...c)}for(const i of g.index.array)I.push(i+k)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));o.setIndex(I);return o};
  const cap=(r,l,x,y,z,rx=0,rz=0,s=1)=>new T.CapsuleGeometry(r,l,2,6).scale(1,1,s).rotateX(rx).rotateZ(rz).translate(x,y,z),B1=[1,1,1],Es=[.10,.09,.11],Pl=[1,1,1],Cb=[.10,.07,.05];
  {const l=[],C=c=>new T.Color(c).toArray(),cx=(w,h,p,x,y,z,c,rz=0)=>{const g=new T.BoxGeometry(w,h,p);g.rotateZ(rz);g.translate(x,y,z);l.push([g,C(c)])};
   const arq=(z0,s,k)=>{const L=29;for(let i=0;i<7;i++){const h=.75+.52*i;cx(1.2,h,L,s*(12+i*1.2),h/2,z0,i%2?'#8b5a38':'#a06a42');cx(.34,.08,L,s*(12.25+i*1.2),h+.04,z0,'#e7d3a8');for(let j=0;j<38;j++)if(ale()<cheio)pessoa(s*(11.85+i*1.2),h,z0-L/2+.7+j*.75+ale()*.18)}
     cx(.14,.95,L,s*11.35,.5,z0,'#fff3d6');cx(.18,.12,L,s*11.33,1.02,z0,'#c01f3a');
     for(let i=0;i<10;i++)cx(.05,.62,L/10*.5,s*11.27,.52,z0-L/2+(i+.5)*L/10,['#c01f3a','#1f5fa8','#f2b632','#1f7a4d'][(i+k)%4]);
     cx(10.4,.16,L+1.6,s*16,7.75,z0,'#b51c35',s*.13);cx(10.4,.05,L+1.6,s*16,7.64,z0,'#f7e6c2',s*.13);
     for(let i=0;i<20;i++)cx(.08,.62,(L+1.6)/20,s*10.86,6.82,z0-(L+1.6)/2+(i+.5)*(L+1.6)/20,i%2?'#fff3d6':'#c01f3a');
     for(let i=0;i<5;i++){const z=z0-L/2+.3+i*(L-.6)/4;cx(.17,6.3,.17,s*11.3,3.6,z,'#fff3d6');cx(.17,8,.17,s*20.6,4,z,'#fff3d6');cx(.09,.09,.09,s*11.3,6.8,z,'#f2b632')}
     cx(.12,8.3,L,s*20.7,4.1,z0,'#b5794c')};
   [66,34,2,-30,-62,-94].forEach((z,i)=>{arq(z,1,i);arq(z,-1,i+2)});[98,66,34,2,-30].forEach((z,i)=>{arq(-FIM+z,1,i);arq(-FIM+z,-1,i+1)});
   const monta=onde=>{const m=new T.Mesh(junta(l.splice(0)),MS({vertexColors:true,roughness:.8}));m.castShadow=!leve;m.receiveShadow=true;m.frustumCulled=false;onde.add(m)};monta(plateia);
   const cas=(x,z,s,c,t)=>{const y=alt(x,z)-.4;cx(9*s,5*s,12*s,x,y+2.5*s,z,c);for(const d of[-1,1]){const g=new T.BoxGeometry(6.2*s,.25*s,13*s);g.rotateZ(d*-.62);g.translate(x+d*2.45*s,y+6.5*s,z);l.push([g,C(t)])}const g=new T.CylinderGeometry(.01,5.0*s,3.3*s,4,1);g.rotateY(Math.PI/4);g.scale(.9*1.27,1,1.2*1.4);g.translate(x,y+6.4*s,z);l.push([g,C(c)]);
     const f=-Math.sign(x);cx(.15*s,3.2*s,3*s,x+f*4.52*s,y+1.6*s,z,'#fff3d6');cx(.2*s,2.8*s,2.6*s,x+f*4.55*s,y+1.4*s,z,'#5b2a1a');for(const d of[-1,1])cx(.18*s,1.2*s,1.2*s,x+f*4.52*s,y+3.2*s,z+d*3.8*s,'#fff3d6')};
   for(let k=0;k<7;k++){const z=-210-k*150-ale()*40,s=k%2?1:-1;cas(s*(38+ale()*14),z,.8+ale()*.35,['#b5342c','#e9dfc8','#b5342c','#d8a24a'][k%4],k%2?'#5a5550':'#7a3b2a')}
   monta(campo)}
  for(let i=0;i<(leve?90:240);i++){const s=ale()<.5?-1:1,f=ale()<.5;pessoa(s*(8.35+ale()*1.7),0,f?-FIM+112-ale()*150:70-ale()*178)}
  const tubo=(r0,r1,a,b,n)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r1,r0,d.length(),n,1,false);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));const m=A.add(B).multiplyScalar(.5);return g.translate(m.x,m.y,m.z)};
  const sg=leve?3:5,tor=()=>new T.SphereGeometry(1,leve?5:7,leve?3:5).scale(.2,.36,.14).translate(0,.28,0),pern=leve?[]:[-1,1].map(q=>[tubo(.075,.1,[q*.1,-.6,.02],[q*.085,.06,0],5),Es]);
  const cor1=junta([[tor(),B1],...pern,[tubo(.05,.065,[.30,.02,.12],[.2,.46,0],sg),B1],[tubo(.05,.065,[-.29,.04,.12],[-.2,.46,0],sg),B1]]);
  const cor2=junta([[tor(),B1],...pern,[tubo(.065,.05,[.19,.45,0],[.33,.98,.06],sg),B1],[tubo(.065,.05,[-.19,.45,0],[-.31,.96,.02],sg),B1]]);
  const cab1=junta([[new T.SphereGeometry(.112,leve?5:7,leve?3:6).scale(.92,1.12,1),Pl],[new T.SphereGeometry(.126,leve?5:7,leve?2:4,0,6.3,0,1.7).rotateX(-.35).translate(0,.018,-.012),Cb]]);
  const pul=(l,geo,ro)=>{const m=MS({roughness:ro,vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fz=instanceMatrix[3].z*3.7+instanceMatrix[3].x*2.3;transformed.y+=max(0.,sin(uT*(5.+fract(fz)*2.)+fz))*.13*step(.3,fract(fz*.37));transformed.x+=.05*sin(uT*3.+fz)*max(0.,position.y);')};trecho(geo,m,l,!leve)};
  pai=plateia;pul(gente,cor1,.85);pul(viva,cor2,.85);pul(cab,cab1,.6);pai=cena;
  const publico=(l,g)=>{gente.length=viva.length=cab.length=0;l.forEach(p=>pessoa(...p));pai=g;pul(gente,cor1,.85);pul(viva,cor2,.85);pul(cab,cab1,.6);pai=cena};
  const bal=new T.Group();[['#c01f3a','#fff3d6',-70,52,-210,9],['#1f5fa8','#f2b632',95,66,-300,11],['#f2b632','#c01f3a',-150,84,-380,12],['#1f7a4d','#fff3d6',45,95,-420,10]].forEach(([a,b,x,y,z,r])=>{const g=new T.SphereGeometry(r,24,16),p=g.attributes.position,c=[],A=new T.Color(a),B=new T.Color(b);for(let i=0;i<p.count;i++){const Y=p.getY(i);if(Y<0){const k=1-.55*Math.pow(-Y/r,1.6);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);p.setY(i,Y*1.25)}const q=Math.floor((i%25)/3)%2?A:B;c.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();const o=new T.Mesh(g,MS({vertexColors:true,roughness:.7,fog:false}));o.position.set(x,y,z);o.frustumCulled=false;const k=new T.Mesh(new T.BoxGeometry(r*.28,r*.22,r*.28),MS({color:'#7a5236',fog:false}));k.position.set(0,-r*1.62,0);k.frustumCulled=false;o.add(k);bal.add(o)});
  bal.traverse(o=>{if(o.material)o.material.defines={...(o.material.defines||{}),RETO:1}});cena.add(bal);
  const letra=(t,f,c,w=1024,h=160)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.fillStyle=f;x.fillRect(0,0,w,h);x.fillStyle=c;x.font='700 '+h*.62+'px Titulo,Bahnschrift,"Arial Narrow",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h*.54);const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q};
  const port=(z,t,f,c)=>{for(const s of[-1,1]){const p=new T.Mesh(new T.BoxGeometry(.5,6.4,.5),cor('#ece4d2'));p.position.set(s*8.2,3.2,z);p.castShadow=true;cena.add(p)}const b=new T.Mesh(new T.BoxGeometry(17,1.6,.4),[cor(f),cor(f),cor(f),cor(f),MS({map:letra(t,f,c),roughness:.7}),cor(f)]);b.position.set(0,6.2,z);b.castShadow=true;cena.add(b)};
  port(-9,'RAD GAMES','#b51c35','#fff3d6');port(-FIM,'CHEGADA','#fff3d6','#b51c35');
  {const k=document.createElement('canvas');k.width=512;k.height=64;const x=k.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#1b1512':'#efe6d2';x.fillRect(i*16,j*16,16,16)}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(14.6,1.8),MS({map:t,roughness:.9}));m.rotation.x=-Math.PI/2;m.position.set(0,.015,-FIM);m.receiveShadow=true;cena.add(m)}
  {const l=[],ha=[];for(let i=0;i<64;i++){const s=i%2?1:-1,z=i<24?-(i>>1)*7-2:-FIM+130-((i-24)>>1)*8;ha.push(new T.Matrix4().makeTranslation(s*8.0,1.9,z));l.push({m:new T.Matrix4().makeTranslation(s*8.0,3.35,z),c:new T.Color(['#a3122a','#e9b44c','#f3e8cf','#2d4f7c'][(i>>1)%4])})}
   trecho(new T.CylinderGeometry(.03,.035,3.9,6),branco,ha,true);const g=new T.PlaneGeometry(1.1,.7,8,1);g.rotateY(Math.PI/2);g.translate(0,0,.55);const m=MS({side:T.DoubleSide,roughness:.8});m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(position.z*6.-uT*7.+instanceMatrix[3].z)*.13*position.z;')};trecho(g,m,l,true)}
  const nevoa=cena.fog;let tem=-1;const tema=(k,luz,hemi)=>{tem=k;const t=TEMAS[k];uH.value.copy(V3(t.hor));uMe.value.copy(V3(t.mei));uZe.value.copy(V3(t.zen));uNu.value=t.nuv;cm[0].value.set(t.m1);cm[1].value.set(t.m2);nevoa.color.set(t.nev);luz.color.set(t.sol);luz.intensity=t.fs;hemi.color.set(t.ceu);hemi.groundColor.set(t.cha);hemi.intensity=t.fh;return t};
  const anda=(z,th)=>{ceu.position.z=mts.position.z=bal.position.z=z;ceu.rotation.y=mts.rotation.y=bal.rotation.y=th;bal.children.forEach((b,i)=>{b.rotation.y=uT.value*.05+i;b.position.y+=Math.sin(uT.value*.4+i*2)*.004});for(const[i,c,r]of partes){i.visible=c-r<z+(leve?16:45)&&c+r>z-(leve?235:330);if(i.userData.s===undefined)i.userData.s=i.castShadow;i.castShadow=i.userData.s&&c-r<z+20&&c+r>z-42}};
  return{anda,tema,campo,cerca,plateia,serra:mts,publico,arvoresFora(){}};
}
const texF=()=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle='#b98d3e';x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const a=Math.random();x.strokeStyle=`rgba(${150+a*95|0},${108+a*90|0},${40+a*60|0},.75)`;x.lineWidth=1+a;const px=Math.random()*256,py=Math.random()*256,l=12+Math.random()*26,g=(Math.random()-.5)*.7;x.beginPath();x.moveTo(px,py);x.lineTo(px+l*Math.cos(g),py+l*Math.sin(g));x.stroke()}x.fillStyle='rgba(80,40,20,.75)';x.fillRect(0,78,256,5);x.fillRect(0,172,256,5);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
const texC=()=>{const k=document.createElement('canvas');k.width=128;k.height=256;const x=k.getContext('2d');x.fillStyle='#59402b';x.fillRect(0,0,128,256);for(let i=0;i<420;i++){const a=Math.random();x.strokeStyle=`rgba(${40+a*90|0},${28+a*66|0},${18+a*44|0},.7)`;x.lineWidth=1+a*3;const px=Math.random()*128,py=Math.random()*256;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*8,py+20+Math.random()*40);x.stroke()}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=1000;t.repeat.set(2,1);return t};
let mats;
export function obstaculo(tipo){
  mats=mats||{feno:MS({map:texF(),roughness:.95}),casca:MS({map:texC(),roughness:.95}),corte:MS({color:'#c79a62',roughness:.85}),br:MS({color:'#efe6d4',roughness:.5}),vm:MS({color:'#a3122a',roughness:.5}),folha:MS({color:'#3d5a1e',roughness:.9}),mad:MS({color:'#70492b',roughness:.85}),agua:MS({color:'#2c5566',roughness:.06,metalness:.55})};
  const g=new T.Group(),a=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},H=Math.PI/2;
  if(tipo==='vara'){for(const s of[-1.35,1.35]){a(new T.BoxGeometry(.12,1.35,.12),mats.br,s,.67,0);a(new T.BoxGeometry(.12,.1,.75),mats.br,s,.05,0);for(let i=0;i<4;i++)a(new T.BoxGeometry(.035,.75,.05),mats.br,s*1.13+(i-1.5)*.0,.5,-.22+i*.14)}
    [.92,.62,.32].forEach((y,j)=>{for(let i=0;i<5;i++)a(new T.CylinderGeometry(.052,.052,.54,12),(i+j)%2?mats.vm:mats.br,-1.08+i*.54,y,0,0,0,H)});g.userData={h:.95}}
  if(tipo==='tora'){a(new T.CylinderGeometry(.36,.40,2.7,20),mats.casca,0,.38,0,0,0,H);for(const s of[-1,1])a(new T.CircleGeometry(s<0?.36:.40,20),mats.corte,-s*1.352*-1,.38,0,0,s*H,0);a(new T.CylinderGeometry(.06,.09,.5,8),mats.casca,.5,.78,0,.3,0,.5);a(new T.CylinderGeometry(.05,.07,.35,8),mats.casca,-.6,.66,.2,.9,0,-.3);g.userData={h:.75}}
  if(tipo==='sebe'){a(new T.BoxGeometry(2.75,.34,.62),mats.mad,0,.17,0);const l=new T.IcosahedronGeometry(LEVE?.13:.075,0),N=LEVE?170:900,m=new T.InstancedMesh(l,mats.folhas||(mats.folhas=mats.folha.clone()),N),M=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color();for(let i=0;i<N;i++){const x=(Math.random()-.5)*2.7,y=.3+Math.random()*.62,z=(Math.random()-.5)*.6;q.setFromEuler(new T.Euler(Math.random()*6,Math.random()*6,0));M.compose(new T.Vector3(x,y,z),q,new T.Vector3(1.2,.35,.8));m.setMatrixAt(i,M);m.setColorAt(i,c.setHSL(.22+Math.random()*.06,.55,.35+y*.45))}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);a(new T.BoxGeometry(2.55,.5,.44),mats.folha,0,.55,0);g.userData={h:.9}}
  if(tipo==='agua'){a(new T.BoxGeometry(2.8,.05,2.3),mats.agua,0,.012,0).castShadow=false;for(const s of[-1,1])a(new T.CylinderGeometry(.13,.13,2.9,12),mats.br,0,.10,s*1.2,0,0,H);for(const s of[-1,1])a(new T.CylinderGeometry(.09,.09,2.3,10),mats.br,s*1.42,.07,0,H,0,0);g.userData={h:.25,fundo:1.0}}
  if(tipo==='feno'){const b=new T.BoxGeometry(1.3,.72,.95);a(b,mats.feno,-.68,.36,0,0,.04);a(b,mats.feno,.68,.36,.05,0,-.05);a(b,mats.feno,-.66,1.08,.03,0,-.05);a(b,mats.feno,.67,1.08,0,0,.07);a(b,mats.feno,.02,1.80,.02,0,.1);g.userData={h:9}}
  if(tipo==='carroca'){a(new T.BoxGeometry(2.3,.12,1.5),mats.mad,0,.95,0);for(const s of[-1,1]){a(new T.BoxGeometry(2.3,.62,.08),mats.mad,0,1.3,s*.74);a(new T.BoxGeometry(.08,.62,1.5),mats.mad,s*1.13,1.3,0);a(new T.TorusGeometry(.58,.07,10,28),mats.mad,0,.64,s*.92);for(let i=0;i<4;i++)a(new T.BoxGeometry(.06,1.15,.05),mats.mad,0,.64,s*.92,0,0,i*Math.PI/4)}
    const l=new T.IcosahedronGeometry(1,2);const f=a(l,mats.feno,0,1.65,0);f.scale.set(1.05,.62,.68);g.userData={h:9}}
  const gr=new Map(),fora=[];for(const o of g.children){if(o.isInstancedMesh){fora.push(o);continue}o.updateMatrix();const q=o.geometry.clone().applyMatrix4(o.matrix);if(!gr.has(o.material))gr.set(o.material,[]);gr.get(o.material).push(q)}
  const G=new T.Group();for(const[m,l]of gr){const P=[],Nn=[],U=[],I=[];for(const q of l){const k=P.length/3;P.push(...q.attributes.position.array);Nn.push(...q.attributes.normal.array);U.push(...q.attributes.uv.array);if(q.index)for(const i of q.index.array)I.push(i+k);else for(let i=0;i<q.attributes.position.count;i++)I.push(i+k)}
    const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;G.add(o)}
  fora.forEach(o=>G.add(o));
  if(LEVE){const P=[],I=[];for(const l of gr.values())for(const q of l){const k=P.length/3,a=q.attributes.position.array;for(const v of a)P.push(v);if(q.index)for(const i of q.index.array)I.push(i+k);else for(let i=0;i<a.length/3;i++)I.push(i+k)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);const o=new T.Mesh(q,matChao());o.frustumCulled=false;o.renderOrder=1;G.add(o)}G.userData=g.userData;G.scale.x=.93;return G;
}
export function maca(n){const pf=[[0,-.86],[.22,-.93],[.42,-.90],[.68,-.66],[.88,-.22],[.97,.18],[.90,.55],[.68,.80],[.42,.86],[.20,.76],[.05,.60],[0,.58]].map(([x,y])=>new T.Vector2(x,y)),P=[],Nn=[],C=[],I=[],add=(g,c)=>{const k=P.length/3,p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(q.getX(i),q.getY(i),q.getZ(i));const e=new T.Color(c);if(c==='#d3122b')e.lerp(new T.Color('#f0a12a'),Math.max(0,Math.sin(Math.atan2(p.getZ(i),p.getX(i))*2)*.35-.05)*(p.getY(i)>.2?1:.4));C.push(e.r,e.g,e.b)}for(const i of g.index.array)I.push(i+k)};
  add(new T.LatheGeometry(pf,11),'#d3122b');add(new T.CylinderGeometry(.045,.06,.55,5).rotateZ(-.2).translate(.05,.88,0),'#4a2c18');add(new T.SphereGeometry(.3,8,6).scale(1,.16,.5).rotateZ(.5).translate(.34,1.08,0),'#3f9a34');
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const m=new T.InstancedMesh(g,MS({vertexColors:true,roughness:.28,emissive:'#5a0a10',emissiveIntensity:.35}),n);m.frustumCulled=false;m.castShadow=true;return m}
export function podio(){const g=new T.Group(),num=(t,c)=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle=c;x.fillRect(0,0,256,256);x.strokeStyle='#fff3d6';x.lineWidth=10;x.strokeRect(14,14,228,228);x.fillStyle='#fff3d6';x.font='190px Titulo,Bahnschrift,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(t,124,138);const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q};
  [[0,1.15,'1','#c99616'],[-2.6,.75,'2','#7f8a94'],[2.6,.45,'3','#a05a2c']].forEach(([x,h,t,c])=>{const m=MS({color:c,roughness:.5}),f=MS({map:num(t,c),roughness:.5}),b=new T.Mesh(new T.BoxGeometry(2.5,h,3.7),m);b.position.set(x,h/2,0);g.add(b);const p=new T.Mesh(new T.PlaneGeometry(h*.9,h*.9),f);p.position.set(x,h/2,1.86);g.add(p);const a=new T.Mesh(new T.BoxGeometry(2.58,.08,3.78),MS({color:'#fff3d6',roughness:.6}));a.position.set(x,h,0);g.add(a)});
  g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false}});g.userData.alt=[1.19,.79,.49];g.userData.x=[0,-2.6,2.6];return g}
export const BAIXOS=['vara','tora','sebe','agua'],ALTOS=['feno','carroca'];
