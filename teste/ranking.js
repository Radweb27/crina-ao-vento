import{conta as P,salva,FASES,PONTOS}from'./perfil.js?v=270102002614';
import{ligado,logado,ranking,sobe,cidades,UFS}from'./servidor.js?v=270102002614';
const REG={Norte:'AC AM AP PA RO RR TO',Nordeste:'AL BA CE MA PB PE PI RN SE','Centro-Oeste':'DF GO MS MT',Sudeste:'ES MG RJ SP',Sul:'PR RS SC'},regiao=u=>Object.keys(REG).find(r=>REG[r].includes(u))||'';
const TRINTA=30*864e5;
export const esperaCidade=(quando,agora=Date.now())=>quando?Math.max(0,Math.min(30,Math.ceil((quando+TRINTA-agora)/864e5))):0;
export const doPeriodo=(hist,per,agora=new Date())=>{const d=new Date(agora.getFullYear(),agora.getMonth(),per==='mes'?1:agora.getDate()-(agora.getDay()+6)%7).getTime(),m={};let v=0;for(const h of hist)if(h.d>=d&&h.l&&!h.p){if(h.l===1)v++;m[h.f]=Math.max(m[h.f]||0,PONTOS[h.l-1]||0)}return{v,p:Object.values(m).reduce((a,b)=>a+b,0)}};
export const telaRank=({icone,vai,foto,corre,limpa,confirma})=>{
  const $=i=>document.getElementById(i),cria=(e,c,t)=>{const n=document.createElement(e);if(c)n.className=c;if(t!==undefined)n.textContent=t;return n},nome=t=>{const n=cria('b','',t);n.setAttribute('translate','no');return n};
  const ESC=[['mundo','mapa','Mundo'],['pais','bandeiras','Brasil'],['regiao','jornada','Região'],['uf','alvo','Estado'],['cidade','toldo','Cidade'],['amigos','gente','Amigos'],['fase','ferradura','Por fase']],PER=[['sem','Semanal'],['mes','Mensal'],['geral','Geral']];
  let esc='cidade',per='geral',vez=0;
  const meus=()=>per==='geral'?{v:P.vit,p:Object.values(P.pts).reduce((a,b)=>a+b,0)}:doPeriodo(P.hist,per);
  const podio=l=>{const c=$('rkpd');c.textContent='';for(const i of[1,0,2]){const h=l[i],e=cria('div','pd'+(i+1)+(h?'':' livre')),m=cria('i');m.append(icone(h?'cabecai':'coroa'));e.append(m,cria('em','',i+1+'º'),h?nome(h.n):cria('b','','Lugar livre'),cria('span','',h?h.p+' pts':'–'));c.append(e)}};
  const tabela=l=>{const c=$('rkl');c.textContent='';for(let i=3;i<10;i++){const h=l[i],e=cria('li',h?h.eu?'eu':'':'livre');e.append(cria('b','',i+1+'º'),h?nome(h.n):cria('span','','Lugar livre'),cria('em','',h?h.p+' pts':'–'));c.append(e)}};
  const porFase=()=>{const c=$('rkl');c.textContent='';FASES.forEach((f,i)=>{const n=i+1,q=P.melhor[n];if(!q)return;const e=cria('li');e.append(cria('b','',q+'º'),cria('span','',f),cria('em','',(P.pts[n]||0)+' pts'));c.append(e)});if(!c.children.length)c.append(cria('li','vazio','Passe da fase 1 para aparecer aqui.'))};
  const pinta=async()=>{const eu=++vez,T=$('ranking'),loc=$('rklo'),m=$('rkm'),temC=!!P.cidade;
    for(const b of $('rke').children){const s=b.dataset.e===esc;b.classList.toggle('sim',s);b.setAttribute('aria-pressed',s)}for(const b of $('rkpe').children){const s=b.dataset.p===per;b.classList.toggle('sim',s);b.setAttribute('aria-pressed',s)}
    T.classList.toggle('pf',esc==='fase');$('rkpe').hidden=esc==='fase';$('rkt').textContent=esc==='fase'?'Seu melhor em cada fase':{mundo:'Ranking mundial',pais:'Ranking do Brasil',regiao:'Ranking por região',uf:'Ranking por estado',cidade:'Ranking por cidade',amigos:'Ranking entre amigos'}[esc];
    loc.textContent=esc==='cidade'&&temC?P.cidade+' - '+P.uf:esc==='uf'&&P.uf?P.uf:'';if(!loc.textContent&&esc==='regiao'&&P.uf)loc.textContent=regiao(P.uf);loc.hidden=!loc.textContent;
    $('rkc').textContent=temC?'Trocar':'Escolher cidade';$('rkx').hidden=!temC;$('fcid').hidden=true;
    const a=meus();$('rkv').textContent=a.v;$('rkp').textContent=a.p;$('rkf').textContent=P.fase;const ft=$('rkfo');ft.textContent='';foto(ft);$('rkn').textContent=P.nome||'Jogador';
    for(const[i,t]of[['rkd1',temC?P.cidade+' - '+P.uf:'Sua cidade'],['rkt1',temC?P.cidade:'sua cidade'],['rkt2',P.uf||'seu estado']]){const e=$(i);e.textContent=t;e.setAttribute('translate',/^(Sua|Seu) /i.test(t)?'yes':'no')}
    if(esc==='fase'){m.textContent='Cada fase vale pelo seu melhor lugar: 1º 10, 2º 7, 3º 5, 4º 3 e 5º 2 pontos.';return porFase()}
    podio([]);tabela([]);
    if(!ligado()){m.textContent=!temC&&['cidade','uf','regiao'].includes(esc)?'Escolha sua cidade. É opcional, e ninguém vê onde você está.':'O ranking com outras pessoas ainda não abriu. Seus pontos ficam guardados neste aparelho.';return}
    if(esc!=='cidade'||per!=='geral'||!temC){m.textContent='Esta lista ainda não abriu.';return}
    m.textContent='Buscando os melhores…';try{const l=(await ranking(P.cidade,P.uf)).map(h=>({n:limpa(h.apelido),p:h.pontos|0,eu:!!h.eu}));if(eu!==vez)return;m.textContent=l.length?logado()?'':'Entre com Google na sua conta para aparecer nesta lista.':'Ninguém pontuou ainda. Seja o primeiro!';podio(l);tabela(l)}catch(e){if(eu===vez)m.textContent='Não deu para buscar agora. Tente de novo daqui a pouco.'}};
  for(const[k,ic,n]of ESC){const b=cria('button');b.dataset.e=k;b.append(icone(ic),cria('span','',n));b.onclick=()=>{esc=k;pinta()};$('rke').append(b)}
  for(const[k,n]of PER){const b=cria('button','lg',n);b.dataset.p=k;b.onclick=()=>{per=k;pinta()};$('rkpe').append(b)}
  UFS.forEach(u=>$('rkuf').append(new Option(u,u)));
  const lista=async()=>{const l=$('rkcid'),uf=$('rkuf').value;l.disabled=true;l.textContent='';l.append(new Option('Buscando…',''));try{const c=await cidades(uf);if($('rkuf').value!==uf)return;l.textContent='';c.forEach(n=>l.append(new Option(n,n)));if(P.cidade&&c.includes(P.cidade))l.value=P.cidade;l.disabled=false}catch(e){l.textContent='';l.append(new Option('Sem internet',''))}};
  $('rkc').onclick=()=>{const d=P.cidade||P.cidq?esperaCidade(P.cidq):0;if(d){$('rkm').textContent=`Você pode trocar de cidade daqui a ${d} dias.`;return}const f=$('fcid');f.hidden=!f.hidden;if(!f.hidden){$('rkuf').value=P.uf||'BA';lista()}};
  $('rkuf').onchange=lista;$('fcid').onsubmit=e=>{e.preventDefault();const c=$('rkcid').value,u=$('rkuf').value;if(!c||esperaCidade(P.cidq))return;if(c!==P.cidade||u!==P.uf)P.cidq=Date.now();P.cidade=c;P.uf=u;salva();sobe().catch(()=>{});pinta()};
  $('rkx').onclick=()=>confirma('Tirar sua cidade?','Você sai do ranking da cidade. Só dá para escolher outra 30 dias depois da última escolha.','Tirar',()=>{P.cidade=P.uf='';salva();sobe().catch(()=>{});pinta()});
  $('rkgo').onclick=corre;
  return()=>{pinta();vai('ranking')}};
