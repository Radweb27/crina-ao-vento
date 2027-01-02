import * as T from './three.module.js?v=270101233410';
import{poeRoupas}from'./roupas.js?v=270101233410';
import{poeArreios}from'./arreios.js?v=270101233410';
const B='bone',C='capacete',V='vaqueiro';
export const PECAS=[
 {g:B,a:'#b3151c',b:'#f0e2c4',d:1},{g:B,a:'#efe0c0',b:'#b3151c',o:'#b3151c',d:1},{g:B,a:'#2a2320',d:3},{g:B,a:'#1c5a2c',b:'#efe0c0',d:2},{g:B,a:'#1f3f9c',b:'#efe6d0',d:4},{g:B,a:'#c67a2c'},{g:B,a:'#d8505f',c:'#33261f',o:'#33261f'},{g:B,a:'#58289a',b:'#b9b6bd',d:1},
 {g:C,a:'#efe0c0',b:'#b3201f',d:5},{g:C,a:'#a82424',b:'#efdcb8',d:6},{g:C,a:'#1b2f63',b:'#e0a136',d:5},{g:C,a:'#26262a',b:'#b4b4b8',d:5},{g:C,a:'#1d4a36',b:'#efe0c0',d:5},{g:C,a:'#dd6277',b:'#f6f0ea',d:6},{g:C,a:'#57309a',b:'#26242a',d:5},{g:C,a:'#c98022',b:'#e0a040',c2:'#f0e0bc',d:7},
 {g:V,a:'#b57a38',b:'#4a2a16',d:8},{g:'reto',a:'#3f2417',b:'#a9652c'},{g:V,a:'#1d1c1e',b:'#0c0b0c',d:8},{g:'palha',a:'#dcb878',b:'#5a3418'},{g:V,a:'#7a2f1c',b:'#4a2412',d:8},{g:V,a:'#ecdcb6',b:'#b3201f',d:8},{g:V,a:'#1e4a2c',b:'#c98a3a',d:8},{g:V,a:'#3f2670',b:'#b4b2bb',d:8},
 {g:'faixa',a:'#efe0c0',b:'#b3201f',d:13},{g:'faixa',a:'#4f2a19',b:'#efe0c0',d:14},
 {g:'protecao',a:'#efe0c0',b:'#b3201f',c:'#dcd2c6',v:.30},{g:'protecao',a:'#5a3220',b:'#efe0c0',c:'#d9781c',c2:'#b3201f',d:12,v:.66},{g:'sol',a:'#efe0c0',b:'#b3201f',c:'#2a1c16',d:10,v:.94},{g:'aviador',a:'#4f2a19',b:'#efe0c0',c:'#39421f',d:11,v:.92},
 {g:'lenco',a:'#b3201f',b:'#efe0c0',d:15},{g:'lenco',a:'#ead9b4',b:'#4f2a19',d:16}];
export const BASE={bone:1,capacete:0,reto:2,palha:2,vaqueiro:2,faixa:1};
const H=[.5,2.33,0];let G=null,vez=null,fim=false,quente=null;
export const esquenta=f=>{quente=f};
export const pecasProntas=()=>fim,temPecas=()=>fim&&!!G;
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
export const buscaPecas=()=>vez||(vez=Promise.all(['./pecas.json','./roupas.json','./arreios.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([j,j2,j3])=>{poeRoupas(j2);poeArreios(j3);const o={};for(const k in j){const q=j[k],g=new T.BufferGeometry(),p=dec(q.p,Int16Array),f=new Float32Array(p.length);for(let i=0;i<p.length;i++)f[i]=p[i]*1e-4;
  g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(dec(q.q,Int8Array),3,true));g.setAttribute('ao',new T.BufferAttribute(dec(q.a,Uint8Array),1,true));g.setAttribute('pa',new T.BufferAttribute(dec(q.c,Uint8Array),1));g.setIndex(new T.BufferAttribute(dec(q.i,Uint16Array),1));g.computeBoundingSphere();o[k]=g}G=o;return quente&&Promise.race([quente(),new Promise(f=>setTimeout(f,8000))])}).catch(()=>{}).then(()=>{fim=true}));
const mat=(u,R,vidro)=>{const m=new T.MeshStandardMaterial({roughness:.8,side:T.DoubleSide,transparent:!!vidro});m.forceSinglePass=true;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao,pa;varying vec3 vL;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vQ=vec2(ao,pa);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;varying vec2 vQ;uniform vec3 uPa,uPb,uPc,uPo,uPd,uCab;uniform float uD,uBr2,uVi;float brP,meP;'+R)
  .replace('#include <color_fragment>',`vec3 q=vL/1.2,c=uPa;float p=floor(vQ.y+.5),r=length(vec2(q.x+.016,q.z)),an=atan(abs(q.z),q.x+.016);brP=uBr2;meP=0.;
   if(p<.5){
    if(uD>.5&&uD<1.5){if(abs(q.z)<.030&&q.x>-.016)c=uPb;}
    else if(uD>1.5&&uD<2.5){if(an<.86)c=uPb;}
    else if(uD>3.5&&uD<4.5){if(min(abs(an-.5236),abs(an-2.618))*r<.0042)c=uPb;}
    else if(uD>4.5&&uD<7.5){float f=q.y-.06*q.x;if((uD<5.5||uD>6.5)&&abs(q.z)<.026)c=uPb;if(uD>5.5&&f>.052&&f<.082)c=uD>6.5?uPd:uPb;}
    else if(uD>7.5){if(vL.y>.0665&&vL.y<.0925&&length((vL.xz+vec2(.014,0.))*vec2(1.,1.2))<.145)c=uPb;}
    c*=.92+.16*n3(vL*vec3(420.));}
   else if(p<1.5)c=uPc*(.92+.16*n3(vL*vec3(420.)));
   else if(p<2.5)c=uPo;
   else if(p<3.5){if(uD<2.5||uD>3.5)discard;c=vec3(.80,.47,.10);brP=.28;meP=.75;}
   else if(p<4.5){c=vec3(.105,.042,.018)*(.75+.5*n3(vL*vec3(160.)));brP=.62;}
   else if(p<5.5){c=vec3(.016,.012,.010);brP=.95;}
   else if(p<6.5){c=vec3(.80,.47,.10);brP=.28;meP=.75;}
   else if(p<7.5){if(uD>9.5&&uD<10.5&&vL.x<.100)c=uPb;if(uD>10.5&&uD<11.5&&(abs(vL.x-.030)<.0055||abs(vL.x-.050)<.0055))c=uPb;brP=.34;}
   else if(p<8.5){if(!gl_FrontFacing)discard;c=uPc;diffuseColor.a=uVi;brP=.07;}
   else if(p<9.5){c=uPb;if(uD>11.5&&uD<12.5&&abs(vL.y+.05*vL.x-.0022)<.0056)c=uPd;c*=.92+.16*n3(vL*vec3(520.));}
   else if(p<10.5){float f=abs(vL.y-.05*vL.x-.036);if(uD<13.5?f<.0112:abs(f-.0085)<.0034)c=uPb;c*=.90+.20*n3(vL*vec3(520.));}
   else if(p>11.5){float g=atan(vL.z+.022,vL.y-.005)+sin(vL.x*38.)*.05,f=n3(vec3(vL.x*14.,g*34.,3.))*.55+n3(vec3(vL.x*30.,g*95.,7.))*.45;c=uCab*(.35+1.5*f)*vQ.x;brP=.55;}
   else{float e=vQ.x*.064;if(uD<15.5?(e>.0075&&e<.0195):(abs(e-.0115)<.0028||abs(e-.0205)<.0028))c=uPb;c*=.90+.18*n3(vL*vec3(480.));brP=.9;}
   diffuseColor.rgb=c*(p>10.5?1.:mix(.35,1.,smoothstep(.1,.95,vQ.x)));`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=brP;').replace('#include <metalnessmap_fragment>','float metalnessFactor=meP;')};m.customProgramCacheKey=()=>'peca';return m};
export class Peca{constructor(ruido,vidro){const u=this.u={uVi:{value:1},uD:{value:0},uBr2:{value:.8}};for(const k of['uPa','uPb','uPc','uPo','uPd','uCab'])u[k]={value:new T.Color()};this.m=new T.Mesh(new T.BufferGeometry(),mat(u,ruido,vidro));this.m.matrixAutoUpdate=false;this.m.castShadow=!vidro;this.m.receiveShadow=true;this.m.frustumCulled=false;this.x=new T.Matrix4()}
  veste(n,leve,corpo=''){const q=PECAS[n-1];if(!q||!G)return false;const u=this.u,S=(k,v)=>u[k].value.set(v);S('uPa',q.a);S('uPb',q.b||q.a);S('uPc',q.c||(q.g==='reto'||q.g==='palha'?q.b:q.a));S('uPo',q.o||q.a);S('uPd',q.c2||q.a);u.uD.value=q.d||0;u.uVi.value=q.v||1;u.uBr2.value=q.g==='capacete'?.36:.84;this.n=n;this.nivel(leve,corpo);return true}
  nivel(leve,corpo=''){const q=PECAS[this.n-1];if(q&&G)this.m.geometry=G[(leve?'m_':'')+q.g+(q.g==='lenco'?'_'+corpo:q.g==='faixa'?'_'+corpo[1]:'')]}
  segue(osso,a){this.m.matrix.copy(osso.matrixWorld).multiply(this.x.makeTranslation(H[0]-a[0],H[1]-a[1],H[2]-a[2]));this.m.matrixWorldNeedsUpdate=true}}
