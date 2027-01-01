export const resultado=({$,som,calmo})=>{
  const H=$('res'),ol=$('rl');let vez=0,on=false,depois=null,fimJa=null,deOnde=null;const cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,passoY=()=>{const a=ol.children[0],b=ol.children[1];return a&&b?b.offsetTop-a.offsetTop:30};
  const rola=(de,ate,ms,v)=>{const t0=performance.now(),f=t=>{if(v!==vez)return;const u=Math.min(1,(t-t0)/ms);ol.scrollTop=de+(ate-de)*ease(u);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  const alvoDe=(i,s)=>Math.max(0,Math.min(ol.scrollHeight-ol.clientHeight,i*s-(ol.clientHeight-s)/2));
  const momentos=(h,FIM)=>{const l=h.filter(q=>q.m<=Math.min(340,FIM*.32));if(!l.length)return[];const r=[];for(const q of[l[0],l[l.length>>1],l[l.length-1]])if(!r.length||q.o.some((x,i)=>x!==r[r.length-1].o[i]))r.push(q);return r};
  const seta=(li,d)=>{const q=li.querySelector('small');let s=q.querySelector('s');if(!d){if(s)s.remove();return}if(!s){s=cria('s');q.append(s)}s.className=d>0?'sobe':'desce';s.textContent=(d>0?'▲':'▼')+Math.abs(d);s.setAttribute('aria-label',(d>0?'Ganhou ':'Perdeu ')+Math.abs(d)+(Math.abs(d)>1?' posições':' posição'))};
  const fecha=()=>{vez++;on=false;[...ol.children].forEach((li,i)=>{li.firstChild.textContent=i+1;if(deOnde)seta(li,deOnde[i]-i)});H.classList.remove('show','pontos');for(const li of ol.children){li.style.transition=li.style.transform='';li.classList.remove('pousa','luz','anda')}const f=fimJa;fimJa=null;if(f)f();if(depois){const d=depois;depois=null;d()}};
  const mostra=(l,hist,FIM,acaba)=>{const M=momentos(hist,FIM);if(!M.length||calmo()||document.hidden)return false;const v=++vez,lis=[...ol.children],s=passoY(),eu=l.findIndex(h=>h.eu),ini=M[0].o;on=true;fimJa=acaba;H.classList.add('show');H.classList.remove('pontos');
    const rap=$('rap'),pausa=ms=>new Promise(r=>setTimeout(()=>v===vez&&r(),ms)),num=(li,i)=>li.firstChild.textContent=i+1,pos=l.map((h,i)=>ini.indexOf(h));deOnde=[...pos];
    const diz=m=>{rap.textContent=m>12?`A ${Math.round(m/10)*10} metros da chegada`:'Em cima da linha'};
    lis.forEach((li,i)=>{li.style.transition='none';li.style.transform=`translate3d(0,${(pos[i]-i)*s}px,0)`;num(li,pos[i]);seta(li,0)});diz(M[0].m);ol.scrollTop=alvoDe(pos[eu],s);void ol.offsetWidth;
    const move=(nova,ms,cada)=>{let mexe=false;lis.forEach((li,i)=>{const a=pos[i],b=nova[i];if(a===b)return;mexe=true;const at=cada?Math.abs(b-7)*12:0;li.classList.add('anda');li.style.transition=`transform ${ms}ms cubic-bezier(.62,.02,.2,1) ${at}ms`;li.style.transform=b===i?'translate3d(0,0,0)':`translate3d(0,${(b-i)*s}px,0)`;setTimeout(()=>{if(v===vez){num(li,b);seta(li,ini.indexOf(l[i])-b)}},at+ms*.5)});rola(ol.scrollTop,alvoDe(nova[eu],s),ms,v);if(mexe)som.sopro(Math.sign(pos[eu]-nova[eu])||1);nova.forEach((b,i)=>pos[i]=b);return mexe};
    (async()=>{await pausa(620);for(const q of M.slice(1)){diz(q.m);if(move(l.map(h=>q.o.indexOf(h)),560))await pausa(660);for(const li of lis)li.classList.remove('anda')}
      rap.textContent='Chegada!';if(move(l.map((h,i)=>i),680,true))await pausa(640);
      for(let i=lis.length-1;i>=0;i--){lis[i].classList.remove('anda');lis[i].classList.add('pousa');if(i<9||i%2)som.baque(i===eu?1:i<3?.7:.28);await pausa(i<3?95:i===eu?120:34)}
      H.classList.add('pontos');const pt=lis.map(li=>li.lastChild),val=pt.map(u=>/^\+\d+$/.test(u.textContent)?+u.textContent.slice(1):0);if(val[eu])rola(ol.scrollTop,alvoDe(eu,s),240,v);
      for(let k=1;k<=10;k++){pt.forEach((u,i)=>{if(val[i])u.textContent='+'+Math.round(val[i]*k/10)});if(k%2)som.conta1(k);await pausa(44)}
      if(eu>2)rola(ol.scrollTop,0,420,v);for(const i of[2,1,0]){await pausa(i===2&&eu>2?360:210);lis[i].classList.add('luz');som.medalha(2-i)}
      await pausa(520);if(eu>2)rola(ol.scrollTop,alvoDe(eu,s),420,v);await pausa(eu>2?430:60);fecha()})();return true};
  const pula=()=>{if(!on)return;for(const li of ol.children){const u=li.lastChild;if(u.dataset.v)u.textContent=u.dataset.v}fecha()};
  H.addEventListener('pointerdown',e=>{if(on){e.preventDefault();e.stopPropagation();pula()}},true);addEventListener('keydown',e=>{if(on&&/^(Enter|Escape| )$/.test(e.key)){e.preventDefault();e.stopPropagation();pula()}},true);
  return{mostra,pula,get on(){return on},espera:f=>{depois=f},seta}};
