export const ITENS=[['inicio','casa','Início'],['mmap','bandeiras','Jogar','mapa'],['mcav','cabecai','Cavalos','cavalo'],['mpes','capacete','Cavaleiro','pessoa'],['amigos','gente','Amigos','sala'],['mrk','taca','Ranking','ranking'],['mloj','toldo','Loja','loja'],['mmis','alvo','Missões','missoes']];
export const topo=({P,icone,cria,aviso,confirma,inicio,sair,ranking})=>{
  const $=i=>document.getElementById(i),N=$('nav'),L=N.querySelector('nav'),D=document;
  const ir=id=>{const vai=()=>id==='inicio'?inicio():id==='mrk'?ranking():$(id).click();
    if(D.body.className==='sala'){if(id==='amigos')return;return confirma('Sair da sala?','Você sai da sala e os outros continuam nela.','Sair',()=>{sair();if(id!=='inicio')vai()},true)}vai()};
  for(const[id,ic,n,tela]of ITENS){const b=cria('button');b.type='button';b.dataset.t=tela||'menu';b.append(icone(ic),cria('span','',n));b.onclick=()=>ir(id);L.append(b)}
  $('nlogo').onclick=()=>ir('inicio');$('nvida').onclick=()=>D.body.className!=='sala'&&$('mvida').click();$('nmoeda').onclick=()=>D.body.className!=='sala'&&$('mmoeda').click();$('najus').onclick=()=>D.body.className==='sala'?aviso('Saia da sala para abrir os ajustes.'):$('majus').click();
  const pinta=()=>{const c=D.body.className;for(const b of L.children){const s=b.dataset.t===c;b.classList.toggle('sim',s);if(s)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}$('nvid').textContent=P.vidas;$('nmoe').textContent=P.moedas};
  new MutationObserver(pinta).observe(D.body,{attributes:true,attributeFilter:['class']});setInterval(()=>{if(D.body.className!=='jogo'&&!D.hidden)pinta()},800);pinta();return{pinta}};
