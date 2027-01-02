import * as T from './three.module.js?v=270102022936';
export const TOQUE=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<900;
const fraca=()=>{try{const g=document.createElement('canvas').getContext('webgl',{powerPreference:'high-performance'}),e=g.getExtension('WEBGL_debug_renderer_info'),n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';g.getExtension('WEBGL_lose_context')?.loseContext();return/Intel.*\b(U?HD) Graphics|SwiftShader|Basic Render/i.test(n)}catch(e){return false}};
let graf='';try{graf=localStorage.getItem('teste-graf')||''}catch(e){}
export const LEVE=graf==='1'||graf!=='2'&&TOQUE||/[?&]leve/.test(location.search)||graf!=='2'&&!/[?&]pesado/.test(location.search)&&fraca();
export const NC=6,uK={value:Array.from({length:NC},()=>new T.Vector3(1e6,1e6,0))},uZ={value:new T.Vector3()};
export const GL=`uniform vec3 uK[${NC}];uniform vec3 uZ;float curva(float z){float s=-z,c=0.;for(int i=0;i<${NC};i++){float a=max(0.,s-uK[i].x),b=max(0.,s-uK[i].y);c+=uK[i].z*.5*(a*a-b*b);}return c-uZ.y-uZ.z*(s-uZ.x);}`;
const soma=(s,f)=>uK.value.reduce((t,k)=>t+f(Math.max(0,s-k.x),Math.max(0,s-k.y),k.z),0);
export const lado=s=>soma(s,(a,b,k)=>k*.5*(a*a-b*b)),rumo=s=>soma(s,(a,b,k)=>k*(a-b)),aperto=s=>soma(s,(a,b,k)=>k*((a>0)-(b>0)));
export const olha=s=>uZ.value.set(s,lado(s),rumo(s));
export const desvio=s=>lado(s)-uZ.value.y-uZ.value.z*(s-uZ.value.x),giro=s=>rumo(s)-uZ.value.z;
export function traca(ale,fim,fase){const l=[];let s=135+ale()*30,q=ale()<.5?-1:1,rum=0;
  while(l.length<NC&&s<fim-260){let r=Math.max(85,158-fase*5-ale()*52),c=Math.min(r*.95,70+ale()*90);c=Math.min(c,fim-195-s);if(rum*q>.35)q=-q;l.push(new T.Vector3(s,s+c,q/r));rum+=q*c/r;s+=c+30+ale()*60;q=ale()<.75?-q:q}
  for(let i=0;i<NC;i++)uK.value[i].copy(l[i]||new T.Vector3(1e6,1e6,0))}
export const reta=()=>uK.value.forEach(k=>k.set(1e6,1e6,0));
const C=T.ShaderChunk;
C.clipping_planes_pars_vertex=GL+'\n'+C.clipping_planes_pars_vertex;
const troca=(k,a,b)=>{if(!C[k].includes(a))throw Error('dobra '+k);C[k]=C[k].replace(a,b)};
troca('project_vertex','mvPosition = modelViewMatrix * mvPosition;','mvPosition = modelMatrix * mvPosition; \n#ifndef RETO\nmvPosition.x+=curva(mvPosition.z);\n#endif\nmvPosition = viewMatrix * mvPosition;');
troca('worldpos_vertex','worldPosition = modelMatrix * worldPosition;','worldPosition = modelMatrix * worldPosition; worldPosition.x+=curva(worldPosition.z);');
Object.defineProperty(T.Material.prototype,'onBeforeCompile',{configurable:true,set(f){this._obc=f},get(){const f=this._obc;return(s,r)=>{s.uniforms.uK=uK;s.uniforms.uZ=uZ;if(f)f.call(this,s,r)}}});
T.Material.prototype.customProgramCacheKey=function(){return this._obc?this._obc.toString():''};
if(!TOQUE){const poe=T.BufferGeometry.prototype.setAttribute;T.BufferGeometry.prototype.setAttribute=function(n,a){if(a&&a.isBufferAttribute&&!a.isInstancedBufferAttribute&&!a.normalized&&!(a.array instanceof Float32Array))a=new T.BufferAttribute(Float32Array.from(a.array),a.itemSize);return poe.call(this,n,a)}}
