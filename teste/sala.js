export const ABERTA=true,PUBLICO=false,TAMC=8,LUGARES=10;
export const texto=()=>'A ligação não abriu. Confira a internet e toque em Voltar para tentar de novo.';
export const SERV=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],LET='ABCDEFGHJKMNPQRSTUVWXYZ23456789',CALADO=7000;
export const limpaCodigo=t=>String(t||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,TAMC);
const sorte=n=>Array.from(crypto.getRandomValues(new Uint8Array(n))),hex=n=>sorte(n).map(v=>v.toString(16).padStart(2,'0')).join('');
const enc=new TextEncoder(),dec=new TextDecoder();
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const pacote=(h,b)=>{const l=[];let n=b.length;do{let d=n%128;n=n/128|0;l.push(n?d|128:d)}while(n);return new Uint8Array([h,...l,...b])};
export function fio(url,assunto,chega,mudo=4000){
  let seg=0,quantos=0;
  let w=null,pronto=false,morto=false,visto=0,ini=0,tent=0,prox=0,resto=new Uint8Array(0);
  const temas=[].concat(assunto),pede=[0,1];for(const t of temas)pede.push(...str(t),0);
  const solta=()=>{pronto=false;if(w){const x=w;w=null;x.onopen=x.onmessage=x.onclose=x.onerror=null;try{x.close()}catch(e){}}};
  const cai=()=>{solta();prox=Date.now()+Math.min(5000,400*2**tent++)};
  const liga=()=>{solta();ini=visto=Date.now();resto=new Uint8Array(0);try{w=new WebSocket(url,'mqtt')}catch(e){cai();return}w.binaryType='arraybuffer';
    w.onopen=()=>w.send(pacote(0x10,[...str('MQTT'),4,2,0,30,...str('cv'+hex(9))]));w.onclose=w.onerror=cai;
    w.onmessage=e=>{const n=new Uint8Array(e.data),b=new Uint8Array(resto.length+n.length);b.set(resto);b.set(n,resto.length);let i=0;
      while(i+1<b.length){let j=i+1,t=0,m=1,d;do{if(j>=b.length||j>i+4){d=-1;break}d=b[j++];t+=(d&127)*m;m*=128}while(d&128);if(d<0||j+t>b.length)break;
        const h=b[i]>>4,c=b.subarray(j,j+t);i=j+t;
        if(h===2){if(c[1]!==0){cai();return}w.send(pacote(0x82,pede))}
        else if(h===9){pronto=true;tent=0;visto=Date.now()}
        else if(h===3){visto=Date.now();const p=2+(c[0]<<8|c[1]);const g=Date.now()/1000|0;if(g!==seg){seg=g;quantos=0}/* enxurrada de recados nao trava o aparelho */if(c.length-p<6000&&++quantos<=300)chega(c.slice(p),dec.decode(c.subarray(2,p)))}}
      resto=b.slice(i)}};
  liga();
  return{get pronto(){return pronto},manda(b,t=temas[0]){if(pronto&&w.readyState===1&&w.bufferedAmount<20000)w.send(pacote(0x30,[...str(t),...b]))},
    vigia(){if(morto)return;const a=Date.now();if(!w){if(a>=prox)liga()}else if(!pronto){if(a-ini>9000)cai()}else if(a-visto>mudo){tent=0;liga()}},
    acorda(){if(!morto&&(!w||Date.now()-visto>2500)){tent=0;liga()}},sai(){morto=true;setTimeout(solta,250)}};
}
export const PROPRIO='';
const rele=()=>{try{if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){const p=new URLSearchParams(location.search).get('rele');if(/^\d{4,5}$/.test(p||''))return'ws://localhost:'+p}}catch(e){}return PROPRIO};
export function fioP(url,chega,mudo=4000){
  let w=null,pronto=false,morto=false,visto=0,ini=0,tent=0,prox=0,seg=0,quantos=0;
  const solta=()=>{pronto=false;if(w){const x=w;w=null;x.onopen=x.onmessage=x.onclose=x.onerror=null;try{x.close()}catch(e){}}},cai=()=>{solta();prox=Date.now()+Math.min(5000,400*2**tent++)};
  const liga=()=>{solta();ini=visto=Date.now();try{w=new WebSocket(url)}catch(e){cai();return}w.binaryType='arraybuffer';w.onopen=()=>{pronto=true;visto=Date.now()};w.onclose=w.onerror=cai;
    w.onmessage=e=>{if(!(e.data instanceof ArrayBuffer))return;tent=0;visto=Date.now();const g=visto/1000|0;if(g!==seg){seg=g;quantos=0}if(e.data.byteLength<6000&&++quantos<=300)chega(new Uint8Array(e.data))}};
  liga();
  return{get pronto(){return pronto},manda(b){if(pronto&&w.readyState===1&&w.bufferedAmount<20000)w.send(b)},
    vigia(){if(morto)return;const a=Date.now();if(!w){if(a>=prox)liga()}else if(!pronto){if(a-ini>9000)cai()}else if(a-visto>mudo)cai()},
    acorda(){if(!morto&&(!w||Date.now()-visto>2500)){tent=0;liga()}},sai(){morto=true;setTimeout(solta,250)}};
}
const cofre=async codigo=>{const k=await crypto.subtle.importKey('raw',enc.encode(codigo),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('teste-ao-vento/v5'),iterations:120000},k,384)),a=await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
  return{assunto:'teste-ao-vento/v5/'+[...b.slice(32)].map(v=>v.toString(16).padStart(2,'0')).join(''),fecha:async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},a,enc.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return r},abre:async b=>JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},a,b.subarray(12))))}};
export async function entra(aoMudar,aoCair,cod,{cheia=LUGARES-1,ritmo=1000,calado=CALADO,ordem:lugar=0}={}){
  const codigo=cod||sorte(TAMC).map(v=>LET[v%LET.length]).join(''),eu=hex(8),meu={},m=new Map(),idos=new Set(),envios=new Map();
  const cf=await cofre(codigo);let fim=false,suj=true,ult=0,num=0,atraso=.2,ordem=0,on=Date.now(),ub=null,ubt=0;
  const chega=d=>{if(fim||!d||typeof d!=='object'||typeof d.i!=='string'||!/^[0-9a-f]{16}$/.test(d.i)||typeof d.n!=='number')return;const a=Date.now();on=a;
    if(d.i===eu){const f=envios.get(d.n);if(f){envios.delete(d.n);atraso+=(Math.min(.6,(a-f)/1000)-atraso)*.1}return}
    if(idos.has(d.i))return;let g=m.get(d.i);if(d.x){idos.add(d.i);if(g){m.delete(d.i);aoMudar()}return}
    if(!d.e||typeof d.e!=='object'||Array.isArray(d.e))return;if(g&&d.n<=g.n)return;if(!g){if(m.size>=cheia)return;m.set(d.i,g={})}
    if(!g.e)suj=true;if(!d.e.b&&g.e&&g.e.b)d.e.b=g.e.b;g.n=d.n;g.t=a;g.e=d.e;aoMudar()};
  const abre=b=>{cf.abre(b).then(chega).catch(()=>{})},meuS=rele(),fios=meuS?[fioP(meuS+'/s/'+cf.assunto.split('/').pop(),abre)]:SERV.map(u=>fio(u,cf.assunto,abre));
  const manda=o=>cf.fecha(o).then(b=>{for(const f of fios)f.manda(b)}).catch(()=>{});
  let andou=Date.now(),prontos=0;
  const t=setInterval(()=>{const a=Date.now();if(a-andou>2500)for(const g of m.values())g.t=a;andou=a;for(const f of fios)f.vigia();
    const p=fios.filter(f=>f.pronto).length;if(p>prontos)suj=true;prontos=p;
    for(const[i,g]of m)if(a-g.t>calado){m.delete(i);aoMudar()}
    if(p&&(suj&&a-ult>85*Math.max(1,m.size/3)||a-ult>ritmo)){suj=false;ult=a;const e={...meu,t0:ordem};if(e.b&&e.b===ub&&a-ubt<1500)delete e.b;else{ub=e.b;ubt=a}manda({i:eu,n:++num,e});envios.set(num,a);envios.delete(num-40)}},25);
  const vis=()=>{if(!document.hidden)for(const f of fios)f.acorda()};document.addEventListener('visibilitychange',vis);addEventListener('online',vis);
  const sai=()=>{if(fim)return;manda({i:eu,n:++num,x:1});fim=true;clearInterval(t);document.removeEventListener('visibilitychange',vis);removeEventListener('online',vis);for(const f of fios)f.sai()};
  ordem=lugar||(cod?Date.now():1);
  const ini=Date.now();while(!fios.some(f=>f.pronto)){if(Date.now()-ini>20000){sai();throw Error('rede')}await new Promise(f=>setTimeout(f,60))}
  return{eu,codigo,ordem,convidado:!!cod,get atraso(){return atraso},get ligada(){return Date.now()-on<5000},poe(o){for(const k in o)if(k!=='t0')if(o[k]===null)delete meu[k];else meu[k]=o[k];suj=true;aoMudar()},
    gente:()=>[{id:eu,e:{...meu,t0:ordem}},...[...m].map(([id,g])=>({id,e:g.e}))],sai};
}
