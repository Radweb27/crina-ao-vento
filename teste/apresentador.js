import*as T from'./three.module.js?v=270101223145';
export const un=(s,K)=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new K(a.buffer)};
const EXP=['fecha','bico','sorri','pisca','testa'],OSS=['raiz','tor','braE','antE','maoE','braD','antD','maoD'],PAI={tor:'raiz',braE:'tor',antE:'braE',maoE:'antE',braD:'tor',antD:'braD',maoD:'antD'};
export const geo=q=>{const g=new T.BufferGeometry(),u=un(q.p,Uint16Array),p=new Float32Array(u.length);for(let i=0;i<u.length;i++)p[i]=q.lo[i%3]+u[i]/65535*(q.hi[i%3]-q.lo[i%3]);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(un(q.n,Int8Array),3,true));
  const c=un(q.c,Uint8Array),k=new Float32Array(c.length);for(let i=0;i<c.length;i++)k[i]=Math.pow(c[i]/255,2.2);g.setAttribute('color',new T.BufferAttribute(k,3));g.setAttribute('rm',new T.BufferAttribute(un(q.rm,Uint8Array),2,true));g.setIndex(new T.BufferAttribute(un(q.i,q.big?Uint32Array:Uint16Array),1));return g};
export const mat=()=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMapIntensity:1});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 rm;varying vec2 vRm;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRm=rm;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>','float roughnessFactor=max(.05,vRm.x);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vRm.y*.9;')};return m};
const letraG=()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,10,0,118);g.addColorStop(0,'#fff0b8');g.addColorStop(.5,'#e3b04b');g.addColorStop(1,'#a8701f');x.fillStyle=g;x.font='700 112px Titulo,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('G',62,70);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const GES={fala:[['braE','x',-.16],['antE','x',-.30],['antE','y',.18],['maoE','x',-.22]],abre:[['braE','z',.40],['antE','x',-.10],['antE','y',.25],['maoE','x',-.15]],alto:[['braE','z',.72],['braE','x',-.25],['antE','x',-.62],['maoE','x',-.10]],aponta:[['braE','x',-.50],['antE','x',.15],['antE','y',-.30],['maoE','x',.35]],aba:[['braE','z',.62],['braE','x',-.72],['antE','x',-.58],['antE','y',-.30]]};
export const apresentador=async({boca})=>{
  const r=await fetch('./locutor3d.json');if(!r.ok)throw Error('locutor');const M=await r.json(),g=new T.Group(),m=mat(),B={},L=[];
  for(const n of OSS){const b=new T.Bone(),p=PAI[n]?M.os[PAI[n]]:[0,0,0];b.position.set(M.os[n][0]-p[0],M.os[n][1]-p[1],M.os[n][2]-p[2]);B[n]=b;L.push(b);if(PAI[n])B[PAI[n]].add(b)}
  const gc=geo(M.c);gc.setAttribute('skinIndex',new T.BufferAttribute(un(M.c.si,Uint8Array),4));gc.setAttribute('skinWeight',new T.BufferAttribute(un(M.c.sw,Uint8Array),4,true));
  const corpo=new T.SkinnedMesh(gc,m);corpo.add(B.raiz);corpo.updateMatrixWorld(true);corpo.bind(new T.Skeleton(L));corpo.frustumCulled=false;
  const gk=geo(M.k);gk.morphAttributes.position=EXP.map(k=>{const a=un(M.k.ex[k],Int16Array),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]/32767*M.k.esc;return new T.BufferAttribute(f,3)});gk.morphTargetsRelative=true;
  const cab=new T.Group(),q=M.os.cab,t0=M.os.tor,rosto=new T.Mesh(gk,m);rosto.frustumCulled=false;rosto.position.set(-q[0],-q[1],-q[2]);cab.position.set(q[0]-t0[0],q[1]-t0[1],q[2]-t0[2]);cab.add(rosto);B.tor.add(cab);
  {const h=M.os.maoD,c=M.cubo,X=new T.Vector3(...c.x),Y=new T.Vector3(...c.y),Z=new T.Vector3().crossVectors(X,Y),e=new T.Mesh(new T.PlaneGeometry(.040,.034),new T.MeshBasicMaterial({map:letraG(),transparent:true}));e.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));e.position.set(c.p[0]-h[0],c.p[1]-h[1],c.p[2]-h[2]).addScaledVector(Z,.0012);B.maoD.add(e)}
  g.add(corpo);corpo.castShadow=rosto.castShadow=true;
  const I=rosto.morphTargetInfluences,ex={ab:0,fo:0,so:.35,te:0};let t=Math.random()*9,pi=1.5,pf=-1,ol=[0,0],oa=[0,0],to=0,hum='calmo',ge=null,gt=0,gd=1,px=0,for_=0,vf=0;
  const roda=(k=1)=>{for(const n of OSS)B[n].rotation.set(0,0,0);if(ge)for(const[n,e,a]of GES[ge])B[n].rotation[e]+=a*k};
  const A={g,cab,B,ex,gesto(n,d=1.3){ge=GES[n]?n:null;gt=0;gd=d},humor(h){hum=h},
    anima(dt){t+=dt;const b=boca?boca():null,f=!!b;let ab=b?Math.min(1,b[0]*1.05):0,fo=b?b[1]:0;ex.ab+=(ab-ex.ab)*Math.min(1,dt*(ab>ex.ab?30:20));ex.fo+=(fo-ex.fo)*Math.min(1,dt*14);vf+=((f?1:0)-vf)*Math.min(1,dt*6);for_=Math.max(for_*Math.exp(-dt*3),ex.ab);
      const fe=hum==='festa';ex.so+=((fe?.95:hum==='calmo'?.55:.35)-ex.so)*Math.min(1,dt*4);ex.te+=((f?.25+.75*for_:fe?.6:.08+.12*Math.sin(t*.7))-ex.te)*Math.min(1,dt*9);
      I[0]=1-1.62*ex.ab;I[1]=Math.max(0,-ex.fo)*.95*Math.min(1,ex.ab*2.5);I[2]=ex.so*(1-.45*ex.ab)+Math.max(0,ex.fo)*.35*ex.ab;I[4]=ex.te;
      if(pf<0&&(pi-=dt)<0)pf=0;if(pf>=0){pf+=dt/.15;I[3]=Math.sin(Math.PI*Math.min(1,pf))**.7;if(pf>=1){pf=-1;I[3]=0;pi=Math.random()<.2?.12:1.8+Math.random()*3}}
      if((to-=dt)<0){to=f?.7+Math.random():1.4+Math.random()*2;oa=[(Math.random()-.5)*(f?.16:.24),(Math.random()-.5)*.07]}for(const i of[0,1])ol[i]+=(oa[i]-ol[i])*Math.min(1,dt*3.2);
      if(ge){gt+=dt;if(gt>gd+.55)ge=null}if(f&&!ge&&(px-=dt)<0){const l=fe?['alto','abre','aponta']:['fala','abre','aponta','fala'];A.gesto(l[Math.random()*l.length|0],.55+Math.random()*.6);px=.25}
      const k=ge?T.MathUtils.smoothstep(gt,0,.28)*(1-T.MathUtils.smoothstep(gt,gd,gd+.5)):0;roda(k);const s=Math.sin;
      B.tor.rotation.y+=s(t*.55)*.035+ol[0]*.30;B.tor.rotation.z+=s(t*.8+1)*.014;B.tor.rotation.x+=s(t*1.5)*.008+.05*for_*vf;
      B.braD.rotation.x+=s(t*1.5+.4)*.012-.05*for_*vf;B.braE.rotation.z+=s(t*1.1)*.02;B.antE.rotation.x+=s(t*1.9+.7)*.045*(1+vf);B.maoE.rotation.x+=s(t*2.3)*.06*(.4+vf);
      cab.rotation.set(ol[1]-.10*for_*vf+s(t*1.3)*.012,ol[0]*.75-B.tor.rotation.y*.85+s(t*2.1)*.02*vf,s(t*.9)*.03+s(t*3.3)*.022*vf)},
    fora(){g.traverse(o=>{if(o.geometry)o.geometry.dispose()});m.dispose()}};
  A.anima(.016);return A};
