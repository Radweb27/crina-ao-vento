import*as T from'./three.module.js?v=270102013121';import{apresentador}from'./apresentador.js?v=270102013121';import{equipe}from'./equipe.js?v=270102013121';
export const LEG={'Bem-vindo!':'Bem-vindo ao Galopeia!',quinze:'Quinze cavaleiros. Um campeão.',desempenho:'Isso é que é desempenho!',campeao:'Senhoras e senhores, temos um campeão!',beleza:'Olha só que beleza!','Vamos competir!':'Vamos competir!'};
export const cabine=({$,som,r,leve,uZ,fundo,calmo})=>{
  const zc=new T.Vector3(),pinta=()=>{zc.copy(uZ.value);uZ.value.set(0,0,0);r.render(S,k);uZ.value.copy(zc)};
  let A=null,pede=null,falhou=false,fila=null,tt=0,EQ=null,EP=null,EB=null,RT=null,tela=null,nR=0,nT=0,R=null;const S=new T.Scene(),k=new T.PerspectiveCamera(28,1,.05,40),C=document.documentElement;
  {const a=new T.DirectionalLight('#ffe0b4',3.1);a.position.set(2,3.4,3.2);const b=new T.DirectionalLight('#ff9650',2.6);b.position.set(-3,2.4,-2.6);const c=new T.DirectionalLight('#cfe0ff',.8);c.position.set(-3,1.5,3);S.add(a,b,c,new T.HemisphereLight('#ffe8cc','#5a3826',1.25))}
  const ambiente=()=>{const e=new T.Scene(),g=new T.Mesh(new T.SphereGeometry(5,16,8),new T.MeshBasicMaterial({side:T.BackSide,color:'#a8805e'})),q=new T.Mesh(new T.PlaneGeometry(4,2),new T.MeshBasicMaterial({color:'#fff'}));q.material.color.multiplyScalar(4);q.position.set(2,3,3);q.lookAt(0,0,0);e.add(g,q);const p=new T.PMREMGenerator(r);S.environment=p.fromScene(e,.04).texture;S.environmentIntensity=.55;p.dispose();g.geometry.dispose();q.geometry.dispose()};
  const carrega=()=>pede||(pede=apresentador({boca:som.boca}).then(a=>{A=a;S.add(a.g);ambiente();$('locm').hidden=false;R=null;equipe().then(f=>{EQ=f;EB=f([['cam',-1.25,-.9,.35],['foto',1.35,-1.2,-.45]],{calmo});EB.g.visible=false;S.add(EB.g);if(EP)EP()}).catch(e=>console.warn(e.message));return a}).catch(e=>{falhou=true;console.warn(e.message);return null}));
  const mira=a=>{k.aspect=a;k.updateProjectionMatrix()};
  const ret=()=>{const e=$('locm');if(e.hidden)return null;if(!R||++nR%20===0||R.W!==innerWidth||R.H!==innerHeight){const b=e.getBoundingClientRect();R={x:b.left,y:b.top,w:b.width,h:b.height,W:innerWidth,H:innerHeight}}return R.w>30?R:null};
  const fim=()=>{if(!fila)return;const f=fila;fila=null;clearTimeout(f.h);$('loc').hidden=true;C.classList.remove('locutor');A&&A.humor('calmo');f.fim&&f.fim()};
  const conta=(f,o={})=>{if(fila)fim();if(!A){if(!falhou)carrega();return false}const e=$('loc');fila={fim:o.fim,f};tt=0;$('loct').textContent=LEG[f]||f;e.hidden=false;e.className='';void e.offsetWidth;e.className='vai';C.classList.add('locutor');A.humor(o.humor||'festa');A.gesto(o.gesto||'abre',1.5);
    const ok=som.fala(f,8);fila.h=setTimeout(fim,o.ms||(ok?3900:3000));return true};
  const faz=(a,b)=>{A.anima(a);};
  $('loc').onclick=e=>{if(e.target.closest('#locs')){if(fila){som.fala(fila.f,9);A&&A.gesto('aponta',1.2);clearTimeout(fila.h);fila.h=setTimeout(fim,3800)}return}fim()};
  addEventListener('keydown',e=>{if(fila&&/^(Enter|Escape| )$/.test(e.key)){e.preventDefault();e.stopPropagation();fim()}},true);
  const FR=['Bem-vindo!','desempenho','quinze','bela','Vamos competir!'];let nf=0;
  $('locm').onclick=()=>{if(!A)return;som.liga();const f=FR[nf++%FR.length];if(som.fala(f,6))A.gesto(['aponta','abre','aba'][nf%3],1.2);else A.gesto('aba',1.2)};
  return{carrega,conta,fim,LEG,S,camera:k,get cheia(){return !!fila&&!!A},get pronto(){return !!A},gesto:(g,d)=>A&&A.gesto(g,d),humor:h=>A&&A.humor(h),
    desenha(dt,menu){if(!A)return false;
      if(fila){tt+=dt;faz(dt);if(EB){EB.g.visible=true;EB.anima(dt)}const a=innerWidth/innerHeight,z=T.MathUtils.smoothstep(tt,0,3.2);S.background=fundo();S.backgroundIntensity=.72;k.fov=a>1.2?27:40;k.position.set(.26-.12*z,2.10,3.02-.34*z);k.lookAt(a>1.2?.06:0,1.985,.45);mira(a);pinta();if(EB)EB.g.visible=false;return true}
      return false},
    janela(dt){const q=A&&!fila&&ret();if(!q)return;faz(dt);S.background=fundo();S.backgroundIntensity=.60;k.fov=22.5;k.position.set(.14,2.17,2.42);k.lookAt(0,2.115,.45);mira(q.w/q.h);const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setViewport(q.x,innerHeight-q.y-q.h,q.w,q.h);r.setScissor(q.x,innerHeight-q.y-q.h,q.w,q.h);r.setScissorTest(true);pinta();r.setScissorTest(false);r.setViewport(0,0,innerWidth,innerHeight);r.shadowMap.autoUpdate=sh},
    telao(onde){tela=onde;if(!A){carrega();return}},
    roda(onde,L){let q=null;const f=()=>{if(q||!EQ)return;q=EQ(L,{calmo,som:()=>som.foto&&som.foto()});onde.add(q.g)};EP=f;f();return{anima(dt,todos){if(q&&onde.visible){q.F[0].h.visible=todos;q.F[2].h.visible=q.F[3].h.visible=!todos;q.anima(dt)}}}},
    filma(dt){if(!A||!tela||!tela.visible)return;nT+=dt;if(nT<(leve?.085:.04))return;const d=nT;nT=0;if(!RT){RT=new T.WebGLRenderTarget(leve?256:448,leve?144:252,{type:T.HalfFloatType,samples:leve?0:2});tela.material.map=RT.texture;tela.material.color.set('#fff');tela.material.needsUpdate=true}
      faz(d);S.background=fundo();S.backgroundIntensity=.72;k.fov=21;k.position.set(.18,2.18,2.55);k.lookAt(.02,2.13,.45);mira(16/9);r.setRenderTarget(RT);pinta();r.setRenderTarget(null)}}};
