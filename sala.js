export const ABERTA=true;
export const texto=m=>({'sem-sala':'Não achei essa sala. Confira o código e veja se a outra pessoa está com o jogo aberto na sala.','cheia':'Essa sala já está cheia.'}[m]||'A ligação não abriu. Confira a internet e tente de novo.');
const PRE='crina-ao-vento-rad-',LET='ABCDEFGHJKMNPQRSTUVWXYZ23456789',CALADO=7000;
export const limpaCodigo=t=>String(t||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
const novo=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>LET[v%LET.length]).join('');
const espera=t=>new Promise(f=>setTimeout(f,t));
let lib;const carrega=()=>lib||(lib=new Promise((f,e)=>{const s=document.createElement('script');s.src='./peerjs.min.js';s.onload=f;s.onerror=()=>{lib=null;e(Error('rede'))};document.head.append(s)}));
const abre=id=>new Promise((f,e)=>{const p=id?new Peer(id,{debug:0}):new Peer({debug:0});const t=setTimeout(()=>{p.destroy();e(Error('rede'))},12000);p.once('open',()=>{clearTimeout(t);f(p)});p.once('error',x=>{clearTimeout(t);p.destroy();e(Error(x.type==='unavailable-id'?'ocupado':'rede'))})});
export async function entra(aoMudar,aoCair,cod){
  await carrega();
  const eu=Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>v.toString(16).padStart(2,'0')).join(''),meu={};let fim=false,suj=true,ult=0;
  const poe=o=>{for(const k in o)if(o[k]===null)delete meu[k];else meu[k]=o[k];suj=true;aoMudar()};
  if(!cod){ // abre a sala
    let peer,codigo;for(let i=0;;i++){codigo=novo();try{peer=await abre(PRE+codigo);break}catch(x){if(i>2||x.message!=='ocupado')throw x}}
    const m=new Map();let ordem=1,refaz=false;
    const todos=()=>[{id:eu,e:{...meu,t0:0}},...[...m].map(([id,g])=>({id,e:{...g.e,t0:g.o}}))];
    const recebe=c=>{let id=null;c.on('data',d=>{if(fim||!d||typeof d!=='object'||typeof d.id!=='string'||!/^[0-9a-f]{16}$/.test(d.id)||d.id===eu||id&&d.id!==id)return;
        let g=m.get(d.id);if(!g){if(d.tchau)return;if(m.size>=3){c.send({cheia:1});setTimeout(()=>c.close(),500);return}g={o:ordem++,e:{}};m.set(d.id,g);suj=true}
        if(d.tchau){m.delete(d.id);suj=true;aoMudar();return}
        id=d.id;g.c=c;g.t=Date.now();if(d.e&&typeof d.e==='object'&&!Array.isArray(d.e)){g.e={n:d.e.n,e:d.e.e,s:d.e.s,b:d.e.b};suj=true}aoMudar()})};
    const liga=()=>{peer.on('connection',recebe);peer.on('error',()=>{});peer.on('disconnected',()=>{if(!fim&&!document.hidden)setTimeout(volta,600)})};liga();
    const volta=async()=>{if(fim||refaz||!peer.disconnected&&!peer.destroyed)return;refaz=true;for(let i=0;i<20&&!fim;i++){try{if(!peer.destroyed&&i<2){peer.reconnect();await espera(1800);if(!peer.disconnected&&!peer.destroyed)break}else{const p=await abre(PRE+codigo);peer.destroy();peer=p;liga();break}}catch(x){await espera(1500)}}refaz=false};
    let andou=Date.now();
    const t=setInterval(()=>{const a=Date.now();if(a-andou>2500)for(const g of m.values())g.t=a;andou=a;for(const[id,g]of m)if(a-g.t>CALADO){m.delete(id);suj=true;aoMudar()}
      if(suj||a-ult>1000){suj=false;ult=a;const g=todos();for(const x of m.values())if(x.c&&x.c.open)try{x.c.send({g})}catch(e){}}},50);
    const vis=()=>{if(!document.hidden)volta()};document.addEventListener('visibilitychange',vis);
    return{eu,codigo,poe,gente:todos,sai(){fim=true;clearInterval(t);document.removeEventListener('visibilitychange',vis);for(const x of m.values())try{x.c.send({acabou:1})}catch(e){}setTimeout(()=>peer.destroy(),300)}};
  }
  let peer=null,c=null,lista=[],visto=0,ligando=false,recusa=null;
  const tenta=async()=>{if(ligando||fim)return false;ligando=true;try{if(peer)peer.destroy();peer=await abre();
      const n=peer.connect(PRE+cod,{reliable:true,serialization:'json'});
      const ok=await new Promise(f=>{const t=setTimeout(()=>f(false),9000),r=v=>{clearTimeout(t);f(v)};peer.on('error',()=>r(false));n.on('error',()=>r(false));n.on('open',()=>n.send({id:eu,e:meu}));
        n.on('data',d=>{if(!d||typeof d!=='object'||fim)return;if(d.cheia){recusa='cheia';r(false);return}if(d.acabou){cai();return}if(Array.isArray(d.g)){visto=Date.now();lista=d.g.filter(p=>p&&typeof p.id==='string'&&p.e&&typeof p.e==='object').slice(0,4);r(true);aoMudar()}})});
      if(ok)c=n;return ok}catch(x){return false}finally{ligando=false}};
  const cai=()=>{if(fim)return;fim=true;clearInterval(t);lista=[];if(peer)peer.destroy();aoCair()};
  let t=0;const ini=Date.now();let ok=false;while(!(ok=await tenta())&&!recusa&&Date.now()-ini<24000)await espera(1200);
  if(!ok){fim=true;if(peer)peer.destroy();throw Error(recusa||'sem-sala')}
  let andou=Date.now();
  t=setInterval(()=>{const a=Date.now();if(a-andou>2500)visto=Math.max(visto,a-CALADO+1500);andou=a;
    if(a-visto>40000){cai();return}
    if(a-visto>CALADO&&!ligando)tenta();
    if((suj||a-ult>1000)&&c&&c.open){suj=false;ult=a;try{c.send({id:eu,e:meu})}catch(e){}}},50);
  const gente=()=>{const l=lista.map(p=>p.id===eu?{id:eu,e:{...meu,t0:p.e.t0}}:p);return l.some(p=>p.id===eu)?l:[...l,{id:eu,e:{...meu,t0:99}}]};
  return{eu,codigo:cod,poe,gente,sai(){fim=true;clearInterval(t);try{c.send({id:eu,tchau:1})}catch(e){}setTimeout(()=>peer.destroy(),300)}};
}
