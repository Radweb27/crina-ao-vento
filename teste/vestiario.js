import{FARDAS,CHAPEUS,LOJA,SIMPLES,fardaPresa}from'./perfil.js?v=270102013121';
const L={roupa:['colete','Roupa','','jaqueta','roupas','ja'],cabeca:['capacete','Na cabeça','','rosto','roupas','bo'],oculos:['oculos','Óculos','Sem óculos','rosto','roupas','oc'],lenco:['lenco','Lenço','Sem lenço','rosto','roupas','le'],luva:['mao','Luvas','','luva','roupas','lv'],cinto:['cinto','Cinto','Cinto básico','cintura','roupas','ci'],bota:['bota','Botas','','bota','roupas','bt'],
 manta:['manta','Manta','Manta básica','lombo','cavalo','manta'],sela:['sela','Sela','Sela básica','lombo','cavalo','sela'],arreio:['ferradura','Arreio','Arreio básico','cabeca','cavalo','arreio'],caneleira:['caneleira','Caneleiras','Sem caneleira','canela','cavalo','caneleira'],touca:['touca','Touca','Sem touca','cabeca','cavalo','touca'],pena:['pena','Pena','Sem pena','icone','cavalo','pena']};
const GENTE=['roupa','cabeca','oculos','lenco','luva','cinto','bota'],CAV=['manta','sela','arreio','caneleira','touca','pena'];
const POS={manta:3,sela:4,pena:5,arreio:7,cinto:9,cabeca:10,oculos:11,lenco:12,jaqueta:13,bota:14,luva:15,caneleira:16,touca:17};
export const vestiario=({P,$,cria,icone,jogo,salva,vai,menu,aviso,lojaEm})=>{
  let lug='roupa';const ix=id=>LOJA.findIndex(l=>l.id===id),tipo=s=>s==='roupa'?'jaqueta':s,meus=s=>LOJA.map((l,i)=>({l,i})).filter(o=>o.l.t===tipo(s)&&P.tem.includes(o.l.id)),simples=()=>P.far===SIMPLES;
  const gratis=s=>s==='luva'?simples()?'Sem luva':'Luva básica':s==='bota'?simples()?'Botina simples':'Bota básica':L[s][2];
  const cartas=s=>{const t=tipo(s),u=P.usa[t],R=[];
    if(s==='roupa')for(const i of[SIMPLES,...FARDAS.keys()].filter((x,k)=>!k||x!==SIMPLES))R.push({n:i===SIMPLES?FARDAS[i][0]:FARDAS[i][0],usa:!u&&P.far===i,presa:fardaPresa(i)?i+1:0,v:{2:i,13:-1},f:()=>{P.far=i;delete P.usa.jaqueta}});
    else if(s==='cabeca')CHAPEUS.forEach((n,i)=>R.push({n,usa:!u&&P.cha===i,v:{6:i,10:-1},f:()=>{P.cha=i;delete P.usa.cabeca}}));
    else R.push({n:gratis(s),usa:!u,v:{[POS[t]]:-1},f:()=>{delete P.usa[t]}});
    for(const{l,i}of meus(s))R.push({n:l.n,usa:u===l.id,v:{[POS[t]]:i},f:()=>{P.usa[t]=l.id}});return R};
  const emUso=s=>{const u=LOJA.find(l=>l.id===P.usa[tipo(s)]);return u||{n:s==='roupa'?FARDAS[P.far][0]:s==='cabeca'?CHAPEUS[P.cha]:gratis(s)}};
  const fotos=new Map(),fila=[];let anda=false;const proxima=()=>{const f=fila.shift();if(!f){anda=false;return}jogo.retrato(()=>{f();proxima()})},foto=(c,v,t)=>{const k=v.join()+t,d=()=>c.getContext('2d').drawImage(fotos.get(k),0,0);if(fotos.has(k))return d();fila.push(()=>{if(!c.isConnected)return;if(!fotos.has(k)){if(fotos.size>80)fotos.clear();fotos.set(k,jogo.foto(v,c.width,c.height,t))}d()});if(!anda){anda=true;proxima()}};
  const lista=()=>CAV.includes(lug)?CAV:GENTE,botao=(c,...x)=>{const b=cria('button',c);b.type='button';b.append(...x);return b};
  const pinta=rola=>{const cav=CAV.includes(lug);$('vest').dataset.q=lug;for(const b of $('vsq').children)b.setAttribute('aria-pressed',(b.dataset.q==='cavalo')===cav);
    const a=$('vsa');a.textContent='';for(const s of lista()){const b=botao(s===lug?'sim':'',icone(L[s][0]),cria('span','',L[s][1]),cria('em','',cartas(s).filter(c=>!c.presa).length));b.setAttribute('aria-pressed',s===lug);b.onclick=()=>abre(s);a.append(b);if(s===lug&&rola)b.scrollIntoView({block:'nearest',inline:'nearest'})}
    const g=$('vsg'),topo=g.scrollTop;fila.length=0;g.textContent='';for(const c of cartas(lug)){const k=cria('canvas');k.width=168;k.height=190;const b=botao('carta'+(c.usa?' sim':'')+(c.presa?' tr':''),k,cria('b','',c.n));b.setAttribute('aria-pressed',c.usa);if(c.presa)b.append(icone('cadeadog'));else if(c.usa)b.append(icone('certo'));
      b.onclick=()=>{if(c.presa)return aviso('Vença a fase '+c.presa);if(c.usa)return;c.f();salva();jogo.visual();jogo.som.moeda&&jogo.som.moeda();pinta()};const v=jogo.codigo().slice();for(const i in c.v)v[i]=c.v[i];g.append(b);foto(k,v,L[lug][3])}
    {const b=botao('carta mais',icone('toldo'),cria('b','','Ver na loja'));b.onclick=()=>lojaEm(L[lug][4],L[lug][5]);g.append(b)}g.scrollTop=rola?0:topo;
    const u=emUso(lug);$('vsn').textContent=u.n;$('vsd').textContent=u.d||L[lug][1];
    const e=$('vse');e.textContent='';e.classList.toggle('cav',cav);for(const s of lista()){const q=emUso(s),b=botao(q.id?'tem':'',icone(L[s][0]),cria('span','',L[s][1]));if(q.c&&q.c[0]){b.style.setProperty('--a',q.c[0]);b.style.setProperty('--b',q.c[1]||'#f2b632')}b.setAttribute('aria-label',L[s][1]+': '+q.n);if(s===lug)b.classList.add('at1');b.onclick=()=>abre(s);e.append(b)}
    $('vst').disabled=!lista().some(s=>P.usa[tipo(s)])};
  const abre=s=>{const antes=CAV.includes(lug);lug=s;jogo.gira(antes===CAV.includes(s)?0:true);pinta(true)};
  const mostra=(s='roupa')=>{lug=L[s]?s:'roupa';jogo.visual();vai('vest');jogo.gira(true);pinta(true)};
  for(const b of $('vsq').children)b.onclick=()=>abre(b.dataset.q==='cavalo'?'manta':'roupa');
  $('vst').onclick=()=>{for(const s of lista())delete P.usa[tipo(s)];salva();jogo.visual();pinta()};$('vsk').onclick=()=>menu();
  {const s=$('vest');s.querySelector('.gre').onclick=()=>jogo.gira(-1);s.querySelector('.grd').onclick=()=>jogo.gira(1)}
  return mostra};
