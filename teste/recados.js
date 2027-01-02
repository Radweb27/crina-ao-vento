import{conta as P,salva}from'./perfil.js?v=270102022936';
export const BONUS=500;
const $=i=>document.getElementById(i),VALE=3*60000;
const CHEGOU=['Acabou de chegar! Vamos ver quem cruza a linha primeiro?','Entrou no Galopeia. Que tal uma corrida agora?','Está na área! Bora selar os cavalos?'],JA=['Já está com o jogo aberto. Chame para uma corrida!','Está por aqui. Que tal um desafio?'];
export const recados=({ocupado,som,foto,retrato,retratoDe,visual,estado,lista,convida,loja,aviso,muda})=>{
  const calado=()=>!!P.op.sl,tem=()=>!P.bv,fila=[];let vez=0,desde=0,mostrou=false,relogio=0,nT=0,titulo='';
  const fecha=()=>{$('bonus').hidden=true;document.documentElement.classList.remove('combonus')};
  const bonus=()=>{mostrou=true;const b=$('bonus'),n=$('bnn'),p=$('bnp'),x=$('bnx'),ja=!tem();b.classList.remove('pegou');$('bnc').textContent='';
    const fim=()=>{b.classList.add('pegou');$('bns').textContent='Já é seu!';$('bnd').textContent='Agora escolha um boné, uma jaqueta ou uma sela nova e entre na pista com a sua cara.';p.textContent='Ir para a loja';p.onclick=()=>{fecha();loja()};x.textContent='Fechar'};
    n.textContent=BONUS;$('bns').textContent='Presente de boas-vindas';$('bnd').textContent='É de graça e é todo seu: dá para estrear um visual novo já na próxima corrida.';p.textContent='Pegar meus 500 RADS';x.textContent='Agora não';x.onclick=fecha;
    p.onclick=()=>{if(!tem())return fim();P.bv=1;P.moedas+=BONUS;salva();muda();som.liga();som.vida();fim();
      if(!document.documentElement.classList.contains('calmo')){for(let i=0;i<16;i++){const m=new Image();m.src='./moeda.webp';m.alt='';m.style.cssText=`left:${(i*37+11)%96}%;animation-delay:${(i%8)*.09}s;width:${26+i%4*9}px`;$('bnc').append(m)}const t0=performance.now();let u=-1;const sobe=()=>{const k=Math.min(1,(performance.now()-t0)/900),v=Math.round(BONUS*k);if(v!==u){u=v;n.textContent=v}if(k<1&&!b.hidden)requestAnimationFrame(sobe);else n.textContent=BONUS};sobe()}};
    if(ja)fim();b.hidden=false;document.documentElement.classList.add('combonus');const c=$('bnf');retrato(()=>{const t=$('tela'),q=Math.min(1,t.width/c.width,t.height/c.height),f=foto(visual(),Math.floor(c.width*q),Math.floor(c.height*q),[33,3.5,1.75,-4.0,.02,1.40,-.12,0,1]);c.getContext('2d').drawImage(f,0,0,c.width,c.height)});p.focus({preventScroll:true})};
  $('bonus').addEventListener('keydown',e=>{if(e.key==='Escape')fecha();e.stopPropagation()});
  const some=()=>{clearTimeout(relogio);$('recado').hidden=true};
  const silencia=v=>{P.op.sl=v?1:0;salva();if(v){fila.length=0;some()}muda()};
  const chegou=(a,ja)=>{if(calado()||fila.some(f=>f.a.k===a.k))return;fila.push({a,ja,t:Date.now()});if(fila.length>5)fila.shift()};
  const mostra=({a,ja})=>{const L=ja?JA:CHEGOU,c=$('rcf');$('rcn').textContent=a.n;$('rct').textContent=L[vez++%L.length];c.hidden=!(a.p&&a.p.length);if(!c.hidden){c.getContext('2d').clearRect(0,0,170,170);retratoDe(a.p,c)}
    $('rcs').onclick=()=>{some();som.liga();convida(a)};$('rcd').onclick=some;$('rcm').onclick=()=>{silencia(true);aviso('Avisos silenciados. Para ligar de novo, abra Ajustes.')};$('recado').hidden=false;som.chegou();clearTimeout(relogio);relogio=setTimeout(some,14000)};
  const perto=a=>lista().some(x=>x.a.k===a.k&&x.e!=='fora'&&x.e!=='aqui');
  setInterval(()=>{const c=document.body.className,livre=!ocupado()&&!$('carrega')&&$('convite').hidden&&$('confirma').hidden;if(c!=='menu'&&!$('bonus').hidden)fecha();if(estado()==='corre')some();
    desde=c==='menu'&&livre?desde+1:0;if(!mostrou&&tem()&&P.nome&&P.aceite&&desde>2&&!document.documentElement.classList.contains('estreia'))bonus();
    for(let i=fila.length;i--;)if(!perto(fila[i].a)||!document.hidden&&Date.now()-fila[i].t>VALE)fila.splice(i,1);
    const q=document.hidden?fila.length:0;if(q!==nT){if(!nT)titulo=document.title;document.title=q?`(${q}) ${titulo}`:titulo;nT=q}
    if(fila.length&&livre&&!document.hidden&&$('bonus').hidden&&$('recado').hidden&&estado()!=='corre'&&!document.documentElement.classList.contains('estreia'))mostra(fila.shift())},500);
  return{bonus,tem,chegou,calado,silencia,convida,online:()=>lista().filter(x=>x.e==='livre'||x.e==='sala')}};
