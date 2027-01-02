import * as T from './three.module.js?v=270102022936';
import{uK,uZ,GL,LEVE}from'./curva.js?v=270102022936';
import{Peca,PECAS,BASE,buscaPecas,temPecas}from'./pecas.js?v=270102022936';
import{Roupa}from'./roupas.js?v=270102022936';
import{Arreio}from'./arreios.js?v=270102022936';
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
let M,G={};
export const vento={value:0};
let CINT;const cintos=()=>{if(!CINT){CINT=new T.TextureLoader().load('./cintos.webp');CINT.colorSpace=T.SRGBColorSpace;CINT.anisotropy=4}return CINT};
const CY=1.735;function cinto(g){const a=g.attributes,c=a.cor.array,t=a.tin.array,p=a.position.array,sai=new Set();let xf=0;for(let i=0;i<t.length;i++){const j=i*3;if(t[i])continue;if(Math.abs(c[j]-5)<3&&Math.abs(c[j+1]-4)<3&&Math.abs(c[j+2]-3)<3&&Math.abs(p[j+1]-CY)<.03){t[i]=18;if(Math.abs(p[j+2])<.02)xf=Math.max(xf,p[j]);p[j+1]=CY+(p[j+1]-CY)*1.28}else if(Math.abs(c[j]-219)<4&&Math.abs(c[j+1]-153)<4)sai.add(i)}
  const I=g.index.array,r=[],b0=(()=>{for(let i=0;i<t.length;i++)if(t[i]===18)return i})(),n0=t.length,N=12,nv=(N+1)*(N+1),o=new T.BufferGeometry(),L=.108;for(let i=0;i<I.length;i+=3)if(!sai.has(I[i]))r.push(I[i],I[i+1],I[i+2]);
  for(const k in a){const A=a[k],s=A.itemSize,B=new A.array.constructor((n0+nv)*s);B.set(A.array);for(let q=0;q<nv;q++){const u=(q%(N+1))/N,v=Math.floor(q/(N+1))/N,z=-(u-.5)*L,i=n0+q,e=Math.min(1,Math.hypot((u-.5)/.45,(v-.5)/.33));const V=k==='position'?[xf+.0085-z*z*4.4-e*e*e*e*.0035,CY+(v-.5)*L,z]:k==='normal'?[116,0,z*900|0]:k==='cor'?[u*255,v*255,0]:k==='tin'?[19]:k==='ao'?[255]:k==='ro'?[80]:null;for(let w=0;w<s;w++)B[i*s+w]=V?V[w]:A.array[b0*s+w]}o.setAttribute(k,new T.BufferAttribute(B,s,A.normalized))}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=n0+y*(N+1)+x;r.push(q,q+1,q+N+1,q+1,q+N+2,q+N+1)}o.setIndex(new T.BufferAttribute(new Uint32Array(r),1));o.boundingSphere=g.boundingSphere;return o}
export function carrega(m){
  M=m;
  if(m.pe)for(const k of['peF','peM','cpeF'])m.m[k]=m.pe[k];
  for(const k in m.m){const q=m.m[k],g=new T.BufferGeometry(),B=(n,a,s,z)=>g.setAttribute(n,new T.BufferAttribute(a,s,z));
    const p=dec(q.p,Float32Array),n=dec(q.n,Int8Array);
    for(let i=0;i<p.length;i+=3){const y=p[i+1];p[i+1]=p[i+2];p[i+2]=-y;const b=n[i+1];n[i+1]=n[i+2];n[i+2]=-b}
    B('position',p,3);B('normal',n,3,true);B('ao',dec(q.ao,Uint8Array),1,true);
    B('skinIndex',dec(q.si,Uint8Array),4);B('skinWeight',dec(q.sw,Uint8Array),4,true);
    if(q.c)B('cor',dec(q.c,Uint8Array),3,true);
    B('ro',dec(q.r,Uint8Array),1,true);B('tin',dec(q.t,Uint8Array),1,true);
    g.setIndex(new T.BufferAttribute(dec(q.i,Uint32Array),1));g.boundingSphere=new T.Sphere(new T.Vector3(.2,1.2,0),3);G[k]=g}
  for(const k of['peF','peM'])if(G[k])G[k]=cinto(G[k]);
  for(const k of['gente','m_gente','l_gente']){const a=G[k].attributes,c=a.cor.array,t=a.tin.array,p=a.position.array;for(let i=0;i<t.length;i++){const j=i*3,r=c[j],g=c[j+1],b=c[j+2],y=p[j+1];if(t[i])continue;
    if(y<1.5&&(r===56&&g===22||r===7&&g===6&&b===5||r===8&&g===8)){t[i]=12;c[j]=T.MathUtils.clamp((y-.957)/.44,0,1)*255;c[j+1]=y<.966?255:0;c[j+2]=T.MathUtils.clamp((p[j]-.0)/.3,0,1)*255}else if(r===13&&g===9&&b===8)t[i]=14}}
  {const es=new Set();M.ossos.forEach((o,i)=>{if(/^est[ED]$/.test(o.n))es.add(i)});for(const k of['gente','m_gente','resto','m_resto']){const a=G[k].attributes,c=a.cor.array,t=a.tin.array,si=a.skinIndex.array,rs=k.endsWith('resto');for(let i=0;i<t.length;i++){const j=i*3,r=c[j];if(t[i])continue;if(rs){if(r===219&&c[j+1]===140||r===204&&c[j+1]===196)t[i]=16}else if(es.has(si[i*4])){if(r===184)t[i]=17;else if(r===26)t[i]=19}}}}
  {const br=new Set();M.ossos.forEach((o,i)=>{if(/^(bra|ant|mf|ma)[ED]$/.test(o.n))br.add(i)});for(const k of['gente','m_gente','peF','peM']){if(!G[k])continue;const a=G[k].attributes,c=a.cor.array,t=a.tin.array,p=a.position.array,nn=a.normal.array,si=a.skinIndex.array,sw=a.skinWeight.array,pe=k[0]==='p',un=(v,m,l)=>Math.max(0,Math.min(255,(v-m)/l*255));
    const W=new Float32Array(t.length);for(let i=0;i<t.length;i++)for(let q=0;q<4;q++)if(br.has(si[i*4+q]))W[i]+=sw[i*4+q];const ix=G[k].index.array;for(let v=0;v<12;v++){const A=new Float32Array(t.length),N=new Uint16Array(t.length);for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2],m=W[a]+W[b]+W[c];A[a]+=m;A[b]+=m;A[c]+=m;N[a]+=3;N[b]+=3;N[c]+=3}for(let i=0;i<W.length;i++)if(N[i])W[i]=A[i]/N[i]}
    for(let i=0;i<t.length;i++){const j=i*3,x=p[j],y=p[j+1],z=p[j+2],s=z<0?-1:1,az=Math.abs(z);if(pe&&!t[i]&&c[j]===13&&c[j+1]===9&&c[j+2]===8)t[i]=14;
      if(t[i]===14){const n0=nn[j]/127,n1=nn[j+1]/127,n2=nn[j+2]/127*s;if(pe){c[j]=un(1.632-y,0,.175);c[j+1]=un(n2*.96+n0*.1,-1,2);c[j+2]=un(x,.458,.088)}else{c[j]=un((x-.53)*.82-(az-.14)*.57,0,.20);c[j+1]=un(-.25*n0+.80*n1+.55*n2,-1,2);c[j+2]=un((x-.53)*.57+(az-.14)*.82,-.045,.09)}}
      else if(t[i]>247){const w=W[i],h=pe?y-1.735:(x-.065)*.67+(y-1.845)*.74,e=T.MathUtils.smoothstep(h,pe?.17:.22,pe?.20:.31),z0=!pe?.150:k==='peM'?.170:.130;c[j+2]=Math.max(0,Math.min(255,w*(1-e)+e*(127.5+(az-z0)*2040)))}}}}
  G.genteM=junta(homem(G.gente),G.cabM);G.gente=junta(G.gente,G.cabF);for(const[k,c]of[['F','cabF'],['M','cabM']]){const f=p=>junta(k==='M'?homem(G[p+'gente']):G[p+'gente'],G[p+c]),a=f('m_'),b=f('l_');
    G['mgente'+(k==='M'?'M':'')]=a;G['longe'+k]=leve(b,0,'l_');if(LEVE){G['min'+k]=leve(b,.070,'l_');G['chao'+k]=leve(b,.17,'l_')}}for(const k of['corpo','resto','pelo'])G['m'+k]=G['m_'+k];G.lpelo=G.f_pelo||G.m_pelo;for(const k in G)if(/^[mlf]_/.test(k))delete G[k]
}
function homem(g){const mex=[],o=g.clone(),p=o.attributes.position,t=o.attributes.tin,f=(v,a,b)=>T.MathUtils.smoothstep(v,a,b);
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    if(t.getX(i)>.9&&y>1.6){const cin=f(y,1.75,1.84)*(1-f(y,1.88,1.98)),omb=f(y,1.93,2.06);z*=1+.20*cin*(Math.abs(z)<.2?1:0)+.10*omb*(1-f(Math.abs(z),.2,.3));
      const eixo=.065+(y-1.8)*.9,fr=x-eixo;if(fr>.085&&y>1.80)x-=(fr-.085)*(.36+.36*(1-f(y,1.92,2.0)))*f(y,1.80,1.88)*(1-f(y,2.0,2.07))*(1-f(Math.abs(z),.115,.175));if(Math.abs(z)<.16&&y<1.9)x+=Math.sign(x-.07)*.018*cin}
    if(Math.abs(x-p.getX(i))+Math.abs(z-p.getZ(i))>4e-4)mex.push(i);p.setXYZ(i,x,y,z)}
  const q=new T.BufferGeometry();q.setAttribute('position',p);q.setIndex(o.index);q.computeVertexNormals();const a=q.attributes.normal,n=o.attributes.normal;for(const i of mex)n.setXYZ(i,a.getX(i),a.getY(i),a.getZ(i));return o}
function emPeG(h){const k='pe_'+h;if(G[k])return k;const c=G['cab'+h],o=c.clone(),p=o.attributes.position,t=c.attributes.tin.array,I=c.index.array,r=[];for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<2.25)p.setX(i,p.getX(i)+.57*Math.pow(Math.max(0,2.25-y),1.25)*1.55)}
  const temC=!!G['cpe'+h];for(let i=0;i<I.length;i+=3){const a=t[I[i]];if(a!==120&&!(temC&&(a===74||a===77||a===86||a===87)))r.push(I[i],I[i+1],I[i+2])}o.setIndex(new T.BufferAttribute(new Uint32Array(r),1));
  G[k]=junta(temC?junta(G['pe'+h],G['cpe'+h]):G['pe'+h],o);G[k].boundingSphere=c.boundingSphere;return k}
const VAR={};
function vista(k,ch=0,cs=0){const n=k+ch+cs;if(VAR[n])return VAR[n];const g=G[k],o=new T.BufferGeometry(),leve=!!g.attributes.bc,t=leve?g.attributes.bc.array:g.attributes.tin.array,cl=leve&&g.attributes.cl.array,I=g.index.array,r=[];
  const some=i=>{let a;if(leve){if(cl[i]!==6&&cl[i]!==8)return false;a=Math.round(t[i*3+1]*255)}else a=t[i];return a===74?cs!==1:a===77?cs!==2:a===86||a===87?cs!==0:a===160||a===161?ch!==0:a===168?ch!==1:a===176?ch!==2:false};
  for(let i=0;i<I.length;i+=3)if(!some(I[i]))r.push(I[i],I[i+1],I[i+2]);
  for(const a in g.attributes)o.setAttribute(a,g.attributes[a]);o.setIndex(new T.BufferAttribute(new I.constructor(r),1));o.boundingSphere=g.boundingSphere;return VAR[n]=o}
function soCavalo(g){if(g.userData.c)return g.userData.c;const nao=new Set();M.ossos.forEach((o,i)=>{if(/^(pes|tor|cab$|cox|cnl|bra|ant|omb|pe[ED]$|est|aba|mec|mf|ma[ED])/.test(o.n))nao.add(i)});const s=g.attributes.skinIndex.array,I=g.index.array,r=[],o=new T.BufferGeometry();for(let i=0;i<I.length;i+=3)if(!nao.has(s[I[i]*4]))r.push(I[i],I[i+1],I[i+2]);for(const a in g.attributes)o.setAttribute(a,g.attributes[a]);o.setIndex(r);o.boundingSphere=g.boundingSphere;return g.userData.c=o}
let NUM;const numeros=()=>{if(NUM)return NUM;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,512,512);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<16;i++){const n=String(i+1);x.font=`900 ${n.length>1?88:112}px "Arial Black",Arial,sans-serif`;x.fillText(n,i%4*128+64,(i>>2)*128+70)}NUM=new T.CanvasTexture(c);NUM.anisotropy=4;return NUM};
function junta(a,b){const g=new T.BufferGeometry(),n=a.attributes.position.count;for(const k in a.attributes){const A=a.attributes[k],B=b.attributes[k],r=new A.array.constructor(A.array.length+B.array.length);r.set(A.array);r.set(B.array,A.array.length);g.setAttribute(k,new T.BufferAttribute(r,A.itemSize,A.normalized))}
  const I=new Uint32Array(a.index.count+b.index.count);I.set(a.index.array);for(let i=0;i<b.index.count;i++)I[a.index.count+i]=b.index.array[i]+n;g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=a.boundingSphere;return g}
function leve(gente,cel,de,crina=cel>0){const P=[],N=[],SI=[],SW=[],BC=[],CL=[],IX=[],ig=(a,i,r,g,b)=>a[i*3]===r&&a[i*3+1]===g&&a[i*3+2]===b;
  for(const[nome,g]of[['corpo',G[de+'corpo']],['resto',G[de+'resto']],['gente',gente],...(crina?[['pelo',G[de+'pelo']]]:[])]){const p=g.attributes.position.array,n=g.attributes.normal.array,si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,ao=g.attributes.ao.array,c=g.attributes.cor&&g.attributes.cor.array,t=g.attributes.tin.array,ro=g.attributes.ro.array,I=g.index.array,grosso=new Map(),fino=new Map(),de=new Int32Array(p.length/3),q0=nome==='gente'?cel*.8:cel;
    for(let i=0;i<de.length;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],ro1=nome==='gente'&&y>2.1&&x>.3&&cel<.05,pe=ro1||nome==='corpo'&&y<.85&&cel>.1,q=ro1?.0125:pe?.052:q0,m=pe?fino:grosso;let cl=0; // perna e fina: precisa de cubinho menor
     
      if(nome==='corpo')cl=1;else if(nome==='pelo')cl=2;else if(t[i]>220)cl=nome==='gente'?3:4;else if(nome==='resto'&&t[i]>20)cl=t[i]>100?7:12;else if(t[i]>20)cl=[0,9,6,10,8,11][Math.round(t[i]/40)];else if(t[i]===12)cl=13;else if(t[i]===14)cl=14;else if(ig(c,i,41,17,7))cl=7;else if(ig(c,i,6,6,9))cl=8;
      const ox=(n[i*3]>0?1:0)|(n[i*3+1]>0?2:0)|(n[i*3+2]>0?4:0),tg=cl===6||cl===8?t[i]:0,k=((Math.floor(x/q)+400)*1024+(Math.floor(y/q)+100))*1024*128+(Math.floor(z/q)+400)*128+(nome==='pelo'?ox:tg===74||tg===161?1:tg===77||tg===168?2:tg>=86&&tg<90||tg===176?3:0)*12+cl;
      let j=cel?m.get(k):undefined;if(j===undefined){j=P.length/3;m.set(k,j);{const e=cl===4?cel*.45:cl===7?cel*.6:0;P.push(x+n[i*3]/127*e,y+n[i*3+1]/127*e,z+n[i*3+2]/127*e)}N.push(0,0,0);SI.push(si[i*4],si[i*4+1],si[i*4+2],si[i*4+3]);SW.push(sw[i*4],sw[i*4+1],sw[i*4+2],sw[i*4+3]);
        const s=T.MathUtils.smoothstep,a=.35+.65*s(ao[i]/255,.1,.95);
        if(cl===1){const d=Math.max(1-s(y,.5,.8),x>1.3&&y>1.2?s(x-(y-1.6)*.15,1.27,1.41):0,s(y,2.03,2.09)),pt=(1-s(y,.30,.35))*(x<0||z>0?1:0);BC.push(d,pt,a)}else if(cl===2)BC.push(ro[i]/255*.55+t[i]/255*.2,0,.55+.45*a);else if(tg)BC.push(c[i*3+2]/255,tg/255,a);else if(cl===0||cl===9||cl===11)BC.push(c[i*3]/255,c[i*3+1]/255,c[i*3+2]/255);else BC.push(a,0,0);CL.push(cl)}
      N[j*3]+=n[i*3]/127;N[j*3+1]+=n[i*3+1]/127;N[j*3+2]+=n[i*3+2]/127;de[i]=j}
    for(let i=0;i<I.length;i+=3){const a=de[I[i]],b=de[I[i+1]],d=de[I[i+2]];if(a!==b&&b!==d&&a!==d)IX.push(a,b,d)}}
  const vis=new Set(),ix=[];for(let i=0;i<IX.length;i+=3){const k=[IX[i],IX[i+1],IX[i+2]].sort((a,b)=>a-b).join();if(!vis.has(k)){vis.add(k);ix.push(IX[i],IX[i+1],IX[i+2])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('skinIndex',new T.Uint8BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.Uint8BufferAttribute(SW,4,true));g.setAttribute('bc',new T.Float32BufferAttribute(BC,3));g.setAttribute('cl',new T.Float32BufferAttribute(CL,1));g.setIndex(ix);g.boundingSphere=G.corpo.boundingSphere;return g}
const BORDA='#include <emissivemap_fragment>\nfloat bz=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);totalEmissiveRadiance+=(diffuseColor.rgb*.75+vec3(.05,.048,.045))*bz*(.5+.5*normal.y);';
function matLeve(u,simples){const m=simples?new T.MeshLambertMaterial({side:T.DoubleSide}):new T.MeshStandardMaterial({roughness:.58,side:T.DoubleSide,shadowSide:T.BackSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{uTm:vento});
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 bc;attribute float cl;varying vec3 vK;uniform vec3 uA,uB,uC,uJ,uJ2,uM,uSk,uCb,uCp,uSl,uCr,uCl,uOl;uniform vec3 uAr,uBo,uLu,uCa;uniform float uBa,uV,uTm,uBr,uJq;uniform vec4 uK2;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   if(cl>5.5&&cl<6.5){float k=bc.x*bc.x,f=position.z*30.;transformed+=k*vec3(-.03*uV,.02*uV+.018*uV*sin(uTm*13.+f),.020*sin(uTm*(2.+7.*uV)+f*.3)*(.3+uV));}
   if(cl<.5)vK=distance(bc,vec3(.80,.7608,.6784))<.012?uCa:bc;else if(cl<1.5){vK=mix(uA,uC,.12);vK=mix(vK,uB,bc.x*uK2.x);vK=mix(vK,vec3(.86,.83,.78),bc.y*uK2.w);if(uK2.y>.01&&sin(position.x*5.+uK2.y*9.)+sin(position.y*6.+position.z*4.+uK2.y*5.)>.35&&position.x<1.2)vK=vec3(.87,.84,.79);vK*=bc.z;}
   else if(cl<2.5)vK=mix(uCr,uCl,bc.x)*bc.z*(1.+uBr);else if(cl<3.5)vK=(uJq>8.5?(position.x-.065)*.74+(position.y-1.845)*.67<0.?uCa:position.x>.46&&position.y<1.87?uSk:uJ:uJ)*bc.x;else if(cl<4.5)vK=uM*bc.x;else if(cl<5.5)vK=uSk*bc.x;else if(cl<6.5)vK=uCb*bc.z;else if(cl<7.5)vK=uSl*bc.x;else if(cl<8.5)vK=uCp*bc.z;else if(cl<9.5)vK=mix(mix(uSk,uSk*vec3(.80,.40,.38)+vec3(.04,0.,0.),bc.x*.85),uCb,max(bc.y*uBa*.8,bc.z));else if(cl<10.5)vK=uJ*.86*bc.x;else if(cl>13.5)vK=uLu*bc.x;else if(cl>12.5)vK=uBo*bc.x;else if(cl>11.5)vK=uAr*bc.x;else vK=mix(vec3(.78,.75,.71),mix(uOl,vec3(.01),bc.y),bc.x);`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vK;').replace('#include <color_fragment>','diffuseColor.rgb=vK;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;');
  if(!simples)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',BORDA)};m.customProgramCacheKey=()=>simples?'min':'leve';return m}
const FITAS={};const fitaRedea=(a,b)=>{const k=a+(b||'');if(FITAS[k])return FITAS[k];const A=new T.Color(a).convertLinearToSRGB(),B=new T.Color(b||a).convertLinearToSRGB(),d=new Uint8Array(1024);for(let i=0;i<256;i++){const c=i>150&&i<157||i>161&&i<168?B:A;d.set([c.r*255,c.g*255,c.b*255,255],i*4)}const t=new T.DataTexture(d,256,1);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return FITAS[k]=t};
const ARR=[['fr','freio'],['se','sela'],['ma','manta'],['cn','canela'],['to','touca']];
const ROUPA=`
vec2 seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a,q=p-a;float t=clamp(dot(q,d)/dot(d,d),0.,1.);q-=d*t;return vec2(t,q.x*d.y-q.y*d.x>0.?length(q):-length(q));}
vec3 jaqueta(){bool pe=vC.a*255.<252.,mg=vC.b>.5;float a=abs(vP.z),s=0.,f=0.;vec2 q=vec2(0.);
 if(pe){if(vC.r>.5&&vP.y>1.78)discard;s=vP.y-1.735;f=vP.x-.446;q=seg(vP.xy,vec2(.45,2.016),vec2(.482,1.6));}
 else{if(dot(vec2(vP.x-.376,vP.y-2.143),vec2(.559,.829))>.026)discard;s=(vP.x-.065)*.67+(vP.y-1.845)*.74;f=(vP.x-.065)*.74-(vP.y-1.845)*.67;vec2 u=seg(vP.xy,vec2(.335,2.07),vec2(.36,1.845)),v=seg(vP.xy,vec2(.36,1.845),vec2(.545,1.765));q=dot(vP.xy-vec2(.36,1.845),vec2(1.028,-1.391))<0.?vec2(u.x*.52,u.y):vec2(.52+.48*v.x,v.y);}
 vec3 c=uT;float fora=vOn.z*sign(vP.z);
 if(uJq>8.5){if(!mg&&s<0.)return uCa*(.94+.1*gr);float fm=pe?.68:.60;if(mg&&q.x>fm||!pe&&vP.x>.46&&vP.y<1.87)return uSk*(.95+.10*n3(vP*vec3(420.)));float tr=gs;if(mg&&(q.x>fm-.006||abs(q.x-fm+.038)<.004))c*=.66;if(!mg&&abs(s-.026)<.0014)c*=.66;if(abs(vC.b-.5)<max(.010,fwidth(vC.b)*.5))c*=.74;return c*(.90+.16*tr);}   // camiseta simples: manga curta, sem ziper
 if(uJq<1.5){if(mg)c=uT2;}
 else if(uJq<2.5){if(mg?(q.x>.20&&q.x<.36):(s>.135&&s<.200))c=uT2;}
 else if(uJq<3.5){if(!mg&&abs(a-.046-.085*max(0.,s-.05))<.017)c=uT2;}
 else if(uJq<4.5){if(mg?(q.x>.24&&q.x<.44):(abs(s-.118-a*1.25)<.030))c=uT2;}
 else if(uJq<5.5){float h=fract(uJq)>.1?.046:0.;if(pe){if((mg&&a>mix(.176,.203,clamp((2.-vP.y)*2.5,0.,1.))+h||s>.235&&a>.045)&&abs(f+.003-.035*(1.-smoothstep(1.60,1.78,vP.y)))<.019)c=uT2;}
  else{vec2 o=vP.xy-vec2(.335,2.07);float l=q.x<.3?dot(o,vec2(.9939,.1104)):q.y;if(mg?(abs(l)<.019&&fora>-.1):(s>.235&&a>.045&&abs(f-.042)<.019))c=uT2;}}
 else if(uJq<6.5){if(mg?(q.x>.20&&q.x<.42):(s>.125&&s<.205))c=uT2;}
 else if(uJq<7.5){if(!mg&&a>.060+.19*max(0.,s-.03)&&s<.27)c=uT2;}
 else{if(mg?(q.x>.22&&q.x<.42):(a<.031+.05*max(0.,s-.15)))c=uT2;}
 if(pe&&vC.r>.5||mg&&q.x>.935)c=uJg;
 if(abs(vC.b-.5)<max(.014,fwidth(vC.b)*.6))c*=.62;
 if(!mg&&f>.02){if(a<.0017)c*=.5;else if(a<.0032)c*=1.1;}
 if(!mg&&abs(s-.030)<.0015||mg&&abs(q.x-.935)<.005)c*=.58;
 return c*(pe?.90+.2*gr:.95+.1*gr);}
vec3 luva(){vec3 h=vC.rgb,c=uLu*(.86+.28*gr);if(uLq<.5)return c;
 float d=fract(h.b*4.);
 if(uLq<1.5){if(h.g>.6&&h.r<.5&&h.r>.14&&min(abs(h.b-.35),abs(h.b-.65))<.02)c*=.6;}
 else if(uLq<2.5){if(vP.y>1.68?h.g>.58&&h.r>.08&&h.r<.50&&h.b>.18&&h.b<.84:h.g>.60&&(h.r>.12&&h.r<.46&&h.b>.14&&h.b<.88||h.r>.53&&h.r<.92&&d>.2&&d<.8))c=uL2*(.92+.14*gs);}
 else{if(h.r>.80||h.g<.40||h.b>.90)c=uL3*(.86+.28*gr);else if(abs(h.r-.36-.5*(h.b-.5)*(h.b-.5))<.038)c=uL2;}
 return c;}`;
const PADROES=`
float farda(float s,float z){float a=abs(z);if(uFa<.5)return 0.;if(uFa<1.5)return step(abs(s-.17-z*1.15),.036);if(uFa<2.5)return step(.5,fract(s*13.));if(uFa<3.5)return step(abs(fract(z*10.)-.5)+abs(fract(s*6.5)-.5),.36);
 if(uFa<4.5)return step(length(fract(vec2(z*15.,s*15.+.5*mod(floor(z*15.),2.)))-.5),.27);if(uFa<5.5)return step(abs(fract((s-a*.85)*6.)-.5),.2);if(uFa<6.5)return step(0.,z);if(uFa<7.5)return step(.215-.35*max(0.,.10-a),s);
 if(uFa<8.5)return step(.5,fract(z*13.+.25));if(uFa<9.5)return step(min(abs(s-.17-z*1.15),abs(s-.17+z*1.15)),.028);if(uFa<10.5){vec2 q=vec2(z,s-.185);float an=atan(q.x,q.y),r=length(q)*cos(mod(an+.6283,1.2566)-.6283);return step(r,.034+.030*(1.-abs(mod(an+.6283,1.2566)-.6283)/.6283)*1.2);}
 if(uFa<11.5)return step(.155,a);return mod(floor(z*16.)+floor(s*16.),2.);}
vec3 bota(vec3 h){vec3 c=uBo*(.9+.2*gr);if(h.g>.5)return uBo*.35+vec3(.012,.008,.006);float y=h.r;
 if(uBs>.5&&uBs<1.5){if(y>.80)c=uBo2;else if(y>.785)c*=.4;}
 else if(uBs>1.5&&uBs<2.5){float w=abs(y-.62-.13*sin(vP.x*95.)),v=abs(y-.76-.10*sin(vP.x*95.+1.57));if(min(w,v)<.008||y>.965)c=uBo2;}
 else if(uBs>2.5&&uBs<3.5){if(y>.955||abs(y-.22)<.018)c=uBo2;}
 else if(uBs>3.5&&uBs<4.5){if(abs(fract(y*7.)-.5)<.14&&y>.3)c=uBo2;}
 else if(uBs>4.5&&uBs<5.5){if(y<.20||y>.93)c=uBo2;}
 else if(uBs>5.5){c=mix(c,uBo2,smoothstep(.25,.85,y));}
 return c;}`;
const CINTO='uniform sampler2D uCt;vec3 tiraC(vec2 d,float v){float a=atan(d.y,d.x)/6.28319,b=fract(a+1.)-.5;vec2 k=vec2(.6667,.125);vec2 q=vec2((a+.5)*k.x,1.-(uCi+.5-clamp(v,-.48,.48))*k.y),w=vec2(b*k.x,q.y),gx=dFdx(q),gy=dFdy(q),hx=dFdx(w),hy=dFdy(w);return textureGrad(uCt,q,dot(gx,gx)<dot(hx,hx)?gx:hx,dot(gy,gy)<dot(hy,hy)?gy:hy).rgb;}vec4 fivC(vec2 q){return texture2D(uCt,vec2(.66667+(mod(uCi,2.)+clamp(q.x,.01,.99))/6.,1.-(floor(uCi/2.)+1.-clamp(q.y,.01,.99))/4.));}';
const barato=s=>LEVE?s.replace(/^.*fio do pelo.*$/m,'').replace('+.10*n3(vP*vec3(60.,200.,90.))','').replace('c*=.90+.2*gr;','').replace(/float fb\(vec3 p\)\{.*\}/,'float fb(vec3 p){return n3(p);}'):s;
export const RUIDO=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec3 a=fract(i*.3183+.1)*17.,b=fract((i+1.)*.3183+.1)*17.;vec4 X=vec4(a.x,b.x,a.x,b.x),Y=vec4(a.y,a.y,b.y,b.y),m=X*Y,s=X+Y,r=mix(fract(m*a.z*(s+a.z)),fract(m*b.z*(s+b.z)),f.z);vec2 q=mix(r.xz,r.yw,f.x);return mix(q.x,q.y,f.y);}
float fb(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}`;
function matCorpo(u){
  const m=LEVE?new T.MeshStandardMaterial({roughness:.5}):new T.MeshPhysicalMaterial({roughness:.5,sheen:.35,sheenRoughness:.45});
  m.onBeforeCompile=s=>{
    for(const k of['uA','uB','uC','uK2'])s.uniforms[k]=u[k];
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;varying float vAo;varying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvAo=ao;vP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo;varying vec3 vP;uniform vec3 uA,uB,uC;uniform vec4 uK2;'+RUIDO)
    .replace('#include <color_fragment>',`
     vec3 p=vP;float az=abs(p.z);
     vec3 c=mix(uA,uC,smoothstep(1.25,.86,p.y)*smoothstep(.62,.8,p.y)*.35);
     c*=.90+.22*fb(p*vec3(2.5,3.,3.));
     c*=.93+.14*n3(p*vec3(90.,260.,120.));              // fio do pelo
     float perna=1.-smoothstep(.50,.80,p.y+.10*fb(p*9.));
     float cara=smoothstep(1.27,1.41,p.x-(p.y-1.6)*.15)*step(1.2,p.y);
     float orelha=smoothstep(2.03,2.09,p.y);
     float d=max(max(perna,cara),orelha)*uK2.x;
     c=mix(c,uB,d);
     float pat=smoothstep(.02,-.02,p.y-.33+.05*fb(p*14.))*uK2.w*(p.x<0.||p.z>0.?1.:0.);
     c=mix(c,vec3(.86,.83,.78),pat);
     float ax=(p.x-1.05)*.70-(p.y-1.875)*.714;
     float up=(p.x-1.05)*.714+(p.y-1.875)*.70;
     float w=.050*smoothstep(.02,.10,ax)*(1.-smoothstep(.12,.24,ax)*.52+smoothstep(.34,.45,ax)*.30)*(1.-smoothstep(.455,.50,ax));
     float es=smoothstep(w,w-.006,az+.012*fb(p*34.))*step(.0,up)*step(.03,ax)*uK2.z;
     c=mix(c,vec3(.88,.86,.82),es);
     float pm=smoothstep(.50,.54,fb(p*2.2+uK2.y*7.))*step(.01,uK2.y);c=mix(c,vec3(.87,.84,.79),pm*(1.-cara));
     c=mix(c,vec3(.03,.018,.016),smoothstep(.55,.2,vAo)*step(1.38,p.x));
     c*=mix(.42,1.,smoothstep(.15,.95,vAo));
     diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.44,.72,max(d,1.-vAo))+.10*n3(vP*vec3(60.,200.,90.));').replace('#include <emissivemap_fragment>',BORDA);
  s.fragmentShader=barato(s.fragmentShader)};m.customProgramCacheKey=()=>'corpo';return m;
}
function matResto(u,quem){
  const m=new T.MeshStandardMaterial({roughness:.6});
  m.onBeforeCompile=s=>{s.uniforms.uT=quem?u.uJ:u.uM;s.uniforms.uT2=quem?u.uJ2:u.uM2;for(const k of['uSk','uCb','uCp','uSl','uOl','uBa','uV','uSd','uNu','uAr','uOr','uBo','uBo2','uBs','uLu','uFa','uCi','uJq','uJg','uBq','uLq','uL2','uL3','uLg','uEs','uEm','uCa'])s.uniforms[k]=u[k];s.uniforms.uTm=vento;s.uniforms.uNm={value:numeros()};if(quem)s.uniforms.uCt={value:cintos()};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,ro,tin;attribute vec3 cor;varying vec4 vC;varying vec2 vR;varying vec3 vP;uniform float uV,uTm;'+(quem?'varying vec3 vOn;uniform vec3 uBq;':'')).replace('#include <begin_vertex>','#include <begin_vertex>\n'+(quem?'vOn=normal;if(uBq.x>.5&&abs(tin*255.-12.)<.5)transformed-=normal*(.014+(uBq.z>15.?.007*smoothstep(1.03,1.09,position.y):0.));':'')+'vC=vec4(cor,tin);vR=vec2(ao,ro);vP=position;\nif(tin>.28&&tin<.35){float k=cor.b*cor.b,f=position.z*30.;transformed+=k*vec3(-.03*uV,.02*uV+.018*uV*sin(uTm*13.+f),.020*sin(uTm*(2.+7.*uV)+f*.3)*(.3+uV));}');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vC;varying vec2 vR;varying vec3 vP;uniform vec3 uT,uT2,uSk,uCb,uCp,uSl,uOl,uAr,uBo,uBo2,uLu;uniform float uBa,uSd,uNu,uOr,uBs,uFa,uCi;uniform sampler2D uNm;uniform vec4 uEs;uniform vec3 uEm;'+(quem?'varying vec3 vOn;'+CINTO:'')+(quem?'uniform float uJq,uLq;uniform vec3 uJg,uBq,uL2,uL3,uLg,uCa;':'')+'float nume(vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float n=uNu-1.;vec2 c=vec2(mod(n,4.),floor(n/4.));return texture2D(uNm,vec2((c.x+.5+q.x)/4.,1.-(c.y+.5-q.y)/4.)).r;}'+RUIDO+'float gr=0.,gs=0.;'+PADROES+(quem?ROUPA:''))
    .replace('#include <color_fragment>',`vec3 c=vC.rgb;
      float cl=floor(vC.a*6.375+.5),tt=vC.a*255.,cour=0.;bool emPe=tt>247.&&tt<252.;
      {vec3 e1=vP*300.,e2=vec3(0.);
      if(tt>11.&&tt<13.){e1=vP*160.;${quem?'if(uBq.x>.5)e2=vP*(uBq.z>10.6&&uBq.x>1.5?70.:300.);':''}}else if(tt>13.&&tt<15.){e1=vP*260.;${quem?'e2=vP*300.;':''}}else if(tt>15.5&&tt<20.)e1=vP*60.;
      else if(cl>.5&&cl<1.5){${quem?'e1=vP*420.;e2=vP*vec3(700.,900.,700.);':'e1=vP*70.;e2=vP*500.;'}}
      else if(cl>1.5&&cl<2.5){if(vC.g>.01){e1=vec3(vC.g*13.+vC.r*91.,vC.r*43.+vC.b*1.6,3.);e2=vec3(vC.g*19.+vC.r*77.,vC.r*23.+vC.b*.6,8.);}else e1=vP*vec3(160.,60.,260.);}
      ${quem?'':'else if(cl>2.5&&cl<3.5){e1=vP*50.;e2=vP*420.;}'}
      else if(cl>3.5&&cl<4.5){if(tt<172.)e1=vP*420.;else{e1=vP*vec3(60.,90.,60.);e2=vP*700.;}}
      ${quem?'else if(cl>5.5&&uJq>8.5)e2=vP*vec3(420.,300.,420.);':''}
      gr=n3(e1);if(dot(e2,e2)>0.)gs=n3(e2);}
      float fd=0.;if(cl>5.5${quem?'&&uJq<.5':''})fd=farda(emPe?vP.y-1.735:(vP.x-.065)*.67+(vP.y-1.845)*.74,vP.z);
      ${quem?'vec3 jq=uT;if(uJq>.5&&cl>5.5&&(emPe||vP.y>1.66))jq=jaqueta();':''}
${quem?'':`if(uEs.x>.5&&(cl>.5&&cl<1.5||tt>15.&&tt<17.)||uEs.y>.5&&cl>2.5&&cl<3.5||uEs.z>.5&&(cl>5.5||cl>.5&&cl<1.5&&vP.x<.425&&vP.y>1.165))discard;
      if(cl>.5&&cl<1.5)c=uAr*(.80+.34*gr)*(.94+.12*gs);else if(cl>2.5&&cl<3.5)c=uSl*(.82+.30*gr)*(.94+.12*gs);else`}
      ${quem?'if(uBq.z>15.&&vP.y<uBq.y+(uBq.z-20.)*(vP.x-.45))discard;':''}
      ${quem?'if(uEs.w>.5){if(tt>16.&&tt<18.)c=uEm;else if(tt>18.&&tt<20.)c=uSl*(.72+.3*gr);}':''}
      if(tt>11.&&tt<13.){c=bota(vC.rgb);cour=1.;${quem?`if(uBq.x>.5){float em=step(.6,uBq.z-10.);if(em>.5?vP.y>1.10:dot(vec3(vP.x-.075,vP.y-1.045,abs(vP.z)-.325),vec3(.479,.873,-.085))<uBq.z)discard;c=em>.5&&uBq.x>1.5?uBo*(.80+.34*gs):uCa*(.94+.1*gs);}`:''}}
      ${quem?'else if(tt>13.&&tt<15.)c=luva();':''}else if(tt>13.&&tt<15.)c=uLu*(.86+.28*gr);
${quem?`else if(tt>17.&&tt<18.5)c=tiraC(vec2(vP.x-.448,-vP.z),(vP.y-1.735)/.0384);else if(tt>18.5&&tt<19.5){vec4 q=fivC(vC.rg);if(q.a<.5)discard;c=q.rgb;}`:''}
      ${quem?'else if(uJq>.5&&emPe)c=jq;':''}else if(tt>247.&&tt<252.){c=vC.r>.5?uT2:mix(uT,uT2,fd);
        if(vC.g>.5){float l=abs(vP.y-1.904);if(l>.0285)c=uT*.5;else c=mix(c,vec3(.02,.016,.02),nume(vec2((vP.x-.446)*sign(vP.z),vP.y-1.904)/.062)*step(.15,abs(vP.z)));}
        else if(vC.r<.5&&vP.x>.46){float l=abs(vP.z);if(l<.0052)c=uT2*(.80+.35*step(.5,fract(vP.y*150.)));else if(l<.0100)c*=.72;}
        c*=.90+.2*gr;}
      else if(cl<.5){if(distance(c,vec3(.1608,.0667,.0275))<.02&&vP.y<1.65)c=uSl;${quem?'else if(tt<.5&&distance(uCa,vec3(.80,.7608,.6784))>.01&&distance(c,vec3(.70,.655,.574))<.19)c=uCa*(.90+.16*gr);':''}}
      else if(cl<1.5){vec3 m=vC.rgb;c=uSk*(.95+.10*gr);c=mix(c,uSk*vec3(.80,.40,.38)+vec3(.045,.0,.004),m.r*.85);
        float fi=gs;c=mix(c,uCb*(.75+.6*fi)+uSk*.05,smoothstep(.0,1.,m.g*uBa*1.25-.25*fi));c*=1.-.9*m.b;
        if(uSd>0.&&vP.y>2.27){vec2 g=vec2(vP.z,vP.y)*210.,e=floor(g),f=fract(g)-.5;float a=h3(vec3(e,3.)),b=h3(vec3(e,8.));float d=length(f-vec2(a-.5,b-.5)*.55);
          float on=step(.66,h3(vec3(e,5.)))*smoothstep(.22,.10,d)*smoothstep(.066,.040,abs(abs(vP.z)-.046)*1.05+abs(vP.y-2.302)*1.25)*step(.53,vP.x);c=mix(c,c*vec3(.66,.44,.34),on*uSd);}}
      else if(cl<2.5&&vC.g>.01){float fi=gr,po=gs,ed=abs(vC.g-.5)*2.;      // fios: desfia na ponta e na beira
        if(vC.b>.45&&po<(vC.b-.45)*1.15||po<(ed-.55)*1.1)discard;
        float tom=fract(vC.r*7.3);c=uCb*(.50+.55*tom)*(.50+.95*fi)*mix(.72,1.22,vC.b)+vec3(.010,.007,.004)*fi;}
      else if(cl<2.5){c=uCb*(.45+1.15*vC.r)*(.85+.3*gr);if(vC.a>.3395&&vC.a<.3425)c=uT;}
      else if(cl<3.5){${quem?'if(uJq>.5)discard;':''}float g=(vP.x-.352)*.56+(vP.y-2.098)*.83;c=(g>.108-max(0.,(vP.x-.352)*.83-(vP.y-2.098)*.56)*.38?uT2:uT*.86)*(.94+.1*gr);}
      else if(cl<4.5){float g=vC.a*255.;c=uCp;
        if(g<160.5){if(abs(vP.z)<.017&&vP.y>2.405)c=${quem?'uLg':'uT2'};}
        else if(g<161.5)c=vC.rgb;
        else if(g<172.){vec2 q=vec2(vP.x-.481,vP.z);float cupula=step(vP.y-2.390+max(q.x-.06,0.)*.2,10.)*smoothstep(2.392,2.397,vP.y),an=atan(q.y,q.x)/1.0472,l=abs(fract(an)-.5);
          c*=.93+.14*gr;c*=1.-.34*cupula*smoothstep(.5-.0011/max(length(q),.01),.5,l);                // gomos costurados
          float r=length(vP.xz-vec2(.481,0.));if(cupula<.5)c*=1.-.22*smoothstep(.0016,.0006,abs(fract(r*62.)-.5)/62.);             // costura da aba
          vec2 f=vec2(vP.z,vP.y-2.462);float R=length(f*vec2(1.12,1.));if(vP.x>.55&&R<.0235&&R>.0145&&!(f.y<-.008&&abs(f.x)<.0105))c=${quem?'uLg':'uT2'};}   // ferradura
        else{c*=.80+.35*gr+.08*gs;if(vP.y>2.3965&&vP.y<2.4225&&length((vP.xz-vec2(.486,0.))*vec2(1.,1.2))<.145)c=uCp*.28;}}
      else if(cl<5.5){vec3 m=vC.rgb;c=mix(vec3(.80,.77,.73),uOl*(.55+.9*m.r),smoothstep(.0,.55,m.r));c=mix(c,vec3(.008),m.g);c=mix(c,vec3(2.2),m.b);}
      else{c=${quem?'uJq>8.5?uCa:uT':'uT'};
        vec2 q=vec2(vP.x-.085,vP.y-1.38);vec2 e=abs(q)-vec2(.31,.235)+.07;float b=length(max(e,0.))+min(max(e.x,e.y),0.)-.07;
        if(vP.y<1.62&&b>-.022&&vP.x>-.23&&abs(vP.z)>.1)c=uT2;                       // debrum da manta
        else if(vP.y<1.62&&abs(vP.z)>.1){c=mix(c,uT2,nume(vec2((vP.x+.135)*sign(vP.z),vP.y-1.27)/.155));
          if(uOr>.5){float l=abs(b+.040);if(l<.0045||(l<.013&&fract((vP.x+vP.y)*38.)<.5))c=vec3(.80,.50,.13);}}        // bordado dourado
        if(vP.y>1.66){c=${quem?'uJq>.5?jq:':''}mix(c,uT2,fd);float t=(vP.x-.065)*.74+(vP.y-1.845)*.67;${quem?`vec2 kc=vec2((vP.x-.065)*.67-(vP.y-1.845)*.74,-vP.z);float kg=dot(normalize(vOn),vec3(.741,.671,0.)),kw=.039*max(.16,sqrt(max(0.,1.-kg*kg)));if(abs(t)<kw*.5)c=tiraC(kc,t/kw);if(kc.x>0.){vec2 kf=vec2(kc.y,t)/.117+.5;if(all(greaterThan(kf,vec2(0.)))&&all(lessThan(kf,vec2(1.)))){vec4 q=fivC(kf);c=mix(c,q.rgb,step(.5,q.a));}}`:''} // cinto
          if(${quem?'uJq<.5&&':''}abs(vP.z)<.007&&vP.x>.2)c=uT2;
          float m=(vP.x-.36)*.92-(vP.y-1.845)*.4;if(${quem?'uJq<.5&&':''}abs(vP.z)>.2&&abs(vP.y-1.93)<.036){c=uT2;float l=abs(vP.y-1.93);if(l>.030)c=uT*.5;else c=mix(c,vec3(.02,.016,.02),nume(vec2((vP.x-.352)*sign(vP.z),vP.y-1.93)/.066));}}
        c*=.90+.2*gr;}
      c*=mix(.35,1.,smoothstep(.1,.95,vR.x));diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=min(1.,vR.y+(vC.a>.12&&vC.a<.2?vC.g*.4:0.));').replace('#include <emissivemap_fragment>',BORDA);
  s.fragmentShader=barato(s.fragmentShader)};m.customProgramCacheKey=()=>'resto'+(quem?1:0);return m;
}
function matPelo(u){
  const m=new T.MeshStandardMaterial({roughness:.46,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.uniforms.uT=u.uCr;s.uniforms.uL=u.uCl;s.uniforms.uBr=u.uBr;s.uniforms.uV=m.userData.v;s.uniforms.uTm=vento;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,ro,tin;attribute vec3 cor;varying vec3 vC;varying vec3 vP;varying vec2 vF;uniform float uV,uTm;').replace('#include <begin_vertex>',`#include <begin_vertex>
      vC=vec3(ao,ro,tin);vP=position;vF=cor.rg;
      if(position.x>.2){float k=pow(ro,1.5)*uV*smoothstep(.28,.62,position.x),f=tin*9.+position.x*6.,o=ro*3.2; // a onda corre pela mecha, da raiz para a ponta
       transformed+=k*vec3(-.17+.045*sin(uTm*11.+f-o),.15+.075*sin(uTm*12.+f-o),.060*sin(uTm*9.+f*1.3-o));}
      else{float k=ro*ro,f=tin*12.,o=ro*4.;transformed+=k*vec3(-.06*uV,.07*sin(uTm*9.+f-o)*uV,(.05+.09*uV)*sin(uTm*(2.5+4.*uV)+f-o));}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vC;varying vec3 vP;varying vec2 vF;uniform vec3 uT,uL;uniform float uBr;'+RUIDO)
    .replace('#include <color_fragment>',`float fi=n3(vec3(vF.x*9.+vF.y*70.,vF.y*41.,vC.y*2.2)),po=n3(vec3(vF.x*13.+vF.y*90.,vF.y*17.,4.));
      if(vC.y>.42&&po<(vC.y-.42)*1.25)discard;                                  // ponta desfiada em fios
      vec3 cf=mix(uT,uL,clamp(vC.y*.60+.22*fract(vC.z*7.3)+(fi-.5)*.75,0.,1.));diffuseColor.rgb=cf*(.50+.55*vC.z)*(.62+.72*fi)*mix(.40,1.,vC.x);`)
    .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=mix(uT,uL,vC.y)*uBr*(.25+1.1*vC.y)*(.5+fi);');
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
const QK=[
[0,     .02,1.72,0,   0,0,0,        43,0,    46,-29,.5,  46,-29,.5,  0,0,    .10,-.95,.31, .80,-.34,-.49,  .10,-.95,.31, .80,-.34,-.49],
[.24,   .72,2.05,.42, -30,10,10,    40,-18,  -8,-48,.25, 22,-62,.3,  -30,-30,.75,.55,.35, .92,.30,0,      .85,.20,.45, .92,-.10,.10],
[.42,  1.22,1.36,.88, -102,8,6,     64,40,   28,-40,.2,  58,-42,.2,  -30,-30,.80,.50,.30, .90,.40,-.10,   .85,.35,.35, .92,.30,-.10],
[.58,  1.48,.52,1.0,  -188,4,0,     100,66,  114,-6,.2,  124,0,.2,   -20,-20,.50,-.70,.35, .72,-.30,-.50, .50,-.70,.35, .72,-.35,-.50],
[.74,  1.66,.42,1.02, -276,0,0,     98,56,   120,-8,.2,  124,-4,.2,  -10,-10,.50,-.72,.35, .72,-.35,-.50, .50,-.72,.35, .72,-.35,-.50],
[.90,  1.74,.40,1.02, -345,-8,0,    72,32,   124,4,.25,  92,-40,.2,  -33,0,  .50,-.80,.35, .60,-.78,-.10, .50,-.80,.40, .45,-.88,0],
[1.06, 1.74,.50,1.02, -360,-16,0,   52,34,   94,3,.2,    6,-94,.15,  -32,-54,  .52,-.80,.22, .80,-.45,-.15, .40,-.88,.25, .35,-.93,0],
[1.22, 1.74,.50,1.02, -360,-18,0,   22,-4,   94,3,.2,    4,-98,.15,  -32,-60,  .50,-.82,.22, .88,-.35,-.15, -.12,-.95,.30, .45,-.82,-.20],
[1.46, 1.74,.50,1.02, -360,-18,0,   14,-8,   94,3,.2,    4,-98,.15,  -32,-60,  .48,-.84,.22, .90,-.34,-.15, -.10,-.95,.28, .40,-.86,-.18],
[1.64, 1.22,.95,1.0,  -360,-10,0,   12,0,    14,-6,.1,   2,-16,.1,   -23,-10,  .10,-.97,.20, .40,-.91,0,    .0,-.97,.22, .35,-.93,0],
[1.76, .68,.90,.86,   -360,0,0,     26,0,    44,-34,.14, 36,-40,.14, 5,11,    .35,-.88,.22, .75,-.60,-.10, .30,-.90,.24, .75,-.60,-.10],
[1.90, .16,2.02,.34,  -360,0,0,     40,4,    22,-34,1.0, 20,-46,.3,  -15,-25,.45,-.82,.25, .85,-.42,-.30, .45,-.82,.25, .85,-.42,-.30],
[2.04, .02,1.72,0,    -360,0,0,     43,0,    46,-29,.5,  46,-29,.5,  0,0,    .10,-.95,.31, .80,-.34,-.49,  .10,-.95,.31, .80,-.34,-.49]];
const QV=new Float32Array(29),quadroQ=q=>{const n=QK.length;let i=0;while(i<n-2&&q>QK[i+1][0])i++;const a=QK[Math.max(0,i-1)],b=QK[i],c=QK[i+1],d=QK[Math.min(n-1,i+2)],h=c[0]-b[0],u=Math.min(1,Math.max(0,(q-b[0])/h)),u2=u*u,u3=u2*u;
  for(let j=1;j<29;j++){const e=(c[j]-b[j])/h,ea=b===a?0:(b[j]-a[j])/(b[0]-a[0]),ed=d===c?0:(d[j]-c[j])/(d[0]-c[0]),m=(x,y)=>x*y<=0?0:2*x*y/(x+y);QV[j]=(2*u3-3*u2+1)*b[j]+(u3-2*u2+u)*h*m(ea,e)+(3*u2-2*u3)*c[j]+(u3-u2)*h*m(e,ed)}return QV};
const COSTA=[[-0.07,-0.052,-0.018,0.026,0.058,0.076,0.08,0.09,0.108,0.118,0.135,0.166,0.199,0.211,0.211],[-0.07,-0.052,-0.018,0.013,0.055,0.073,0.075,0.083,0.11,0.11,0.134,0.127,0.189,0.208,0.21],[-0.087,-0.049,-0.021,-0.021,0.068,0.068,0.084,0.084,0.074,0.123,0.137,0.143,0.199,0.206,0.206]],MECA=[[[[[-0.01,-0.07],[-0.046,-0.101],[-0.08,-0.133]],[[-0.062,-0.039],[-0.117,-0.058],[-0.157,-0.086]],[[-0.121,0.006],[-0.147,-0.023],[-0.179,-0.047]],[]],[[[-0.023,-0.062],[-0.058,-0.093],[-0.096,-0.122]],[[-0.074,-0.031],[-0.124,-0.053],[-0.16,-0.084]],[[-0.125,0.008],[-0.158,-0.016],[-0.194,-0.038]],[]],[[[-0.131,0.004],[-0.164,-0.029],[-0.194,-0.063]],[[-0.161,0.022],[-0.191,-0.012],[-0.219,-0.048]],[[-0.17,0.045],[-0.198,0.028],[-0.216,0.004]],[]]],[[[[0.004,-0.053],[-0.029,-0.087],[-0.058,-0.122]],[[-0.014,-0.043],[-0.04,-0.08],[-0.064,-0.119]],[[-0.014,-0.043],[-0.038,-0.08],[-0.063,-0.117]],[[-0.015,-0.054],[-0.041,-0.103],[-0.074,-0.148]]],[[[-0.016,-0.067],[-0.058,-0.092],[-0.102,-0.118]],[[-0.078,-0.029],[-0.124,-0.053],[-0.154,-0.087]],[[-0.126,0.006],[-0.161,-0.019],[-0.204,-0.038]],[]],[[[-0.121,-0.002],[-0.159,-0.032],[-0.192,-0.064]],[[-0.159,0.021],[-0.189,-0.013],[-0.224,-0.044]],[[-0.176,0.047],[-0.199,0.024],[-0.218,-0.0]],[]]],[[[[0.007,-0.058],[-0.026,-0.087],[-0.057,-0.118]],[[-0.016,-0.042],[-0.034,-0.078],[-0.055,-0.112]],[[-0.015,-0.045],[-0.04,-0.083],[-0.065,-0.121]],[[-0.015,-0.062],[-0.044,-0.107]]],[[[0.003,-0.142],[-0.133,-0.279],[-0.193,-0.352],[-0.228,-0.44]],[],[],[]],[[[-0.131,-0.061],[-0.142,-0.112],[-0.142,-0.17],[-0.158,-0.219],[-0.172,-0.269]],[],[],[]]]];
const CORPO=[['cab',.48,2.39,0,.155],['cab',.64,2.37,0,.07],['cab',.60,2.24,0,.05],['cab',.06,1.90,0,.05],['tor',.10,1.90,0,.17],['tor',.28,2.03,0,.17],...[1,-1].flatMap(s=>{const l=s>0?'E':'D';return[['tor',.33,2.08,-.17*s,.08],['ant'+l,.36,1.845,-.25*s,.055],['ant'+l,.62,1.735,-.09*s,.05],['pes',-.08,1.72,-.10*s,.14],['cox'+l,.12,1.62,-.17*s,.10],['cnl'+l,.30,1.45,-.285*s,.075],['pe'+l,.05,1.0,-.33*s,.055],['pe'+l,.26,.985,-.34*s,.04],['pe'+l,.135,.945,-.336*s,.03]]})];
const FASE={tE:0,tD:.11,fE:.36,fD:.50};
const R=Math.PI/180;
const pl=(nome,pelo,ponta,claro,brilho,pontas,mancha,estrela,meias,crina,crinaL,luz=0)=>({nome,pelo,ponta,claro,brilho,pontas,mancha,estrela,meias,crina,crinaL,luz});
export const PELAGEM={
  castanho:pl('Castanho','#6e2f12','#120b09','#8f4a22','#ffb27a',1,0,1,1,'#0d0807','#3a241a'),
  palomino:pl('Palomino','#b87b3a','#8a5a30','#d9a866','#ffe0a8',.35,0,1,1,'#cdb58c','#f3e6c8'),
  preto:pl('Preto','#17120f','#0a0807','#241b16','#a9b8d8',.6,0,1,0,'#070605','#2a2624'),
  tordilho:pl('Tordilho','#a5a29c','#3b3a3b','#c9c6bf','#ffffff',.85,0,0,0,'#5b5a5c','#c9c7c4'),
  alazao:pl('Alazão','#8e3a10','#7a2f0d','#b4602a','#ffb884',.3,0,1,1,'#9a4a18','#d68a48'),
  branco:pl('Branco','#dcd6ca','#b9b0a3','#efeae0','#ffffff',.45,0,0,0,'#cfc8ba','#f7f3ea'),
  pampa:pl('Pampa','#7a3413','#5a240d','#94502a','#ffc28e',.2,1,1,1,'#e2d9c6','#f7f0e0'),
  pampapreto:pl('Pampa preto','#1b1613','#0d0a09','#2a211c','#b9c4dc',.2,2.3,1,1,'#0c0a09','#e9e3d6'),
  baio:pl('Baio','#a9793f','#1a120d','#c99a5c','#ffdca0',1,0,1,0,'#120c09','#3b2a1c'),
  lobuno:pl('Lobuno','#6a665f','#1b1a1a','#858077','#dfe6f2',1,0,0,0,'#161516','#4a484a'),
  rosilho:pl('Rosilho','#8b6257','#2a1714','#a98177','#ffd9cc',.9,0,1,1,'#20110f','#6b463c'),
  zaino:pl('Zaino','#3a1a0d','#0f0806','#552a16','#f0a878',.9,0,0,0,'#0a0605','#2c1a12'),
  nevasca:pl('Nevasca','#d5dde4','#8fa6b8','#eef4f8','#ffffff',.5,0,0,0,'#9fc4dc','#f2fbff',.06),
  dragao:pl('Dragão','#3d0c0c','#120404','#5e1512','#ff9a80',1,0,1,0,'#5c0a0a','#d3261c',.10),
  luadourada:pl('Lua Dourada','#cfa868','#8d6a3a','#e6c88e','#fff0c8',.4,0,1,1,'#e8d3a2','#fff6dc',.04),
  safira:pl('Safira','#1a2236','#070a14','#2b3854','#9fbcff',.8,0,1,1,'#142a66','#4f86e0',.10),
  bravura:pl('Bravura','#3a3937','#0c0c0c','#55534f','#dfe6f2',1,0,1,1,'#b9b7b2','#f2f0ea'),
  nativo:pl('Nativo','#8d6a3c','#20140a','#ad8a58','#ffe2ae',1,0,0,1,'#1a100a','#5d4026'),
  canavial:pl('Canavial','#a3541f','#5a2a10','#c07638','#ffc890',.2,4.1,1,1,'#7d3a14','#e9cfa2'),
  sombraluna:pl('Sombraluna','#141018','#08060c','#241c2e','#b79cff',1,0,0,0,'#3a1272','#b26bff',.55),
  fenix:pl('Fênix','#5a1c0a','#1c0804','#86300f','#ffb060',1,0,1,0,'#b52a04','#ffb02e',.70),
  luarazul:pl('Luar Azul','#101a30','#060a14','#1e2f52','#8fc4ff',1,0,1,1,'#0d4ba8','#6fd0ff',.60),
  esmeralda:pl('Esmeralda','#122019','#060c09','#20382b','#9dffc8',1,0,0,0,'#0c6b3e','#5cf0a0',.50),
  aureo:pl('Áureo','#b98a34','#6e4a14','#e0b45a','#fff0b0',.5,0,1,1,'#e09a18','#ffe48a',.45),
  cristal:pl('Cristal','#cfd6ee','#8c98c8','#eef2ff','#ffffff',.5,0,0,0,'#7fa8ff','#e9d8ff',.45)};
export const uSol={value:new T.Vector3(-.6,.5,-.5)};const CHAO={};
export const matChao=(k='obst')=>{if(CHAO[k])return CHAO[k];const m=new T.MeshBasicMaterial({color:'#0a0603',transparent:true,opacity:.46,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,stencilWrite:true,stencilFunc:T.EqualStencilFunc,stencilRef:0,stencilZPass:T.IncrementStencilOp});
  m.onBeforeCompile=s=>{s.uniforms.uSol=uSol;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 uSol;').replace('#include <project_vertex>','vec4 mvPosition=modelMatrix*vec4(transformed,1.);mvPosition.xz-=uSol.xz/uSol.y*max(0.,mvPosition.y);mvPosition.y=.03;mvPosition.x+=curva(mvPosition.z);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;')};m.customProgramCacheKey=()=>'chao';return CHAO[k]=m};
let PENA,SOM;const pena=()=>{const P=[],I=[];for(let i=0;i<=6;i++){const u=i/6,w=.035*Math.sin(Math.PI*Math.min(1,u*.85+.12)),x=-.16*u*u,y=.34*u-.06*u*u;P.push(x,y,-w,x+.008,y,0,x,y,w);if(i<6){const k=i*3;I.push(k,k+1,k+3,k+1,k+4,k+3,k+1,k+2,k+4,k+2,k+5,k+4)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
export class Cavalo{
  constructor(veste,num=1){
    const cr=()=>({value:new T.Color()});this.u={uEs:{value:new T.Vector4()},uJq:{value:0},uLq:{value:0},uBq:{value:new T.Vector3()},uCi:{value:0},uBs:{value:0},uFa:{value:0},uK2:{value:new T.Vector4()},uBa:{value:0},uV:{value:0},uSd:{value:0},uNu:{value:1},uBr:{value:0},uOr:{value:0}};this.num=num;for(const k of['uA','uB','uC','uJ','uJ2','uM','uM2','uSk','uCb','uCp','uSl','uCr','uCl','uOl','uAr','uBo','uBo2','uLu','uJg','uL2','uL3','uLg','uEm','uCa'])this.u[k]=cr();
    this.g=new T.Group();this.dentro=new T.Group();this.g.add(this.dentro);this.dentro.rotation.y=Math.PI/2;this.arm=new T.Object3D(); // frente = -z; os ossos ficam fora da cena e so gastam quando o cavalo e animado
    this.b={};const bs=[];
    for(const o of M.ossos){const b=new T.Bone(),a=[o.a[0],o.a[2],-o.a[1]];b.userData.a=a;b.name=o.n;const p=o.p&&this.b[o.p];if(p){b.position.set(a[0]-p.userData.a[0],a[1]-p.userData.a[1],a[2]-p.userData.a[2]);p.add(b)}else{b.position.set(...a);this.arm.add(b)}
      b.userData.p0=b.position.clone();this.b[o.n]=b;bs.push(b)}
    this.arm.updateMatrixWorld(true);
    const sk=new T.Skeleton(bs,bs.map(b=>b.matrixWorld.clone().invert()));this.novo=true;sk.update=()=>{if(this.novo){this.novo=false;T.Skeleton.prototype.update.call(sk)}};
    const u=this.u;this.sk=sk;this.malha={};this.nivel=-1;this.mat={leve:matLeve(u)};if(LEVE)this.mat.min=matLeve(u,true);
    const poe=(k,g,m)=>{const o=new T.SkinnedMesh(g,m);o.bindMode='detached';o.bind(sk,new T.Matrix4());o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;this.dentro.add(o);return this.malha[k]=o};this.poe=poe;
    poe('longe',G.longeF,this.mat.leve);if(LEVE){poe('min',G.minF,this.mat.min);const o=this.somb=new T.SkinnedMesh(G.chaoF,matChao('cav'));o.bindMode='detached';o.bind(sk,new T.Matrix4());o.frustumCulled=false;o.visible=false;o.renderOrder=1;this.dentro.add(o)}
    this.red=[1,-1].map(s=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(13*4*3),3));{const u=new Float32Array(104);for(let i=0;i<52;i++){u[i*2]=(i>>2)/12;u[i*2+1]=.5}g.setAttribute('uv',new T.BufferAttribute(u,2))}const ix=[];for(let i=0;i<12;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;ix.push(a,b,a+4,b,b+4,a+4)}g.setIndex(ix);
      const m=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.5,side:T.DoubleSide}));m.frustumCulled=false;m.visible=false;this.dentro.add(m);return{m,s}});
    this.fase=Math.random();this.gal=0;this.ar=0;this.queda=-1;this.passos=[];this.vel=0;this.t=Math.random()*9;this.cauda=0;this.rabo=0;this.incl=0;this.mostraGente=true;this.emp=0;this.hum='';this.vp=0;this.presos=[];this.veste(veste||{});
  }
  veste(v){const u=this.u,c=PELAGEM[v.p]||PELAGEM.castanho,S=(k,x)=>u[k].value.set(x);this.roupa=v;S('uA',c.pelo);S('uB',c.ponta);S('uC',c.claro);S('uCr',c.crina);S('uCl',c.crinaL);u.uK2.value.set(c.pontas,c.mancha,c.estrela,c.meias);
    S('uJ',v.j||'#a3122a');S('uJ2',v.j2||'#f1e6cf');S('uM',v.m||v.j||'#a3122a');S('uM2',v.m2||v.j2||'#f1e6cf');
    if(v.sk)S('uSk',v.sk);else u.uSk.value.setRGB(.7216,.4314,.3098);if(v.cb)S('uCb',v.cb);else u.uCb.value.setRGB(.2392,.0745,.0275);S('uOl',v.ol||'#6b4423');u.uBa.value=v.ba||0;u.uSd.value=v.sd||0;u.uNu.value=v.nu||this.num;const pc=v.pc>0?PECAS[v.pc-1]:null;if(pc&&!temPecas())buscaPecas().then(()=>{if(temPecas()&&this.roupa===v)this.veste(v)});if(pc&&temPecas()){if(!this.pc){this.pc=new Peca(RUIDO);this.dentro.add(this.pc.m)}this.pc.veste(v.pc,this.nivel>0,this.corpoP());this.pc.u.uCab.value.copy(u.uCb.value)}const comP=!!pc&&temPecas(),cb=this.chB=pc?BASE[pc.g]:v.ch||0,ch=this.chV=comP?3:cb,cs=v.cs||0;if(this.pc){this.pc.on=comP;this.pc.m.visible=comP&&this.so!=='cavalo';this.cola()}this.soltas(v);S('uCp',pc?pc.a:v.cp||(ch===2?'#6b3d1c':v.j||'#a3122a'));if(v.s)S('uSl',v.s);else u.uSl.value.setRGB(.1608,.0667,.0275);
    S('uBo',v.bo||'#151110');S('uBo2',v.bo2||'#7a4a24');if(v.ca)S('uCa',v.ca);else u.uCa.value.setRGB(.80,.7608,.6784);u.uBs.value=v.bs||0;S('uLu',v.lu||'#3a2f2c');u.uFa.value=v.fa||0;u.uCi.value=v.ci||0;this.roupas(v);
    S('uAr',v.ar||'#5a2210');u.uBr.value=c.luz;u.uOr.value=v.or?1:0;this.corRedea(v.ar||'#5a2210');this.arreios(v);
    this.brilho=c.brilho;if(this.mat.corpo&&!LEVE)this.mat.corpo.sheenColor.set(c.brilho);const h=v.h?'M':'F',V=k=>vista(k,ch,v.h?0:cs);this.malha.longe.geometry=V('longe'+h);if(this.somb){const sb=vista('chao'+h,cb,v.h?0:cs);this.somb.geometry=this.so==='cavalo'?soCavalo(sb):sb;this.malha.min.geometry=V('min'+h)}this.gg=()=>V((this.nivel===1?'m':'')+(v.h?'genteM':'gente'));if(this.malha.gente)this.malha.gente.geometry=this.gg();if(this.malha.pe)this.vestePe();
    if(v.pena&&!this.pena){const g=new T.Group();for(let i=0;i<9;i++){const f=new T.Mesh(PENA||(PENA=pena()),new T.MeshStandardMaterial({roughness:.8,side:T.DoubleSide}));f.rotation.set((i-4)*.16,0,.15+(i%3)*.17);f.scale.setScalar(.8+.25*((i*7)%4)/3);f.castShadow=true;g.add(f)}const a=this.b.cabeca.userData.a,x=new T.Group();g.position.set(1.02-a[0],2.03-a[1],-a[2]);x.add(g);x.matrixAutoUpdate=false;x.matrix.copy(this.b.cabeca.matrixWorld);this.dentro.add(x);this.pena=x}
    if(this.pena){this.pena.visible=!!v.pena;if(v.pena)this.pena.children[0].children.forEach((f,i)=>f.material.color.set(i%2?v.j2||'#f1e6cf':v.pena))}}
  detalhe(n,proxy){if(LEVE)proxy=false;if(this.nivel===n&&this.proxy===!!proxy)return;this.nivel=n;this.proxy=!!proxy;if(n<2&&!this.malha.corpo){const u=this.u,ms={corpo:matCorpo(u),resto:matResto(u,0),gente:matResto(u,1),pelo:this.mat.pelo||matPelo(u)};if(!LEVE)ms.corpo.sheenColor.set(this.brilho);Object.assign(this.mat,ms);for(const k in ms)if(!this.malha[k])this.poe(k,k==='gente'?this.gg():G[k],ms[k])}
    if(n===2&&!this.malha.pelo){this.mat.pelo=matPelo(this.u);this.poe('pelo',G.lpelo,this.mat.pelo)}
    if(this.malha.corpo&&n<2){const q=n?'m':'';for(const k of['corpo','resto','pelo'])this.malha[k].geometry=G[q+k];this.malha.gente.geometry=this.gg()}else if(n===2)this.malha.pelo.geometry=G.lpelo;
    for(const k in this.malha)this.malha[k].visible=k==='min'?n===3:k==='longe'?n===2||this.proxy:k==='pelo'?n<3:n<2;this.malha.longe.material=n===2?this.mat.leve:(SOM||(SOM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})));for(const x of this.red)x.m.visible=n<2;if(this.so==='gente'&&n<2&&!this.malha.pe)this.fazPe();if(this.malha.pe)this.malha.pe.visible=false;if(this.so){for(const k in this.malha)this.malha[k].visible=this.so==='gente'?k==='pe':this.malha[k].visible&&k!=='gente'&&k!=='longe'&&k!=='min';for(const x of this.red)x.m.visible=this.so==='cavalo'}if(this.pena)this.pena.visible=this.so!=='gente'&&!!this.roupa.pena;if(this.pc){if(this.pc.on)this.pc.nivel(n>0,this.corpoP());this.pc.m.visible=this.pc.on&&this.so!=='cavalo'}for(const k of['oc','le']){const p=this[k];if(p&&p.on)p.nivel(n>0,this.corpoP());if(p)p.m.visible=p.on&&n<2&&this.so!=='cavalo'}this.ajusta()}
  corpoP(){return(this.so==='gente'&&this.pe?'p':'r')+(this.roupa&&this.roupa.h?'M':'F')}
  soltas(v){for(const k of['oc','le']){const n=v[k]||0,ha=n>0&&temPecas();if(n>0&&!ha)buscaPecas().then(()=>{if(temPecas()&&this.roupa===v)this.soltas(v)});if(ha&&!this[k]){this[k]=new Peca(RUIDO,k==='oc');this.dentro.add(this[k].m)}const p=this[k];if(!p)continue;p.on=ha;if(ha)p.veste(n,this.nivel>0,this.corpoP());p.m.visible=ha&&this.nivel<2&&this.so!=='cavalo'}this.cola()}
  corRedea(a,b){if(this.red)for(const x of this.red){x.m.material.map=fitaRedea(a,b);x.m.material.needsUpdate=!x.ok;x.ok=1}}
  arreios(v){const ok=temPecas(),u=this.u;if((v.fr||v.se||v.ma||v.cn||v.to)&&!ok)buscaPecas().then(()=>{if(temPecas()&&this.roupa===v)this.arreios(v)});u.uEs.value.set(0,0,0,0);
    for(const[k,t]of ARR){const n=ok&&v[k]||0;let p=this[k];if(n&&!p){p=this[k]=new Arreio(RUIDO,t);this.dentro.add(p.m)}if(!p)continue;const q=n?p.veste(n,this.nivel>0,this.sk):null;p.on=!!q;if(!q)continue;
      if(k==='fr'){u.uEs.value.x=1;this.corRedea(q.a,q.b)}else if(k==='se'){u.uEs.value.y=u.uEs.value.w=1;u.uEm.value.set(q.m);u.uSl.value.set(q.a)}else if(k==='ma'){u.uEs.value.z=1;u.uM.value.set(q.a);u.uM2.value.set(q.b)}}this.mostraArr()}
  mostraArr(){for(const[k]of ARR){const p=this[k];if(!p)continue;if(p.on&&this.nivel>=0)p.nivel(this.nivel>0,this.sk,this.so==='cavalo');p.m.visible=p.on&&this.nivel<2&&this.so!=='gente'}}
  roupas(v){const u=this.u,ok=temPecas(),S=(k,x)=>u[k].value.set(x);if((v.ja||v.bt||v.lv)&&!ok)buscaPecas().then(()=>{if(temPecas()&&this.roupa===v)this.roupas(v)});u.uLg.value.copy(u.uJ2.value);u.uJq.value=u.uLq.value=0;u.uBq.value.set(0,0,0);this.corte=null;
    for(const k of['ja','bt','lv']){const n=ok&&v[k]||0;let p=this[k];if(n&&!p){p=this[k]=new Roupa(RUIDO,k);this.dentro.add(p.m)}if(!p)continue;const q=n?p.veste(n,this.corpoP(),this.nivel>0,this.so==='gente'&&this.pe?this.skP:this.sk):null;p.on=!!q;if(!q)continue;
      if(k==='ja'){u.uJq.value=n+(v.h?.25:0);S('uJ',q.a);S('uJ2',q.b);S('uJg',q.g||q.a)}else if(k==='bt'){S('uBo',q.a);this.corte=q}else{u.uLq.value=n;S('uLu',q.a);S('uL2',q.b);S('uL3',q.c)}}this.ajusta()}
  ajusta(){this.mostraArr();const pe=this.so==='gente'&&!!this.pe;for(const k of['ja','bt','lv']){const p=this[k];if(!p)continue;if(p.on&&this.nivel>=0)p.nivel(this.corpoP(),this.nivel>0,pe?this.skP:this.sk);p.m.visible=p.on&&this.nivel<2&&this.so!=='cavalo'}if(this.corte)this.u.uBq.value.set(this.corte.q?2:1,this.corte.t,pe?20+(this.corte.k||.1):this.corte.r);this.cola()}
  cola(){const B=this.so==='gente'&&this.pe?this.pe:this.b;for(const k of['pc','oc','le']){const p=this[k];if(!p||!p.on)continue;const o=k==='le'?B.tor:B.cab,a=o.userData.a;p.segue(o,a.isVector3?[a.x,a.y,a.z]:a)}}
  sombra(s){if(LEVE){const a=this.so==='gente';this.somb.visible=s&&!a;if(this.sombP)this.sombP.visible=s&&a;return}for(const k in this.malha)this.malha[k].castShadow=s&&(!this.proxy||k==='longe')}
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
    const w=2*Math.PI*this.fase,bob=Math.sin(w-1.0)*.068*k*(1-mj),pit=Math.sin(w+2.45)*5.8*k*(1-mj);
    const pj=mj?(ja<.5?17:-15)*Math.sin(Math.PI*Math.min(1,Math.abs(ja-.5)*2))*mj:0;
    const r=b.raiz;r.position.copy(r.userData.p0);r.position.y+=bob-.045*k*(1-mj);r.rotation.z=(pit+pj)*R;r.rotation.x=this.incl*.6+Math.sin(w+.6)*.022*k*(1-mj);
    const ido=1-k;
    this.z('bacia',(-Math.sin(w+.9)*12.5*k)*(1-mj)+(mj?-10*Math.cos(ja*Math.PI):0));
    this.z('peito',(Math.sin(w+.9)*5.5*k)*(1-mj));
    const nod=Math.sin(w+.35)*k*(1-mj);
    this.z('pesc1',-13*k-pit*.55+nod*6.5-pj*.35+ido*Math.sin(t*.7)*1.4);
    this.z('pesc2',-6*k+nod*5-pj*.2+ido*Math.sin(t*.7+.6)*1.2);
    this.z('cabeca',17*k-nod*6.5-pit*.2+ido*Math.sin(t*.9+1)*2);
    b.pesc1.rotation.y=this.incl*-.35+k*Math.sin(w*.5)*.035+ido*Math.sin(t*.43)*.05;b.cabeca.rotation.y=ido*Math.sin(t*.43-.4)*.09;
    this.cauda+=(Math.min(1,v/16)*k-this.cauda)*Math.min(1,dt*3);const c=this.cauda;
    this.rabo+=(-this.incl*120-this.rabo)*Math.min(1,dt*5);const lev=[-34,-30,-12,2,12];for(let i=0;i<5;i++){const x=b['cau'+i];x.rotation.z=(lev[i]*c+Math.sin(w-1.1-i*.8)*(5+i*2.6)*c+J*-6+Math.sin(t*1.3-i*.5)*1.6*(1-c))*R;x.rotation.x=((Math.sin(t*(2+c*3.4)-i*.72)*(5+6.5*c)+Math.sin(t*.83-i*.4)*4)*(i?1:.45)+this.rabo*i*.55)*R}
    this.u.uV.value=Math.min(1.15,v/20)*k+J*.3;if(this.mat.pelo)this.mat.pelo.userData.v.value=this.u.uV.value;
    const ps=b.pes,to=b.tor,cb=b.cab;ps.position.copy(ps.userData.p0);ps.rotation.set(0,0,0);
    ps.position.y+=-bob*.55+.012*Math.sin(w+1)*k+J*.05;ps.position.x+=.02*Math.sin(w)*k+J*.05;ps.rotation.z=(-(pit+pj)*.75)*R;
    const fr=Math.min(1,v/26)*k;to.rotation.set(-this.incl*.5,0,(8*ido-12*fr-nod*2.6-J*12+Math.sin(t*1.7)*.7*ido)*R);
    cb.rotation.set(this.incl*.4,0,(-6*ido+10*fr+nod*1.6+J*9)*R);cb.rotation.y=ido*Math.sin(t*.5)*.10+(this.olha||0);
    if(this.abismo&&this.queda>=0){this.despenca(this.queda);this.torto=true}else if(this.queda>=0){this.cai(this.queda);this.torto=true}else if(this.torto){this.mao=0;this.solta=false;if(!this.so)this.pesSoltos(false);for(const n of['coxE','cnlE','coxD','cnlD','braE','antE','braD','antD','peE','peD'])b[n].rotation.set(0,0,0);this.torto=false}
    if(this.vivo)this.descanso();else if(this.foiVivo){this.foiVivo=false;b.pesc2.rotation.y=0}
    this.cabelo(dt,k,w,J);
    if(this.so==='gente')return this.emPe();
    if(this.nivel<3&&!(this.queda>=0))this.segura();
    {const q=this.hum==='acena'?this.esq?'E':'D':this.hum==='festa'?'D':'';this.palma(this.queda>=0?'':q)}
    if(this.emp>.001||this.hum){this.pose();this.torto=true}
    if(this.vivo)b.pesc2.rotation.y=this.vy*.22;
    this.foraDasCostas();this.ombros();
    this.arm.updateMatrixWorld(true);if(this.emp>.001)this.assenta();this.novo=true;for(const[g,n]of this.presos){g.matrix.copy(b[n].matrixWorld);g.matrixWorldNeedsUpdate=true}if(this.pena){this.pena.matrix.copy(b.cabeca.matrixWorld);this.pena.matrixWorldNeedsUpdate=true}if(this.nivel<2)this.redeas();this.cola();
  }
  perna(s,a,c,ab){const S=Math.sin,C=Math.cos;this.braco(s,S(a*R),-C(a*R),ab,S(c*R),-C(c*R),ab*.15,1)}
  pesSoltos(f){if(this.pSol===f)return;this.pSol=f;for(const s of['E','D'])this.b['est'+s]&&this.b['est'+s].scale.setScalar(f?.001:1)}
  braco(s,ux,uy,uz,fx,fy,fz,pn){const m=s==='E'?-1:1,b=this.b,Q=this._b||(this._b=Array.from({length:6},()=>new T.Vector3()).concat(new T.Matrix4(),new T.Matrix4(),new T.Quaternion())),[u,f,U,F,n,c,A,B,q]=Q;
    if(pn){u.set(.28,-.265,.19*m).normalize();f.set(-.225,-.41,.04*m).normalize()}else{u.set(.025,-.225,.073*m).normalize();f.set(.24,-.103,-.147*m).normalize()}U.set(ux,uy,uz*m).normalize();F.set(fx,fy,fz*m).normalize();
    n.crossVectors(u,f).normalize();const g=Math.acos(u.dot(f));c.crossVectors(n,u);A.makeBasis(u,n,c);const v=n.clone();n.crossVectors(U,F).normalize();const h=Math.acos(U.dot(F));c.crossVectors(n,U);B.makeBasis(U,n,c);
    b[(pn?'cox':'bra')+s].quaternion.setFromRotationMatrix(B.multiply(A.transpose()));b[(pn?'cnl':'ant')+s].quaternion.copy(q.setFromAxisAngle(v,h-g))}
  palma(q){if(this.pal===q||!this.b.maD)return;this.pal=q;for(const s of['E','D']){const a=s===q;this.b['ma'+s].scale.setScalar(a?1:.001);this.b['mf'+s].scale.setScalar(a?.001:1)}}
  cabelo(dt,k,w,J){const b=this.b;if(!b.mec0)return;const t=this.t+this.fase*9,s=Math.sin,V=Math.min(1,this.vel/17)*k,pe=this.so==='gente'?1:0,lado=-this.incl*70,q=this._m||(this._m=[0,0,0,0,0,0,0,0]),f=Math.min(1,(dt||.016)*9);
    if(this.solta&&this.queda>=0){const g=this._g||(this._g=[new T.Vector3(),new T.Quaternion()]),G=g[0].set(0,this.abismo?1:-1,0).applyQuaternion(b.cab.getWorldQuaternion(g[1]).invert());let a=Math.atan2(G.y,G.x)/R+121.5;while(a>90)a-=360;while(a<-270)a+=360;a=a>12?12:Math.max(-125,a);const l=Math.max(-40,Math.min(40,G.z*-40)),c=[.40,.28,.20,.12],ve=(dt||.016)*1;
      for(let i=0;i<4;i++){const h=Math.min(1,ve*(11-i*1.8));q[i]+=(a*c[i]+s(t*9-i*.9)*(2+i*1.5)-q[i])*h;q[i+4]+=(l*c[i]*1.4+s(t*7-i)*3-q[i+4])*h;b['mec'+i].rotation.set(q[i+4]*R,q[i+4]*R*.35,q[i]*R)}return}
    for(let i=0;i<4;i++){const e=1-i*.10,sob=-[17,12,8,5][i]*V-J*7+(pe?[11,8,4,1][i]:[-7,-4,1,3][i]),az=sob+s(w*1-i*.95-.6)*(3+i*3)*k*e+s(t*(1.5+3.1*V)-i*.75)*(1.6+i*.7+2.4*V),ax=s(t*(1.15+2.5*V)-i*.85)*(2.4+i*1.1+(5+i*1.5)*V)+s(t*.47+i)*1.5+lado*(.10+i*.07);
      q[i]+=(az-q[i])*f;q[i+4]+=(ax-q[i+4])*f*(.9-i*.12);b['mec'+i].rotation.set(q[i+4]*R,q[i+4]*R*.35,q[i]*R)}}
  foraDasCostas(){const b=this.b;const nv=this.nivel;if(!b.mec0||nv>2||this.roupa.h||this.queda>=0)return;const C=Math.cos,S=Math.sin,A=b.cab.userData.a,MC=MECA[nv][this.roupa.cs||0],CT=COSTA[nv];
    let x=A[0],y=A[1],g=b.cab.rotation.z,ax=x,ay=y;
    for(let i=0;i<4;i++){const m=b['mec'+i],a=m.userData.a,dx=a[0]-ax,dy=a[1]-ay,c=C(g),s=S(g);x+=dx*c-dy*s;y+=dx*s+dy*c;ax=a[0];ay=a[1];let r=m.rotation.z;
      for(let n=0;n<3;n++){const h=g+r,co=C(h),se=S(h);let pior=0,bra=1;for(const[ox,oy]of MC[i]){const px=x+ox*co-oy*se,py=y+ox*se+oy*co,u=(px-.352)*-.52+(py-2.3)*-.854,v=(px-.352)*-.854+(py-2.3)*.52,k=Math.max(0,Math.min(14,u/.05)),j=Math.min(13,k|0),f=CT[j]+(CT[j+1]-CT[j])*(k-j)+(nv>1?.014:.008)-v;if(u>-.02&&f>pior){pior=f;bra=Math.hypot(ox,oy)}}if(pior<.001)break;r-=Math.min(.6,pior/bra)}
      m.rotation.z=r;g+=r}}
  sozinho(q){if((this.so||'')===(q||''))return;this.so=q||'';if(this.somb){const v=this.roupa,g=vista('chao'+(v.h?'M':'F'),this.chB,v.h?0:v.cs||0);this.somb.geometry=this.so==='cavalo'?soCavalo(g):g}for(const k in this.b){const o=this.b[k];if(o.userData.p0)o.position.copy(o.userData.p0)}const n=this.nivel;this.nivel=-1;if(n>=0)this.detalhe(n,this.proxy);for(const s of['E','D'])for(const k of['cox','cnl','pe','bra','ant'])this.b[k+s].rotation.set(0,0,0);const a=this.so==='gente';for(const s of['E','D'])this.b['est'+s]&&this.b['est'+s].scale.setScalar(a?.001:1);if(this.b.aba)this.b.aba.scale.set(a?.84:1,a?.80:1,1)}
  fazPe(){this.pe={};const bs=M.ossos.map(o=>{const b=new T.Bone();b.name=o.n;this.pe[o.n]=b;return b}),a=this.peA=new T.Object3D(),P=this.pe;a.add(P.raiz);P.raiz.add(P.tor);P.tor.add(P.cab,P.braE,P.braD);for(const s of['E','D'])P['bra'+s].add(P['ant'+s]);P.cab.add(P.mec0);for(let i=1;i<4;i++)P['mec'+(i-1)].add(P['mec'+i]);
    const sk=this.skP=new T.Skeleton(bs,bs.map(()=>new T.Matrix4()));const m=this.malha.pe=new T.SkinnedMesh(new T.BufferGeometry(),this.mat.gente);m.bindMode='detached';m.castShadow=m.receiveShadow=true;m.frustumCulled=false;this.dentro.add(m);
    if(this.somb){const o=this.sombP=new T.SkinnedMesh(m.geometry,matChao('cav'));o.bindMode='detached';o.frustumCulled=false;o.visible=false;o.renderOrder=1;this.dentro.add(o)}this.vestePe()}
  vestePe(){const v=this.roupa,h=v.h?'M':'F',o=M.pe[h+'o'],P=this.pe,sk=this.skP,A={raiz:o.raiz,tor:o.tor,cab:o.cab},q=new T.Vector3();for(const[s,m]of[['E',1],['D',-1]])for(const k of['bra','ant'])A[k+s]=[o[k][0],o[k][1]*m,o[k][2]];for(let i=0;i<4;i++)A['mec'+i]=o.mec?o.mec[i]:[.40-.02*i,0,2.28-.10*i];
    for(const k in A){const a=A[k],b=P[k];b.userData.a=new T.Vector3(a[0],a[2],-a[1])}for(const k in A){const b=P[k],p=b.parent;b.rotation.set(0,0,0);b.position.copy(b.userData.a);if(p.userData.a)b.position.sub(p.userData.a)}this.peA.updateMatrixWorld(true);sk.bones.forEach((b,i)=>{sk.boneInverses[i].copy((b.userData.a?b:P.raiz).matrixWorld).invert()});
    P.raiz.position.add(q.set(-.44,-.791,0));this.malha.pe.geometry=vista(emPeG(h),this.chV,v.h?0:v.cs||0);this.malha.pe.bind(sk,new T.Matrix4());if(this.sombP){this.sombP.geometry=this.malha.pe.geometry;this.sombP.bind(sk,new T.Matrix4())}this.emPe()}
  emPe(){const b=this.pe,t=this.t,s=Math.sin;if(!b)return;b.tor.rotation.set(s(t*.55)*.012,s(t*.37)*.045,s(t*1.5)*.011);b.cab.rotation.set(s(t*.31)*.02,(this.olha||0)+s(t*.5)*.16,s(t*.7)*.025-.01);
    b.braE.rotation.set(-.010+s(t*1.5)*.012,0,s(t*.8)*.020);b.braD.rotation.set(.010-s(t*1.5)*.012,0,s(t*.8+1.3)*.020);b.antE.rotation.z=.03+s(t*.8-.5)*.025;b.antD.rotation.z=.03+s(t*.8+.8)*.025;
    for(let i=0;i<4;i++)b['mec'+i].rotation.set(s(t*1.05-i*.8)*(.010+i*.009),0,-Math.max(0,.006+s(t*.8-i*.7)*.012)-(i?0:b.cab.rotation.z*.6));this.peA.updateMatrixWorld(true);this.cola()}
  segura(){const b=this.b,Q=this._s||(this._s=Array.from({length:5},()=>new T.Vector3()).concat(new T.Matrix4())),[A,S,D,P,E,I]=Q;
    this.arm.updateMatrixWorld(true);I.copy(b.pes.matrixWorld).invert();const pa=b.pesc1.userData.a;
    for(const s of['E','D']){const m=s==='E'?-1:1;A.set(.615-.03*this.gal-pa[0],1.955+.035*this.gal-pa[1],.088*m-pa[2]).applyMatrix4(b.pesc1.matrixWorld).applyMatrix4(I);
      S.copy(b['bra'+s].position);D.subVectors(A,S);const a=.238,c=.326,d=Math.min(a+c-.012,Math.max(.14,D.length()));D.normalize();
      P.set(-.35,-1,.62*m);P.addScaledVector(D,-P.dot(D)).normalize();const x=(a*a-c*c+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-x*x));
      E.copy(D).multiplyScalar(x).addScaledVector(P,h);const u=E,f=D.multiplyScalar(d).sub(E);this.braco(s,u.x,u.y,u.z*m,f.x,f.y,f.z*m)}}
  ombros(){const b=this.b,V=this._o||(this._o=new T.Vector3()),t=b.tor;for(const s of['E','D']){const o=b['omb'+s],r=b['bra'+s],p0=r.userData.p0,a=r.userData.a,c=t.userData.a,f=this.solta&&this.queda>=0?1:T.MathUtils.smoothstep(2*Math.acos(Math.min(1,Math.abs(r.quaternion.w))),.5,1.3);
    V.set(a[0]-c[0],a[1]-c[1],a[2]-c[2]).applyQuaternion(t.quaternion).add(t.position);r.position.lerpVectors(p0,V,f);o.position.lerpVectors(p0,V,.5+.5*f);o.quaternion.identity().slerp(r.quaternion,.5)}}
  prende(o,n,x=0,y=0,z=0){const a=this.b[n].userData.a,g=new T.Group();if(x||y||z)o.position.set(x-a[0],y-a[1],z-a[2]);g.add(o);g.matrixAutoUpdate=false;g.matrix.copy(this.b[n].matrixWorld);this.dentro.add(g);this.presos.push([g,n]);return g}
  larga(g){this.dentro.remove(g);this.presos=this.presos.filter(p=>p[0]!==g)}
  descanso(){const b=this.b,t=this.t,c=this.vc,S=(a,d,x=.45)=>T.MathUtils.smoothstep(c,a,a+x)*(1-T.MathUtils.smoothstep(c,d-x,d)),s=Math.sin;this.foiVivo=true;
    const ol=S(1,4.6,.8)+S(10.2,12.6,.7)*.8,sac=S(5,6.5,.3),pata=S(7,9.8,.35),sim=S(10.6,12.3,.3);
    const y=this.vy=ol*(this.vl||1)+s(t*15)*sac*.55;b.pesc1.rotation.y+=y*.20;b.cabeca.rotation.y+=y*.34;b.cabeca.rotation.x=s(t*15-.6)*sac*.30;
    b.pesc1.rotation.z+=(-6*sac+3*pata*s(c*5.6)-sim*s(c*6.5)*6)*R;b.cabeca.rotation.z+=(8*sac-7*pata-sim*s(c*6.5-.5)*9)*R;
    const k=s(c*5.6),u=Math.max(0,k);this.z('escE',b.escE.rotation.z/R+pata*(8+6*k));this.z('umeE',b.umeE.rotation.z/R+pata*(14+16*k));this.z('radE',b.radE.rotation.z/R+pata*(20+18*k));this.z('canE',b.canE.rotation.z/R-pata*(34+34*u));this.z('quaE',b.quaE.rotation.z/R-pata*(22+16*u));
    const ab=.5+.5*s(t*.9);for(let i=1;i<5;i++)b['cau'+i].rotation.x+=s(t*3.1-i*.55)*9*ab*R}
  pose(){const b=this.b,p=this.emp,t=this.t,z=(n,g)=>{b[n].rotation.z=b[n].rotation.z*(1-p)+g*R*p};
    if(p>.001){const A=(41+Math.sin(t*2.6)*2.5)*p,a=A*R,H=[-.46-.10*p,1.22-.12*p],q=b.raiz.userData.p0,ox=q.x+.46,oy=q.y-1.22;
      b.raiz.position.set(H[0]+ox*Math.cos(a)-oy*Math.sin(a),H[1]+ox*Math.sin(a)+oy*Math.cos(a),0);b.raiz.rotation.z=a;z('bacia',-7);z('peito',4);
      for(const s of['E','D']){const bt=Math.sin(t*7.5+(s==='E'?0:2.4));const f=s==='E'?6:-5;z('fem'+s,-A/p+24+f);z('tib'+s,-22-f*.6);z('jar'+s,20);z('qut'+s,-10);
        z('esc'+s,12);z('ume'+s,30+bt*9);z('rad'+s,44+bt*20);z('can'+s,-92+bt*16);z('qua'+s,-42-bt*14)}
      z('pesc1',-15+Math.sin(t*3.1)*3);z('pesc2',-13);z('cabeca',-20+Math.sin(t*3.1+.8)*5);
      for(let i=0;i<5;i++)z('cau'+i,[-30,-22,8,14,14][i]+Math.sin(t*5-i*.7)*6);
      b.pes.rotation.z+=-.60*a;b.pes.position.x+=.05*p;b.tor.rotation.z+=-.10*p;b.cab.rotation.z+=-.06*p}
    if(this.vp){b.pesc1.rotation.y+=this.vp*.42;b.pesc2.rotation.y=this.vp*.25;b.cabeca.rotation.y+=this.vp*.33}else b.pesc2.rotation.y=0;
    this.mao=0;const h=this.hum;if(!h)return;const T0=b.tor.rotation,C0=b.cab.rotation,jt=(n,x,y,g)=>b[n].rotation.set(x,y,g*R),vt=this.vt||0,s=Math.sin;T0.y+=vt*.45;C0.y+=vt*.5;
    if(h==='trofeu'){const u=s(t*4.2)*5;jt('braD',-.10,0,150+u);jt('antD',0,-.45,-34-u*.6);this.mao=-1;T0.z+=.05;C0.z+=.16;C0.y+=.18}
    else if(h==='acena'){const u=s(t*9);const e=this.esq?'E':'D';this.braco(e,.22,.22,.93,.16,1,.10+u*.42);this.mao=this.esq?1:-1;T0.z+=.10;C0.z+=.10}
    else if(h==='festa'){const u=s(t*5.2);jt('braD',-.25,0,128+u*10);jt('antD',0,-.3,-10+u*16);this.mao=-1;C0.z+=.10}
    else if(h==='bravo'){const u=s(t*13);jt('braD',-.35,0,62+u*5);jt('antD',0,-.2,62+u*15);this.mao=-1;T0.z-=.04+u*.015;C0.y+=s(t*6.5)*.10;C0.z-=.05}
    else if(h==='cruza'){jt('braE',.10,0,16);jt('antE',0,-1.32,22);jt('braD',-.10,0,22);jt('antD',0,1.32,26);this.mao=2;T0.z+=.10;C0.z+=.10+Math.max(0,s(t*1.3))*.06;C0.x+=.10}
    else if(h==='cabeca'){const u=s(t*2.1)*4;jt('braE',.42,0,118+u);jt('antE',0,-.75,62);jt('braD',-.42,0,118-u);jt('antD',0,.75,62);this.mao=2;T0.z-=.12;C0.z-=.20;C0.y+=s(t*4)*.16}
    else if(h==='triste'){T0.z-=.20+s(t*1.2)*.03;C0.z-=.50;C0.y-=vt*.35;C0.y+=s(t*1.9)*.22;C0.x+=.12}
    else if(h==='aponta'){jt('braD',-.12,vt*.35,66+s(t*3)*4);jt('antD',0,-.1,-34);this.mao=-1;T0.z-=.08;C0.x+=s(t*2)*.08}}
  assenta(){const V=this._w||(this._w=new T.Vector3());let m=9;for(const s of['E','D']){const o=this.b['qut'+s],a=o.userData.a;for(const x of[-.66,-.53]){V.set(x-a[0],-a[1],0).applyMatrix4(o.matrixWorld);m=Math.min(m,V.y)}}this.b.raiz.position.y-=m*Math.min(1,this.emp*3);this.arm.updateMatrixWorld(true)}
  despenca(q){const b=this.b,k=T.MathUtils.smoothstep(q,0,.3)*(1-T.MathUtils.smoothstep(q,1.72,2.02)),t=this.t,s=Math.sin;b.raiz.rotation.z-=.42*k;b.raiz.rotation.x+=s(t*3)*.12*k;
    for(const[e,f]of[['E',0],['D',1.9]]){const u=s(t*13+f)*k,w=s(t*13+f+1.4)*k;b['ume'+e].rotation.z+=.5*u;b['rad'+e].rotation.z+=.45*w;b['can'+e].rotation.z-=.5*k+.4*u;b['fem'+e].rotation.z-=.45*u;b['tib'+e].rotation.z-=.3*k-.4*w}
    b.pesc1.rotation.z+=.35*k;b.cabeca.rotation.z+=.3*k;b.pes.position.y+=.36*k;b.pes.position.x-=.08*k;b.pes.rotation.z+=.22*k;b.tor.rotation.z+=.20*k;b.cab.rotation.z+=.05*k;this.solta=k>.02;this.pesSoltos(this.solta);
    const m=(a,c)=>a+(c-a)*k,pa=s(t*9)*24,br=s(t*12)*.28,bs=s(t*12+1.3)*.28;
    this.perna('E',m(46,34+pa),m(-29,-26+pa*.7),m(.5,.34));this.perna('D',m(46,34-pa),m(-29,-26-pa*.7),m(.5,.34));
    this.braco('E',m(.1,.30+br),m(-.95,.80),m(.31,.62),m(.8,.22+br),m(-.34,.95),m(-.49,.12+bs));this.braco('D',m(.1,.30+bs),m(-.95,.80),m(.31,.62),m(.8,.22+bs),m(-.34,.95),m(-.49,.12-br))}
  cai(q){ // cavalo tropeca, personagem rola por cima e levanta montada
    const b=this.b,s=(a,c)=>T.MathUtils.smoothstep(q,a,c),tr=s(0,.18)*(1-s(.75,1.35));
    b.raiz.position.y-=.34*tr;b.raiz.rotation.z+=-.30*tr;b.raiz.rotation.x+=.16*tr;
    for(const e of['E','D']){b['rad'+e].rotation.z+=1.0*tr;b['can'+e].rotation.z-=1.75*tr;b['fem'+e].rotation.z+=.35*tr;b['jar'+e].rotation.z+=.35*tr;b['tib'+e].rotation.z-=.45*tr}
    b.pesc1.rotation.z-=.25*tr;b.cabeca.rotation.z+=.35*tr;
    const w=s(.05,.2)*(1-s(1.88,2.04)),v=quadroQ(q),p=b.pes,M=this._q||(this._q=[new T.Matrix4(),new T.Matrix4(),new T.Quaternion(),new T.Vector3(),new T.Vector3(),new T.Euler()]),[A,B,Q,P,E,U]=M;
    this.solta=w>.02;this.pesSoltos(this.solta);
    this.arm.updateMatrixWorld(true);U.set(v[5]*R,v[6]*-R,v[4]*R,'YXZ');Q.setFromEuler(U);P.set(-.10,.17,0).applyQuaternion(Q);P.set(v[1]-P.x,v[2]-P.y,v[3]-P.z);
    A.compose(P,Q,E.set(1,1,1));B.copy(p.parent.matrixWorld).invert().multiply(A).decompose(P,Q,E);p.position.lerp(P,w);p.quaternion.slerp(Q,w);
    b.tor.rotation.set(b.tor.rotation.x*(1-w),b.tor.rotation.y*(1-w),b.tor.rotation.z*(1-w)+(43-v[7])*R*w);b.cab.rotation.set(b.cab.rotation.x*(1-w),b.cab.rotation.y*(1-w),b.cab.rotation.z*(1-w)+(v[7]-43-v[8])*R*w);
    this.perna('E',v[9],v[10],v[11]);this.perna('D',v[12],v[13],v[14]);b.peE.rotation.z=v[15]*R;b.peD.rotation.z=v[16]*R;
    this.braco('E',v[17],v[18],v[19],v[20],v[21],v[22]);this.braco('D',v[23],v[24],v[25],v[26],v[27],v[28]);const voo=w;
    if(voo>.01){this.arm.updateMatrixWorld(true);const V=this._v||(this._v=new T.Vector3());let m=9;
      for(const[n,x,y,z,r]of CORPO){const a=b[n].userData.a;V.set(x-a[0],y-a[1],z-a[2]).applyMatrix4(b[n].matrixWorld);m=Math.min(m,V.y-r)}
      const ch=m<.02?1:s(.46,.57)*(1-s(1.72,1.79));p.position.y+=(.02-m)*ch}
    if(this.malha.gente)this.malha.gente.visible=this.nivel<2;
  }
  redeas(){
    const v=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3();
    for(const{m,s}of this.red){
      const loc=(n,x,y,z,o)=>{const a=this.b[n].userData.a;return o.set(x-a[0],y-a[1],z-a[2]).applyMatrix4(this.b[n].matrixWorld)};
      loc('cabeca',1.352,1.497,-.082*s,A);loc(s>0?'antE':'antD',.635,1.732,-.088*s,B);
      if(this.solta&&this.queda>=0||this.mao===2||this.so)loc('pesc1',.60,1.66,-.12*s,B);else if(this.mao===-1&&s===-1)loc('antE',.635,1.732,-.075,B); // mao direita ocupada: as duas redeas ficam na esquerda
      const p=m.geometry.attributes.position,L=.006;
      for(let i=0;i<13;i++){const u=i/12,h=Math.sin(Math.PI*u);v.lerpVectors(A,B,u);v.y-=h*.07;v.z-=s*h*.085;
        for(let j=0;j<4;j++)p.setXYZ(i*4+j,v.x,v.y+(j<2?L*1.6:-L*1.6),v.z+(j===0||j===3?L*.5:-L*.5))}
      p.needsUpdate=true;if(this.nivel===0||!m.geometry.attributes.normal)m.geometry.computeVertexNormals();
    }
  }
}
