import * as T from './three.module.js?v=261231000907';
export const PISTA=6.4,FIM=1300;
let seed=7;export const semente=s=>{seed=s};export const ale=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const alt=(x,z)=>{const a=Math.max(0,Math.abs(x)-8.5),k=Math.min(1,a/26);return k*k*(3-2*k)*(2.6+2.4*Math.sin(z*.021+x*.03)+1.7*Math.sin(z*.047-x*.05+1.3))+Math.max(0,a-34)*.10};
const RU=`float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float ff(vec2 p){return nn(p)*.5+nn(p*2.03)*.25+nn(p*4.1)*.15+nn(p*8.3)*.1;}`;
const ALT=`float alt(vec2 q){float a=max(0.,abs(q.x)-8.5),k=min(1.,a/26.);return k*k*(3.-2.*k)*(2.6+2.4*sin(q.y*.021+q.x*.03)+1.7*sin(q.y*.047-q.x*.05+1.3))+max(0.,a-34.)*.10;}`;
export const uT={value:0},uC={value:new T.Vector3()};
export function mundo(cena,sol,leve){
  const ceu=new T.Mesh(new T.SphereGeometry(900,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uS:{value:sol},uT},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 d;uniform vec3 uS;uniform float uT;${RU}
    void main(){vec3 v=normalize(d);float h=max(v.y,0.);float s=max(dot(v,uS),0.);
    vec3 c=mix(vec3(.98,.76,.52),vec3(.50,.70,.86),smoothstep(0.,.20,h));c=mix(c,vec3(.12,.31,.62),smoothstep(.15,.85,h));
    c+=vec3(1.,.55,.22)*pow(s,7.)*.42+vec3(1.,.82,.55)*pow(s,90.)*.8+vec3(8.,6.,4.)*smoothstep(.9992,.9996,s);
    vec2 q=v.xz/(h+.12)*1.5+uT*.006;float n=ff(q*1.3+ff(q*2.)*.5);float k=smoothstep(.50,.74,n)*smoothstep(.02,.16,h);
    float n2=ff((q+uS.xz*.12)*1.3+ff(q*2.)*.5);
    vec3 cl=mix(vec3(1.05,.93,.82),vec3(.62,.60,.68),clamp((n2-.46)*2.6,0.,1.))+vec3(1.,.6,.3)*pow(s,5.)*.35;
    c=mix(c,cl,k*.88);gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));ceu.frustumCulled=false;ceu.renderOrder=-2;cena.add(ceu);
  const mts=new T.Group();[[560,120,'#7f93a8',3],[430,72,'#8b9a8e',8]].forEach(([r,a,c,s],j)=>{const N=720,p=[],ix=[];const rr=(t,f,s)=>{const x=t/6.28318*f,i=Math.floor(x),u=x-i,k=u*u*(3-2*u),q=n=>{const v=Math.sin(((n%f)+f)%f*127.1+s*31.7)*43758.5453;return v-Math.floor(v)};return q(i)*(1-k)+q(i+1)*k};for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,h=a*(.16+.62*Math.pow(rr(t,11,s),1.5)+.26*rr(t,29,s+1)+.13*rr(t,71,s+2)+.06*rr(t,190,s+3));p.push(Math.cos(t)*r,-12,Math.sin(t)*r,Math.cos(t)*r,h,Math.sin(t)*r);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+2,k+1,k+3)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
    const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,fog:false,depthWrite:false,uniforms:{c:{value:new T.Color(c)}},vertexShader:'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying float y;uniform vec3 c;void main(){gl_FragColor=vec4(mix(vec3(.86,.72,.56),c*.8,smoothstep(-8.,${a.toFixed(1)}*.62,y)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}));m.renderOrder=-1;m.frustumCulled=false;mts.add(m)});cena.add(mts);
  const g=new T.PlaneGeometry(300,FIM+520,90,260);g.rotateX(-Math.PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i);x=Math.sign(x)*Math.pow(Math.abs(x)/150,1.7)*150;const z=p.getZ(i)-(FIM/2)-90;p.setXYZ(i,x,alt(x,z),z)}g.computeVertexNormals();
  const mc=new T.MeshStandardMaterial({roughness:.96});mc.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;float gB;'+RU).replace('#include <color_fragment>',`
     vec2 q=vW.xz;float d=abs(q.x)+(ff(q*.8)-.5)*.9;float tr=smoothstep(6.6,6.0,d);
     float a=ff(q*vec2(.45,.09)),b=nn(q*7.),e=nn(q*19.);
     vec3 terra=mix(vec3(.30,.175,.09),vec3(.46,.29,.16),a);terra*=.80+.25*b+.18*e;
     float tri=0.;for(int i=-1;i<2;i++){float x=q.x-float(i)*3.1;tri=max(tri,smoothstep(1.1,.2,abs(x)));}
     vec2 u=vec2(q.x*2.6,q.y*1.25);vec2 id=floor(u),f=fract(u)-.5;float r=hh(id);f+=vec2(r-.5,hh(id+7.)-.5)*.5;float an=length(f*vec2(1.,1.25));
     float ca=smoothstep(.17,.13,an)*smoothstep(.05,.10,an+max(0.,f.y)*.9)*step(.55,r);terra*=1.-.14*tri;
     vec3 gr=mix(vec3(.12,.20,.035),vec3(.30,.33,.07),ff(q*.11));gr=mix(gr,vec3(.42,.37,.13),smoothstep(.52,.75,ff(q*.045+9.))*.7);gr*=.72+.35*nn(q*3.)+.22*nn(q*11.);
     gB=tr;diffuseColor.rgb=mix(gr,terra,tr);`)};
  const chao=new T.Mesh(g,mc);chao.receiveShadow=true;cena.add(chao);
  {const N=leve?9000:26000,L=95,b=new T.InstancedBufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,-.32,.5,0,.32,.5,0,0,1,0],3));b.setIndex([0,1,2,2,1,3,2,3,4]);
   const o=new Float32Array(N*4);for(let i=0;i<N;i++){const s=ale()<.5?-1:1;o[i*4]=s*(6.35+Math.pow(ale(),1.6)*17);o[i*4+1]=ale()*L;o[i*4+2]=ale()*6.28;o[i*4+3]=ale()}b.setAttribute('o',new T.InstancedBufferAttribute(o,4));b.instanceCount=N;
   const m=new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{}]),vertexShader:`attribute vec4 o;uniform float uT;uniform vec3 uC;varying vec3 c;varying float vh;
    #include <fog_pars_vertex>
    ${ALT}
    void main(){float L=${L}.;float z=uC.z+12.-mod(o.y+uC.z,L);vec2 q=vec2(o.x,z);float h=(.16+.42*o.w*o.w)*smoothstep(L-12.,L-35.,uC.z+12.-z);
     float w=.045+.03*o.w;vec3 p=vec3(position.x*w*cos(o.z),position.y*h,position.x*w*sin(o.z));float k=position.y*position.y;
     p.xz+=k*h*(vec2(.35*sin(o.z*3.),.35*cos(o.z*5.))+.35*sin(uT*2.2+q.yx*.35)*vec2(1.,.4));
     float fl=step(.955,fract(o.w*37.7));c=mix(mix(vec3(.13,.20,.03),vec3(.36,.38,.08),fract(o.w*9.1)),fract(o.w*91.)<.5?vec3(.85,.72,.25):vec3(.85,.80,.74),fl*step(.45,position.y));vh=position.y;
     vec4 mvPosition=viewMatrix*vec4(p.x+q.x,p.y+alt(q)-.02,p.z+q.y,1.);gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
    }`,fragmentShader:`varying vec3 c;varying float vh;
    #include <common>
    #include <fog_pars_fragment>
    void main(){gl_FragColor=vec4(c*(.55+1.25*vh)*vec3(1.12,1.,.86),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
    }`});m.uniforms.uT=uT;m.uniforms.uC=uC;const M=new T.Mesh(b,m);M.frustumCulled=false;cena.add(M)}
  const branco=new T.MeshStandardMaterial({color:'#e9e2d2',roughness:.6}),mt=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),S=new T.Vector3(1,1,1);
  const inst=(geo,mat,l,som=true)=>{const i=new T.InstancedMesh(geo,mat,l.length);l.forEach((m,k)=>{i.setMatrixAt(k,m.m||m);if(m.c)i.setColorAt(k,m.c)});i.castShadow=som;i.receiveShadow=true;i.frustumCulled=false;cena.add(i);return i};
  const partes=[];const trecho=(geo,mat,l,som)=>{const T0=130,b={};l.forEach(m=>{const z=(m.m||m).elements[14],k=Math.floor(-z/T0);(b[k]=b[k]||[]).push(m)});for(const k in b){const i=inst(geo,mat,b[k],som);partes.push([i,-(+k+.5)*T0,T0/2])}};
  {const po=[],ra=[];for(let z=60;z>-FIM-150;z-=4)for(const x of[-PISTA,PISTA]){po.push(new T.Matrix4().makeTranslation(x,.62,z));ra.push(new T.Matrix4().makeTranslation(x*.995,1.17,z-2));ra.push(new T.Matrix4().makeTranslation(x*.995,.72,z-2))}
   trecho(new T.CylinderGeometry(.055,.065,1.28,8),branco,po,true);trecho(new T.CylinderGeometry(.048,.048,4.05,8).rotateX(Math.PI/2),branco,ra,true)}
  {const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');for(let i=0;i<150;i++){const a=ale()*6.28,r=Math.sqrt(ale())*104,px=128+Math.cos(a)*r,py=128+Math.sin(a)*r,l=9+ale()*13;x.save();x.translate(px,py);x.rotate(ale()*6.28);const v=120+ale()*110;x.fillStyle=`rgb(${v},${v},${v*.86})`;x.beginPath();x.ellipse(0,0,l,l*.42,0,0,7);x.fill();x.strokeStyle='rgba(60,60,40,.4)';x.beginPath();x.moveTo(-l,0);x.lineTo(l,0);x.stroke();x.restore()}
   const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
   const mf=new T.MeshStandardMaterial({map:tx,alphaTest:.45,side:T.DoubleSide,roughness:.8});mf.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz+=.05*sin(uT*1.7+position.y*2.+position.x*3.+instanceMatrix[3].z);');
     s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;')};
   const mm=new T.MeshStandardMaterial({color:'#5a4330',roughness:.95});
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
   tipos.forEach(([c,t],k)=>{const l=[],n=[230,90,240][k];for(let i=0;i<n;i++){const s=ale()<.5?-1:1,z=50-ale()*(FIM+230);let X=k===2?9.2+ale()*22:12.5+Math.pow(ale(),1.5)*66;if((z>-45||(z<-FIM+25&&z>-FIM-45))&&X<27)X+=20;const e=k===1?.9+ale()*.6:.8+ale()*.75;Q.setFromAxisAngle(V.set(0,1,0),ale()*6.28);const M=new T.Matrix4().compose(new T.Vector3(s*X,alt(s*X,z)-.1,z),Q,new T.Vector3(e,e*(.9+ale()*.3),e));
      const h=ale();l.push({m:M,c:k===1?new T.Color().setHSL(.27,.42,.17+.05*h):new T.Color().setHSL(.13+.13*Math.pow(h,.6),.55,.23+.08*ale())})}
     trecho(c,mf,l,true);trecho(t,mm,l.map(a=>a.m),true)})}
  const cor=c=>new T.MeshStandardMaterial({color:c,roughness:.75});
  const gente=[],cab=[],PAL=['#b3202f','#e8dfc9','#2d4f7c','#d99a2b','#3f6b4a','#6b3a5b','#d8d2c8','#28303c'],PE=['#8d5a3c','#c98d68','#5b3826','#e0ac86'];
  const pessoa=(x,y,z)=>{const e=.9+ale()*.2;gente.push({m:new T.Matrix4().compose(new T.Vector3(x,y+.60*e,z),Q.setFromAxisAngle(V.set(0,1,0),-Math.sign(x)*Math.PI/2+(ale()-.5)*.7),new T.Vector3(e,e,e)),c:new T.Color(PAL[ale()*8|0])});cab.push({m:new T.Matrix4().compose(new T.Vector3(x,y+1.32*e,z),Q,new T.Vector3(e,e,e)),c:new T.Color(PE[ale()*4|0])})};
  const arq=(z0,s)=>{const G=new T.Group(),md=cor('#7a5236'),te=cor('#8f1c2b'),cr=cor('#e9e0cc');for(let i=0;i<6;i++){const b=new T.Mesh(new T.BoxGeometry(1.25,.55*(i+1),34),i%2?md:cor('#8a6040'));b.position.set(s*(11.5+i*1.25),.275*(i+1),z0);G.add(b);for(let k=0;k<44;k++)if(ale()<.8)pessoa(s*(11.4+i*1.25),.55*(i+1),z0-16.3+k*.75+ale()*.2)}
    const t=new T.Mesh(new T.BoxGeometry(9.6,.18,36),te);t.position.set(s*14.8,7.3,z0);t.rotation.z=s*.12;G.add(t);const f=new T.Mesh(new T.BoxGeometry(.12,.55,36),cr);f.position.set(s*10.05,6.6,z0);G.add(f);
    for(let i=0;i<5;i++){const p=new T.Mesh(new T.CylinderGeometry(.09,.09,7.5,8),cr);p.position.set(s*18.6,3.8,z0-17+i*8.5);G.add(p);const p2=p.clone();p2.position.x=s*10.6;p2.position.y=3.3;p2.scale.y=.9;G.add(p2)}
    G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});cena.add(G)};
  arq(-14,-1);arq(-14,1);arq(-FIM-8,-1);arq(-FIM-8,1);
  for(let i=0;i<150;i++){const s=ale()<.5?-1:1,f=ale()<.6;pessoa(s*(7.15+ale()*1.5),0,f?-FIM+75-ale()*68:-38-ale()*45)}
  const junta=l=>{const P=[],Nn=[],C=[],I=[];for(const[g,c]of l){const k=P.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));Nn.push(n.getX(i),n.getY(i),n.getZ(i));C.push(...c)}for(const i of g.index.array)I.push(i+k)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));o.setIndex(I);return o};
  const cap=(r,l,x,y,z,rx=0,rz=0,s=1)=>new T.CapsuleGeometry(r,l,3,8).scale(1,1,s).rotateX(rx).rotateZ(rz).translate(x,y,z),B1=[1,1,1],Es=[.10,.09,.11],Pl=[1,1,1],Cb=[.10,.07,.05];
  const cor1=junta([[cap(.17,.30,0,.28,0,0,0,.72),B1],[cap(.075,.52,.085,-.27,0),Es],[cap(.075,.52,-.085,-.27,0),Es],[cap(.052,.36,.27,.52,.05,.25,-.55),B1],[cap(.052,.30,-.235,.20,.08,-.5,-.18),B1]]);
  const cab1=junta([[new T.SphereGeometry(.112,12,10).scale(.92,1.12,1),Pl],[new T.SphereGeometry(.122,12,10,0,6.3,0,1.75).rotateX(-.35).translate(0,.018,-.012),Cb],[new T.CylinderGeometry(.05,.05,.14,8).translate(0,-.13,0),Pl],[new T.SphereGeometry(.05,8,6).translate(.375,-.42,.10),Pl]]);
  const pul=(l,geo,ro)=>{const m=new T.MeshStandardMaterial({roughness:ro,vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fz=instanceMatrix[3].z*3.7+instanceMatrix[3].x*2.3;transformed.y+=max(0.,sin(uT*6.+fz))*.11*step(.3,fract(fz*.37));')};trecho(geo,m,l,true)};
  pul(gente,cor1,.85);pul(cab,cab1,.6);
  const letra=(t,f,c,w=1024,h=160)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.fillStyle=f;x.fillRect(0,0,w,h);x.fillStyle=c;x.font='700 '+h*.62+'px Bahnschrift,"Arial Narrow",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h*.54);const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q};
  const port=(z,t,f,c)=>{for(const s of[-1,1]){const p=new T.Mesh(new T.BoxGeometry(.5,6.4,.5),cor('#ece4d2'));p.position.set(s*7.1,3.2,z);p.castShadow=true;cena.add(p)}const b=new T.Mesh(new T.BoxGeometry(14.7,1.5,.4),[cor(f),cor(f),cor(f),cor(f),new T.MeshStandardMaterial({map:letra(t,f,c),roughness:.7}),cor(f)]);b.position.set(0,6.2,z);b.castShadow=true;cena.add(b)};
  port(-9,'RAD GAMES','#8f1c2b','#f3e8cf');port(-FIM,'CHEGADA','#f3e8cf','#8f1c2b');
  {const k=document.createElement('canvas');k.width=512;k.height=64;const x=k.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#1b1512':'#efe6d2';x.fillRect(i*16,j*16,16,16)}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(12.4,1.6),new T.MeshStandardMaterial({map:t,roughness:.9}));m.rotation.x=-Math.PI/2;m.position.set(0,.015,-FIM);m.receiveShadow=true;cena.add(m)}
  {const l=[],ha=[];for(let i=0;i<64;i++){const s=i%2?1:-1,z=i<24?-(i>>1)*7-2:-FIM+130-((i-24)>>1)*8;ha.push(new T.Matrix4().makeTranslation(s*6.9,1.9,z));l.push({m:new T.Matrix4().makeTranslation(s*6.9,3.35,z),c:new T.Color(['#a3122a','#e9b44c','#f3e8cf','#2d4f7c'][(i>>1)%4])})}
   trecho(new T.CylinderGeometry(.03,.035,3.9,6),branco,ha,true);const g=new T.PlaneGeometry(1.1,.7,8,1);g.rotateY(Math.PI/2);g.translate(0,0,.55);const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.8});m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(position.z*6.-uT*7.+instanceMatrix[3].z)*.13*position.z;')};trecho(g,m,l,true)}
  return z=>{ceu.position.z=mts.position.z=z;for(const[i,c,r]of partes){i.visible=c-r<z+45&&c+r>z-330;if(i.userData.s===undefined)i.userData.s=i.castShadow;i.castShadow=i.userData.s&&c-r<z+20&&c+r>z-42}};
}
const texF=()=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');x.fillStyle='#b98d3e';x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const a=Math.random();x.strokeStyle=`rgba(${150+a*95|0},${108+a*90|0},${40+a*60|0},.75)`;x.lineWidth=1+a;const px=Math.random()*256,py=Math.random()*256,l=12+Math.random()*26,g=(Math.random()-.5)*.7;x.beginPath();x.moveTo(px,py);x.lineTo(px+l*Math.cos(g),py+l*Math.sin(g));x.stroke()}x.fillStyle='rgba(80,40,20,.75)';x.fillRect(0,78,256,5);x.fillRect(0,172,256,5);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
const texC=()=>{const k=document.createElement('canvas');k.width=128;k.height=256;const x=k.getContext('2d');x.fillStyle='#59402b';x.fillRect(0,0,128,256);for(let i=0;i<420;i++){const a=Math.random();x.strokeStyle=`rgba(${40+a*90|0},${28+a*66|0},${18+a*44|0},.7)`;x.lineWidth=1+a*3;const px=Math.random()*128,py=Math.random()*256;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*8,py+20+Math.random()*40);x.stroke()}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=1000;t.repeat.set(2,1);return t};
let mats;
export function obstaculo(tipo){
  mats=mats||{feno:new T.MeshStandardMaterial({map:texF(),roughness:.95}),casca:new T.MeshStandardMaterial({map:texC(),roughness:.95}),corte:new T.MeshStandardMaterial({color:'#c79a62',roughness:.85}),br:new T.MeshStandardMaterial({color:'#efe6d4',roughness:.5}),vm:new T.MeshStandardMaterial({color:'#a3122a',roughness:.5}),folha:new T.MeshStandardMaterial({color:'#3d5a1e',roughness:.9}),mad:new T.MeshStandardMaterial({color:'#70492b',roughness:.85}),agua:new T.MeshStandardMaterial({color:'#2c5566',roughness:.06,metalness:.55})};
  const g=new T.Group(),a=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;g.add(o);return o},H=Math.PI/2;
  if(tipo==='vara'){for(const s of[-1.35,1.35]){a(new T.BoxGeometry(.12,1.35,.12),mats.br,s,.67,0);a(new T.BoxGeometry(.12,.1,.75),mats.br,s,.05,0);for(let i=0;i<4;i++)a(new T.BoxGeometry(.035,.75,.05),mats.br,s*1.13+(i-1.5)*.0,.5,-.22+i*.14)}
    [.92,.62,.32].forEach((y,j)=>{for(let i=0;i<5;i++)a(new T.CylinderGeometry(.052,.052,.54,12),(i+j)%2?mats.vm:mats.br,-1.08+i*.54,y,0,0,0,H)});g.userData={h:.95}}
  if(tipo==='tora'){a(new T.CylinderGeometry(.36,.40,2.7,20),mats.casca,0,.38,0,0,0,H);for(const s of[-1,1])a(new T.CircleGeometry(s<0?.36:.40,20),mats.corte,-s*1.352*-1,.38,0,0,s*H,0);a(new T.CylinderGeometry(.06,.09,.5,8),mats.casca,.5,.78,0,.3,0,.5);a(new T.CylinderGeometry(.05,.07,.35,8),mats.casca,-.6,.66,.2,.9,0,-.3);g.userData={h:.75}}
  if(tipo==='sebe'){a(new T.BoxGeometry(2.75,.34,.62),mats.mad,0,.17,0);const l=new T.IcosahedronGeometry(.075,0),N=900,m=new T.InstancedMesh(l,mats.folha,N),M=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color();for(let i=0;i<N;i++){const x=(Math.random()-.5)*2.7,y=.3+Math.random()*.62,z=(Math.random()-.5)*.6;q.setFromEuler(new T.Euler(Math.random()*6,Math.random()*6,0));M.compose(new T.Vector3(x,y,z),q,new T.Vector3(1.2,.35,.8));m.setMatrixAt(i,M);m.setColorAt(i,c.setHSL(.22+Math.random()*.06,.55,.35+y*.45))}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);a(new T.BoxGeometry(2.55,.5,.44),mats.folha,0,.55,0);g.userData={h:.9}}
  if(tipo==='agua'){a(new T.BoxGeometry(2.8,.05,2.3),mats.agua,0,.012,0).castShadow=false;for(const s of[-1,1])a(new T.CylinderGeometry(.13,.13,2.9,12),mats.br,0,.10,s*1.2,0,0,H);for(const s of[-1,1])a(new T.CylinderGeometry(.09,.09,2.3,10),mats.br,s*1.42,.07,0,H,0,0);g.userData={h:.25,fundo:1.0}}
  if(tipo==='feno'){const b=new T.BoxGeometry(1.3,.72,.95);a(b,mats.feno,-.68,.36,0,0,.04);a(b,mats.feno,.68,.36,.05,0,-.05);a(b,mats.feno,-.66,1.08,.03,0,-.05);a(b,mats.feno,.67,1.08,0,0,.07);a(b,mats.feno,.02,1.80,.02,0,.1);g.userData={h:9}}
  if(tipo==='carroca'){a(new T.BoxGeometry(2.3,.12,1.5),mats.mad,0,.95,0);for(const s of[-1,1]){a(new T.BoxGeometry(2.3,.62,.08),mats.mad,0,1.3,s*.74);a(new T.BoxGeometry(.08,.62,1.5),mats.mad,s*1.13,1.3,0);a(new T.TorusGeometry(.58,.07,10,28),mats.mad,0,.64,s*.92);for(let i=0;i<4;i++)a(new T.BoxGeometry(.06,1.15,.05),mats.mad,0,.64,s*.92,0,0,i*Math.PI/4)}
    const l=new T.IcosahedronGeometry(1,2);const f=a(l,mats.feno,0,1.65,0);f.scale.set(1.05,.62,.68);g.userData={h:9}}
  return g;
}
export const BAIXOS=['vara','tora','sebe','agua'],ALTOS=['feno','carroca'];
