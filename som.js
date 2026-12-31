let c,mix,mus,efe,ru;const on={v:true};let prox=0,pas=0,toca=false;export const nivel={v:0};
const N=n=>440*Math.pow(2,(n-69)/12);
export function liga(){clearTimeout(dorme);if(c){c.resume();return}c=new(window.AudioContext||window.webkitAudioContext)();mix=c.createDynamicsCompressor();mix.threshold.value=-14;const g=c.createGain();g.gain.value=.85;mix.connect(g).connect(c.destination);mix.g=g;
  mus=c.createGain();mus.gain.value=.42;mus.connect(mix);efe=c.createGain();efe.gain.value=.9;efe.connect(mix);
  ru=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
export const mudo=()=>{on.v=!on.v;if(c)mix.g.gain.setTargetAtTime(on.v?.85:0,c.currentTime,.05);return on.v};
export const pausa=p=>{if(c)p?c.suspend():c.resume()};
const env=(t,a,d,o)=>{const g=c.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(a,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(o);return g};
const osc=(tp,f,t,d,g,f2)=>{const o=c.createOscillator();o.type=tp;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(g);o.start(t);o.stop(t+d+.02)};
const chi=(t,d,tp,f,a,o,q=1)=>{const s=c.createBufferSource();s.buffer=ru;const b=c.createBiquadFilter();b.type=tp;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(env(t,a,d,o));s.start(t,Math.random());s.stop(t+d+.02)};
export function casco(v,forte=1){if(!c||!on.v)return;const t=c.currentTime,a=(.20+.2*v)*forte*(.8+Math.random()*.4);osc('sine',105+Math.random()*30,t,.11,env(t,a,.11,efe),46);chi(t,.05,'lowpass',420,a*.6,efe)}
export function salto(){if(!c)return;const t=c.currentTime;osc('sine',210,t,.22,env(t,.16,.22,efe),430)}
export function pouso(){casco(1,1.8);if(c)setTimeout(()=>casco(1,1.5),70)}
export function batida(){if(!c)return;const t=c.currentTime;osc('sine',130,t,.4,env(t,.9,.4,efe),34);chi(t,.32,'lowpass',900,.7,efe);for(let i=0;i<5;i++)chi(t+.05+i*.07,.07,'bandpass',900+Math.random()*1500,.28,efe,4);chi(t+.55,.3,'lowpass',340,.5,efe)}
export function despenca(){if(!c)return;const t=c.currentTime;osc('sine',980,t,1.25,env(t,.28,1.25,efe),130);chi(t,.18,'lowpass',700,.5,efe)}
export function esbarra(){if(!c)return;const t=c.currentTime;osc('sine',110,t,.16,env(t,.5,.16,efe),60);chi(t,.12,'lowpass',500,.3,efe)}
export function bip(f){if(!c)return;const t=c.currentTime,n=f?79:67;for(const k of[n,n+7,n+12]){osc('sawtooth',N(k-12),t,f?.8:.22,env(t,.10,f?.8:.22,efe))}}
let dorme=0;export const descansa=()=>{clearTimeout(dorme);dorme=setTimeout(()=>{if(c&&!toca)c.suspend()},2500)};
export function musica(l){toca=l;if(c&&l){prox=c.currentTime+.08;pas=0}}
const BX=[38,38,34,36, 38,38,41,36],AC=[[62,65,69],[62,65,69],[58,62,65],[60,64,67],[62,65,69],[62,65,69],[65,69,72],[60,64,69]];
const ML=[[74,0,0,72,74,0,77,0,76,0,74,0,72,0,69,0],[74,0,0,72,74,0,77,0,81,0,79,0,77,0,76,0],[77,0,0,76,74,0,70,0,72,0,74,0,70,0,65,0],[72,0,0,74,76,0,72,0,67,0,72,0,76,0,79,0],[81,0,0,79,81,0,77,0,74,0,77,0,81,0,0,0],[82,0,81,0,79,0,77,0,76,0,77,0,74,0,0,0],[77,0,0,79,81,0,84,0,81,0,77,0,72,0,77,0],[76,0,0,77,79,0,76,0,73,0,76,0,79,0,81,0]];
function corda(n,t,a,d){const g=env(t,a,d,mus),f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(4200,t);f.frequency.exponentialRampToValueAtTime(700,t+d);f.connect(g);osc('sawtooth',N(n),t,d,f);const h=env(t,a*.6,d*.6,mus);osc('triangle',N(n)*2.003,t,d*.6,h)}
export function batimento(){ // chamado a cada quadro
  if(!c||!toca||c.state!=='running')return;if(prox<c.currentTime-.3)prox=c.currentTime+.05;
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
export function tombo(){if(!c)return;const t=c.currentTime;osc('sine',95,t,.5,env(t,.9,.5,efe),32);chi(t,.25,'lowpass',500,.5,efe)}
export function estalo(){if(!c)return;const t=c.currentTime;chi(t,.06,'bandpass',1700,.35,efe);osc('triangle',420,t+.03,.09,env(t+.03,.16,.09,efe),180)}
export function remada(){if(!c)return;const t=c.currentTime;chi(t,.13,'lowpass',900,.16,efe);osc('sine',300,t,.12,env(t,.07,.12,efe),520)}
export function trovao(){if(!c)return;const t=c.currentTime;osc('sine',85,t,1.3,env(t,.7,1.3,efe),28);chi(t,.5,'lowpass',260,.9,efe);chi(t+.3,.8,'lowpass',160,.7,efe)}
export function relincho(){if(!c)return;const t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(620,t);o.frequency.linearRampToValueAtTime(1180,t+.16);o.frequency.exponentialRampToValueAtTime(420,t+1.15);l.frequency.setValueAtTime(15,t);l.frequency.linearRampToValueAtTime(9,t+1.1);lg.gain.setValueAtTime(30,t);lg.gain.linearRampToValueAtTime(95,t+.5);l.connect(lg);lg.connect(o.frequency);f.type='bandpass';f.frequency.value=1500;f.Q.value=.9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.08);g.gain.setValueAtTime(.12,t+.55);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(f);f.connect(g);g.connect(efe);o.start(t);l.start(t);o.stop(t+1.25);l.stop(t+1.25);chi(t+1.1,.28,'bandpass',900,.10,efe)}
export function cadeado(){if(!c)return;const t=c.currentTime;osc('square',1300,t,.05,env(t,.10,.05,efe));osc('triangle',520,t+.09,.18,env(t+.09,.25,.18,efe),1040)}
