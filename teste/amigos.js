import{fio,SERV,TAMC,limpaCodigo}from'./sala.js?v=270102022936';
const hx=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join(''),un=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16))),enc=new TextEncoder(),dec=new TextDecoder(),sorteio=n=>hx(crypto.getRandomValues(new Uint8Array(n)));
const rosto=p=>Array.isArray(p)?p.slice(0,18).map(x=>Number.isFinite(x)?Math.max(-1,Math.min(99,x|0)):0):[];
const EC={name:'ECDH',namedCurve:'P-256'};export const MAXA=20;
export const amigos=({P,salva,limpa,visual,estado,codigoSala,entraSala,pode,aviso,chama,som,muda,chegou=()=>{},calado=()=>false})=>{
  const S=crypto.subtle,sessao=sorteio(6),perto=new Map();const avisei=new Map();let desde=0,fios=[],ligados='',n=0,ult=0,urge=false,pedidos=new Set(),negados=new Set(),conv=null,fila=Promise.resolve(),sala=null;
  P.ami=(Array.isArray(P.ami)?P.ami:[]).filter(a=>a&&/^[0-9a-f]{96}$/.test(a.k)&&/^[0-9a-f]{130}$/.test(a.b)&&(a.s===0||a.s===1)).slice(0,MAXA);
  const minha=async()=>{if(!P.chv||!/^[0-9a-f]{130}$/.test(P.chv.p||'')){const k=await S.generateKey(EC,true,['deriveBits']);P.chv={d:await S.exportKey('jwk',k.privateKey),p:hx(await S.exportKey('raw',k.publicKey))};salva()}return P.chv};
  const guarda=async(b,nome,p)=>{const c=await minha();if(b===c.p||P.ami.some(a=>a.b===b)||P.ami.length>=MAXA)return false;
    const d=await S.importKey('jwk',c.d,EC,false,['deriveBits']),o=await S.importKey('raw',un(b),EC,false,[]),seg=await S.deriveBits({name:'ECDH',public:o},d,256),h=await S.importKey('raw',seg,'HKDF',false,['deriveBits']),k=hx(await S.deriveBits({name:'HKDF',hash:'SHA-256',salt:enc.encode('galopeia'),info:enc.encode('amigos/v1')},h,384));
    if(P.ami.some(a=>a.b===b))return false;P.ami.push({k,b,s:c.p<b?0:1,n:limpa(nome),p:rosto(p)});salva();liga();return true};
  const tema=a=>'teste-ao-vento/a1/'+a.k.slice(64),chaves=new Map(),chave=a=>{let c=chaves.get(a.k);if(!c)chaves.set(a.k,c=S.importKey('raw',un(a.k.slice(0,64)),'AES-GCM',false,['encrypt','decrypt']));return c};
  const solta=()=>{for(const f of fios)f.sai();fios=[];ligados='';perto.clear()};
  const liga=()=>{const t=pode()&&P.nome?P.ami.map(tema):[],q=t.join();if(q===ligados)return;solta();ligados=q;desde=Date.now();if(t.length){fios=SERV.map(u=>fio(u,t,chega,26000));urge=true;for(const q of[1200,3500])setTimeout(()=>{urge=true},q)}muda()};
  const chega=async(b,t)=>{const a=P.ami.find(x=>tema(x)===t);if(!a||b.length<30||b.length>1500)return;let d;try{d=JSON.parse(dec.decode(await S.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},await chave(a),b.subarray(12))))}catch(e){return}
    if(!d||d.s!==1-a.s||typeof d.m!=='string'||!Number.isFinite(d.c)||!Number.isFinite(d.t)||Math.abs(Date.now()-d.t)>3*36e5)return;
    let q=perto.get(a.k);if(!q)perto.set(a.k,q={m:'',c:0,velhas:new Set(),vistos:new Set()});if(q.velhas.has(d.m)||d.m===q.m&&d.c<=q.c)return;if(d.m!==q.m){if(q.m)q.velhas.add(q.m);q.m=d.m}q.c=d.c;
    if(d.x){q.t=0;return muda()}const novo=!q.t;q.t=Date.now();const e=['sala','corre'].includes(d.e)?d.e:'livre';if(novo){urge=true;
      if(Date.now()-(avisei.get(a.k)||0)>6e5&&!(sala&&sala.gente().some(p=>p.e.ak===a.b))){avisei.set(a.k,Date.now());const ja=Date.now()-desde<12000;setTimeout(()=>chegou(a,ja),0)}}
    const nome=limpa(d.n);if(nome!==a.n||rosto(d.p).join()!==rosto(a.p).join()){a.n=nome;a.p=rosto(d.p);salva();muda()}if(q.e!==e||novo){q.e=e;muda()}
    const v=d.v;q.v=v&&/^[0-9a-f]{8}$/.test(v.k)&&limpaCodigo(v.c).length===TAMC&&!q.vistos.has(v.k)?{k:v.k,c:limpaCodigo(v.c)}:null;
    const w=d.w;if(a.pend&&w&&w.k===a.pend){a.pend='';aviso(w.ok?`${a.n} aceitou!`:`${a.n} não pode competir agora.`);som.chegou();muda()}};
  const conta=()=>{const e=estado(),a=Date.now(),I=P.nome||'Alguém',p=visual();for(const x of P.ami){const q=perto.get(x.k),o={s:x.s,m:sessao,c:++n,t:a,e,n:I,p};if(x.conv&&a<x.conv.t)o.v={k:x.conv.k,c:x.conv.c};if(q&&q.w&&a<q.wt)o.w=q.w;envia(x,o)}};
  const envia=(x,o)=>{const t=tema(x);fila=fila.then(async()=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},await chave(x),enc.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);for(const f of fios)f.manda(r,t)}).catch(()=>{})};
  for(const a of P.ami)for(const k of['pend','conv'])Object.defineProperty(a,k,{value:undefined,writable:true,enumerable:false});
  const prepara=a=>{if(!Object.getOwnPropertyDescriptor(a,'pend'))for(const k of['pend','conv'])Object.defineProperty(a,k,{value:undefined,writable:true,enumerable:false});return a};
  const convida=a=>{const c=codigoSala();prepara(a);if(!c||a.conv&&Date.now()<a.conv.t)return;const k=sorteio(4);a.conv={k,c,t:Date.now()+45000};a.pend=k;urge=true;aviso(`Convite enviado para ${a.n}.`);muda()};
  const responde=(a,v,ok)=>{const q=perto.get(a.k);if(q){q.w={k:v.k,ok:ok?1:0};q.wt=Date.now()+12000}urge=true;if(ok)entraSala(v.c)};
  const poeNaSala=async s=>{if(!pode())return;try{const c=await minha();s.poe({ak:c.p,am:null})}catch(e){}};
  const olha=(s,g)=>{if(sala!==s){sala=s;pedidos=new Set();negados=new Set()}if(!s||!pode())return;for(const p of g){const k=p.e.ak,am=p.e.am;if(p.id===s.eu||typeof k!=='string'||!/^[0-9a-f]{130}$/.test(k))continue;const eu=Array.isArray(am)&&am.length<=12&&am.includes(s.eu),nm=limpa(p.e.n);
      if(P.ami.some(a=>a.b===k))continue;if(pedidos.has(p.id)){if(eu)guarda(k,nm,p.e.p).then(v=>{if(v){aviso(`${nm} agora está nos seus amigos.`);som.chegou();muda()}}).catch(()=>{})}
      else if(eu&&!negados.has(p.id)&&!conv&&estado()!=='corre'){conv=1;const id=p.id;chama(nm,'Quer adicionar você aos amigos.','Aceitar','Agora não',ok=>{conv=null;if(ok)pede(id);else negados.add(id)})}}};
  const pede=id=>{if(!sala)return;pedidos.add(id);sala.poe({am:[...pedidos].slice(-10)})};
  const daSala=id=>{if(!sala||!pode())return'';const p=sala.gente().find(x=>x.id===id);return!p||typeof p.e.ak!=='string'||!/^[0-9a-f]{130}$/.test(p.e.ak)?'':P.ami.some(a=>a.b===p.e.ak)?'amigo':pedidos.has(id)?'pedido':P.ami.length>=MAXA?'':'livre'};
  setInterval(()=>{liga();if(!fios.length)return;const a=Date.now();for(const f of fios)f.vigia();for(const q of perto.values())if(q.t&&a-q.t>22000){q.t=0;q.v=null;muda()}
    for(const x of P.ami)if(x.conv&&a>=x.conv.t){x.conv=undefined;if(x.pend){x.pend='';aviso(`${x.n} não respondeu.`)}muda()}
    if(urge&&a-ult>600||a-ult>8000){urge=false;ult=a;conta()}
    if(!conv&&!calado()&&estado()!=='corre')for(const x of P.ami){const q=perto.get(x.k);if(q&&q.t&&q.v){const v=q.v;q.v=null;q.vistos.add(v.k);if(codigoSala()===v.c)break;conv=1;chama(x.n,'Vamos competir?','Aceitar','Agora não',ok=>{conv=null;responde(x,v,ok)},x.p);break}}},500);
  let est0='';setInterval(()=>{const e=estado();if(e!==est0){est0=e;urge=true}},400);addEventListener('pagehide',()=>{for(const x of P.ami)envia(x,{s:x.s,m:sessao,c:++n,t:Date.now(),x:1})});
  return{poeNaSala,olha,pede,daSala,convida,tira:a=>{P.ami=P.ami.filter(x=>x.k!==a.k);salva();liga();muda()},
    lista:()=>P.ami.map(a=>{const q=perto.get(a.k),na=sala&&sala.gente().some(p=>p.e.ak===a.b);return{a,e:na?'aqui':q&&q.t?q.e:'fora',esp:!!(a.conv&&Date.now()<a.conv.t)}}).sort((x,y)=>(x.e==='fora')-(y.e==='fora'))}};
