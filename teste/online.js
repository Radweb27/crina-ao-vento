import{entra,ABERTA,PUBLICO,TAMC,limpaCodigo}from'./sala.js?v=270101233410';
import{conta as P,salva,FASES}from'./perfil.js?v=270101233410';
export const ONLINE=ABERTA&&PUBLICO;
const $=i=>document.getElementById(i),cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const LET='ABCDEFGHJKMNPQRSTUVWXYZ23456789',ID=/^[A-HJKMNP-Z2-9]{6}$/;
const meuId=()=>{if(!ID.test(P.uid||'')){P.uid=Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>LET[v%LET.length]).join('');salva()}return P.uid};
export function online({icone,limpa,retratoDe,visual,sala,abreSala,entraSala,volta,confirma,aviso,som}){
  if(!ONLINE)return{abre(){},liga(){}};
  let s=null,abrindo=false,aba='todos',suja=true,ultE='',pend=null,visto=new Set(),respondi=new Set(),conv=null;
  const estado=()=>{const c=document.body.className;return c==='jogo'||c==='fim'||c==='passa'?'corre':c==='sala'?'sala':'livre'};
  const eu=()=>({u:meuId(),n:P.nome||'Alguém',f:Math.min(P.fase,FASES.length),p:visual(),e:estado()});
  const inteiro=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v|0)):a;
  const lista=()=>{if(!s)return[];const v=new Map();for(const g of s.gente()){const e=g.e;if(g.id===s.eu||!e||!ID.test(e.u||'')||e.u===P.uid||P.blq.includes(e.u))continue;v.set(e.u,{id:g.id,u:e.u,n:limpa(e.n),f:inteiro(e.f,1,999),p:e.p,e:['corre','sala'].includes(e.e)?e.e:'livre',r:e})}return[...v.values()]};
  const liga=async()=>{if(s||abrindo||!P.nome||!P.aceite||P.vis!==1)return;abrindo=true;try{const x=await entra(()=>{suja=true},()=>{},'JOGADORES1',{cheia:60,ritmo:2800,calado:11000});if(P.vis!==1){x.sai();return}s=x;s.poe(eu());suja=true}catch(e){console.warn(e.message)}finally{abrindo=false;suja=true}};
  const desliga=()=>{if(s){s.sai();s=null}suja=true};
  const convida=async j=>{if(!s)return;aviso('Abrindo a sala…');const c=await abreSala();if(!c||!s){aviso('A sala não abriu. Tente de novo.');return}pend={k:Math.random().toString(36).slice(2,8),n:j.n,t:Date.now()};s.poe({v:{p:j.u,c,k:pend.k}});setTimeout(()=>{if(s)s.poe({v:null})},45000);aviso('Convite enviado para '+j.n+'.')};
  const recebe=()=>{for(const j of lista()){const v=j.r.v;if(v&&v.p===P.uid&&typeof v.k==='string'&&v.k.length<12&&!visto.has(v.k)&&limpaCodigo(v.c).length===TAMC&&estado()!=='corre'&&!conv){visto.add(v.k);conv={j,k:v.k,c:limpaCodigo(v.c)};$('cvn2').textContent=j.n+' convidou você para correr!';$('convite').hidden=false;som.chegou();clearTimeout(conv.t);conv.t=setTimeout(()=>responde(0),40000)}
      const w=j.r.w;if(pend&&w&&w.k===pend.k&&!respondi.has(w.k)){respondi.add(w.k);if(!w.ok)aviso(j.n+' não pode correr agora.')}}};
  const responde=ok=>{if(!conv)return;const c=conv;conv=null;clearTimeout(c.t);$('convite').hidden=true;if(s)s.poe({w:{k:c.k,ok}});if(ok)entraSala(c.c)};
  if(ONLINE){$('cvsim').onclick=()=>responde(1);$('cvnao').onclick=()=>responde(0)}
  const AMG=()=>P.amg,EST={livre:['Disponível','on'],corre:['Em corrida','oc'],sala:['Na sala de espera','oc'],off:['Offline','off']};
  const pinta=()=>{suja=false;if(document.body.className!=='online')return;const v=lista(),on=new Set(v.map(j=>j.u)),q=$('olb').value.trim().toLowerCase(),fs=+$('olf').value;
    for(const j of v)if(AMG()[j.u]){const a=AMG()[j.u];if(a.n!==j.n||a.f!==j.f){a.n=j.n;a.f=j.f;salva()}}
    const off=Object.entries(AMG()).filter(([u])=>!on.has(u)).map(([u,a])=>({u,n:limpa(a.n),f:inteiro(a.f,1,999),e:'off'}));
    $('oltn').textContent=s?v.length+1:'…';$('olta').textContent='Todos ('+v.length+')';$('olto').textContent='Amigos ('+Object.keys(AMG()).length+')';$('olta').setAttribute('aria-pressed',aba==='todos');$('olto').setAttribute('aria-pressed',aba==='amigos');
    let l=aba==='todos'?v:[...v.filter(j=>AMG()[j.u]),...off];if(q)l=l.filter(j=>j.n.toLowerCase().includes(q)||j.u.toLowerCase().includes(q.replace(/^glp-?/,'')));if(fs)l=l.filter(j=>j.f===fs);l.sort((a,b)=>(a.e!=='livre')-(b.e!=='livre')||a.n.localeCompare(b.n));
    const ol=$('oll'),top=ol.scrollTop;ol.textContent='';for(const j of l.slice(0,60)){const li=cria('li'),c=cria('canvas'),t=cria('div','on'),[tx,cl]=EST[j.e],a=!!AMG()[j.u];c.width=c.height=170;if(j.p)retratoDe(j.p,c);t.append(cria('b','',j.n),cria('small',cl,tx));const ac=cria('div','oa'),b=cria('button','ent','Convidar');b.disabled=j.e!=='livre';b.onclick=()=>convida(j);
        const e=cria('button','oi'+(a?' sim':''));e.append(icone('estrela'));e.setAttribute('aria-label',a?'Tirar dos amigos':'Adicionar amigo');e.onclick=()=>{if(AMG()[j.u])delete AMG()[j.u];else AMG()[j.u]={n:j.n,f:j.f};salva();pinta()};
        const x=cria('button','oi');x.append(icone('blq'));x.setAttribute('aria-label','Bloquear');x.onclick=()=>confirma('Bloquear '+j.n+'?','Vocês deixam de se ver nesta lista e os convites dessa pessoa não chegam mais.','Bloquear',()=>{P.blq.push(j.u);if(P.blq.length>200)P.blq.shift();delete AMG()[j.u];salva();pinta()},true);
        ac.append(b,e,x);li.append(c,t,cria('i','fs','Fase '+j.f),ac);ol.append(li)}ol.scrollTop=top;
    $('olv').textContent=!s?abrindo?'Procurando jogadores…':'Sem ligação agora. Confira a internet.':l.length?'':aba==='amigos'?'Toque na estrela de um jogador para guardar aqui.':q||fs?'Ninguém encontrado.':'Só você está online agora. Mande o link para seus amigos.';$('olv').hidden=!$('olv').textContent;$('olid').textContent='Seu ID: GLP-'+meuId();$('olu').hidden=!P.blq.length};
  {const f=$('olf');f.append(new Option('Todas as fases','0'));for(let n=1;n<=FASES.length;n++)f.append(new Option('Fase '+n,n));f.onchange=pinta}$('olb').oninput=pinta;$('olta').onclick=()=>{aba='todos';pinta()};$('olto').onclick=()=>{aba='amigos';pinta()};$('olvolta').onclick=()=>volta();$('ollink').onclick=()=>{$('amigos').click()};
  $('olu').onclick=()=>{P.blq=[];salva();pinta()};$('olvis').onclick=()=>{P.vis=0;salva();desliga();volta();aviso('Você não aparece mais na lista de jogadores.')};
  const abre=()=>{P.vis=1;salva();document.body.className='online';liga();pinta()};
  setInterval(()=>{if(!s){if(P.vis===1&&!document.hidden&&Math.random()<.2)liga()}else{const e=eu(),k=JSON.stringify(e);if(k!==ultE){ultE=k;s.poe(e)}recebe()}if(suja)pinta()},700);
  liga();addEventListener('pagehide',()=>{if(s)s.sai()});
  return{abre,liga};
}
