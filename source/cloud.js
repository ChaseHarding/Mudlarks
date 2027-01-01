/* ========== volumetric clouds, the shadows they throw, and the shafts that come through the gaps ========== */
const CLB=150,CLT=285,CLW=320;
/* a tiling block of cloud noise, drawn once on the graphics card: billows in red, fine cauliflower in green */
const cldN=(()=>{if(!POST||!GL2)return null;const N=64,S=512,rt=new T.WebGLRenderTarget(S,S,{depthBuffer:false}),px=new Uint8Array(S*S*4),out=new Uint8Array(N*N*N*4);run(pass({},`
float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p,float n){vec3 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);
#define G(a,b,c) h1(mod(i+vec3(a,b,c),n)+n)
return mix(mix(mix(G(0,0,0),G(1,0,0),f.x),mix(G(0,1,0),G(1,1,0),f.x),f.y),mix(mix(G(0,0,1),G(1,0,1),f.x),mix(G(0,1,1),G(1,1,1),f.x),f.y),f.z);}
float wo(vec3 p,float n){vec3 i=floor(p),f=p-i;float d=9.;for(int z=-1;z<2;z++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec3 g=vec3(float(x),float(y),float(z)),c=mod(i+g,n)+n*3.;vec3 r=g+vec3(h1(c),h1(c+41.),h1(c+89.))-f;d=min(d,dot(r,r));}return 1.-clamp(sqrt(d),0.,1.);}
void main(){vec2 q=floor(gl_FragCoord.xy);vec2 t=floor(q/64.);vec3 p=(vec3(q-t*64.,t.x+t.y*8.)+.5)/64.;
 float pe=vn(p*4.,4.)*.5+vn(p*8.,8.)*.28+vn(p*16.,16.)*.14+vn(p*32.,32.)*.08,wf=wo(p*4.,4.)*.6+wo(p*8.,8.)*.28+wo(p*16.,16.)*.12;
 float b=clamp((pe-(1.-wf)*.55)/(1.-(1.-wf)*.55)*1.25,0.,1.),d=wo(p*6.,6.)*.55+wo(p*12.,12.)*.3+wo(p*24.,24.)*.15;gl_FragColor=vec4(b,d,vn(p*3.+7.,3.)*.6+vn(p*6.+3.,6.)*.4,1.);}`),rt);rn.readRenderTargetPixels(rt,0,0,S,S,px);rn.setRenderTarget(null);rt.dispose();
 for(let z=0,o=0;z<N;z++)for(let y=0;y<N;y++){const s=(((z>>3)*64+y)*S+(z&7)*64)*4;out.set(px.subarray(s,s+256),o);o+=256}
 const t=new T.DataTexture3D(out,N,N,N);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.needsUpdate=true;return t})();
const CLDF=`uniform highp sampler3D cn;uniform float t,cv;
float cld(vec3 p,bool fine){float h=(p.y-${CLB}.)/${CLT-CLB}.;if(h<0.||h>1.)return 0.;vec3 q=p+vec3(t*4.2,0.,t*1.5)+vec3(h*26.,0.,h*9.);
 float w=texture(cn,vec3(q.xz/1750.,.31)).b,b=texture(cn,q/vec3(470.,330.,470.)+vec3(.1,.37,.2)).r;float c=clamp(cv+(w-.5)*1.15,0.,1.);
 float top=mix(.42,1.,smoothstep(.35,.75,w+b*.25)),sh=smoothstep(0.,.14,h)*smoothstep(top,top*.3,h);float d=b*sh-(1.-c);if(d<=0.)return 0.;d/=max(c,.12);
 if(fine){float e=texture(cn,q/vec3(92.,74.,92.)+vec3(0.,-t*.006,0.)).g,e2=texture(cn,q/31.).g;e=e*.64+e2*.36;d-=(1.-e)*.62*(1.-clamp(d,0.,1.)*.6);}
 return clamp(d*4.2,0.,1.);}
`;
const cU={cn:U(cldN),t:U(0),cv:U(.6),iP:U(new T.Matrix4),cW:U(new T.Matrix4),pV:U(new T.Matrix4),cp:U(new T.Vector3),sd:U(SUN),mo:moodU,a:U(null),hk:U(0),fr:U(0),dt:U(0),px:U(new T.Vector2)};
const cldP=(n,m,hist)=>pass(cU,`${CLDF}uniform mat4 iP,cW,pV;uniform vec3 cp,sd;uniform float mo,hk,fr,dt;uniform sampler2D a;uniform vec2 px;
float hg(float c,float g){return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5);}
void main(){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+fr*.61803399);vec2 jt=vec2(fract(fr*.7548777),fract(fr*.5698403))-.5;
 vec4 f=iP*vec4((v+jt*px*.9)*2.-1.,1.,1.);vec3 d=normalize((cW*vec4(normalize(f.xyz/f.w),0.)).xyz);if(d.y<.022){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 float s0=max((${CLB}.-cp.y)/d.y,0.),s1=max((${CLT}.-cp.y)/d.y,0.);if(s0>3600.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 float L=min(s1-s0,900.),ds=L/${n}.,mu=dot(d,sd);vec3 l=normalize(vec3(sd.x,max(sd.y,.3),sd.z));
 float ph=mix(hg(mu,.72),hg(mu,-.18),.55)*.5+.16;ph=min(ph,2.6);
 vec3 S=mix(vec3(1.25,.66,.42),vec3(1.24,.96,.67),mo),Ab=mix(vec3(.33,.2,.31),vec3(.335,.305,.305),mo),At=mix(vec3(.62,.42,.47),vec3(.55,.53,.52),mo);
 float T0=1.,wd=0.,ws=0.;vec3 C=vec3(0.);float s=s0+ds*j;int em=0;
 for(int i=0;i<${n};i++){vec3 p=cp+d*s;float k=cld(p,false);if(k>0.)k=cld(p,true);
  if(k>.004){float od=0.,st=7.;vec3 q=p;for(int m=0;m<${m};m++){q+=l*st;od+=cld(q,m<2)*st;st*=1.75;}
   float h=(p.y-${CLB}.)/${CLT-CLB}.,be=exp(-od*.05)+.32*exp(-od*.013),pw=1.-.55*exp(-k*3.2);vec3 li=S*be*pw*(ph+.34)+mix(Ab,At,h)*(.62+.38*(1.-k));
   float tr=exp(-k*.052*ds);C+=T0*(1.-tr)*li;wd+=s*T0*(1.-tr);ws+=T0*(1.-tr);T0*=tr;if(T0<.015){T0=0.;break;}}
  s+=ds;}
 /* far clouds sink into the haze */
 float D=ws>0.?wd/ws:s0+40.,fa=exp(-max(D-260.,0.)/1050.)*smoothstep(.022,.085,d.y);C*=fa;T0=1.-(1.-T0)*fa;vec4 o=vec4(C,T0);
 ${hist?`if(hk>.5){vec4 q=pV*vec4(cp+d*min(D,1600.)+vec3(4.2,0.,1.5)*dt,1.);vec2 u=q.xy/q.w*.5+.5;if(q.w>0.&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)o=mix(texture2D(a,u),o,.085);}`:''}gl_FragColor=o;}`);
/* what the sun sees through the clouds, laid flat on the ground around the camera */
const csU={cn:cU.cn,t:cU.t,cv:cU.cv,ct:U(new T.Vector2)},csP=pass(csU,`${CLDF}uniform vec2 ct;void main(){vec2 g=ct+(v-.5)*${2*CLW}.;vec3 l=vec3(-.468,.468,-.749)/.468;float o=0.;for(int i=0;i<8;i++){float y=${CLB}.+(float(i)+.5)*${(CLT-CLB)/8};o+=cld(vec3(g.x,0.,g.y)+l*y,false);}o*=${(CLT-CLB)/8};gl_FragColor=vec4(vec3(exp(-o*.045)),1.);}`);
/* shafts in the picture itself: light from the open sky smeared away from the sun */
const grU={dp:U(null),cl:U(null),s:U(new T.Vector3),as:U(1),cn:U(cldN),t:cU.t},grP=pass(grU,`uniform highp sampler3D cn;uniform float t;uniform sampler2D dp,cl;uniform vec3 s;uniform float as;
float src(vec2 u){float z=texture2D(dp,u).r,w=1./(1./.08-z*(1./.08-1./1400.));vec2 q=(u-s.xy)*vec2(as,1.);float r=dot(q,q);return smoothstep(430.,500.,w)*smoothstep(.12,.95,texture2D(cl,u).a)*(.5*exp(-r*5.)+.45*exp(-r*60.));}
void main(){vec2 d=(s.xy-v)*.92;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.,w=1.,W=0.;for(int i=0;i<40;i++){vec2 u=v+d*(float(i)+j)/40.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)o+=src(u)*w;W+=w;w*=.968;}o=o/W;float an=atan(s.y-v.y,(s.x-v.x)*as),bm=texture(cn,vec3(cos(an)*.9,sin(an)*.9,t*.006)).r*.6+texture(cn,vec3(cos(an)*2.3,sin(an)*2.3,.5-t*.009)).b*.4;o*=mix(1.,.25+1.9*smoothstep(.3,.62,bm),smoothstep(.03,.3,length((s.xy-v)*vec2(as,1.))));gl_FragColor=vec4(vec3(o*s.z),1.);}`),
g2U={a:U(null),s:grU.s},g2P=pass(g2U,`uniform sampler2D a;uniform vec3 s;void main(){vec2 d=(s.xy-v)*.05;float o=0.;for(int i=0;i<9;i++)o+=texture2D(a,v+d*(float(i)-3.)/9.).r;gl_FragColor=vec4(vec3(o/9.),1.);}`);
const cldM=[cldP(12,2,1),cldP(20,3,1),cldP(40,5,1)],CSR=POST&&GL2?new T.WebGLRenderTarget(tc()?128:256,tc()?128:256,{depthBuffer:false}):null;
let Cl0=null,Cl1=null,Gr0=null,Gr1=null,cFr=0,cHk=0,cT0=0;const pVP=new T.Matrix4;
function cldSize(w,h,o){[Cl0,Cl1,Gr0,Gr1].forEach(b=>b&&b.dispose());const q=Math.max(2,w/(vq>1?820:vq?460:380)),m=(k,oo)=>new T.WebGLRenderTarget(Math.max(2,w/k|0),Math.max(2,h/k|0),oo);Cl0=m(q,o);Cl1=m(q,o);const g=Math.max(3,w/(vq>1?560:360));Gr0=m(g,o);Gr1=m(g,o);cHk=0}
function clouds(){if(!cldN||!Cl0)return;const u=cU;u.t.value=time;u.iP.value.copy(cam.projectionMatrixInverse);u.cW.value.copy(cam.matrixWorld);u.cp.value.setFromMatrixPosition(cam.matrixWorld);u.pV.value.copy(pVP);u.hk.value=cHk;u.fr.value=cFr++%1024;u.dt.value=time-cT0;u.a.value=Cl1.texture;u.px.value.set(1/Cl0.width,1/Cl0.height);run(cldM[vq],Cl0);[Cl0,Cl1]=[Cl1,Cl0];cHk=1;cT0=time;pVP.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
 /* Cl1 now holds this frame */
 const st=2*CLW/CSR.width;csU.ct.value.set(Math.round(cam.position.x/st)*st,Math.round(cam.position.z/st)*st);run(csP,CSR);DU.cS.value=CSR.texture;DU.cC.value.copy(csU.ct.value);
 sv.copy(SUN).multiplyScalar(600).add(cam.position).applyMatrix4(cam.matrixWorldInverse);const fr=sv.z<0;sv.applyMatrix4(cam.projectionMatrix);const far=Math.max(Math.abs(sv.x),Math.abs(sv.y));grU.s.value.set(sv.x*.5+.5,sv.y*.5+.5,fr?clamp(2.1-far,0,1):0);grU.dp.value=RT.depthTexture;grU.cl.value=Cl1.texture;grU.as.value=cam.aspect;run(grP,Gr0);g2U.a.value=Gr0.texture;run(g2P,Gr1)}
