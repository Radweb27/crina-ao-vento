let camp=null,c,mix,mus,efe,ru;const on={v:true};let prox=0,pas=0,toca=false;export const nivel={v:0};
const N=n=>440*Math.pow(2,(n-69)/12);
export function liga(){clearTimeout(dorme);if(c){c.resume();abreF();return}c=new(window.AudioContext||window.webkitAudioContext)();mix=c.createDynamicsCompressor();mix.threshold.value=-14;const g=c.createGain();g.gain.value=.85;mix.connect(g).connect(c.destination);mix.g=g;
  mus=c.createGain();mus.gain.value=.42;mus.connect(mix);efe=c.createGain();efe.gain.value=.9;efe.connect(mix);
  ru=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
export const mudo=()=>{on.v=!on.v;if(c)mix.g.gain.setTargetAtTime(on.v?.85:0,c.currentTime,.05);return on.v};
export const pausa=p=>{if(c)p?c.suspend():c.resume()};
const env=(t,a,d,o)=>{const g=c.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(o);return g};
const osc=(tp,f,t,d,g,f2)=>{const o=c.createOscillator();o.type=tp;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(g);o.start(t);o.stop(t+d+.02)};
const chi=(t,d,tp,f,a,o,q=1)=>{const s=c.createBufferSource();s.buffer=ru;const b=c.createBiquadFilter();b.type=tp;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(env(t,a,d,o));s.start(t,Math.random());s.stop(t+d+.02)};
const PISO={terra:[640,1.25,.35],pedra:[1450,1.15,.25],areia:[430,.95,.35],madeira:[820,1.35,.45],neve:[2100,.7,.25]};let piso=PISO.terra;
const DE={pedra:'cidade tunel centrovelho castelo fabrica mercado escola museu neon grafite telhados aeroporto templo porto trilhos lua',areia:'praia coqueiral deserto fundomar oeste',madeira:'ponte circo parque',neve:'vilaneve polo nuvens'};
export const chao=n=>{piso=PISO.terra;for(const k in DE)if(DE[k].split(' ').includes(n))piso=PISO[k]};
export function casco(v,forte=1,q=0){if(!c||!on.v)return;const t=c.currentTime+q,[f0,oco,gr]=piso,f=f0*(.88+Math.random()*.26),a=(.34+.40*v)*forte*(.8+Math.random()*.35);osc('triangle',f*1.15,t,.055,env(t,a*oco*.8,.055,efe),f*.5);chi(t,.045,'bandpass',f*1.9,a*1.1,efe,1.6);osc('sine',150,t,.10,env(t,a*gr,.10,efe),52)}
export function salto(){if(!c)return;const t=c.currentTime;osc('sine',210,t,.22,env(t,.16,.22,efe),430)}
export function pouso(){casco(1,1.8);if(c)setTimeout(()=>casco(1,1.5),70)}
export function batida(){if(!c)return;const t=c.currentTime;osc('sine',130,t,.4,env(t,.9,.4,efe),34);chi(t,.32,'lowpass',900,.7,efe);for(let i=0;i<5;i++)chi(t+.05+i*.07,.07,'bandpass',900+Math.random()*1500,.28,efe,4);chi(t+.55,.3,'lowpass',340,.5,efe)}
export function despenca(){if(!c)return;const t=c.currentTime;osc('sine',980,t,1.25,env(t,.28,1.25,efe),130);chi(t,.18,'lowpass',700,.5,efe)}
export function esbarra(){if(!c)return;const t=c.currentTime;osc('sine',110,t,.16,env(t,.5,.16,efe),60);chi(t,.12,'lowpass',500,.3,efe)}
export function bip(f){if(!c)return;const t=c.currentTime,n=f?79:67;for(const k of[n,n+7,n+12]){osc('sawtooth',N(k-12),t,f?.8:.22,env(t,.10,f?.8:.22,efe))}}
let dorme=0;export const descansa=(ms=2500)=>{clearTimeout(dorme);dorme=setTimeout(()=>{if(c&&!toca)c.suspend()},camp?Math.max(ms,9000):ms)};
let bruto=null,faixa=null,vol=null,tocando=null;const abreF=()=>{if(c&&bruto&&!faixa){const b=bruto;bruto=null;c.decodeAudioData(b,x=>faixa=x,()=>{})}};
export const trilha=async()=>{if(faixa||bruto)return;try{const r=await fetch('./treino.mp3');if(r.ok){bruto=await r.arrayBuffer();abreF()}}catch(e){}};
const paraF=()=>{if(!tocando)return;const o=tocando,g=vol;tocando=null;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.25);o.stop(c.currentTime+1.4)};
let iniF=0;export function musica(l){toca=l;cam=0;if(!c)return;abreF();calaC();paraF();if(!l)return;if(faixa){tocando=c.createBufferSource();tocando.buffer=faixa;tocando.loop=true;tocando.loopStart=.5;tocando.loopEnd=64.5;vol=c.createGain();vol.gain.setValueAtTime(0,c.currentTime);vol.gain.linearRampToValueAtTime(.40,c.currentTime+.5);tocando.connect(vol).connect(mix);iniF=c.currentTime;tocando.start(iniF,.5)}else{prox=c.currentTime+.08;pas=0}}
export const ritmo=v=>{if(tocando&&Math.abs(tocando.playbackRate.value-v)>.005)tocando.playbackRate.setTargetAtTime(v,c.currentTime,.6)};
export const chegada=()=>{if(tocando)vol.gain.setTargetAtTime(.16,c.currentTime,.5)};
const BX=[38,38,34,36, 38,38,41,36],AC=[[62,65,69],[62,65,69],[58,62,65],[60,64,67],[62,65,69],[62,65,69],[65,69,72],[60,64,69]];
const ML=[[74,0,0,72,74,0,77,0,76,0,74,0,72,0,69,0],[74,0,0,72,74,0,77,0,81,0,79,0,77,0,76,0],[77,0,0,76,74,0,70,0,72,0,74,0,70,0,65,0],[72,0,0,74,76,0,72,0,67,0,72,0,76,0,79,0],[81,0,0,79,81,0,77,0,74,0,77,0,81,0,0,0],[82,0,81,0,79,0,77,0,76,0,77,0,74,0,0,0],[77,0,0,79,81,0,84,0,81,0,77,0,72,0,77,0],[76,0,0,77,79,0,76,0,73,0,76,0,79,0,81,0]];
function corda(n,t,a,d){const g=env(t,a,d,mus),f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(4200,t);f.frequency.exponentialRampToValueAtTime(700,t+d);f.connect(g);osc('sawtooth',N(n),t,d,f);const h=env(t,a*.6,d*.6,mus);osc('triangle',N(n)*2.003,t,d*.6,h)}
let cam=0,proxC=0,pasC=0;export const camada=n=>{cam=n};
const camadas=()=>{const s=.125;if(proxC<c.currentTime-.2){const k=Math.ceil((c.currentTime+.03-iniF)/s);pasC=k;proxC=iniF+k*s}
  while(proxC<c.currentTime+.16){const t=proxC,i=pasC%16,n=cam;if(n>.9&&i%2===0)chi(t,.035,'highpass',7200,i%4===2?.10:.055,mus,.7);if(n>1.5&&(i%4===0||i%4===2||i%4===3)){const f=i%4===0;osc('sine',f?125:178,t,.15,env(t,f?.55:.24,.15,mus),f?46:84)}
    if(n>2&&(i===4||i===12))chi(t,.11,'bandpass',1900,.34,mus,.8);if(n>2.6){chi(t,.05,'bandpass',1500+i*60,.05+.011*i,mus,1.2);if(i>11)osc('triangle',150+18*(i-12),t,.12,env(t,.34,.12,mus),80)}if(n>1.9&&i===0&&(pasC>>4)%4===0)chi(t,.8,'highpass',5000,.11,mus,.7);proxC+=s;pasC++}
  if(vol)vol.gain.setTargetAtTime(.36+.05*Math.min(3,cam),c.currentTime,.8)};
export function batimento(){ // chamado a cada quadro
  if(c&&toca&&tocando&&cam>0&&c.state==='running')camadas();
  if(!c||!toca||tocando||c.state!=='running')return;if(prox<c.currentTime-.3)prox=c.currentTime+.05;
  while(prox<c.currentTime+.16){const k=nivel.v,s=60/(132+26*k)/4,i=pas%16,b=(pas>>4)%8,t=prox,r=pas>>4;
    if(i%4===0||i%4===2||i%4===3){const f=i%4===0;osc('sine',f?120:165,t,.16,env(t,f?.75:.30,.16,mus),f?45:80)}
    if(i===4||i===12){chi(t,.09,'lowpass',1400,.26,mus);osc('triangle',210,t,.09,env(t,.3,.09,mus),130)}
    if(i%4!==1){const g=env(t,.30,s*1.7,mus),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=380+500*k;f.connect(g);osc('sawtooth',N(BX[b]+(i%8===6?12:0)),t,s*1.7,f)}
    if(i%4!==1){const q=AC[b];corda(q[(i>>1)%3]+(i%4===3?12:0),t,.085,.22)}
    if(r>=2){const m=ML[b][i];if(m){corda(m,t,.17,.5);if(k>.45)corda(m+12,t,.06,.4)}}
    if(i===0&&r>=2)for(const q of AC[b]){const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045+.03*k,t+.12);g.gain.linearRampToValueAtTime(0,t+s*16);g.connect(mus);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=1100+900*k;f.connect(g);osc('sawtooth',N(q)*1.003,t,s*16,f);osc('sawtooth',N(q)*.997,t,s*16,f)}
    prox+=s;pas++}
}
export function maca(n){if(!c)return;const t=c.currentTime,k=76+[0,2,4,7,9,12][Math.min(5,n)];osc('triangle',N(k),t,.16,env(t,.22,.16,efe));osc('sine',N(k+12),t+.03,.12,env(t+.03,.1,.12,efe));}
export function festa(){if(!c)return;const t=c.currentTime;[62,66,69,74,78,81].forEach((n,i)=>{const q=t+i*.11;osc('sawtooth',N(n),q,i>4?1.1:.2,env(q,.13,i>4?1.1:.2,efe));osc('triangle',N(n+12),q,.2,env(q,.08,.2,efe))})}
export function vida(){if(!c)return;if(c.state!=='running'){c.resume();descansa()}const t=c.currentTime;[72,76,79,84].forEach((n,i)=>osc('triangle',N(n),t+i*.08,.3,env(t+i*.08,.25,.3,efe)))}
export function buzina(){if(!c)return;const t=c.currentTime;for(const[a,d]of[[0,.13],[.2,.34]])for(const f of[392,494])osc('square',f,t+a,d,env(t+a,.045,d,efe))}
export function areia(){if(!c)return;const t=c.currentTime;osc('triangle',150,t,.28,env(t,.4,.28,efe),70);osc('square',620,t+.05,.05,env(t+.05,.05,.05,efe));osc('square',740,t+.14,.05,env(t+.14,.05,.05,efe))}
export function agua(){if(!c)return;const t=c.currentTime;osc('sine',900,t,.5,env(t,.20,.5,efe),1900);osc('sine',240,t+.1,.5,env(t+.1,.35,.5,efe),90)}
export function assobio(){if(!c)return;const t=c.currentTime;osc('sine',1500,t,.75,env(t,.16,.75,efe),260)}
export function tombo(){if(!c)return;const t=c.currentTime;osc('sine',95,t,.5,env(t,.9,.5,efe),32);chi(t,.25,'lowpass',500,.5,efe)}
export function estalo(){if(!c)return;const t=c.currentTime;chi(t,.06,'bandpass',1700,.35,efe);osc('triangle',420,t+.03,.09,env(t+.03,.16,.09,efe),180)}
export function remada(){if(!c)return;const t=c.currentTime;chi(t,.13,'lowpass',900,.16,efe);osc('sine',300,t,.12,env(t,.07,.12,efe),520)}
export function trovao(){if(!c)return;const t=c.currentTime;osc('sine',85,t,1.3,env(t,.7,1.3,efe),28);chi(t,.5,'lowpass',260,.9,efe);chi(t+.3,.8,'lowpass',160,.7,efe)}
export function relincho(){if(!c)return;const t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(620,t);o.frequency.linearRampToValueAtTime(1180,t+.16);o.frequency.exponentialRampToValueAtTime(420,t+1.15);l.frequency.setValueAtTime(15,t);l.frequency.linearRampToValueAtTime(9,t+1.1);lg.gain.setValueAtTime(30,t);lg.gain.linearRampToValueAtTime(95,t+.5);l.connect(lg);lg.connect(o.frequency);f.type='bandpass';f.frequency.value=1500;f.Q.value=.9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.08);g.gain.setValueAtTime(.12,t+.55);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(f);f.connect(g);g.connect(efe);o.start(t);l.start(t);o.stop(t+1.25);l.stop(t+1.25);chi(t+1.1,.28,'bandpass',900,.10,efe)}
export function cadeado(){if(!c)return;const t=c.currentTime;osc('square',1300,t,.05,env(t,.10,.05,efe));osc('triangle',520,t+.09,.18,env(t+.09,.25,.18,efe),1040)}
const calaC=()=>{if(camp){camp.gain.setTargetAtTime(0,c.currentTime,.15);camp=null}};
export function campea(){if(!c||!on.v)return;if(c.state!=='running')c.resume();calaC();clearTimeout(dorme);paraF();const g=camp=c.createGain();g.gain.value=.95;g.connect(mix);const t0=c.currentTime+.05,q=60/132,met=(n,b,d,a=.15)=>{const t=t0+b*q,u=d*q,e=c.createGain(),f=c.createBiquadFilter();e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(a,t+.03);e.gain.setValueAtTime(a*.8,t+u*.7);e.gain.exponentialRampToValueAtTime(.0001,t+u);f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(3400,t+.06);f.frequency.linearRampToValueAtTime(1500,t+u);f.connect(e).connect(g);for(const k of[.996,1.004]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=N(n)*k;o.connect(f);o.start(t);o.stop(t+u+.05)}};
  const mel=[[69,0,.33],[69,.33,.33],[69,.66,.34],[74,1,1.4],[69,2.5,.5],[74,3,.5],[78,3.5,.5],[81,4,2],[79,6,.5],[78,6.5,.5],[76,7,.5],[78,7.5,.5],[79,8,1],[76,9,1],[78,10,.66],[76,10.66,.66],[74,11.33,.67],[76,12,.5],[78,12.5,.5],[79,13,.5],[81,13.5,.5],[86,14,3.4]];for(const[n,b,d]of mel){met(n,b,d);met(n-12,b,d,.08)}
  for(const[ac,b,d]of[[[50,62,66],1,3],[[50,57,66],4,2],[[55,62,71],6,2],[[52,64,67],8,2],[[57,61,64],10,2],[[57,64,69],12,2],[[50,62,69,78],14,3.4]])for(const n of ac)met(n,b,d,.055);
  const tam=(b,a=.7)=>{const t=t0+b*q;osc('sine',130,t,.3,env(t,a,.3,g),48);chi(t,.12,'lowpass',500,a*.5,g)},cx=(b,a=.22)=>chi(t0+b*q,.09,'bandpass',2300,a,g,.8),pr=(b,a=.2)=>chi(t0+b*q,1.3,'highpass',5200,a,g,.7);
  for(let b=1;b<14;b++){tam(b,b%2?.7:.45);cx(b+.5);if(b%2===0)cx(b,.3)}for(let i=0;i<8;i++)cx(13+i*.125,.10+i*.025);pr(1);pr(4,.14);pr(8,.14);pr(14,.3);tam(14,.95);tam(14.5,.6);tam(15,.8);descansa(12000)}
export function passou(){if(!c)return;const t=c.currentTime;chi(t,.16,'bandpass',1300,.5,efe,1.2);osc('triangle',N(81),t+.02,.09,env(t+.02,.40,.09,efe));osc('triangle',N(86),t+.09,.16,env(t+.09,.45,.16,efe))}
export function perfeito(n=1){if(!c)return;const t=c.currentTime,b=74+Math.min(8,n-1)*2;[0,4,7,12].forEach((k,i)=>{const q=t+i*.055;osc('square',N(b+k),q,.12,env(q,.12,.12,efe));osc('triangle',N(b+k+12),q,.2,env(q,.30,.2,efe))})}
export function reta(){if(!c)return;const t=c.currentTime;for(let i=0;i<4;i++){const q=t+i*.17;osc('sine',170,q,.2,env(q,.6,.2,efe),60);chi(q,.08,'bandpass',1900,.25,efe)}const o=c.createOscillator(),g=env(t,.12,.95,efe);o.type='sawtooth';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(880,t+.8);o.connect(g);o.start(t);o.stop(t+1)}
export function chegou(){if(!c)return;const t=c.currentTime;[76,83].forEach((n,i)=>osc('triangle',N(n),t+i*.12,.35,env(t+i*.12,.28,.35,efe)))}
export function moeda(){if(!c)return;if(c.state!=='running')c.resume();const t=c.currentTime;osc('square',N(83),t,.08,env(t,.26,.08,efe));osc('square',N(88),t+.07,.35,env(t+.07,.30,.35,efe));descansa()}
export function impulso(){if(!c)return;const t=c.currentTime;osc('sawtooth',180,t,.34,env(t,.10,.34,efe),760);chi(t,.3,'bandpass',1700,.30,efe,.9)}
export function feno(){if(!c)return;const t=c.currentTime;[67,71,74].forEach((n,i)=>osc('triangle',N(n),t+i*.05,.16,env(t+i*.05,.26,.16,efe)));chi(t,.09,'bandpass',2600,.16,efe,1.2)}
export function torcida(f=1){if(!c||!on.v)return;const t=c.currentTime,d=.55+.5*f,g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16*f,t+.09);g.gain.setValueAtTime(.13*f,t+d*.5);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(efe);
  for(const[fr,q,a]of[[620,5,1],[1080,7,.7],[2450,8,.28]]){const b=c.createBiquadFilter(),h=c.createGain();b.type='bandpass';b.frequency.setValueAtTime(fr*.9,t);b.frequency.linearRampToValueAtTime(fr*1.08,t+.2);b.Q.value=q;h.gain.value=a;b.connect(h).connect(g);for(let i=0;i<7;i++){const o=c.createOscillator(),p=150+i*38+Math.random()*26;o.type='sawtooth';o.frequency.setValueAtTime(p,t);o.frequency.linearRampToValueAtTime(p*1.28,t+.18);o.frequency.linearRampToValueAtTime(p*1.1,t+d);o.connect(b);o.start(t+Math.random()*.05);o.stop(t+d+.03)}}}
