/* ---------- sound: every sample is synthesised here, then placed in the world ---------- */
let ac,mg,muted=false,musicOn=true,A=null;
const SR=32000,BUF={},GEN={};
const sr_=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const svf=()=>{let a=0,b=0;const o={l:0,b:0,h:0};return(x,f,q=.7)=>{const g=Math.tan(Math.PI*Math.min(f,SR*.45)/SR),k=1/q,v1=(a+g*(x-b))/(1+g*(g+k)),v2=b+g*v1;a=2*v1-a;b=2*v2-b;o.l=v2;o.b=v1*k;o.h=x-k*v1-v2;return o}};
const osc=(p=0)=>f=>{p+=f/SR;p-=Math.floor(p);return p},S=p=>Math.sin(p*6.283185307),W=p=>2*p-1,ex=(t,k)=>t<0?0:Math.exp(-t*k);
const gen=(name,d,mk,pk=.92)=>GEN[name]=()=>{const n=d*SR|0,a=new Float32Array(n),r=sr_(name.length*7919+name.charCodeAt(0)*31+name.charCodeAt(name.length-1)),nz=()=>r()*2-1,f=mk(nz,r);let m=0,dc=0,px=0;for(let i=0;i<n;i++){const x=f(i/SR,i);dc=x-px+.9985*dc;px=x;a[i]=dc;m=Math.max(m,Math.abs(dc))}const k=pk/(m||1);for(let i=0;i<n;i++)a[i]*=k*Math.min(1,(n-i)/(SR*.012));return a};
/* seamless loop: the tail is folded under the head */
const loopG=(name,d,mk,pk=.8)=>GEN[name]=()=>{const x=.25,n=d*SR|0,h=x*SR|0,r=sr_(name.length*911+7),f=mk(()=>r()*2-1,r,d),b=new Float32Array(n+h),a=new Float32Array(n);let m=0;for(let i=0;i<n+h;i++)b[i]=f(i/SR,i);for(let i=0;i<n;i++){const k=i<h?i/h:1;a[i]=k<1?b[i]*Math.sqrt(k)+b[n+i]*Math.sqrt(1-k):b[i];m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=pk/m;return a};
const gun=(name,d,o)=>gen(name,d,nz=>{const f1=svf(),f2=svf(),f3=svf(),f4=svf(),p1=osc(),p2=osc();return t=>Math.tanh((f1(nz(),o.hp||1800).h*ex(t,o.ck||62)*1.9+f2(nz(),o.bf*ex(t,13)+o.bl,.8).b*ex(t,o.bk)*2+S(p1(o.th*ex(t,21)+o.tl))*ex(t,o.tk)*1.05+S(p2(o.zf*ex(t,36)+o.zl))*ex(t,o.zk)*o.z+f3(nz(),3300,2).b*ex(t-.05,170)*.5+f4(nz(),800).l*ex(t,o.tail)*.45)*(o.dr||2))});
gun('rifle',.6,{bf:1500,bl:300,bk:24,th:190,tl:54,tk:15,zf:2900,zl:230,zk:30,z:.55,tail:7,dr:2.3});
gun('squad',.45,{bf:1300,bl:420,bk:30,th:150,tl:75,tk:24,zf:2300,zl:320,zk:36,z:.6,tail:10,dr:1.7});
gun('heavy',.6,{bf:900,bl:210,bk:20,th:170,tl:44,tk:12,zf:1500,zl:150,zk:26,z:.5,tail:7,dr:2.6});
gun('scat',.85,{bf:720,bl:180,bk:14,th:150,tl:42,tk:9,zf:900,zl:110,zk:20,z:.35,tail:5,dr:2.9,ck:34});
gun('long',1.2,{bf:1900,bl:240,bk:16,th:210,tl:44,tk:8,zf:3600,zl:190,zk:22,z:.7,tail:4,dr:2.7,ck:30});
gen('arc',.75,(nz,r)=>{const f=svf(),g=svf(),p=osc(),q=osc();let a=0,n=0;return t=>{if(n--<=0){a=r()<.62?.4+r():0;n=40+r()*260|0}return Math.tanh((f(nz()*a,2600+1800*ex(t,6),1.1).b*2.2+W(p(118))*a*.35+S(q(1500*ex(t,10)+160))*ex(t,9)*.7+g(nz(),5200).h*ex(t,60))*ex(t,5.2)*1.9)}});
gen('scan',1.6,()=>{const p=osc(),q=osc(),s=osc();return t=>S(p(880+260*ex(t,30)))*ex(t,3.4)*.6*Math.min(1,t/.006)+(t>.16?S(q(1320))*ex(t-.16,3.8)*.45:0)+S(s(220+900*Math.min(1,t/.5)))*ex(t,7)*.25});
gen('swap',.34,nz=>{const f=svf(),g=svf();return t=>(t>.02?f(nz(),2400,1.5).b*ex(t-.02,80)*1.3:0)+(t>.19?g(nz(),1300,1.3).b*ex(t-.19,48)*1.8:0)});
gun('cannon',1.1,{bf:650,bl:140,bk:10,th:130,tl:36,tk:6,zf:700,zl:80,zk:14,z:.7,tail:4,dr:2.6,ck:60});
gen('foe',.6,nz=>{const f=svf(),h=svf(),p=[osc(),osc(),osc(),osc()];return t=>Math.tanh((S(p[0](130*ex(t,26)+62))*ex(t,17)*1.5+f(nz(),620*ex(t,12)+180,.9).b*ex(t,24)*1.8+(S(p[1](418))+S(p[2](689))*.7+S(p[3](1147))*.5)*ex(t,16)*.3+h(nz(),4200).h*ex(t-.03,11)*.16)*1.8)});
gen('railup',1.45,nz=>{const p=osc(),q=osc(),f=svf();return t=>{const k=Math.min(1,t/1.12),F=260+1500*k**2.2;return(S(p(F))*.7+W(q(F*.501))*.16+f(nz(),F*2,5).b*.35)*(k*k)*(.75+.25*Math.sin(t*(40+90*k)))*(t>1.12?ex(t-1.12,3):1)}});
gen('rail',1.3,nz=>{const p=osc(),q=osc(),f=svf(),g=svf();return t=>Math.tanh((f(nz(),2600).h*ex(t,70)*1.5+S(p(3800*ex(t,22)+170))*ex(t,9)+S(q(95*ex(t,9)+38))*ex(t,7)*1.4+g(nz(),1800*ex(t,5)+200,1.2).b*ex(t,4.5)*.8)*2)});
const boomG=(name,d,s,deb)=>gen(name,d,(nz,r)=>{const f=svf(),g=svf(),c=svf(),p=osc(),q=osc();let imp=0;return t=>{if(t>.16&&r()<deb*ex(t,1.7))imp=nz()*1.3;imp*=.93;return Math.tanh((S(p((78*ex(t,7)+27)*s))*ex(t,2.8)*1.7+S(q(150*ex(t,18)*s+40))*ex(t,9)+f(nz(),(3600*ex(t,6)+130)*s,.6).l*ex(t,2.3)*2.3+g(nz(),2400).h*ex(t,34)*1.2+c(nz()*imp,1900,1.1).b*1.1)*2)}});
boomG('boom',2.6,1,.006);boomG('boom2',2.2,1.25,.009);
gen('far',3.4,nz=>{const f=svf(),g=svf(),p=osc();let w=0;return t=>{w+=(nz()-w)*.0012;return(f(g(nz(),210).l,170).l*3*(1+w*22)+S(p(40+14*ex(t,4)))*.55)*Math.min(1,t/.05)*ex(t,1.35)}});
gen('whistle',.85,nz=>{const p=osc(),f=svf();return t=>(S(p(1750-1150*(t/.8)**1.2+Math.sin(t*55)*12))*.5+f(nz(),1900-1150*t,4).b*.7)*Math.min(1,(t/.7)**1.6)*(t>.78?ex(t-.78,70):1)});
gen('whiz',.34,nz=>{const f=svf(),p=osc();return t=>(f(nz(),2900*ex(t,4.4)+300,2.4).b+W(p(520*ex(t,3)+90))*.2)*Math.sin(Math.min(1,t/.32)*Math.PI)**1.5});
const metal=(name,d,fs,k,nk,nm,pk)=>gen(name,d,nz=>{const f=svf(),p=fs.map(()=>osc());return t=>fs.reduce((s,q,i)=>s+S(p[i](q))*ex(t,k*(1+i*.45))/(1+i*.35),0)*.5+f(nz(),2600,.8).b*ex(t,nk)*nm},pk);
metal('ping',.5,[1870,2790,4310,5230],13,120,1);metal('ping2',.45,[1520,2430,3650,6100],16,130,1);metal('clank',.7,[318,533,871,1409,2203],9,60,1.6);metal('clunk',.32,[138,322,611,1210],22,55,1.8);
gen('crunch',1.1,(nz,r)=>{const ev=[0,.05,.11,.2,.29,.43].map(t=>({t,f:[240+r()*300,620+r()*700,1500+r()*1400],p:[osc(),osc(),osc()]})),f=svf(),g=svf(),p=osc(),q=osc();return t=>{let s=0;for(const e of ev)if(t>=e.t)for(let i=0;i<3;i++)s+=S(e.p[i](e.f[i]))*ex(t-e.t,13+i*7)*.36;return Math.tanh((s+f(nz(),1500*ex(t,4)+250,.8).b*ex(t,7)*1.8+W(p(170*ex(t,2.4)+38))*ex(t,5)*.4+S(q(90*ex(t,8)+40))*ex(t,8)*1.2+g(nz(),5000).h*ex(t-.1,5)*.12)*1.7)}});
gen('step',.2,nz=>{const f=svf(),g=svf();return t=>f(nz(),480).l*ex(t,36)*2.6+g(nz(),2600,.7).b*ex(Math.abs(t-.035),34)*.4});
gen('step2',.2,nz=>{const f=svf(),g=svf();return t=>f(nz(),390).l*ex(t,32)*2.6+g(nz(),2100,.7).b*ex(Math.abs(t-.05),30)*.45});
gen('stepw',.24,nz=>{const f=svf(),p=osc(),q=osc();return t=>S(p(168))*ex(t,30)+S(q(297))*ex(t,42)*.6+f(nz(),900).l*ex(t,55)*1.8});
gen('reload',1.62,nz=>{const f=[svf(),svf(),svf(),svf(),svf()],p=osc(),q=osc(),u=osc();const click=(i,t,a,fr,k,v)=>t<a?0:f[i](nz(),fr,1.6).b*ex(t-a,k)*v;return t=>click(0,t,.04,3000,95,1.3)+(t>.14&&t<.42?f[1](nz(),1400+1500*(t-.14),1).b*Math.sin((t-.14)/.28*Math.PI)*.4:0)+click(2,t,.98,1300,42,1.8)+(t>.98?S(p(150))*ex(t-.98,30)*.8:0)+click(3,t,1.24,2300,60,1.5)+(t>1.24?S(q(260))*ex(t-1.24,40)*.5:0)+(t>1.28?S(u(500+2400*(t-1.28)))*Math.sin(Math.min(1,(t-1.28)/.32)*Math.PI)*.13:0)});
gen('radio',.17,nz=>{const f=svf(),p=osc();return t=>f(nz(),1900,1.3).b*(t<.07?1:ex(t-.07,60))*.9+(t>.06&&t<.13?S(p(1240))*.55:0)});
gen('radioff',.15,nz=>{const f=svf();return t=>f(nz(),2300,1).b*Math.min(1,t/.01)*(t<.1?1:ex(t-.1,90))});
gen('hurt',.45,nz=>{const f=svf(),p=osc();return t=>Math.tanh((S(p(150*ex(t,16)+48))*ex(t,11)*1.6+f(nz(),700*ex(t,8)+150,.8).l*ex(t,18)*2)*1.8)});
gen('heart',.6,()=>{const p=osc(),q=osc();return t=>S(p(58*ex(t,5)+32))*ex(t,16)*Math.min(1,t/.012)+(t>.19?S(q(52*ex(t-.19,5)+30))*ex(t-.19,17)*Math.min(1,(t-.19)/.012)*.75:0)});
gen('splash',1,nz=>{const f=svf(),g=svf();return t=>f(nz(),1500*ex(t,3)+300,.7).b*ex(t,4.5)*Math.min(1,t/.02)+g(nz(),4500).h*ex(t,8)*.3});
gen('slide',.85,nz=>{const f=svf(),g=svf();return t=>(f(nz(),900*ex(t,2)+220,.7).b*1.6+g(nz(),3000,.7).b*.35)*Math.min(1,t/.04)*(1-t/.85)**1.3*(.8+.2*Math.sin(t*90))});
gen('cloth',.24,nz=>{const f=svf();return t=>f(nz(),1100,.6).b*Math.sin(Math.min(1,t/.22)*Math.PI)**2});
gen('whoosh',.4,nz=>{const f=svf();return t=>f(nz(),500+1500*Math.sin(Math.min(1,t/.38)*Math.PI),1.4).b*Math.sin(Math.min(1,t/.38)*Math.PI)**2});
/* a beacon waking: a drop you feel, a rising swell, and metal leaves swinging open */
gen('beacon',3.6,nz=>{const p=osc(),q=osc(),u=osc(),w=osc(),f=svf(),g=svf(),h=svf();return t=>Math.tanh(S(p(36+70*ex(t,5)))*ex(t,1.35)*1.5+f(nz(),300+1500*ex(t,7)).l*ex(t,6)*1.3+h(W(q(73.4))+W(u(73.9))+W(w(110.3))*.6,240+1500*Math.min(1,t/.9)*ex(Math.max(0,t-.9),1.6),1.6).l*Math.min(1,t/.35)*ex(Math.max(0,t-1),1.3)*.34+g(nz(),1900,3).b*ex(Math.abs(t-.16),26)*.9)},.95);
loopG('hum',2,nz=>{const p=[osc(),osc(),osc(),osc()];return t=>S(p[0](55))*.6+S(p[1](110.5))*.4+S(p[2](165))*.2*(.6+.4*Math.sin(t*6.283))+S(p[3](440))*.05*(.5+.5*Math.sin(t*12.566))},.6);
/* instruments */
const D3=146.832;
gen('taiko',1.5,nz=>{const p=osc(),q=osc(),f=svf();return t=>Math.tanh((S(p(58*ex(t,20)+62))*ex(t,4.6)*1.5+S(q(148))*ex(t,11)*.35+f(nz(),800,.8).l*ex(t,42)*2.2)*1.5)});
gen('tak',.22,nz=>{const f=svf(),p=osc();return t=>f(nz(),1700,1.6).b*ex(t,46)*1.6+S(p(410))*ex(t,42)*.6});
gen('str',.62,(nz,r)=>{const p=[-7,-3,0,4,8].map(()=>osc(r())),q=osc(r()),f=svf(),g=svf();return t=>{let s=W(q(D3/2))*.6;p.forEach((o,i)=>s+=W(o(D3*2**([-7,-3,0,4,8][i]/1200)))*.42);return g(f(s,420+2300*ex(t,8),.8).l,3800).l*Math.min(1,t/.014)*ex(t,4.2)+nz()*ex(t,130)*.12}});
gen('horn',2.4,(nz,r)=>{const p=[-5,0,5].map(()=>osc(r())),q=osc(r()),f=svf();return t=>{const e=Math.min(1,t/.13)*(t>1.5?ex(t-1.5,3.6):1),v=1+Math.sin(t*31)*.0035*Math.min(1,t);let s=W(q(D3/2*v))*.55;p.forEach((o,i)=>s+=W(o(D3*v*2**([-5,0,5][i]/1200)))*.5);return Math.tanh(f(s,240+1250*e*Math.min(1,.55+t),.9).l*1.3)*e}});
gen('pluck',1.8,nz=>{const L=Math.round(SR/(D3*2)),b=new Float32Array(L);for(let i=0;i<L;i++)b[i]=nz();let y=0;for(let k=0;k<3;k++)for(let i=0;i<L;i++)b[i]=y=y*.45+b[i]*.55;let i=0;return t=>{const j=(i+1)%L,v=b[i];b[i]=(b[i]+b[j])*.4985;i=j;return v*Math.min(1,t/.002)}});
/* loops: whole cycles only, so they join up */
loopG('heron',2,nz=>{const p=[osc(),osc(),osc(),osc()],f=svf(),g=svf();return t=>(S(p[0](184))+S(p[1](276.5))*.6+S(p[2](739))*.28+S(p[3](1106))*.2)*.35*(1+.12*S(t*6))+f(nz(),900,.8).b*1.1+g(nz(),3200,1).b*.25},.7);
loopG('rivet',2,nz=>{const p=osc(),q=osc(),f=svf(),g=svf();return t=>{const k=(t*23)%1,e=ex(k/23,70);return Math.tanh((W(p(69))*.4+S(q(46))*.25+f(nz(),520,1).b*e*2.4+g(nz(),1700,.8).b*e*1.4)*1.3)}},.7);
loopG('jet',1.6,nz=>{const f=svf(),g=svf(),p=osc();return t=>Math.tanh(f(nz(),620,.7).b*2.2+g(nz(),2600,.8).b*.8+S(p(85))*.35)},.75);
loopG('fire',3,(nz,r)=>{const f=svf(),g=svf();let c=0;return()=>{if(r()<.0011)c=.5+r();c*=.985;return f(nz(),380,.6).l*1.5+g(nz()*c,2600,1).b*2}},.7);
loopG('wind',4,nz=>{let l=0;const f=svf();return t=>{l=l*.985+nz()*.03;return l*5+f(nz(),700,.5).b*.2}},.8);
/* a whole front, heard from inside it */
loopG('battle',7,(nz,r,d)=>{const ev=[];for(let i=0;i<150;i++){let t=r()*d;const n=1+(r()*6|0),h=r();for(let k=0;k<n;k++)ev.push([(t+k*.11)%d,.1+h*.5,500+r()*1900,34+r()*20])}for(let i=0;i<11;i++)ev.push([r()*d,1.5,120+r()*90,3.2]);ev.sort((a,b)=>a[0]-b[0]);const live=[];let q=0;const tq=[...ev,...ev.map(e=>[e[0]+d,...e.slice(1)])];return t=>{while(q<tq.length&&tq[q][0]<=t){live.push({e:tq[q++],f:svf()});if(live.length>9)live.shift()}let s=0;const w=nz();for(const l of live){const a=ex(t-l.e[0],l.e[3])*l.e[1];if(a>.002){const o=l.f(w,l.e[2],1);s+=(l.e[3]<9?o.l*3:o.b)*a}}return s}},.8);
const names=Object.keys(GEN);let gi=0;(function make(){if(gi<names.length){const n=names[gi++];BUF[n]=GEN[n]();setTimeout(make,4)}})();

function audio(){if(!ac)try{ac=new (window.AudioContext||webkitAudioContext)();const G=(v,to)=>{const g=ac.createGain();g.gain.value=v;g.connect(to);return g},C=(th,ra,at,re,to)=>{const c=ac.createDynamicsCompressor();c.threshold.value=th;c.ratio.value=ra;c.attack.value=at;c.release.value=re;c.knee.value=6;c.connect(to);return c};
 const out=G(0,ac.destination),lim=C(-4,20,.001,.09,out),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=19000;lp.connect(lim);const glue=C(-17,3.2,.004,.2,lp),EQ=(ty,f,g,to)=>{const q=ac.createBiquadFilter();q.type=ty;q.frequency.value=f;q.gain.value=g;q.Q.value=.7;q.connect(to);return q},fx=G(1,EQ('highpass',48,0,EQ('lowshelf',150,-7.5,EQ('peaking',1500,3.5,EQ('highshelf',2600,8,G(.8,glue)))))),mu=G(.5,EQ('highpass',40,0,EQ('lowshelf',110,-3.5,EQ('highshelf',2000,5,glue)))),cv=ac.createConvolver();
 /* open-air echo: a few slaps off the huts and tower, then a dark tail */
 const n=ac.sampleRate*(tc()?1.1:2)|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);let y=0;for(let i=0;i<n;i++){const t=i/ac.sampleRate;y+=(Math.random()*2-1-y)*(.05+.4*Math.exp(-t*5));q[i]=y*Math.exp(-t*3.4)*.5*Math.min(1,t/.03)}for(const[t,v]of[[.083,.5],[.142,.36],[.231,.3],[.37,.2]]){const s=(t+c*.011)*ac.sampleRate|0;for(let i=0;i<220&&s+i<n;i++)q[s+i]+=(Math.random()*2-1)*v*(1-i/220)}}cv.buffer=ir;cv.connect(G(.55,glue));
 mg=G(.3,fx);A={out,lp,fx,mu,cv,B:{},n:0,last:{},muf:0}}catch(e){ac=null}ac?.resume?.()}
const buf=n=>A.B[n]||(BUF[n]?(A.B[n]=(()=>{const b=ac.createBuffer(1,BUF[n].length,SR);b.copyToChannel?b.copyToChannel(BUF[n],0):b.getChannelData(0).set(BUF[n]);return b})()):null);
/* where a sound sits: left or right, how loud, and how much the dust swallows */
function ear(x,y,z,ref){const c=cam.position,dx=x-c.x,dy=y-c.y,dz=z-c.z,D=Math.hypot(dx,dy,dz)||.01,r=(dx*Math.cos(yaw)-dz*Math.sin(yaw))/D,f=(-dx*Math.sin(yaw)-dz*Math.cos(yaw))/D;return{D,pan:clamp(r*Math.min(1,D/3),-1,1)*.88,g:1/(1+(D/ref)**1.35),lp:Math.max(420,15500*Math.exp(-D/62)*(f<0?1+f*.4:1))}}
/* snd(name, volume, [x,y,z]|null, {r pitch, j pitch spread, s echo, ref size, at delay, to bus}) */
function snd(n,v=1,p,o={}){if(!A||muted||mode=='card'||ac.state!='running')return;const now=ac.currentTime,b=buf(n);if(!b)return;const e=p?ear(...p,o.ref||9):null;if(e){v*=e.g;if(v<(A.n>40?.2:A.n>24?.07:.015))return}else if(A.n>70)return;if(!o.at&&now-(A.last[n]||-1)<(o.gap??.028))return;A.last[n]=now;
 const t=now+(o.at||0)+(e?Math.min(.5,e.D/343):0),s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=(o.r||1)*(1+(Math.random()*2-1)*(o.j??.05));g.gain.value=v;let q=s;if(e&&e.lp<14000){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=e.lp;f.Q.value=.3;q.connect(f);q=f}q.connect(g);let d=g;if(e&&ac.createStereoPanner){const w=ac.createStereoPanner();w.pan.value=e.pan;g.connect(w);d=w}d.connect(o.to||A.fx);if(o.s!==0){const w=ac.createGain();w.gain.value=(o.s??.22)*(e?1+Math.min(1.6,e.D/30):1);d.connect(w);w.connect(A.cv)}A.n++;s.onended=()=>{A.n--;g.disconnect();d.disconnect()};s.start(t);return s}
const bang=(x,y,z,v=1,r=1)=>{snd(Math.random()<.5?'boom':'boom2',v,[x,y,z],{r,j:.09,s:.4,ref:17,gap:.05});if(!A)return;const D=hyp(x-P.x,z-P.z);if(D>26)snd('far',v*.9,[x,y,z],{ref:55,j:.12,s:.3});if(D<8.5&&v>=.8)A.muf=Math.max(A.muf,1-D/12)};
/* small pure tones kept for bells and hit marks */
function tone(f,d=.2,v=.3,type='sine',to=f,at=0){if(!A||muted||ac.state!='running')return;const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(mg);o.start(t);o.stop(t+d+.05)}
const bell=(f,v=.3,d=1.6)=>[[1,1],[2.01,.5],[2.76,.35],[5.4,.15]].forEach(([m,k])=>tone(f*m,d/Math.sqrt(m),v*k));
/* running loops: engines, fire and wind */
const LOOP={};function loop(id,n,v,p,r=1,ref=14){if(!A)return;let L=LOOP[id];if(!L){if(v<=.002||!buf(n))return;L=LOOP[id]={s:ac.createBufferSource(),g:ac.createGain(),f:ac.createBiquadFilter(),w:ac.createStereoPanner?ac.createStereoPanner():null};L.s.buffer=buf(n);L.s.loop=true;L.f.type='lowpass';L.g.gain.value=0;L.s.connect(L.f);L.f.connect(L.g);if(L.w){L.g.connect(L.w);L.w.connect(A.fx)}else L.g.connect(A.fx);L.s.start(0,Math.random())}const t=ac.currentTime;let g=v,f=15000;if(p){const e=ear(...p,ref);if(L.D!=null&&L.t0<t){const vr=(e.D-L.D)/Math.max(.008,t-L.t0);L.vr=(L.vr||0)+(clamp(vr,-90,90)-(L.vr||0))*.12}L.D=e.D;L.t0=t;r*=clamp(1-(L.vr||0)/210,.62,1.55);g*=e.g;f=Math.max(500,e.lp*1.3);L.w?.pan.setTargetAtTime(e.pan,t,.05)}L.g.gain.setTargetAtTime(g,t,.07);L.f.frequency.setTargetAtTime(f,t,.08);L.s.playbackRate.setTargetAtTime(r,t,.05)}

/* ---------- the score: layers that arrive as the fight does ---------- */
const big_=()=>boss||craw.on&&craw.s=='fight';let mix=0,nb=0,bt=0,pad=null;const CH=[[0,3,7],[-4,0,3],[5,8,12],[7,11,14]],CB=[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]],CE=[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],TH=[[0,12],[3,14],[4,15],[6,12],[8,10],[11,7],[12,8],[14,10]],semi=n=>2**(n/12);
function music(){if(!A||muted||!musicOn||ac.state!='running')return;const t=ac.currentTime,play_=(n,v,r,at,s=.3)=>snd(n,v,null,{r,j:.004,s,at:Math.max(.001,at-t),to:A.mu});
 if(!pad){const f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.Q.value=.6;g.gain.value=0;f.connect(g);g.connect(A.mu);pad={f,g,o:[-9,8,-6,7,-5,5].map((c,i)=>{const o=ac.createOscillator();o.type='sawtooth';o.detune.value=c;const q=ac.createGain();q.gain.value=.17;o.connect(q);q.connect(f);o.start();return o})}}
 pad.f.frequency.setTargetAtTime(230+900*mix,t,.5);pad.g.gain.setTargetAtTime(ending?.34:.2+.12*mix,t,.6);
 if(nb<t-.5)nb=t+.06;const bpm=ending?76:big_()?116:104,st6=60/bpm/4;while(nb<t+.2){const s=bt%16,bar=bt>>4,set=ending?CE:big_()?CB:CH,c=set[(bar>>1)%4],h=mix,at=nb,last=(bar%4)==3;
  if(s==0)pad.o.forEach((o,i)=>o.frequency.setTargetAtTime(D3/2*semi(c[i>>1])*(i>3?2:1),at,.12));
  if(ending){if(s==0&&bar%2==0)for(const n of c)play_('horn',.3,semi(n),at,.6);if(s%4==0)play_('pluck',.5,semi(c[(s/4)%3]+(s==12?12:0)),at,.6);if(s==0&&bar%2==0)play_('taiko',.4,.8,at,.5)}
  else{
   if(h<.4&&bar%4<2)for(const[a,n]of TH)if(a==s&&(bar%2==0||a<8))play_('pluck',.42*(1-h*1.6),semi(n-(bar%2?5:0))*.5,at,.7);
   if(h>.26&&s%2==0){const n=c[[0,0,2,0,1,0,2,1][s/2]]-(s%8==0?12:0);play_('str',(.2+.32*h)*(s%4?.75:1),semi(n),at,.15)}
   if(big_()&&s%4==2)play_('str',.3,semi(c[0]+12),at,.15);
   if(h>.4){const k=big_()?[1,0,0,.6,0,0,.8,0,1,0,.5,0,.8,0,.6,.6]:[1,0,0,0,0,0,.7,0,0,0,.8,0,0,0,h>.7?.6:0,0];if(k[s])play_('taiko',k[s]*(.4+.5*h),s%8==0?.82:1,at,.3);if(last&&s>11)play_('taiko',.3+.13*(s-12),1.1+.07*(s-12),at,.3)}
   if(h>.6)play_('tak',(s%4==0?.3:s%2?.1:.17)*h,1+(s%3)*.05,at,.12);
   if(h>.52&&bar%4==0&&s==0){play_('horn',.4*h,semi(c[0]),at,.5);play_('horn',.3*h,semi(c[2]),at,.5)}if(h>.52&&bar%4==1){if(s==0)play_('horn',.36*h,semi(big_()?8:10),at,.5);if(s==8)play_('horn',.36*h,semi(big_()?5:8),at,.5)}if(h>.52&&bar%4==2&&s==0)play_('horn',.38*h,semi(big_()?1:7),at,.5)}
  bt++;nb+=st6}}
/* once a frame: buses, loops, footfalls, health */
let hbT=0,mixOn=0;function audioStep(d){if(!A||!P)return;const t=ac.currentTime,on=mode=='play';A.out.gain.setTargetAtTime(muted?0:.95,t,.03);A.fx.gain.setTargetAtTime(on?1:mode=='card'?0:.5,t,on?.05:.12);const talk=!$('cap').hidden;A.mu.gain.setTargetAtTime(!musicOn?0:on?(talk?.36:.5):mode=='card'&&ending?.46:.16,t,.18);
 const n=foes.filter(e=>e.hp>0&&hyp(e.x-P.x,e.z-P.z)<44).length,w=ending?0:boss&&boss.s!='dead'||craw.on&&craw.s!='dead'?1:ride?.45+.028*ride.t:crash?.78:arena?clamp(.6+n*.05,0,.92):n?clamp(.34+n*.07,0,.78):LV==2?.5:.1;if(on||ending)mix+=(w-mix)*Math.min(1,d*(w>mix?1.3:.22));if(on||ending)music();
 A.muf=Math.max(0,A.muf-d*.62);const low=on&&!P.down?sm(3.6,1,P.hp):0;A.lp.frequency.setTargetAtTime(19000*Math.pow(.045,Math.max(A.muf,P.down&&on?.75:0,low*.5)),t,A.muf>.4?.02:.12);
 if(on&&P.hp<3.6&&!P.down){hbT-=d;if(hbT<=0){hbT=.62+P.hp*.09;snd('heart',.75,null,{s:0,j:0})}}
 if(!on)return;const wk=dustAt(cam.position.z);loop('wind','wind',wk*(.3+.13*Math.sin(time*.7)+.07*Math.sin(time*1.9)),null,.85+.12*Math.sin(time*.53));loop('jet','jet',P.jet?.5:0,null,.9+P.jf*.25);{const V=P.veh&&!P.veh.dead?P.veh:null;loop('vh','heron',V&&V.fly?.5:V&&V.big?.4:0,null,V?.7+V.sp*.012:1);loop('vs','rivet',V&&V.skim?.42:0,null,V?1.1+V.sp*.03:1);let b=null,q=40;if(CQ)for(const v of veh)if(v.skim&&v!=V&&!v.dead&&v.sp>6){const D=hyp(v.x-P.x,v.z-P.z);if(D<q)q=D,b=v}loop('vn','rivet',b?.5:0,b?[b.x,b.y,b.z]:[P.x,9,P.z],1.7,10)}if(CQ){let b=null,q=1e9;for(const p of POST_){const l=hyp(p.x-P.x,p.z-P.z);if(l<q)q=l,b=p}loop('bcn','hum',.12+.5*b.op,[b.x,b.y+8,b.z],(b.own==1?.8:1)*(1+b.sw*.5),9)}else loop('bcn','hum',0,null,1);loop('battle','battle',LV==2&&!ending?.62:0,null,1);loop('ride','heron',ride?.4:0,null,.55);loop('ride2','rivet',ride?.16:0,null,.7);loop('fire','fire',wreckFire.visible?.55:0,[WX,1.4,WZ-2],1,7);
 duels.forEach((o,i)=>{for(const k of['a','b']){const g=o[k],h=!!g.jets;loop('d'+i+k,h?'heron':'rivet',g.visible?(o.down>0&&k=='a'?.6:.34):0,[g.position.x,g.position.y,g.position.z],o.down>0&&k=='a'?1.35-o.down*.12:1,15)}});
 loop('hr','heron',crash&&crash.s<2&&heron.visible?.95*(crash.s?Math.max(0,1-crash.k):1):0,[heron.position.x,heron.position.y,heron.position.z],crash&&crash.hit?.86+Math.sin(crash.t*13)*.12-(crash.t-2.7)*.05:1,24);loop('hu','rivet',hunter.visible?.95:0,[hunter.position.x,hunter.position.y,hunter.position.z],1.1,24);
 for(const e of foes)if(e.k!='drift'&&e.hp>0){const c=Math.floor((e.ph||0)/PI+.5);if(e.sc!=null&&c!=e.sc)snd('clunk',e.k=='shield'?.5:.3,[e.x,e.y,e.z],{r:e.k=='shield'?.75:1.05,j:.1,ref:6,s:.1});e.sc=c}
 for(const a of pals)if(!a.down){const c=Math.floor(a.ph/PI+.5);if(a.sc!=null&&c!=a.sc)foot(a,.16);a.sc=c}}
const foot=(a,v,own)=>snd((LV==2?a.z>24.5&&Math.abs(a.x)<3.2||Math.abs(a.z+88)<1.1||Math.abs(a.z+115)<1.1:a.z<-73.4&&a.z>-112.4||a.z<-154&&a.z>-173)?'stepw':Math.random()<.5?'step':'step2',v,own?null:[a.x,a.y,a.z],{j:.12,s:.04,ref:5,gap:own?0:.045});
const at3=(e,h=1.3)=>[e.x,(e.y||0)+h,e.z];
for(const e of['pointerdown','keydown'])addEventListener(e,()=>{if(ac&&ac.state!='running'&&!document.hidden)ac.resume?.()});
