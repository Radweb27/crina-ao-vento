import{conta as P,salva,PEL,PESSOAS,FARDAS,LOJA}from'./perfil.js?v=261231003718';
import{PELAGEM}from'./cavalo.js?v=261231003718';
const $=i=>document.getElementById(i),cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const icone=n=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#'+n);s.append(u);return s};
export function telas(jogo){
  let primeira=false,volta='menu';
  const vai=c=>{document.body.className=c;if(innerWidth>900){const b=document.querySelector('#'+c+' [data-foco]');if(b)b.focus({preventScroll:true})}};
  const menu=()=>{$('mnome').textContent=P.nome||'Jogador';$('mfase').textContent='Fase '+P.fase;$('mmac').textContent=P.macas;$('mvid').textContent=P.vidas;$('mmoe').textContent=P.moedas;vai('menu')};
  const aviso=t=>{const e=$('aviso');e.textContent=t;e.hidden=false;clearTimeout(e.t);e.t=setTimeout(()=>e.hidden=true,6000)};
  const album=(alvo,nomes,atual,foto,w,h,escolhe)=>{if(!alvo.feito){alvo.feito=true;nomes.forEach((n,i)=>{const b=cria('button','foto');b.type='button';const vz=cria('canvas');vz.width=w;vz.height=h;b.append(vz,cria('span','',n));fila.push([Math.abs(i-atual),()=>vz.replaceWith(foto(i,w,h))]);b.onclick=()=>{escolhe(i);marca(alvo,i)};alvo.append(b)});fila.sort((a,b)=>a[0]-b[0]);if(!rodando){rodando=true;revela()}}marca(alvo,atual)};
  const fila=[];let rodando=false;const revela=()=>{const f=fila.shift();if(!f){rodando=false;return}f[1]();setTimeout(revela,30)};
  const marca=(alvo,k)=>[...alvo.children].forEach((b,i)=>{b.classList.toggle('sim',i===k);b.setAttribute('aria-pressed',i===k);if(i===k&&alvo.id!=='psf')b.scrollIntoView({block:'nearest',inline:'center'})});
  const veste=(p,q,f)=>[p,q,f,-1,-1,-1];
  const cavalo=()=>{const n=PEL.map(k=>PELAGEM[k].nome),pinta=()=>{$('cvn').textContent=n[P.pel]};$('cvok').textContent=primeira?'Próximo':'Pronto';$('cvok').onclick=()=>primeira?pessoa():menu();vai('cavalo');pinta();
    album($('cvp'),n,P.pel,(i,w,h)=>jogo.foto(veste(i,P.pes,P.far),w,h,'cavalo'),340,240,i=>{P.pel=i;salva();jogo.visual();pinta()})};
  const pessoa=()=>{const pinta=()=>{$('psn').textContent=PESSOAS[P.pes].n};$('psok').textContent=primeira?'Entrar no haras':'Pronto';$('psok').onclick=()=>{const p=primeira;primeira=false;menu();if(p)jogo.pronto()};vai('pessoa');pinta();const muda=()=>{salva();jogo.visual();pinta()};
    album($('psp'),PESSOAS.map(p=>p.n),P.pes,(i,w,h)=>jogo.foto(veste(P.pel,i,P.far),w,h,'rosto'),236,220,i=>{P.pes=i;muda()});album($('psf'),FARDAS.map(f=>f[0]),P.far,(i,w,h)=>jogo.foto(veste(P.pel,P.pes,i),w,h,'farda'),236,220,i=>{P.far=i;muda()})};
  const loja=()=>{$('ljm').textContent=P.moedas;$('ljt').textContent=P.podios?'As moedas vêm do pódio: 300 para o 1º, 200 para o 2º e 120 para o 3º.':'A loja abre quando você chegar entre os 3 primeiros. Pode olhar à vontade.';const g=$('ljl');g.textContent='';
    for(const l of LOJA){const tem=P.tem.includes(l.id),usa=P.usa[l.t==='equip'?l.id:l.t]===l.id,d=cria('div','peca'+(usa?' sim':'')),v=cria('div','amostra '+l.t);if(l.c){v.style.setProperty('--a',l.c[0]);v.style.setProperty('--b',l.c[1]||'#e9c37a')}v.append(icone(l.t==='manta'?'manta':l.t==='sela'?'sela':l.t==='pena'?'pena':{e1:'moeda',e2:'colete',e3:'maca'}[l.id]));
      const t=cria('div','pt');t.append(cria('b','',l.n));if(l.d)t.append(cria('span','',l.d));const b=cria('button','ent');if(tem)b.textContent=usa?'Tirar':'Usar';else{b.append(icone('moeda'),document.createTextNode(l.p));b.disabled=!P.podios||P.moedas<l.p;b.setAttribute('aria-label','Comprar '+l.n+' por '+l.p+' moedas')}
      b.onclick=()=>{const k=l.t==='equip'?l.id:l.t;if(!tem){if(!P.podios||P.moedas<l.p)return;P.moedas-=l.p;P.tem.push(l.id);P.usa[k]=l.id;jogo.som.vida()}else if(usa)delete P.usa[k];else P.usa[k]=l.id;salva();jogo.visual();loja()};d.append(v,t,b);g.append(d)}vai('loja')};
  const tf=t=>`${t/60|0}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  const quadro=()=>{const v=P.hist.filter(h=>h.l&&h.l<=3);$('pq').textContent=P.podios;$('pf').textContent=P.fase;$('pm').textContent=P.hist.some(h=>h.l)?tf(Math.min(...P.hist.filter(h=>h.l).map(h=>h.t))):'–';const l=$('pl');l.textContent='';
    if(!P.hist.length)l.append(cria('li','vazio','Nenhuma corrida ainda. Corra a fase 1 para aparecer aqui.'));P.hist.slice(0,20).forEach(h=>{const i=cria('li',h.l&&h.l<=3?'pod l'+h.l:'');i.append(cria('b','',h.l?h.l+'º':'–'),cria('span','','Fase '+h.f+(h.l?'':' · 5 quedas')),cria('em','',h.l?tf(h.t):'fora'));l.append(i)});vai('podio')};
  const instala=async()=>{const p=window.pedeInstalar;if(p){p.prompt();const r=await p.userChoice;if(r.outcome==='accepted')$('minst').hidden=true;window.pedeInstalar=null;return}
    const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;const l=$('inl');l.textContent='';(ios?['Abra este jogo no Safari.','Toque em Compartilhar, o quadrado com a seta para cima.','Escolha “Adicionar à Tela de Início”.','Toque em Adicionar. O cavalo aparece junto dos seus aplicativos.']:['Abra este jogo no Chrome.','Toque nos três pontinhos, no alto da tela.','Escolha “Instalar app” ou “Adicionar à tela inicial”.','Confirme. O cavalo aparece junto dos seus aplicativos.']).forEach(t=>l.append(cria('li','',t)));vai('instalar')};
  if(matchMedia('(display-mode:standalone)').matches||navigator.standalone||location.protocol==='file:')$('minst').hidden=true;
  $('mcav').onclick=cavalo;$('mpes').onclick=pessoa;$('mloj').onclick=loja;$('mpod').onclick=quadro;$('minst').onclick=instala;$('mnomeb').onclick=()=>conta();$('irloja').onclick=()=>{$('irmenu').onclick();loja()};
  document.querySelectorAll('[data-volta]').forEach(b=>b.onclick=menu);
  const conta=()=>{$('ctt').textContent=P.nome?'Sua conta':'Crie sua conta';$('nome').value=P.nome||P.sugere||'';$('ctok').textContent=P.nome?'Salvar':'Escolher cavalo';$('ctv').hidden=!P.nome;$('cte').hidden=true;vai('conta')};
  $('fconta').onsubmit=e=>{e.preventDefault();const n=$('nome').value.replace(/\s+/g,' ').trim().slice(0,14);if(n.length<2){$('cte').hidden=false;$('nome').focus();return}const nova=!P.nome;P.nome=n;delete P.sugere;salva();document.activeElement.blur();if(nova){primeira=true;cavalo()}else menu()};
  if(P.nome)menu();else conta();
  return{menu,aviso};
}
