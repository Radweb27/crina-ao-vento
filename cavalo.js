import * as T from './three.module.js?v=261231000907';
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
let M,G={};
export const vento={value:0};
export function carrega(m){
  M=m;
  for(const k in m.m){const q=m.m[k],g=new T.BufferGeometry(),B=(n,a,s,z)=>g.setAttribute(n,new T.BufferAttribute(a,s,z));
    const p=dec(q.p,Float32Array),n=dec(q.n,Int8Array);
    for(let i=0;i<p.length;i+=3){const y=p[i+1];p[i+1]=p[i+2];p[i+2]=-y;const b=n[i+1];n[i+1]=n[i+2];n[i+2]=-b}
    B('position',p,3);B('normal',n,3,true);B('ao',dec(q.ao,Uint8Array),1,true);
    B('skinIndex',dec(q.si,Uint8Array),4);B('skinWeight',dec(q.sw,Uint8Array),4,true);
    if(q.c)B('cor',dec(q.c,Uint8Array),3,true);
    B('ro',dec(q.r,Uint8Array),1,true);B('tin',dec(q.t,Uint8Array),1,true);
    g.setIndex(new T.BufferAttribute(dec(q.i,Uint32Array),1));g.boundingSphere=new T.Sphere(new T.Vector3(.2,1.2,0),3);G[k]=g}
}
const RUIDO=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}`;
function matCorpo(c){
  const m=new T.MeshPhysicalMaterial({roughness:.5,sheen:.35,sheenRoughness:.45,sheenColor:new T.Color(c.brilho)});
  m.onBeforeCompile=s=>{
    s.uniforms.uA={value:new T.Color(c.pelo)};s.uniforms.uB={value:new T.Color(c.ponta)};s.uniforms.uC={value:new T.Color(c.claro)};
    s.uniforms.uK={value:new T.Vector4(c.pontas,c.mancha,c.estrela,c.meias)};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;varying float vAo;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvAo=ao;vP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo;varying vec3 vP;uniform vec3 uA,uB,uC;uniform vec4 uK;'+RUIDO)
    .replace('#include <color_fragment>',`
     vec3 p=vP;float az=abs(p.z);
     vec3 c=mix(uA,uC,smoothstep(1.25,.86,p.y)*smoothstep(.62,.8,p.y)*.35);
     c*=.90+.22*fb(p*vec3(2.5,3.,3.));
     c*=.93+.14*n3(p*vec3(90.,260.,120.));              // fio do pelo
     float perna=1.-smoothstep(.50,.80,p.y+.10*fb(p*9.));
     float cara=smoothstep(1.27,1.41,p.x-(p.y-1.6)*.15)*step(1.2,p.y);
     float orelha=smoothstep(2.03,2.09,p.y);
     float d=max(max(perna,cara),orelha)*uK.x;
     c=mix(c,uB,d);
     float pat=smoothstep(.02,-.02,p.y-.33+.05*fb(p*14.))*uK.w*(p.x<0.||p.z>0.?1.:0.);
     c=mix(c,vec3(.86,.83,.78),pat);
     float ax=(p.x-1.05)*.70-(p.y-1.875)*.714;
     float up=(p.x-1.05)*.714+(p.y-1.875)*.70;
     float w=.030*smoothstep(.02,.09,ax)*(1.-smoothstep(.10,.20,ax)*.55)*(1.-smoothstep(.40,.47,ax));
     float es=smoothstep(w,w-.008,az+.010*fb(p*40.))*step(.0,up)*step(.03,ax)*uK.z;
     c=mix(c,vec3(.88,.86,.82),es);
     float pm=smoothstep(.50,.54,fb(p*2.2+uK.y*7.))*step(.01,uK.y);c=mix(c,vec3(.87,.84,.79),pm*(1.-cara));
     c=mix(c,vec3(.03,.018,.016),smoothstep(.55,.2,vAo)*step(1.38,p.x));
     c*=mix(.42,1.,smoothstep(.15,.95,vAo));
     diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.44,.72,max(d,1.-vAo))+.10*n3(vP*vec3(60.,200.,90.));');
  };m.customProgramCacheKey=()=>'corpo';return m;
}
function matResto(cor,cor2){
  const m=new T.MeshStandardMaterial({roughness:.6});
  m.onBeforeCompile=s=>{s.uniforms.uT={value:new T.Color(cor)};s.uniforms.uT2={value:new T.Color(cor2)};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,ro,tin;attribute vec3 cor;varying vec4 vC;varying vec2 vR;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvC=vec4(cor,tin);vR=vec2(ao,ro);vP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vC;varying vec2 vR;varying vec3 vP;uniform vec3 uT,uT2;'+RUIDO)
    .replace('#include <color_fragment>',`vec3 c=vC.rgb;
      if(vC.a>.5){c=uT;
        vec2 q=vec2(vP.x-.085,vP.y-1.38);vec2 e=abs(q)-vec2(.31,.235)+.07;float b=length(max(e,0.))+min(max(e.x,e.y),0.)-.07;
        if(vP.y<1.62&&b>-.022&&vP.x>-.23&&abs(vP.z)>.1)c=uT2;                       // debrum da manta
        if(vP.y>1.66){float t=(vP.x-.065)*.74+(vP.y-1.845)*.67;if(abs(t)<.0155)c=vec3(.03,.02,.02); // cinto
          if(abs(vP.z)<.007&&vP.x>.2)c=uT2; if(length(vP.xz-vec2(.40+(vP.y-2.16)*.5,0.))<.074&&vP.y>2.13)c=uT2;
          float m=(vP.x-.36)*.92-(vP.y-1.845)*.4;if(abs(vP.z)>.2&&abs(vP.y-1.93)<.022)c=uT2;}
        c*=.90+.2*n3(vP*vec3(300.));}
      c*=mix(.35,1.,smoothstep(.1,.95,vR.x));diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=vR.y;');
  };m.customProgramCacheKey=()=>'resto';return m;
}
function matPelo(cor,luz){
  const m=new T.MeshStandardMaterial({roughness:.46,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.uniforms.uT={value:new T.Color(cor)};s.uniforms.uL={value:new T.Color(luz)};s.uniforms.uV=m.userData.v;s.uniforms.uTm=vento;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,ro,tin;varying vec3 vC;varying vec3 vP;uniform float uV,uTm;').replace('#include <begin_vertex>',`#include <begin_vertex>
      vC=vec3(ao,ro,tin);vP=position;
      if(position.x>.2){float k=ro*ro*uV,f=tin*23.+position.x*7.;
       transformed+=k*vec3(-.17+.045*sin(uTm*13.+f),.13+.075*sin(uTm*17.+f*1.3),.05*sin(uTm*11.+f*1.7));}
      else{float k=ro*ro,f=tin*31.;transformed+=k*vec3(0.,.05*sin(uTm*9.+f)*uV,.07*(uV+.15)*sin(uTm*6.+f));}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vC;varying vec3 vP;uniform vec3 uT,uL;')
    .replace('#include <color_fragment>','diffuseColor.rgb=mix(uT,uL,vC.y*.55+.25*fract(vC.z*7.3))*(.55+.6*vC.z)*mix(.45,1.,vC.x);');
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;');
  };m.userData.v={value:0};m.customProgramCacheKey=()=>'pelo';return m;
}
const per=(k,t)=>{t-=Math.floor(t);const n=k.length;let i=n-1;for(let j=0;j<n;j++)if(k[j][0]<=t)i=j;if(t<k[0][0])i=n-1;
  const g=j=>k[(j+n)%n],x0=g(i)[0];let x1=g(i+1)[0];if(x1<=x0)x1+=1;let u=t-x0;if(u<0)u+=1;const h=x1-x0;u/=h;
  const di=(a,b)=>{let d=b-a;while(d<=0)d+=1;return d},s=j=>(g(j+1)[1]-g(j-1)[1])/(di(g(j-1)[0],g(j)[0])+di(g(j)[0],g(j+1)[0]));
  const m0=s(i)*h,m1=s(i+1)*h,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*g(i)[1]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*g(i+1)[1]+(u3-u2)*m1};
const F={esc:[[0,13],[.13,0],[.27,-14],[.5,-8],[.8,16]],ume:[[0,16],[.13,2],[.27,-12],[.45,-6],[.68,14],[.86,22]],rad:[[0,10],[.13,0],[.27,-20],[.42,-4],[.62,34],[.82,24]],
  can:[[0,0],[.14,2],[.26,-10],[.42,-88],[.58,-104],[.74,-46],[.88,-2]],qua:[[0,4],[.12,32],[.24,-4],[.36,-62],[.6,-52],[.86,-8]]};
const Hd={fem:[[0,34],[.13,6],[.27,-26],[.42,-18],[.62,22],[.84,42]],tib:[[0,4],[.13,2],[.27,-12],[.42,-42],[.60,-44],[.80,-6]],jar:[[0,2],[.12,-4],[.26,-14],[.42,44],[.58,56],[.78,18],[.92,4]],qut:[[0,6],[.12,34],[.25,-6],[.38,-60],[.62,-44],[.86,-6]]};
const CORPO=[['cab',.50,2.40,0,.14],['cab',.62,2.38,0,.07],['cab',.60,2.24,0,.05],['cab',.06,1.90,0,.05],['tor',.10,1.90,0,.17],['tor',.28,2.03,0,.17],...[1,-1].flatMap(s=>{const l=s>0?'E':'D';return[['tor',.33,2.08,-.17*s,.08],['ant'+l,.36,1.845,-.25*s,.055],['ant'+l,.62,1.735,-.09*s,.05],['pes',-.08,1.72,-.10*s,.17],['cox'+l,.12,1.62,-.17*s,.10],['cnl'+l,.30,1.45,-.285*s,.075],['cnl'+l,.05,1.0,-.33*s,.055],['cnl'+l,.26,.985,-.34*s,.04],['cnl'+l,.135,.945,-.336*s,.03]]})];
const FASE={tE:0,tD:.11,fE:.36,fD:.50};
const R=Math.PI/180;
export const PELAGEM={
  castanho:{pelo:'#6e2f12',ponta:'#120b09',claro:'#8f4a22',brilho:'#ffb27a',pontas:1,mancha:0,estrela:1,meias:1,crina:'#0d0807',crinaL:'#3a241a'},
  preto:{pelo:'#17120f',ponta:'#0a0807',claro:'#241b16',brilho:'#a9b8d8',pontas:.6,mancha:0,estrela:1,meias:0,crina:'#070605',crinaL:'#2a2624'},
  palomino:{pelo:'#b87b3a',ponta:'#8a5a30',claro:'#d9a866',brilho:'#ffe0a8',pontas:.35,mancha:0,estrela:1,meias:1,crina:'#cdb58c',crinaL:'#f3e6c8'},
  tordilho:{pelo:'#a5a29c',ponta:'#3b3a3b',claro:'#c9c6bf',brilho:'#ffffff',pontas:.85,mancha:0,estrela:0,meias:0,crina:'#5b5a5c',crinaL:'#c9c7c4'}};
export class Cavalo{
  constructor(pel='castanho',cor='#a3122a',cor2='#f1e6cf'){
    const c=PELAGEM[pel];this.g=new T.Group();this.dentro=new T.Group();this.g.add(this.dentro);this.dentro.rotation.y=Math.PI/2; // frente = -z
    this.b={};const bs=[];
    for(const o of M.ossos){const b=new T.Bone(),a=[o.a[0],o.a[2],-o.a[1]];b.userData.a=a;b.name=o.n;const p=o.p&&this.b[o.p];if(p){b.position.set(a[0]-p.userData.a[0],a[1]-p.userData.a[1],a[2]-p.userData.a[2]);p.add(b)}else{b.position.set(...a);this.dentro.add(b)}
      b.userData.p0=b.position.clone();this.b[o.n]=b;bs.push(b)}
    this.g.updateMatrixWorld(true);const inv=this.dentro.matrixWorld.clone().invert();
    const sk=new T.Skeleton(bs,bs.map(b=>new T.Matrix4().multiplyMatrices(inv,b.matrixWorld).invert()));
    const ms={corpo:matCorpo(c),resto:matResto(cor,cor2),gente:matResto(cor,cor2),pelo:matPelo(c.crina,c.crinaL)};this.mat=ms;this.malha={};
    for(const k in ms){const m=new T.SkinnedMesh(G[k],ms[k]);m.bind(sk,new T.Matrix4());m.bindMode='attached';m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;this.dentro.add(m);this.malha[k]=m}
    this.red=[1,-1].map(s=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(13*4*3),3));const ix=[];for(let i=0;i<12;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;ix.push(a,b,a+4,b,b+4,a+4)}g.setIndex(ix);
      const m=new T.Mesh(g,new T.MeshStandardMaterial({color:'#2a120a',roughness:.5,side:T.DoubleSide}));m.frustumCulled=false;m.castShadow=true;this.dentro.add(m);return{m,s}});
    this.fase=Math.random();this.gal=0;this.ar=0;this.queda=-1;this.passos=[];this.vel=0;this.t=Math.random()*9;this.cauda=0;this.incl=0;
  }
  z(n,g){this.b[n].rotation.z=g*R}
  anima(dt){
    this.t+=dt;const b=this.b,k=this.gal,v=this.vel,t=this.t;
    const cad=.0+1.55+v*.040;const f0=this.fase;if(this.ar<=0)this.fase+=dt*cad*(k>.02?1:0);this.passos.length=0;
    if(k>.3&&this.ar<=0)for(const q in FASE){const a=Math.floor(f0-FASE[q]),d=Math.floor(this.fase-FASE[q]);if(d>a)this.passos.push(q)}
    const amp=.80+.25*Math.min(1,v/24),J=this.ar>0?Math.sin(Math.PI*this.ar):0,ja=this.ar,mj=this.ar>0?Math.min(1,Math.min(ja,1-ja)*7):0;
    const mix=(g,s)=>(g*k*amp)*(1-mj)+s*mj;
    for(const s of['E','D']){
      const pf=this.fase-FASE['f'+s],pt=this.fase-FASE['t'+s];
      const rec=Math.min(1,Math.max(0,1.5-ja*1.7)),as=s==='E'?1:.88;
      const sf={esc:16*rec,ume:20*rec,rad:(52*rec+18*(1-rec))*as,can:-112*rec*as,qua:-46*rec};
      const st=ja<.38?{fem:-46*(1-ja/.38)-8,tib:-26,jar:6,qut:-24}:{fem:-8+34*(ja-.38)*1.4,tib:-58*Math.sin(Math.PI*Math.min(1,(ja-.2)/.8)),jar:62*Math.sin(Math.PI*Math.min(1,(ja-.2)/.8)),qut:-40};
      for(const n in F)this.z(n+s,mix(per(F[n],pf),sf[n]));
      for(const n in Hd)this.z(n+s,mix(per(Hd[n],pt),st[n]*as));
    }
    const w=2*Math.PI*this.fase,bob=Math.sin(w-1.0)*.055*k*(1-mj),pit=Math.sin(w+2.45)*4.6*k*(1-mj);
    const pj=mj?(ja<.5?17:-15)*Math.sin(Math.PI*Math.min(1,Math.abs(ja-.5)*2))*mj:0;
    const r=b.raiz;r.position.copy(r.userData.p0);r.position.y+=bob-.045*k*(1-mj);r.rotation.z=(pit+pj)*R;r.rotation.x=this.incl*.6;
    const ido=1-k;
    this.z('bacia',(-Math.sin(w+.9)*9*k)*(1-mj)+(mj?-10*Math.cos(ja*Math.PI):0));
    this.z('peito',(Math.sin(w+.9)*3*k)*(1-mj));
    const nod=Math.sin(w+.35)*k*(1-mj);
    this.z('pesc1',-13*k-pit*.55+nod*4-pj*.35+ido*Math.sin(t*.7)*1.4);
    this.z('pesc2',-6*k+nod*2.5-pj*.2+ido*Math.sin(t*.7+.6)*1.2);
    this.z('cabeca',17*k-nod*4-pit*.2+ido*Math.sin(t*.9+1)*2);
    b.pesc1.rotation.y=this.incl*-.35+ido*Math.sin(t*.43)*.05;b.cabeca.rotation.y=ido*Math.sin(t*.43-.4)*.09;
    this.cauda+=(Math.min(1,v/16)*k-this.cauda)*Math.min(1,dt*3);const c=this.cauda;
    const lev=[-34,-30,-12,2,12];for(let i=0;i<5;i++){const x=b['cau'+i];x.rotation.z=(lev[i]*c+Math.sin(w-1.1-i*.75)*6*c+J*-6)*R;x.rotation.x=(Math.sin(t*(1.6+c*3)-i*.6)*(3.5+2*c)*(i?1:.4))*R}
    this.mat.pelo.userData.v.value=Math.min(1.15,v/20)*k+J*.3;
    const ps=b.pes,to=b.tor,cb=b.cab;ps.position.copy(ps.userData.p0);ps.rotation.set(0,0,0);
    ps.position.y+=-bob*.55+.012*Math.sin(w+1)*k+J*.05;ps.position.x+=.02*Math.sin(w)*k+J*.05;ps.rotation.z=(-(pit+pj)*.75)*R;
    const fr=Math.min(1,v/26)*k;to.rotation.set(-this.incl*.5,0,(8*ido-12*fr-nod*2.6-J*12+Math.sin(t*1.7)*.7*ido)*R);
    cb.rotation.set(this.incl*.4,0,(-6*ido+10*fr+nod*1.6+J*9)*R);cb.rotation.y=ido*Math.sin(t*.5)*.10+(this.olha||0);
    if(this.queda>=0){this.cai(this.queda);this.torto=true}else if(this.torto){for(const n of['coxE','cnlE','coxD','cnlD','braE','antE','braD','antD'])b[n].rotation.set(0,0,0);this.torto=false}
    this.g.updateMatrixWorld(true);this.redeas();
  }
  cai(q){ // cavalo tropeca, personagem rola por cima e levanta montada
    const b=this.b,s=(a,c)=>T.MathUtils.smoothstep(q,a,c),tr=s(0,.18)*(1-s(.75,1.35));
    b.raiz.position.y-=.34*tr;b.raiz.rotation.z+=-.30*tr;b.raiz.rotation.x+=.16*tr;
    for(const e of['E','D']){b['rad'+e].rotation.z+=1.0*tr;b['can'+e].rotation.z-=1.75*tr;b['fem'+e].rotation.z+=.35*tr;b['jar'+e].rotation.z+=.35*tr;b['tib'+e].rotation.z-=.45*tr}
    b.pesc1.rotation.z-=.25*tr;b.cabeca.rotation.z+=.35*tr;
    const voo=s(.08,.75)*(1-s(1.55,1.95)),alt=Math.sin(Math.PI*Math.min(1,Math.max(0,(q-.08)/.67)))*.55;
    const p=b.pes;p.position.x+=1.95*voo;p.position.z+=.62*voo;p.position.y+=alt*1-.93*voo*s(.62,1.08);
    if(q<1.55)p.rotation.z-=s(.08,1.0)*Math.PI*2;
    const ab=s(.06,.26)*(1-s(.40,.62)),en=s(.36,.60)*(1-s(.88,1.18)),aj=s(.92,1.2)*(1-s(1.5,1.9)),mo=Math.sin(q*17)*ab*.22;
    b.tor.rotation.z+=.30*ab-1.0*en-.30*aj;b.tor.rotation.x+=.28*ab-.18*en;b.tor.rotation.y+=.35*ab;b.cab.rotation.z+=.35*ab-.75*en+.25*aj;b.cab.rotation.y-=.3*aj;
    p.rotation.x+=.38*en;p.rotation.y+=.45*en+.25*ab;
    const jt=(n,x,y,z)=>b[n].rotation.set(x,y,z);
    jt('coxE',.25*ab,0,-.75*ab+1.05*en+.75*aj+mo);jt('cnlE',0,0,-.55*ab-1.25*en-.45*aj-mo);
    jt('coxD',-.10*ab,0,-.15*ab+.85*en-.62*aj-mo);jt('cnlD',0,0,-1.15*ab-1.45*en-.85*aj+mo);
    jt('braE',1.15*ab+.10*en,0,1.25*ab+.35*en+.55*aj+mo);jt('antE',0,-.35*en,-.55*ab+.75*en-.75*aj);
    jt('braD',-.85*ab-.10*en,0,.55*ab+.55*en-.15*aj-mo);jt('antD',0,.35*en,-.25*ab+.65*en+.25*aj);
    if(voo>.01){this.g.updateMatrixWorld(true);const V=this._v||(this._v=new T.Vector3());let m=9;
      for(const[n,x,y,z,r]of CORPO){const a=b[n].userData.a;V.set(x-a[0],y-a[1],z-a[2]).applyMatrix4(b[n].matrixWorld);m=Math.min(m,V.y-r)}
      if(m<.02)p.position.y+=(.02-m)*1.03}
    const pisca=q>1.5&&q<2.1?(Math.floor(q*16)%2===0):true;this.malha.gente.visible=pisca;
    this.solta=voo>.05;
  }
  redeas(){
    const v=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3(),inv=new T.Matrix4().copy(this.dentro.matrixWorld).invert();
    for(const{m,s}of this.red){
      const loc=(n,x,y,z,o)=>{const a=this.b[n].userData.a;return o.set(x-a[0],y-a[1],z-a[2]).applyMatrix4(this.b[n].matrixWorld).applyMatrix4(inv)};
      loc('cabeca',1.352,1.497,-.082*s,A);loc('pes',.625,1.735,-.088*s,B);
      if(this.solta&&this.queda>=0)loc('pesc1',.62,1.62,-.13*s,B);
      const p=m.geometry.attributes.position,L=.006;
      for(let i=0;i<13;i++){const u=i/12,h=Math.sin(Math.PI*u);v.lerpVectors(A,B,u);v.y-=h*.07;v.z-=s*h*.085;
        for(let j=0;j<4;j++)p.setXYZ(i*4+j,v.x,v.y+(j<2?L*1.6:-L*1.6),v.z+(j===0||j===3?L*.5:-L*.5))}
      p.needsUpdate=true;m.geometry.computeVertexNormals();
    }
  }
}
