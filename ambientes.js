import * as T from './three.module.js?v=261231074107';
import{GL,uK,uZ,LEVE}from'./curva.js?v=261231074107';
import{MS,RU,uR,uT,FIM,ale,semente}from'./mundo.js?v=261231074107';
import{matChao}from'./cavalo.js?v=261231074107';
export const AMB=['haras','tunel','praia','cidade','montanha','tempestade','coqueiral','mata','nado','haras','escola'],TU=[152,FIM-150];
export const qualAmb=f=>AMB[(f-1)%11],ceuDe=f=>{const a=(f-1)%11,v=(f-1)/11|0;return[[0,1,2][v%3],[2,0,1][v%3],[3,1,3][v%3],[1,2,0][v%3],[2,0,1][v%3],4,[3,0,1][v%3],5,[3,1,2][v%3],[2,0,1][v%3],[2,1,0][v%3]][a]};
export const uLuz={value:1};
let GEO={};
export function carregaAd(ad){for(const k in ad){const q=ad[k],d=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)},p=d(q.p,Float32Array),n=p.length/3,c=d(q.c,Uint8Array),C=new Float32Array(n*3),X=new Float32Array(n*2);
  for(let i=0;i<n;i++){for(let j=0;j<3;j++)C[i*3+j]=(c[i*5+j]/255)**2;X[i*2]=c[i*5+3]/120;X[i*2+1]=c[i*5+4]/255}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(d(q.n,Int8Array),3,true));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('fx',new T.BufferAttribute(X,2));g.setIndex(new T.BufferAttribute(d(q.i,n<65536?Uint16Array:Uint32Array),1));g.userData=q.t;GEO[k]=g}}
const TIN={};
const mat=(cor='#ffffff',lado)=>{const k=cor+(lado||'');if(TIN[k])return TIN[k];const m=MS({vertexColors:true,roughness:.45,side:lado&&lado!=='f'?T.DoubleSide:T.FrontSide}),u={value:new T.Color(cor)};
  m.onBeforeCompile=s=>{s.uniforms.uTin=u;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 fx;varying float vEm;uniform vec3 uTin;').replace('#include <color_vertex>',`vEm=fx.x;vColor=color;
    #ifdef USE_INSTANCING_COLOR
     vColor*=mix(vec3(1.),instanceColor,fx.y);
    #else
     vColor*=mix(vec3(1.),uTin,fx.y);
    #endif`);if(lado==='f'){s.uniforms.uR=uR;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vF;').replace('#include <begin_vertex>','#include <begin_vertex>\nvF=(instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vF;'+RU).replace('#include <color_fragment>','#include <color_fragment>\n{vec2 e=vec2(vF.x+vF.z,vF.y*1.2+vF.x*.7-vF.z*.6)*5.2;float a=nn(e),b=nn(e*2.7+9.);diffuseColor.rgb*=.34+.85*a+.65*b*b;diffuseColor.rgb+=vec3(.05,.07,.0)*smoothstep(.62,.85,b);}')}s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vEm;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor*vEm;')};m.customProgramCacheKey=()=>'ad'+(lado==='f'?'f':'');return TIN[k]=m};
const INFO={carro:{h:1.35,fundo:2.0},caminhao:{h:9,fundo:3.2},furgao:{h:9,fundo:2.5},troncoqueiro:{h:.8,fundo:.45},castelo:{h:1.1,fundo:.75},isopor:{h:.85,fundo:.4},jangada:{h:9,fundo:.95},guardasol:{h:9,fundo:1.0},cavalete:{h:1.05,fundo:.25},caranguejo:{h:1.2,fundo:.8,surge:1},orca:{h:9,fundo:1.0,surge:2,larg:2.7},coqueiro:{h:9,fundo:.45,larg:1.05},cocos:{h:.95,fundo:.5,surge:5},galhos:{h:.95,fundo:.55},galhao:{h:.85,fundo:.4},copa:{h:9,fundo:1.1},troncoboia:{h:.62,fundo:.42,boia:1},boia:{h:9,fundo:.9,boia:1},cadeiras:{h:1.0,fundo:.5},cadeiracaida:{h:.85,fundo:.45},cadeirarodas:{h:1.05,fundo:.5},carteira:{h:1.0,fundo:.65},pilha:{h:9,fundo:.6},armario:{h:9,fundo:.55},pedra:{h:.95,fundo:.6},rochedo:{h:9,fundo:.8},cratera:{h:.3,fundo:.85,surge:3},predioA:{h:99,fundo:5.6,raias:2},predioB:{h:99,fundo:5.6,raias:2},predioC:{h:99,fundo:6.1,raias:3}};
export const info=t=>INFO[t];
const anel=()=>{const m=new T.Mesh(new T.RingGeometry(.75,1.3,28).rotateX(-Math.PI/2).translate(0,.05,0),new T.MeshBasicMaterial({color:'#bfe3ff',transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));m.frustumCulled=false;m.renderOrder=3;return m};
const FOLHA=['troncoqueiro','jangada','guardasol','castelo','coqueiro','copa','galhos','galhao'];
let feixe;
export function adereco(t,cor){const g=new T.Group(),q=GEO[t],o=new T.Mesh(q,mat(cor,FOLHA.includes(t)&&'d')),pr=INFO[t].raias;o.castShadow=!pr;o.receiveShadow=true;o.frustumCulled=false;g.add(o);
  if(LEVE&&!pr){const s=new T.Mesh(q,matChao());s.frustumCulled=false;s.renderOrder=1;g.add(s)}
  if(INFO[t].fundo>1.9&&!pr){if(!feixe){const b=new T.PlaneGeometry(5,15,2,3);b.rotateX(-Math.PI/2);b.translate(0,.06,7.5);feixe=[b,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uK,uZ,uLuz},vertexShader:GL+'varying vec2 q;void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);p.x+=curva(p.z);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 q;uniform float uLuz;void main(){float x=q.x-.5,y=1.-q.y,l=.16+.30*y;float a=smoothstep(l+.05,l*.3,abs(abs(x)-.12))*pow(1.-y,1.4)*smoothstep(0.,.08,y);gl_FragColor=vec4(vec3(1.,.9,.62)*a*mix(.75,.22,uLuz),1.);}'})]}
    const f=new T.Mesh(feixe[0],feixe[1]);f.position.z=INFO[t].fundo;f.frustumCulled=false;f.renderOrder=3;g.add(f)}
  if(t==='cratera'){const a=anel();g.children.forEach(o=>o.visible=false);g.add(a)}
  g.userData={...INFO[t]};return g}
export const peca=(t,som,lado)=>{const g=new T.Group(),o=new T.Mesh(GEO[t],mat('#ffffff',lado));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o);if(LEVE&&som){const s=new T.Mesh(GEO[t],matChao());s.frustumCulled=false;s.renderOrder=1;g.add(s)}return g};
export function ambientes(cena,M,luzes){
  const feito={},partes=[],{sol,hemi,cheia}=luzes;let atual='haras',tem=null;const nevE=new T.Color('#0a0d12'),nev0=new T.Color(),nevE2=new T.Color();let n0=0,f0=0;
  const mt=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),V=new T.Vector3(),S=new T.Vector3();
  const em=(x,z,a=0,e=1,y=0)=>new T.Matrix4().compose(V.set(x,y,z),Q.setFromAxisAngle(Y,a),S.setScalar(e));
  const trecho=(pai,nome,l,lado)=>{const T0=52,b={};l.forEach(m=>{const k=Math.floor(-m.m.elements[14]/T0);(b[k]=b[k]||[]).push(m)});for(const k in b){const i=new T.InstancedMesh(GEO[nome],mat('#ffffff',lado),b[k].length);b[k].forEach((m,j)=>{i.setMatrixAt(j,m.m);i.setColorAt(j,new T.Color(m.c||'#ffffff'))});i.frustumCulled=false;i.receiveShadow=!LEVE;i.castShadow=false;pai.add(i);partes.push([i,-(+k+.5)*T0,T0/2])}};
  const chao=(pai,cod,larg,x0,x1,z0,z1,y,nx,uni={})=>{const g=new T.PlaneGeometry(1,1,nx,Math.ceil((z0-z1)/(LEVE?8:5))),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,x0+(p.getX(i)+.5)*(x1-x0),y,z0-(p.getY(i)+.5)*(z0-z1));g.computeVertexNormals();const a=g.attributes.normal;for(let i=0;i<a.count;i++)a.setXYZ(i,0,1,0);
    const m=MS({roughness:.9});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uR,uTe:uT,uLuz},uni);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uTe,uLuz;'+RU).replace('#include <color_fragment>','vec2 q=vW.xz;vec3 c,luz=vec3(0.);'+cod+'diffuseColor.rgb=c;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=luz;')};m.customProgramCacheKey=()=>'ch'+cod.length;
    const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;pai.add(o);return o};
  const placa=(t,f,c)=>{const k=document.createElement('canvas');k.width=1024;k.height=150;const x=k.getContext('2d');x.fillStyle=f;x.fillRect(0,0,1024,150);x.fillStyle=c;x.font='96px Titulo,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(t,512,82);const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;q.anisotropy=4;return new T.MeshBasicMaterial({map:q})};
  const faz={haras(){return new T.Group()},
  tunel(){const G=new T.Group(),A=[],N=LEVE?14:22,[a,b]=TU;
    for(let i=0;i<=N;i++){const t=Math.PI*i/N,x=-9.6*Math.sign(Math.cos(t))*Math.pow(Math.abs(Math.cos(t)),.55),y=7.9*Math.pow(Math.sin(t),.62);A.push([x,y,i/N])}
    const P=[],U=[],I=[],nz=Math.ceil((b-a)/6);for(let j=0;j<=nz;j++)for(const[x,y,u]of A){P.push(x,y,-(a+(b-a)*j/nz));U.push(u,a+(b-a)*j/nz)}for(let j=0;j<nz;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;I.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);
    const m=new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),uK,uZ,uLuz,uR},vertexShader:GL+`varying vec2 q;varying vec3 w;
     #include <fog_pars_vertex>
     void main(){q=uv;w=position;vec4 mvPosition=viewMatrix*vec4(position.x+curva(position.z),position.yz,1.);gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
     }`,fragmentShader:`varying vec2 q;varying vec3 w;uniform float uLuz;
     #include <common>
     #include <fog_pars_fragment>
     ${RU}
     void main(){float y=w.y,s=q.y;vec3 c=vec3(.34,.35,.36)*(.7+.5*ff(vec2(s*.5,y*1.3)));
      if(y<3.3){vec2 e=vec2(s*1.25,y*2.5),f=abs(fract(e)-.5);float ju=smoothstep(.47,.44,max(f.x,f.y));c=mix(vec3(.30),vec3(.74,.76,.72)*(.86+.2*hh(floor(e))),ju);if(y>1.35&&y<1.95)c=mix(vec3(.62,.03,.06),vec3(.93,.60,.06),step(1.75,y));if(y<.42)c=vec3(.10);}
      c*=1.-.35*step(.965,fract(s/12.));                              // junta de concreto
      float d=abs(fract(s/8.)-.5)*8.,lp=smoothstep(2.6,2.3,d);        // lampadas no teto, dos dois lados
      float cx=abs(abs(w.x)-4.2),la=lp*smoothstep(.34,.28,cx)*step(5.5,y);
      float br=(.30+.85*exp(-d*d*.09))*(.55+.45*smoothstep(0.,6.,y));
      vec3 o=c*mix(.035,1.05*br,uLuz)*vec3(1.,.90,.72)+la*mix(vec3(.05,.02,.01),vec3(2.6,2.2,1.5),uLuz);
      float em=smoothstep(.25,.0,abs(y-2.6))*smoothstep(.5,.35,abs(fract(s/24.)-.5)*24.);o+=em*vec3(.05,1.1,.35)*(1.15-uLuz); // luz de emergencia
      gl_FragColor=vec4(o,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
     }`});m.uniforms.uK=uK;m.uniforms.uZ=uZ;m.uniforms.uLuz=uLuz;m.uniforms.uR=uR;const tb=new T.Mesh(g,m);tb.frustumCulled=false;G.add(tb);
    chao(G,`float ax=abs(q.x);float a=ff(q*.9);c=vec3(.085,.088,.095)*(.72+.6*a);c*=1.-.25*smoothstep(.5,.0,abs(fract(q.x/2.75)-.5))*.6;
      float tr=step(.42,fract(-q.y/7.));for(int i=0;i<4;i++){float l=abs(q.x-(float(i)-1.5)*2.75);c=mix(c,vec3(.72),smoothstep(.09,.06,l)*tr*(.6+.4*a));}c=mix(c,vec3(.85,.55,.05),smoothstep(.10,.07,abs(ax-7.15)));if(ax>7.7)c=mix(vec3(.42),vec3(.75,.60,.10),step(.5,fract(q.y*.5))*step(ax,7.95));
      float d=abs(fract(-q.y/8.)-.5)*8.,p=exp(-d*d*.10)*(.6+.4*exp(-pow(ax-3.6,2.)*.12));luz=c*vec3(1.,.88,.68)*mix(.03,1.5*p+.25,uLuz);`,0,-9.6,9.6,-a+1,-b-1,.025,LEVE?4:8);
    const boca=(z,s)=>{const sh=new T.Shape();sh.moveTo(-24,-.5);sh.lineTo(-24,6);sh.lineTo(-15,11.5);sh.lineTo(15,11.5);sh.lineTo(24,6);sh.lineTo(24,-.5);sh.lineTo(-24,-.5);const h=new T.Path();A.forEach(([x,y],i)=>i?h.lineTo(x*.985,y*.985):h.moveTo(x*.985,y-.4));sh.holes.push(h);const e=new T.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:false});const o=new T.Mesh(e,MS({color:'#b9b0a0',roughness:.9,side:T.DoubleSide}));o.position.set(0,0,z-(s>0?0:1.6));o.frustumCulled=false;o.receiveShadow=true;G.add(o);
      const L=[];for(let i=0;i<N;i++){const p=A[i],q=A[i+1],k=new T.BoxGeometry(Math.hypot(q[0]-p[0],q[1]-p[1])+.12,.7,.5);k.rotateZ(Math.atan2(q[1]-p[1],q[0]-p[0]));k.translate((p[0]+q[0])/2*1.03,(p[1]+q[1])/2*1.03,z+s*(s>0?1.8:1.8));L.push(k)}const pm=MS({color:'#c01f3a',roughness:.7}),pb=MS({color:'#f4ead2',roughness:.7});L.forEach((k,i)=>{const x=new T.Mesh(k,i%2?pm:pb);x.frustumCulled=false;G.add(x)});
      const pl=new T.Mesh(new T.PlaneGeometry(12.5,1.83),placa('TÚNEL RAD GAMES','#0c3322','#f2b632'));pl.position.set(0,10,z+s*1.72);if(s<0)pl.rotation.y=Math.PI;pl.frustumCulled=false;G.add(pl);
      const mo=new T.SphereGeometry(1,22,10,0,Math.PI*2,0,Math.PI/2);mo.scale(46,15.5,34);const mg=new T.Mesh(mo,MS({color:'#4f7a2a',roughness:1}));mg.position.set(0,-.6,z-s*34.5);mg.frustumCulled=false;mg.userData.morro=1;G.add(mg);return mg};
    G.userData.morros=[boca(-a,1),boca(-b,-1)];
    const cl=new T.Mesh(new T.PlaneGeometry(19.2,8),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uK,uZ,f:{value:1}},vertexShader:GL+'varying vec2 q;void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);p.x+=curva(p.z);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 q;uniform float f;void main(){gl_FragColor=vec4(mix(vec3(1.,.93,.78),vec3(.86,.95,1.),q.y),f);}'}));cl.position.set(0,4,-b+.3);cl.frustumCulled=false;cl.renderOrder=2;G.add(cl);G.userData.cl=cl;return G},
  praia(){const G=new T.Group();
    chao(G,`float s0=-q.y,sh=mix(27.,11.6,smoothstep(118.,190.,s0)*(1.-smoothstep(${(FIM-190).toFixed(1)},${(FIM-118).toFixed(1)},s0)))+1.1*sin(q.y*.055)+.6*sin(q.y*.13+2.);
      float on=1.7*sin(uTe*.55+sin(q.y*.03)*1.4)+.5*(ff(q*vec2(.9,.35)+vec2(uTe*.1,0.))-.5);float w=q.x-sh-on,ax=abs(q.x);
      float a=ff(q*.35),b=nn(q*5.),e=nn(q*21.);vec3 ar=mix(vec3(.62,.44,.24),vec3(.80,.63,.38),a);ar*=.84+.14*b+.12*e;ar*=1.-.10*smoothstep(.35,.65,sin(q.y*1.9+3.*ff(q*.5)+q.x*.5)*.5+.5)*smoothstep(7.8,9.5,ax);
      float pi=smoothstep(7.9,7.2,ax+(a-.5));ar=mix(ar,vec3(.50,.35,.19)*(.72+.35*b+.22*e),pi*.75);
      ar=mix(ar,vec3(.17,.30,.06)*(.7+.6*b),smoothstep(-30.,-38.,q.x+6.*(a-.5)));
      float mo=smoothstep(sh-3.4,sh-.4,q.x);ar=mix(ar,vec3(.30,.205,.115)*(.9+.15*e),mo*.85);
      vec3 fun=mix(vec3(.10,.55,.52),vec3(.012,.19,.36),smoothstep(2.,34.,w));float r1=ff(q*vec2(.30,.12)+vec2(-uTe*.22,uTe*.05)),r2=ff(q*vec2(.8,.33)+vec2(uTe*.15,-uTe*.08));fun*=.72+.65*r1;fun+=vec3(1.,.95,.8)*pow(max(0.,r1*.6+r2*.75-.28),7.)*9.;
      vec3 raso=mix(ar*vec3(.75,.95,.92),fun,smoothstep(.1,3.2,w));float rs=ff(q*vec2(1.7,1.1)+uTe*.06);
      float esp=smoothstep(.0,.25,w)*smoothstep(1.5,.2,w)*smoothstep(.30,.52,rs+.18);float cr=fract(w/9.+uTe*.10-.15*r1);esp=max(esp,smoothstep(.80,.97,cr)*smoothstep(1.,.985,cr)*smoothstep(2.,5.,w)*smoothstep(40.,16.,w)*smoothstep(.36,.55,rs));
      c=mix(ar,raso,smoothstep(-.05,.12,w));c=mix(c,vec3(.95,.97,.96),esp);`,0,-170,430,115,-FIM-160,0,LEVE?40:64);
    semente(4242);const co=[],gs=[],jg=[],pu=[];for(let z=-120;z>-FIM+120;z-=9+ale()*7){co.push({m:em(-(12.5+ale()*20),z,ale()*6.3,.85+ale()*.45,-.1)});if(ale()<.5)co.push({m:em(-(26+ale()*22),z-3,ale()*6.3,.9+ale()*.5,-.1)})}
    for(let z=60;z>-FIM-100;z-=16)if(z>-108||z<-FIM+105)for(const s of[-1,1])co.push({m:em(s*(24+ale()*2),z,ale()*6.3,1+ale()*.3,-.1)});
    for(let z=-128;z>-FIM+128;z-=13+ale()*9){const x=-(10.6+ale()*3.5);gs.push({m:em(x,z,ale()*6.3)});for(let i=0;i<4;i++)pu.push([x+(ale()-.5)*4.4,0,z+(ale()-.5)*5])}for(let z=-170;z>-FIM+170;z-=90+ale()*40)jg.push({m:em(-(15+ale()*4),z,1+ale(),1.5)});
    trecho(G,'coqueiro',co,'d');trecho(G,'guardasol',gs,'d');trecho(G,'jangada',jg,'d');M.publico(pu.map(p=>[Math.min(p[0],-8.9),p[1],p[2]]),G);
    for(let i=0;i<6;i++){const v=adereco('jangada');v.children.length=1;v.scale.setScalar(3+ale()*2);v.position.set(70+ale()*120,-.6,-150-i*190);v.rotation.y=ale()*3;v.frustumCulled=false;G.add(v)}return G},
  cidade(){const G=new T.Group();
    chao(G,`float ax=abs(q.x),a=ff(q*.7),b=nn(q*9.);c=vec3(.085,.085,.095)*(.72+.45*a+.25*b);float s0=-q.y;
      float tr=step(.45,fract(s0/8.));for(int i=0;i<4;i++){float l=abs(q.x-(float(i)-1.5)*2.75);c=mix(c,vec3(.75),smoothstep(.09,.06,l)*tr*.85);}
      float bl=mod(s0-140.,104.);if(bl<4.&&ax<8.6)c=mix(c,vec3(.80),step(.5,fract(q.x/1.3))*.9);if(bl>5.&&bl<5.6&&ax<8.6)c=vec3(.80);
      c=mix(c,vec3(.85,.55,.05),smoothstep(.09,.06,abs(ax-8.3)));if(ax>8.9){vec2 f=abs(fract(q*.8)-.5);c=vec3(.44,.42,.40)*(.80+.25*a+.12*hh(floor(q*.8)))*mix(.72,1.,smoothstep(.49,.46,max(f.x,f.y)));if(ax<9.2)c=vec3(.62,.60,.56);}
      if(ax>27.)c=vec3(.10,.11,.12);luz=vec3(1.,.72,.38)*c*exp(-pow(mod(s0,26.)-13.,2.)*.05)*smoothstep(11.,5.5,ax)*.55;`,0,-170,170,115,-FIM-160,.0,LEVE?20:40);
    semente(777);const L={predioA:[],predioB:[],predioC:[]},W={predioA:5.1,predioB:5.1,predioC:7.8},CO=['#ffffff','#e8b98f','#b9c7d6','#d98f73','#cfd9b8','#f0d9a0','#a9b8c9'],pt=[],cr=[],pu=[];
    for(const s of[-1,1]){let z=-124;while(z>-FIM+124){const k=['predioA','predioB','predioC'][ale()*3|0],e=1.15+ale()*.5,w=W[k]*e;z-=w/2;L[k].push({m:new T.Matrix4().compose(V.set(s*(14.3+6.5*e),0,z),Q.setFromAxisAngle(Y,s*Math.PI/2),S.set(e,e*(.75+ale()*.75),e)),c:CO[ale()*7|0]});z-=w/2+.3+(ale()<.16?5:0)}}
    for(const s of[-1,1])for(let z=-116;z>-FIM+116;z-=26)pt.push({m:em(s*9.6,z,s>0?Math.PI:0)});
    for(let z=-130;z>-FIM+130;z-=(LEVE?46:26)+ale()*30){const s=ale()<.5?-1:1;cr.push({m:em(s*10.4+s*.2,z,s>0?0:Math.PI),c:['#c01f3a','#f2b632','#e9e4d8','#1f5fa8','#22262c'][ale()*5|0]})}
    for(let i=0;i<(LEVE?150:320);i++){const s=ale()<.5?-1:1;pu.push([s*(11.9+ale()*1.7),0,-122-ale()*(FIM-244)])}
    for(const k in L)trecho(G,k,L[k]);trecho(G,'poste',pt);trecho(G,'carro',cr);M.publico(pu,G);return G}};
  const NG=16,uG={value:Array.from({length:NG},()=>new T.Vector2(1e6,0))},ped=(x,y,z)=>{const c=[.50,.44,.38],k=.72+.22*Math.sin(y*1.7+Math.sin(x*.5+z*.3)*1.3)+.12*Math.sin(y*4.1+x);return c.map(v=>v*v*k*1.5)};
  const meiaL=d=>{const sm=T.MathUtils.smoothstep;return 24-12.2*sm(d,112,160)*(1-sm(d,FIM-160,FIM-112))};
  const rel=(x,y,z)=>Math.sin(x*1.1+y*.9)*Math.cos(z*.8+y*.5)+.5*Math.sin(z*2.3+x*2.1+y*1.7);
  const parede=(P,C,I,nu,nv,f)=>{const k0=P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);P.push(...p);C.push(...ped(...p))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=k0+j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}};
  const rochoso=()=>MS({vertexColors:true,roughness:.95,side:T.DoubleSide,flatShading:true});let mRo;
  const malhaP=(P,C,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,mRo=mRo||rochoso());m.frustumCulled=false;return m};
  const fenda=m=>{const P=[],C=[],I=[];for(const s of[-1,1])parede(P,C,I,LEVE?10:18,6,(u,v)=>{const x=(u-.5)*25.5,y=-34*v*v-.02,z=s*(m-.10+v*1.8)+(v>0?rel(x,y,s*3)*.45:0);return[x,y,z]});const g=new T.Group();g.add(malhaP(P,C,I));
    for(const s of[-1,1]){for(const x of[-9.2,9.2]){const e=new T.Mesh(ESTACA||(ESTACA=new T.CylinderGeometry(.07,.09,2.2,6).translate(0,1.1,0)),E1||(E1=MS({color:'#c01f3a',roughness:.7})));e.position.set(x,0,s*(m+.35));e.frustumCulled=false;g.add(e)}}return g};let ESTACA,E1;
  const fendas=l=>{for(let i=0;i<NG;i++)l[i]?uG.value[i].set(l[i][0],l[i][1]):uG.value[i].set(1e6,0)};
  faz.montanha=()=>{const G=new T.Group();
    const c=chao(G,`float s0=-q.y,bd=1.;for(int i=0;i<${NG};i++){float k=abs(s0-uG[i].x)-uG[i].y+(nn(vec2(q.x*1.3,uG[i].x))-.5)*.35;if(k<0.)discard;bd=min(bd,k);}
      float ax=abs(q.x),a=ff(q*.4),b=nn(q*6.),e=nn(q*19.);vec3 te=mix(vec3(.33,.24,.16),vec3(.50,.39,.27),a);te*=.76+.26*b+.18*e;vec3 gr=mix(vec3(.16,.24,.07),vec3(.30,.36,.13),a);float ro=smoothstep(.50,.62,ff(q*.23+7.));gr=mix(gr,vec3(.36,.33,.29)*(.7+.5*b),ro);
      c=mix(gr*(.72+.4*e),te,smoothstep(8.2,7.0,ax+(a-.5)*1.6));c=mix(vec3(.66,.58,.46)*(.75+.4*b),c,smoothstep(.0,.55,bd));`,0,-1,1,115,-FIM-160,0,LEVE?8:14,{uG});
    {const p=c.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*meiaL(-p.getZ(i)));const o=c.material.onBeforeCompile;c.material.onBeforeCompile=s=>{o(s);s.fragmentShader=s.fragmentShader.replace('uniform float uTe','uniform vec2 uG['+NG+'];uniform float uTe')};c.material.customProgramCacheKey=()=>'cume'}
    const P=[],C=[],I=[],nz=LEVE?120:220;for(const s of[-1,1])parede(P,C,I,nz,5,(u,v)=>{const z=115-u*(FIM+275),x=s*(meiaL(-z)-.05+v*v*26+(v>0?rel(v*9,v*20,z*.22)*1.5*Math.min(1,v*3):0));return[x,-58*Math.pow(v,1.25)-.02,z]});G.add(malhaP(P,C,I));
    chao(G,`float a=ff(q*.05),b=ff(q*.35);c=mix(vec3(.05,.13,.04),vec3(.18,.27,.08),a)*(.6+.7*b);float r=abs(q.x-75.*sin(q.y*.008)-20.*sin(q.y*.021));c=mix(c,vec3(.30,.50,.55),smoothstep(9.,6.,r));`,0,-420,420,200,-FIM-420,-58,LEVE?12:24);
    semente(31);const pc=[],pi=[],ro=[];for(let z=60;z>-FIM-330;z-=52)for(const s of[-1,1]){const e=.8+ale()*1.1;pc.push({m:new T.Matrix4().compose(V.set(s*(88+ale()*75),-62,z-ale()*30),Q.setFromAxisAngle(Y,ale()*6.3),S.set(e,e*(1.1+ale()*.9),e))})}
    for(let z=100;z>-FIM-130;z-=5+ale()*5){const s=ale()<.5?-1:1,w=meiaL(-z);if(w>20&&(z>-114||z<-FIM+114)){if(ale()<.5)continue;pi.push({m:em(s*(22.6+ale()),z,ale()*6,.9+ale()*.5)});continue}if(ale()<.62)pi.push({m:em(s*(w-1.3-ale()*1.3),z,ale()*6,.55+ale()*.55,-.05)});else ro.push({m:em(s*(w-1-ale()*1.4),z,ale()*6,.5+ale()*.7,-.1)})}
    for(let i=0;i<(LEVE?120:260);i++){const s=ale()<.5?-1:1;pi.push({m:em(s*(48+ale()*60),-ale()*(FIM+60),ale()*6,1.6+ale()*1.4,-58)})}
    trecho(G,'pico',pc);trecho(G,'pinheiro',pi);trecho(G,'pedra',ro);return G};
  const raios=[],uV={value:0};
  faz.tempestade=()=>{const G=new T.Group(),N=LEVE?650:1500,b=new T.InstancedBufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));b.setIndex([0,1,2,0,2,3]);const o=new Float32Array(N*3);for(let i=0;i<N*3;i++)o[i]=Math.random();b.setAttribute('o',new T.InstancedBufferAttribute(o,3));b.instanceCount=N;
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uT,uV},vertexShader:'attribute vec3 o;uniform float uT,uV;varying float a;void main(){float t=uT*(1.5+.5*o.x);vec3 c=cameraPosition,p=vec3((o.x-.5)*26.,14.-mod(o.y*16.+t*13.,16.),-1.-o.z*26.);p.x+=(p.y-6.)*(.16+.30*uV);p.xz=vec2(p.x+c.x,c.z+p.z);p.x+=position.x*.018*(1.+o.z*1.5);p.y+=position.y*(.55+.4*o.x);p.x+=position.y*(.09+.17*uV);a=.42-.25*o.z;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.78,.86,.95,a);}'});const c=new T.Mesh(b,m);c.frustumCulled=false;c.renderOrder=6;G.add(c);
    const fl=new T.InstancedMesh(new T.PlaneGeometry(.16,.09),MS({color:'#6b7a2c',side:T.DoubleSide}),LEVE?26:60);fl.frustumCulled=false;G.add(fl);G.userData.fl=fl;
    for(let k=0;k<3;k++){const P=[],I=[],ramo=(x,y,z,yf,w,g)=>{let px=x,py=y;while(py>yf){const nx=px+(Math.random()-.5)*3.2,ny=py-1.4-Math.random()*2.2,i=P.length/3;P.push(px-w,py,z,px+w,py,z,nx-w*.9,Math.max(yf,ny),z,nx+w*.9,Math.max(yf,ny),z);I.push(i,i+1,i+2,i+1,i+3,i+2);if(g&&Math.random()<.35)ramo(nx,ny,z,Math.max(yf,ny-9-Math.random()*8),w*.45,0);px=nx+(g?(0-nx)*.22:0);py=ny}};ramo((Math.random()-.5)*7,46,0,0,.17,1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const x=new T.Mesh(g,new T.MeshBasicMaterial({color:'#eaf4ff',side:T.DoubleSide,fog:false,toneMapped:false}));x.frustumCulled=false;x.visible=false;x.vida=0;G.add(x);raios.push(x)}
    return G};
  faz.coqueiral=()=>{const G=new T.Group();chao(G,`float ax=abs(q.x),a=ff(q*.35),b=nn(q*5.),e=nn(q*21.),f=ff(q*.09+3.);vec3 ar=mix(vec3(.58,.42,.23),vec3(.76,.60,.36),a)*(.84+.14*b+.14*e);vec3 gm=mix(vec3(.13,.24,.05),vec3(.27,.38,.09),a)*(.65+.6*b);c=mix(ar,gm,smoothstep(.46,.60,f+.12*b)*smoothstep(7.6,10.5,ax));float pi=smoothstep(7.8,7.0,ax+(a-.5));c=mix(c,vec3(.50,.35,.19)*(.74+.35*b+.22*e),pi*.7);
      vec2 g=q*1.7;vec2 id=floor(g);float h=hh(id);if(h>.72){vec2 p=fract(g)-.5;float an=h*40.;p=mat2(cos(an),-sin(an),sin(an),cos(an))*p;c=mix(c,vec3(.42,.27,.10)*(.7+.6*h),smoothstep(.05,.03,abs(p.y))*smoothstep(.45,.40,abs(p.x)));}
      float so=smoothstep(.50,.62,ff(q*.16+11.));c*=1.-.30*so;`,0,-170,170,115,-FIM-160,0,LEVE?16:30);
    semente(616);const co=[],tr=[],pu=[];for(let z=100;z>-FIM-150;z-=(LEVE?6.5:4.5)+ale()*4)for(const s of[-1,1]){co.push({m:em(s*(9.6+ale()*5),z-ale()*4,ale()*6.3,.85+ale()*.45,-.1)});co.push({m:em(s*(17+ale()*12),z-ale()*4,ale()*6.3,.9+ale()*.5,-.1)});if(ale()<.6)co.push({m:em(s*(31+ale()*18),z,ale()*6.3,1+ale()*.5,-.1)});if(ale()<.14)tr.push({m:em(s*(10+ale()*3),z-3,ale()*3)})}
    trecho(G,'coqueiro',co,'d');trecho(G,'troncoqueiro',tr,'d');return G};
  faz.mata=()=>{const G=new T.Group();chao(G,`float ax=abs(q.x),a=ff(q*.4),b=nn(q*6.),e=nn(q*23.);vec3 te=mix(vec3(.24,.155,.085),vec3(.38,.26,.15),a)*(.75+.28*b+.2*e);vec3 fo=mix(vec3(.10,.15,.035),vec3(.24,.21,.07),ff(q*.7+5.))*(.6+.7*b);c=mix(fo,te,smoothstep(8.4,6.6,ax+(a-.5)*2.2));
      vec2 g=q*3.1;vec2 id=floor(g);float h=hh(id);if(h>.45){vec2 p=fract(g)-.5;p.y*=1.9;c=mix(c,mix(vec3(.45,.22,.05),vec3(.30,.33,.08),fract(h*17.))*(.6+.7*h),smoothstep(.34,.28,length(p))*.8);}
      float lu=smoothstep(.52,.66,ff(q*.22+2.));c*=.62+.75*lu;`,0,-170,170,115,-FIM-160,0,LEVE?16:30);
    semente(919);const ca=[],gr=[],pd=[],gl=[];for(let z=100;z>-FIM-150;z-=(LEVE?7:5)+ale()*3)for(const s of[-1,1]){ca.push({m:em(s*(11.6+ale()*2.5),z-ale()*3,ale()*6.3,.95+ale()*.4)});ca.push({m:em(s*(18+ale()*8),z-ale()*4,ale()*6.3,1.1+ale()*.6)});if(ale()<(LEVE?.3:.55))ca.push({m:em(s*(29+ale()*14),z,ale()*6.3,1.4+ale()*.6)});if(ale()<(LEVE?.22:.6))gr.push({m:em(s*ale()*9,z,ale()*6.3)});if(ale()<(LEVE?.12:.4))gl.push({m:em(s*(9.2+ale()*2),z-2,ale()*6.3,.8+ale()*.5)});if(ale()<.2)pd.push({m:em(s*(9.4+ale()*3),z-1,ale()*6,.5+ale()*.8,-.1)})}
    trecho(G,'cajueiro',ca,'d');trecho(G,'gravetos',gr);trecho(G,'galhos',gl,'d');trecho(G,'pedra',pd);
    const f=new T.PlaneGeometry(2.6,13);f.translate(0,6,0);const fm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uK,uZ},vertexShader:GL+'varying vec2 q;void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);p.x+=curva(p.z);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 q;void main(){float a=smoothstep(0.,.35,q.x)*smoothstep(1.,.65,q.x)*smoothstep(0.,.25,q.y)*smoothstep(1.,.7,q.y);gl_FragColor=vec4(vec3(1.,.88,.52)*a*.20,1.);}'});
    for(let z=-130;z>-FIM+130;z-=34+ale()*22){const o=new T.Mesh(f,fm);o.position.set((ale()-.5)*20,-.5,z);o.rotation.z=.42;o.frustumCulled=false;o.renderOrder=4;G.add(o)}return G};
  faz.nado=()=>{const G=new T.Group(),A=150,B=FIM-150;chao(G,`float s0=-q.y,on=1.5*sin(uTe*.6+q.x*.12)+.5*sin(q.x*.31);float w=min(s0-${A.toFixed(1)}+.01*q.x*q.x-on,${B.toFixed(1)}-s0+.006*q.x*q.x-on);float ax=abs(q.x),a=ff(q*.35),b=nn(q*5.),e=nn(q*21.);
      vec3 ar=mix(vec3(.62,.44,.24),vec3(.80,.63,.38),a)*(.84+.14*b+.12*e);ar=mix(ar,vec3(.50,.35,.19)*(.74+.35*b+.22*e),smoothstep(7.9,7.2,ax+(a-.5))*.75);ar=mix(ar,vec3(.17,.30,.06)*(.7+.6*b),smoothstep(24.,34.,ax+8.*(a-.5)));ar=mix(ar,vec3(.30,.205,.115),smoothstep(-4.,-.4,w)*.85);
      float r1=ff(q*vec2(.30,.16)+vec2(-uTe*.12,uTe*.18)),r2=ff(q*vec2(.8,.42)+vec2(uTe*.14,uTe*.1));vec3 fun=mix(vec3(.05,.46,.47),vec3(.010,.17,.34),smoothstep(3.,42.,w));fun*=.66+.75*r1;fun+=vec3(1.,.95,.8)*pow(max(0.,r1*.6+r2*.75-.28),7.)*9.;fun=mix(fun,vec3(.80,.92,.93),smoothstep(.74,.84,r2+.22*r1)*smoothstep(.45,.65,nn(q*vec2(2.3,4.1)+uTe*.3))*.6);
      vec3 raso=mix(ar*vec3(.75,.95,.92),fun,smoothstep(.1,4.,w));float rs=ff(q*vec2(1.3,1.7)+uTe*.06),esp=smoothstep(.0,.3,w)*smoothstep(1.8,.2,w)*smoothstep(.30,.52,rs+.18);c=mix(ar,raso,smoothstep(-.05,.12,w));c=mix(c,vec3(.95,.97,.96),esp);`,0,-430,430,115,-FIM-420,0,LEVE?44:70);
    semente(515);const co=[],bo=[],pi=[],jg=[];for(const s of[-1,1]){for(let z=90;z>-138;z-=6)co.push({m:em(s*(11+ale()*22),z,ale()*6.3,.9+ale()*.4,-.1)});for(let z=-B-14;z>-FIM-150;z-=5+ale()*3){co.push({m:em(s*(11+ale()*26),z,ale()*6.3,.9+ale()*.5,-.1)})}for(let z=-A-8;z>-B+6;z-=9)bo.push({m:em(s*7.9,z)})}
    for(let i=0;i<9;i++){const e=.55+ale()*.5;pi.push({m:new T.Matrix4().compose(V.set((ale()-.5)*150+(i%2?46:-46),-3,-FIM-90-ale()*110),Q.setFromAxisAngle(Y,ale()*6.3),S.set(e,e*1.25,e)),c:'#7fa463'})}
    for(let i=0;i<7;i++)jg.push({m:em((i%2?1:-1)*(26+ale()*60),-220-i*125,ale()*6,1.6+ale())});
    trecho(G,'coqueiro',co,'d');trecho(G,'boinha',bo);trecho(G,'jangada',jg,'d');const n0=partes.length;trecho(G,'pico',pi);partes.splice(n0);return G};
  let labG=null;const cercas=l=>{if(labG){feito.labirinto.remove(labG);labG.children.forEach(o=>{const i=partes.findIndex(p=>p[0]===o);if(i>=0)partes.splice(i,1);o.dispose()});labG=null}if(!l||!feito.labirinto)return;labG=new T.Group();feito.labirinto.add(labG);const A=[],B=[];l.forEach((q,i)=>(i%6?A:B).push({m:em(q[0],q[1],q[2]?Math.PI/2:0,1),c:['#ffffff','#e6f2d8','#d3e6c4'][i%3]}));trecho(labG,'cercaviva',A,'f');trecho(labG,'cercaflor',B,'f')};
  faz.labirinto=()=>{const G=new T.Group();chao(G,`float ax=abs(q.x),a=ff(q*.6),b=nn(q*7.),e=nn(q*26.);c=mix(vec3(.60,.50,.36),vec3(.74,.64,.48),a)*(.78+.18*b+.2*e);vec2 g=q*5.;float h=hh(floor(g));c*=.86+.28*h;c=mix(c,vec3(.14,.27,.06)*(.7+.6*b),smoothstep(7.4,7.9,ax));`,0,-9.2,9.2,-138,-690,.03,LEVE?4:8);return G};
  faz.escola=()=>{const G=new T.Group(),[a,b]=TU,X=8.7,H=5.4,P=[],U=[],I=[],nz=Math.ceil((b-a)/6),A=[[-X,0,0],[-X,H*.5,.2],[-X,H,.4],[-X/2,H,.45],[0,H,.5],[X/2,H,.55],[X,H,.6],[X,H*.5,.8],[X,0,1]],N=8;
    for(let j=0;j<=nz;j++)for(const[x,y,u]of A){P.push(x,y,-(a+(b-a)*j/nz));U.push(u,a+(b-a)*j/nz)}for(let j=0;j<nz;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;I.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);
    const m=new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),uK,uZ,uR},vertexShader:GL+`varying vec2 q;varying vec3 w;
     #include <fog_pars_vertex>
     void main(){q=uv;w=position;vec4 mvPosition=viewMatrix*vec4(position.x+curva(position.z),position.yz,1.);gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
     }`,fragmentShader:`varying vec2 q;varying vec3 w;
     #include <common>
     #include <fog_pars_fragment>
     ${RU}
     float cx(vec2 p,vec2 c,vec2 t){vec2 d=abs(p-c)-t;return smoothstep(.02,-.02,max(d.x,d.y));}
     void main(){float s=q.y,y=w.y;vec3 c,o;
      if(y>${(H-.02).toFixed(2)}){vec2 e=vec2(w.x/1.45,s/1.45),f=abs(fract(e)-.5);c=vec3(.80,.80,.76)*(.93+.1*hh(floor(e)));c*=mix(.72,1.,smoothstep(.49,.465,max(f.x,f.y)));float l=smoothstep(.62,.58,abs(abs(w.x)-3.9))*smoothstep(2.0,1.95,abs(fract(s/7.)-.5)*7.);o=c*(.55+.45*exp(-pow(abs(abs(w.x)-3.9),2.)*.5));o=mix(o,vec3(1.9,1.95,1.85),l);}
      else{float k=floor(s/14.),u=fract(s/14.)*14.;float t=hh(vec2(k,sign(w.x)*3.+9.));c=mix(vec3(.88,.80,.60),vec3(.90,.84,.68),nn(vec2(s,y)*1.5));
       if(y<1.5)c=vec3(.05,.30,.22)*(.92+.1*nn(vec2(s*3.,y*3.)));if(abs(y-1.53)<.05)c=vec3(.85,.62,.12);if(y<.22)c=vec3(.10,.07,.05);
       if(t<.45){float n=fract(u/.78);if(u<10.9&&y<2.75&&y>.12){float id=floor(u/.78);vec3 az=mix(vec3(.05,.22,.50),vec3(.70,.42,.05),step(.72,hh(vec2(id,k))));c=az*(.85+.15*n);c*=mix(.35,1.,cx(vec2(n,y),vec2(.5,1.43),vec2(.46,1.27)));float gr=step(.25,n)*step(n,.75)*step(2.1,y)*step(y,2.5)*step(.5,fract(y*12.));c*=1.-.55*gr;c+=vec3(.6)*cx(vec2(n*.78,y),vec2(.62,1.4),vec2(.03,.10));}}
       else if(t<.75){vec2 p=vec2(u,y);float po=cx(p,vec2(3.,1.45),vec2(.78,1.45));c=mix(c,vec3(.32,.17,.08)*(.9+.2*nn(vec2(u*9.,y))),cx(p,vec2(3.,1.5),vec2(.95,1.58)));c=mix(c,vec3(.52,.28,.12)*(.85+.3*nn(vec2(u*7.,y*.8))),po);c=mix(c,vec3(.55,.80,.90),cx(p,vec2(3.,2.2),vec2(.36,.38)));c+=vec3(.7,.6,.3)*cx(p,vec2(3.55,1.35),vec2(.06,.05));
        float mu=cx(p,vec2(8.6,2.5),vec2(2.5,.95));c=mix(c,vec3(.35,.20,.10),cx(p,vec2(8.6,2.5),vec2(2.62,1.07)));c=mix(c,vec3(.62,.42,.22),mu);vec2 e=p*vec2(1.15,1.25);float h=hh(floor(e)+k);vec2 f=abs(fract(e+h*.15)-.5);if(mu>.5&&h>.25)c=mix(c,h<.45?vec3(.92,.30,.25):h<.62?vec3(.25,.55,.85):h<.8?vec3(.96,.93,.85):vec3(.95,.75,.20),step(max(f.x,f.y),.36));}
       else{for(int i=0;i<3;i++){vec2 p=vec2(u-2.6-float(i)*4.2,y);float ja=cx(p,vec2(0.,2.95),vec2(1.55,1.15));c=mix(c,vec3(.93,.93,.90),cx(p,vec2(0.,2.95),vec2(1.68,1.28)));vec3 ce=mix(vec3(.45,.68,.35),vec3(.75,.90,1.05),smoothstep(2.2,2.7,y+.3*nn(vec2(s,2.))))*1.25;ce=mix(ce,vec3(.93),max(smoothstep(.05,.03,abs(p.x)),smoothstep(.05,.03,abs(p.y-2.95))));c=mix(c,ce,ja);}}
       o=c*(.62+.38*smoothstep(0.,4.,y));}
      gl_FragColor=vec4(o*vec3(1.,.985,.95),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
     }`});m.uniforms.uK=uK;m.uniforms.uZ=uZ;m.uniforms.uR=uR;const tb=new T.Mesh(g,m);tb.frustumCulled=false;G.add(tb);
    chao(G,`vec2 e=q/1.1;float k=mod(floor(e.x)+floor(e.y),2.);vec2 f=abs(fract(e)-.5);float a=ff(q*.5),n=nn(q*8.);c=mix(vec3(.62,.60,.52),vec3(.13,.30,.26),k)*(.88+.14*a+.06*n);c*=mix(.72,1.,smoothstep(.495,.475,max(f.x,f.y)));float l=smoothstep(1.3,.2,abs(abs(q.x)-3.9))*smoothstep(3.1,1.2,abs(fract(-q.y/7.)-.5)*7.);luz=vec3(.30,.30,.27)*l+c*.12;`,0,-8.7,8.7,-a+1,-b-1,.025,LEVE?4:8);
    const boca=(z,s)=>{const sh=new T.Shape();sh.moveTo(-30,-.5);sh.lineTo(-30,10.5);sh.lineTo(-9,10.5);sh.lineTo(0,14);sh.lineTo(9,10.5);sh.lineTo(30,10.5);sh.lineTo(30,-.5);sh.lineTo(-30,-.5);const h=new T.Path();h.moveTo(-X+.1,-.4);h.lineTo(-X+.1,H-.1);h.lineTo(X-.1,H-.1);h.lineTo(X-.1,-.4);h.closePath();sh.holes.push(h);const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:false}),MS({color:'#e8c878',roughness:.9,side:T.DoubleSide}));o.position.set(0,0,z-(s>0?0:1.4));o.frustumCulled=false;o.receiveShadow=true;G.add(o);const g=new T.Group();g.add(o);
      const cx=(w,h,p,x,y,c)=>{const k=new T.Mesh(new T.BoxGeometry(w,h,p),MS({color:c,roughness:.7}));k.position.set(x,y,z+s*1.5);k.frustumCulled=false;g.add(k)};for(const t of[-1,1]){cx(.7,H+.3,.5,t*(X+.25),H/2,'#f4ead2');for(const y of[2.6,7.6])for(const x of[13,18.5,24]){cx(3.3,2.7,.22,t*x,y,'#f4ead2');cx(2.8,2.2,.3,t*x,y,'#3f7391')}}cx(X*2+1.6,.6,.6,0,H+.2,'#0c3322');
      const pl=new T.Mesh(new T.PlaneGeometry(13.5,1.98),placa('ESCOLA RAD GAMES','#0c3322','#f2b632'));pl.position.set(0,8,z+s*1.62);if(s<0)pl.rotation.y=Math.PI;pl.frustumCulled=false;g.add(pl);G.add(g);return g};G.userData.b=[boca(-a,1),boca(-b,-1)];return G};
  let clarao=0,ir=0;const raio=(x,z)=>{const r=raios[ir++%3];if(!r)return;r.position.set(x,0,z);r.scale.x=Math.random()<.5?-1:1;r.vida=.34;clarao=1};
  const mostra=(nome,ceu)=>{atual=nome;if(!feito[nome]){const g=feito[nome]=faz[nome]();cena.add(g)}for(const k in feito)feito[k].visible=k===nome;M.campo.visible=['haras','tunel','tempestade','labirinto','escola'].includes(nome);M.cerca.visible=!['cidade','montanha','coqueiral','mata','nado'].includes(nome);M.plateia.visible=!['coqueiral','mata','nado','labirinto','escola'].includes(nome);M.serra.visible=nome!=='praia'&&nome!=='nado';tem=M.tema(ceu,sol,hemi);nev0.copy(cena.fog.color);n0=n0||cena.fog.near;f0=f0||cena.fog.far;cena.fog.near=n0;cena.fog.far=f0;cheia.intensity=.95;uLuz.value=1;M.arvoresFora(nome==='tunel'||nome==='escola')};
  let dentro=0;
  const FM=new T.Matrix4(),FQ=new T.Quaternion(),FE=new T.Euler();
  const anda=(z,tempo,dt=0)=>{const g=feito[atual];for(const[i,c,r]of partes)i.visible=c-r<z+18&&c+r>z-(LEVE?200:300);
    if(atual==='tempestade'){ // ventania em rajadas e clarao dos raios
      const t=uT.value,v=Math.pow(Math.max(0,Math.sin(t*.7)),3);uV.value=v;clarao=Math.max(0,clarao-dt*3.2);const c=clarao*clarao;hemi.intensity=tem.fh+2.6*c;cheia.intensity=.75+.8*c;cena.fog.near=20;cena.fog.far=LEVE?170:210;
      for(const x of raios){if(x.vida>0)x.vida-=dt;x.visible=x.vida>0&&(x.vida>.22||x.vida<.13)}
      const f=g.userData.fl;for(let i=0;i<f.count;i++){const u=(t*(.5+.9*v*.3)+i*.371)%1,a=i*2.4;FM.compose(V.set(-16+u*32,1.2+(i*1.7)%6+Math.sin(t*3+a)*.7,z-3-(i*3.1)%26),FQ.setFromEuler(FE.set(t*7+a,t*5+a,a)),S.setScalar(1));f.setMatrixAt(i,FM)}f.instanceMatrix.needsUpdate=true;dentro=0;return 0}
    if(atual==='mata'||atual==='coqueiral'){cena.fog.near=atual==='mata'?26:40;cena.fog.far=atual==='mata'?(LEVE?130:180):(LEVE?180:240)}
    if(atual==='escola'){const d=-z,[a,b]=TU,sm=T.MathUtils.smoothstep;dentro=sm(d,a-4,a+10)*(1-sm(d,b-8,b+8));sol.intensity=tem.fs*(1-dentro);hemi.intensity=tem.fh*(1-dentro)+dentro*2.1;cheia.intensity=.95+.35*dentro;nevE2.set('#cfd6c8');cena.fog.color.copy(nev0).lerp(nevE2,dentro);const f=d>a+25&&d<b-95;M.campo.visible=M.cerca.visible=!f&&!(d>a+4&&d<b-90);g.userData.b[0].visible=d<a+2;g.userData.b[1].visible=d>b-200;return dentro}
    if(atual!=='tunel'){dentro=0;return 0}
    const d=-z,[a,b]=TU,sm=T.MathUtils.smoothstep;dentro=sm(d,a-6,a+16)*(1-sm(d,b-14,b+8));
    const t=(tempo+1.6)%5.4,l=t<3.7?1:t<3.88?1-(t-3.7)/.18:t<5.2?0:(t-5.2)/.2;uLuz.value=dentro>.02?l:1;const L=uLuz.value;
    sol.intensity=tem.fs*(1-dentro);hemi.intensity=tem.fh*(1-dentro)+dentro*(.16+1.25*L);cheia.intensity=.95*(1-dentro)+dentro*(.22+.75*L);
    const sai=sm(d,b-70,b-8);cena.fog.color.copy(nev0).lerp(nevE,dentro*(1-sai*.8));cena.fog.near=n0+(18-n0)*dentro;cena.fog.far=f0+((LEVE?125:150)-f0)*dentro*(1-sai);
    g.userData.cl.material.uniforms.f.value=(1-sm(d,b-75,b-22))*(d>a-60?1:0)*(d<b?1:0);
    const fundo=d>a+25&&d<b-95;M.campo.visible=M.cerca.visible=!fundo&&!(d>a+4&&d<b-90);g.userData.morros[0].visible=d<a;g.userData.morros[1].visible=d>b;return dentro};
  return{mostra,anda,cercas,fenda,fendas,raio,get vento(){return atual==='tempestade'?uV.value:0},get nome(){return atual},get dentro(){return dentro}}}
