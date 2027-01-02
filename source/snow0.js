/* ========== Whitefall: the shape of the pass ========== */
const SNW=SN?(()=>{
const r2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(r2(i,j)*(1-u)+r2(i+1,j)*u)*(1-v)+(r2(i,j+1)*(1-u)+r2(i+1,j+1)*u)*v},
 fb=(x,y,o=5)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(x,y);t+=a;const X=x*1.62+y*1.18+3.1;y=y*1.62-x*1.18+7.7;x=X;a*=.5}return s/t},
 rg=(x,y,o=6)=>{let s=0,a=.5,w=1,t=0;for(let i=0;i<o;i++){let r=1-Math.abs(vn(x,y)*2-1);r*=r;s+=a*r*w;t+=a;w=clamp(r*1.8,0,1);const X=x*1.62+y*1.18+3.1;y=y*1.62-x*1.18+7.7;x=X;a*=.5}return s/t},
 ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const RX=z=>82+16*Math.sin(z*.031+.6),LK=(x,z)=>hyp(x/60,(z+32)/27)+(.5-fb(x*.05,z*.05+9))*.28,
 nsx=z=>-3*Math.sin(z*.09),ewz=x=>-100+4*Math.sin(x*.07),
 tun=(x,z)=>Math.min(hyp(x/21,(z+100)/17),Math.abs(x-nsx(z))/6.2+(Math.abs(z+100)>52?9:0),Math.abs(z-ewz(x))/5.6+(Math.abs(x)>74?9:0));
/* ramps up to the ledge, as directions from its middle */
const RMP=[[.72,.69],[.98,-.2],[-.1,-1]],LX=-118,LZ=-102,GF=[[-196,-28],[198,-150]];
const ledge=(x,z)=>{const dx=x-LX,dz=z-LZ,d=hyp(dx,dz)||1;if(d>70)return 0;let k=0;for(const[a,b]of RMP){const u=dx*a+dz*b,v=Math.abs(dx*b-dz*a);if(u>0)k=Math.max(k,ss(13,7,v))}const q=d+(fb(x*.05,z*.05)-.5)*6*(1-k);return ss(30+mix(6,34,k),30,q)};
const wh=(x,z,nc)=>{let h=(fb(x*.018+5,z*.018)-.5)*9+(fb(x*.07,z*.07)-.5)*1.3+1.2;h+=ss(-120,-190,z)*5;h=Math.max(h,-1);
 // the landing ground, flat as a table
 h=mix(h,0,ss(50,30,Math.abs(x))*ss(-2,7,z)*ss(64,46,z));
 h=mix(h,15+(fb(x*.05,z*.05)-.5)*.8,ledge(x,z));
 const rv=Math.abs(x-RX(z))+(fb(x*.08,z*.08)-.5)*6;h=mix(h,-2.6,ss(20,8,rv)*ss(-16,-26,z)*ss(-214,-204,z));h=mix(h,-2.6,ss(1.2,.92,LK(x,z))*ss(1,-4,z));
 h=mix(h,.5,ss(14.5,8.5,hyp(x,z+14)));h=mix(h,4,ss(32,20,hyp(x-124,z+106)));
 const mx=x/64,mz=(z+102)/36,tu=tun(x,z);if(Math.abs(mx)<1.4&&Math.abs(mz)<1.6){const md=Math.pow(mx*mx*mx*mx+mz*mz*mz*mz,.25)+(fb(x*.035+2,z*.035)-.5)*.34,M=ss(1.06,.38,md)*(20+34*rg(x*.014+1.3,z*.014+2.2))+ss(1.1,.9,md)*9;
  if(nc)h+=M;else{const hb=h;h+=M*ss(1,1.16,tu);if(tu<1.16){const fl=mix(.3,hb,Math.min(1,ss(38,52,Math.abs(z+100))+ss(56,72,Math.abs(x))));h=mix(fl+(fb(x*.3,z*.3)-.5)*.2,h,ss(1,1.16,tu))}}}
 const w=ss(205,285,Math.abs(x)+(fb(x*.02,z*.02+30)-.5)*40),n=ss(-204,-262,z+(fb(x*.022+8,z*.02)-.5)*30*ss(34,60,Math.abs(x))),s=ss(70,150,z)*ss(140,200,Math.abs(x))+ss(300,420,z);
 if(w>0||n>0||s>0){const R=rg(x*.0062+.4,z*.0062+.9,7),R2=rg(x*.02+3,z*.02+1,4);h+=w*(10+88*R+R2*20)+(1-w)*n*(34+70*R+R2*16)+Math.min(1,s)*(1-w)*(14+70*R)}
 for(const[a,b]of GF){const d=hyp(x-a,z-b);if(d<44)h=mix(h,2.5,ss(40,19,d))}
 if(Math.abs(x)<48&&z<-150&&z>-232){const k=ss(47,41,Math.abs(x))*ss(-226,-222,z)*ss(-150,-170,z);h=mix(h,5,k)}if(Math.abs(x)<17&&z<-215&&z>-246)h=mix(h,4.8,ss(16.5,14.5,Math.abs(x))*ss(-242,-238,z));return h};
/* rock overhead: ceiling below, mountainside above */
const ceil=(x,z)=>{const t=tun(x,z),c=hyp(x/21,(z+100)/17),e=clamp(t/1.14,0,1);return Math.max(.2,(7.5*Math.pow(1-e**4,.5)+(c<1?12*Math.pow(1-c*c,.6):0))+(rg(x*.13,z*.13,4)-.45)*(c<1?3.4:1.7))};
const X0=-78,Z0=-160,st=.8,nx=195,nz=145,CE=new Float32Array((nx+1)*(nz+1)).fill(-1),LD=new Float32Array((nx+1)*(nz+1)).fill(-1),UN=new Float32Array((nx+1)*(nz+1));
for(let j=0,k=0;j<=nz;j++)for(let i=0;i<=nx;i++,k++){const x=X0+i*st,z=Z0+j*st,t=tun(x,z);if(t>1.42)continue;const u=UN[k]=wh(x,z,1);if(u<8.4||hyp(x,z+100)<7.2)continue;CE[k]=ceil(x,z);LD[k]=Math.max(u+.12,CE[k]+1.2)}
const ri=(x,z)=>{const i=Math.round((x-X0)/st),j=Math.round((z-Z0)/st);if(i<0||j<0||i>nx||j>nz)return-1;const k=j*(nx+1)+i;return CE[k]>=0&&tun(x,z)<1.16?k:-1};
const snow=m=>{m.onBeforeCompile=s=>{let f=s.fragmentShader;const R=(a,b)=>{f=f.replace(a,b)};
 R('smoothstep(.085,.25,sl+(r.x-.42)*.24+(mc.w-.5)*.14+vDe.x*.17)','smoothstep(.27,.4,sl+(r.x-.42)*.42+(mc.w-.5)*.2)');R('*(1.-rk);\n','*0.;\n');
 R('mix(vec3(.43,.335,.275),vec3(.66,.53,.42)','mix(vec3(.15,.17,.215),vec3(.33,.365,.43)');R('vec3(.30,.245,.225)','vec3(.1,.12,.17)');R('sc_*vec3(.84,.79,.76)','sc_*vec3(.86,.93,1.)');
 R('vec3 gs=vec3(s.x*.62+s2.x*1.2,0.,s.y*.62+s2.y*1.2);','vec3 gs=vec3(s.x*.2+s2.x*.55,0.,s.y*.2+s2.y*.55);');R('roughnessFactor=mix(mix(.95,.84,gm),','roughnessFactor=mix(.92,');R('wN.y+ (1.-r.x)*.2)*.55','wN.y+(1.-r.x)*.3)*1.');s.fragmentShader=f};return m};
return{r2,fb,rg,ss,mix,RX,LK,nsx,ewz,tun,wh,ceil,CE,LD,X0,Z0,st,nx,nz,ri,snow,RMP,LX,LZ,drums:[[-8,-192],[-6.6,-190.6],[20,-204],[21.4,-202.8],[132,-112],[133.4,-110.6],[-126,-112],[14,-152],[15.4,-151],[-16,-186]]}})():null;
const roofed=(x,z)=>SN&&x<1000&&Math.abs(x)<80&&SNW.ri(x,z)>=0,
 /* ground for somebody at this height: the tunnel floor, or the mountain if they are above it */
 gyA=(x,z,y)=>{if(SN&&Math.abs(x)<80){const k=SNW.ri(x,z);if(k>=0&&y>SNW.CE[k]+.3)return SNW.LD[k]}return gy(x,z)},
 gyT=(x,z)=>{if(SN&&Math.abs(x)<80){const k=SNW.ri(x,z);if(k>=0)return SNW.LD[k]}return gy(x,z)},
 rock=(x,y,z)=>{if(!SN||Math.abs(x)>80)return false;const k=SNW.ri(x,z);return k>=0&&y>=SNW.CE[k]&&y<=SNW.LD[k]};
/* too steep to walk: slide along the foot of it instead */
function slopeS(o,ox,oz){if(!SN||o.x>1000)return;const dx=o.x-ox,dz=o.z-oz,l=hyp(dx,dz);if(l<1e-4||l>3)return;const y=o.y||0,g0=gyA(ox,oz,y),ux=dx/l,uz=dz/l,g1=gyA(ox+ux*.7,oz+uz*.7,y);if((g1-g0)/.7<1.2||y>g1)return;const gx=gyA(ox+.6,oz,y)-gyA(ox-.6,oz,y),gz=gyA(ox,oz+.6,y)-gyA(ox,oz-.6,y),gl=hyp(gx,gz)||1,nx=gx/gl,nz=gz/gl,k=dx*nx+dz*nz;if(k>0){o.x=ox+dx-nx*k;o.z=oz+dz-nz*k}if(gyA(o.x,o.z,y)-g0>.3){o.x=ox;o.z=oz}}
/* ---------- finding a way: two maps of where feet and vehicles can go, and a remembered route field per destination ---------- */
const NV={w:228,z0:-214,nx:228,nz:125,T:null,N:null,F:new Map};
const nvI=(x,z)=>{const i=Math.floor((x+NV.w)/2),j=Math.floor((z-NV.z0)/2);return i<0||j<0||i>=NV.nx||j>=NV.nz?-1:j*NV.nx+i},nvX=k=>(k%NV.nx)*2+1-NV.w,nvZ=k=>(k/NV.nx|0)*2+1+NV.z0;
const navT=(k,x,z)=>{if(!SN||!NV.T)return true;const i=nvI(x,z);return i>=0&&!!NV.T[k][i]},navOK=(k,x,z)=>{if(!SN||!NV.N)return true;const i=nvI(x,z);return i>=0&&NV.N[k][i]==2};
function navBuild(){NV.F.clear();nvG.forEach(m=>m.clear());const n=NV.nx*NV.nz;NV.T=[0,1].map(()=>new Uint8Array(n));NV.N=[];const G=hgt;
 for(let k=0;k<n;k++){const x=nvX(k),z=nvZ(k),s=hyp(G(x+1,z)-G(x-1,z),G(x,z+1)-G(x,z-1))/2,r=SNW.tun(x,z)<1.3&&Math.abs(x)<66&&Math.abs(z+101)<42;NV.T[0][k]=s<1.02?1:0;NV.T[1][k]=s<.86&&!r?1:0}
 for(const c of[0,1]){const N=NV.T[c].slice(),pad=c?2.6:.7;if(c)for(let k=0;k<n;k++)if(NV.T[1][k])for(const d of[1,-1,NV.nx,-NV.nx])if(k+d>=0&&k+d<n&&!NV.T[1][k+d]){N[k]=0;break}
  for(const b of BL){if(b.h-gy(b.x,b.z)<(c?1.9:.7))continue;const i0=Math.floor((b.x-b.hw-pad+NV.w)/2),i1=Math.floor((b.x+b.hw+pad+NV.w)/2),j0=Math.floor((b.z-b.hd-pad-NV.z0)/2),j1=Math.floor((b.z+b.hd+pad-NV.z0)/2);for(let j=Math.max(0,j0);j<=Math.min(NV.nz-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(NV.nx-1,i1);i++){const k=j*NV.nx+i;if(Math.abs(nvX(k)-b.x)<b.hw+pad&&Math.abs(nvZ(k)-b.z)<b.hd+pad)N[k]=0}}
  // only ground that joins up with the landing counts as open: marked 2
  const q=[nvI(6,20)];N[q[0]]=2;for(let a=0;a<q.length;a++){const k=q[a],x=k%NV.nx;for(const d of[1,-1,NV.nx,-NV.nx]){const m=k+d;if(m<0||m>=n||N[m]!=1||d==1&&x==NV.nx-1||d==-1&&!x)continue;N[m]=2;q.push(m)}}NV.N[c]=N}}
function nearOK(c,x,z){if(navOK(c,x,z))return[x,z];for(let r=2;r<60;r+=2)for(let i=0;i<12;i++){const a=i*TAU/12+r,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;if(navOK(c,X,Z))return[X,Z]}return[x,z]}
const nvG=[new Map,new Map];
function navF(c,tx,tz){const t_=nvI(tx,tz);let g=nvG[c].get(t_);if(g==null){const[gx,gz]=nearOK(c,tx,tz);g=nvI(gx,gz);nvG[c].set(t_,g)}const key=c*1e6+g;let f=NV.F.get(key);if(f){NV.F.delete(key);NV.F.set(key,f);return f}if(NV.tm==time&&++NV.nw>2)return null;if(NV.tm!=time){NV.tm=time;NV.nw=1}
 const n=NV.nx*NV.nz,N=NV.N[c],D=new Uint16Array(n).fill(65535),B=[[g]];D[g]=0;const dd=[[1,5],[-1,5],[NV.nx,5],[-NV.nx,5],[NV.nx+1,7],[NV.nx-1,7],[1-NV.nx,7],[-1-NV.nx,7]];
 for(let u=0;u<B.length;u++){const L=B[u];if(!L)continue;for(const k of L){if(D[k]!=u)continue;const x=k%NV.nx;for(const[d,w]of dd){const m=k+d;if(m<0||m>=n||!N[m]||Math.abs(m%NV.nx-x)>1)continue;const v=u+w;if(v<D[m]){if(w==7&&(!N[k+(m%NV.nx-x)]||!N[m-(m%NV.nx-x)]))continue;D[m]=v;(B[v]=B[v]||[]).push(m)}}}B[u]=null}
 if(NV.F.size>=120)NV.F.delete(NV.F.keys().next().value);NV.F.set(key,D);return D}
const navL=(c,x,z,tx,tz)=>{const N=NV.N[c],l=hyp(tx-x,tz-z),n=Math.ceil(l/1.4);for(let i=1;i<=n;i++){const k=nvI(x+(tx-x)*i/n,z+(tz-z)*i/n);if(k<0||!N[k])return i>=n-1&&c==0;}return true};
function navTo(c,x,z,tx,tz){if(!NV.N||x>1000)return[tx,tz];if(hyp(tx-x,tz-z)<2.5||navL(c,x,z,tx,tz))return[tx,tz];/* far away, everybody bound for the same patch of ground shares one field */
 const far=hyp(tx-x,tz-z)>26,D=navF(c,far?Math.round(tx/12)*12:tx,far?Math.round(tz/12)*12:tz);if(!D)return[tx,tz];let k=nvI(clamp(x,-226,226),clamp(z,-212,34));if(k<0)return[tx,tz];if(D[k]==65535){let b=-1,q=1e9;for(let j=-3;j<4;j++)for(let i=-3;i<4;i++){const m=nvI(x+i*2,z+j*2);if(m>=0&&D[m]<65535){const e=(i*i+j*j)*12+D[m];if(e<q)q=e,b=m}}if(b<0)return[tx,tz];if(!c)return[nvX(b),nvZ(b)];k=b}
 let o=k;for(let s=0;s<9;s++){let b=k,q=D[k];for(const d of[1,-1,NV.nx,-NV.nx,NV.nx+1,NV.nx-1,1-NV.nx,-1-NV.nx]){const m=k+d;if(m>=0&&m<D.length&&D[m]<q&&Math.abs(m%NV.nx-k%NV.nx)<2)q=D[m],b=m}if(b==k)break;k=b;if(s&&!navL(c,x,z,nvX(k),nvZ(k))&&(!c||hyp(nvX(o)-x,nvZ(o)-z)>4.5))break;o=k}return[nvX(o),nvZ(o)]}
/* vehicles stop at cliffs and cave mouths */
function vehStop(V,ox,oz){if(!SN||navT(1,V.x,V.z)||!navT(1,ox,oz))return null;const x=V.x,z=V.z;if(navT(1,x,oz)){V.z=oz;return[0,Math.sign(oz-z)||1]}if(navT(1,ox,z)){V.x=ox;return[Math.sign(ox-x)||1,0]}V.x=ox;V.z=oz;const l=hyp(ox-x,oz-z)||1;return[(ox-x)/l,(oz-z)/l]}
const gfV=V=>{let p;for(let i=0;i<14;i++){p=goalFor(V.side,V.x,V.z);if(!SN||!p||p.l!='C')break}return SN&&p&&p.l=='C'?CQ.p[V.side?4:0]:p};
/* a short cloak for the soldiers in the crowd, added to the model before its frames are baked */
function mantle(a){const P=[],I=[],C=[],F=[],W=6,H_=4;for(let j=0;j<=H_;j++)for(let i=0;i<=W;i++){const u=i/W*2-1,v=j/H_,t=PI+u*1.06,r=.25+.1*v+(Math.abs(u)<.6?.12*Math.sin(Math.min(1,v*2.2)*PI/2):.02);P.push(Math.sin(t)*r*1.18,1.47-.74*v,Math.cos(t)*r-.02)}for(let j=1;j<=H_;j++)for(let i=1;i<=W;i++){const b=j*(W+1)+i;for(const q of[[b-W-2,b-W-1,b-1],[b-1,b-W-1,b]])for(const o of[q,[q[0],q[2],q[1]]]){I.push(...o.map(k=>k+a.v));const k=j==1?235:118;C.push(k,k,k);F.push(j==1?0:255,0,0,0)}}
 const n=P.length/3,cat=(x,y)=>{const o=new x.constructor(x.length+y.length);o.set(x);o.set(y,x.length);return o};return{v:a.v+n,f:a.f+I.length/3,P:cat(a.P,P),I:cat(a.I,I),S:cat(a.S,Array.from({length:n*2},()=>1)),W:cat(a.W,Array.from({length:n*2},(_,i)=>i%2?0:255)),C:cat(a.C,C),F:cat(a.F,F)}}
