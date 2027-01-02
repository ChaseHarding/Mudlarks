import re
# Whitefall: every place the game assumes it is on the desert shore
def snow(h,E,w):
    J=E+"\x00"+w
    def P(a,b,n=1):
        nonlocal J
        assert J.count(a)==n,(J.count(a),a[:140]);J=J.replace(a,b)
    def F(name,sub,n=None):
        nonlocal J
        i=J.index('function '+name+'(');j=J.index('\nfunction ',i+5) if '\nfunction ' in J[i+5:] else len(J)
        a=J[i:j];b=sub(a);assert a!=b,name;J=J[:i]+b+J[j:]
    P("const tc=()=>document.body.classList.contains('tc');\n","""const tc=()=>document.body.classList.contains('tc');
/* which battlefield: the page builds one at a time, so each can be as rich as it likes */
const SN=(()=>{const q=location.hash;if(/whitefall/i.test(q))return 1;if(/strand/i.test(q))return 0;try{return localStorage.getItem('mudlarks_map')=='1'?1:0}catch(e){return 0}})(),DST=SN?'#e4eef8':'#c9a283';
""")
    # ---- the ground
    P("const GZ=-65,","const GZ=SN?900:-65,")
    P("const TGS=PH?2.35:1.25,",open('snow0.js').read()+"const TGS=PH?2.35:1.25,")
    P("HM[k]=hgt0(-310","HM[k]=(SN?SNW.wh:hgt0)(-310")
    P("const hgt=(x,z)=>{","const hgt=(x,z)=>SN?Math.max(-1.55,hgR(x,z)):hgR(x,z),hgR=(x,z)=>{")
    P("envMapIntensity:.3}),7);","envMapIntensity:.3}),7);if(SN){SNW.snow(terrM);terrM.roughness=.7;terrM.envMapIntensity=.55}")
    P("ae[i*4]=ridge(x,z);ae[i*4+1]=craS(x,z);","if(SN){const q=.9+.1*n2(x*.1,z*.1);c.set([.77*q,.85*q,.93*q],i*3);continue}ae[i*4]=ridge(x,z);ae[i*4+1]=craS(x,z);")
    P("PL.push({x:0,z:-97,hw:310,hd:131,y:0});","const snT=L2.children.length;\nPL.push({x:0,z:-97,hw:310,hd:131,y:0});")
    i=J.index("/* ========== the fleets: armoured capital ships");J=J[:i]+open('snow1.js').read()+J[i:]
    P("[[-120,72,-250],[110,88,-300]].map","[[-120,SN?138:72,-250],[110,SN?146:88,-300]].map")
    P(".slice(0,PH?2:3).map(([x,z,s,r],i)=>{const o=mkCruc",".slice(0,SN?0:PH?2:3).map(([x,z,s,r],i)=>{const o=mkCruc")
    P("gy=(x,z)=>x>1000?hullG(x,z):","gy=(x,z)=>x>1000?hullG(x,z):SN?hgt(x,z):")
    P("function extraH(x,z){return x>1000?hullG(x,z):","function extraH(x,z){return x>1000?hullG(x,z):SN?0:")
    P("const land=(x,z)=>","const land=(x,z)=>SN?hgt(x,z):")
    P("const camG=(x,z)=>","const camG=(x,z)=>SN&&x<1000?gyA(x,z,P.y+1):")
    P("if(CQ&&b<=0){const g=gy(x,z);return g>y+2.4?-99:g}","if(CQ&&b<=0){const g=SN?gyA(x,z,y):gy(x,z);return g>y+2.4?-99:g}")
    P("if(CQ)scramble(d);","if(CQ)SN?slopeS(P,P.x-P.vx*d,P.z-P.vz*d):scramble(d);")
    P("P.vy-=20*d;P.y+=P.vy*d;","P.vy-=20*d;P.y+=P.vy*d;if(SN&&P.x<1000){const k=Math.abs(P.x)<80?SNW.ri(P.x,P.z):-1;if(k>=0&&py<SNW.CE[k]&&P.y>SNW.CE[k]-1.95){P.y=Math.max(SNW.CE[k]-1.95,gy(P.x,P.z));P.vy=Math.min(P.vy,0)}}")
    P("if(CQ&&extraH(x,z)>.3&&gy(x,z)>y0+(y1-y0)*k+.1)return false;","if(CQ&&(SN?gy(x,z)>y0+(y1-y0)*k+.1||rock(x,y0+(y1-y0)*k,z):extraH(x,z)>.3&&gy(x,z)>y0+(y1-y0)*k+.1))return false;")
    P("if(CQ&&extraH(x,z)>.3&&gy(x,z)>y)return false;","if(CQ&&(SN?gy(x,z)>y||rock(x,y,z):extraH(x,z)>.3&&gy(x,z)>y))return false;")
    P("if(o[1]+d[1]*t<gy(o[0]+d[0]*t,o[2]+d[2]*t)){","if(o[1]+d[1]*t<gy(o[0]+d[0]*t,o[2]+d[2]*t)||rock(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t)){")
    P("let h=b.y<gy(b.x,b.z)+.1;","let h=b.y<gy(b.x,b.z)+.1||rock(b.x,b.y,b.z);")
    P("if(b.y<gy(b.x,b.z)+.3||","if(b.y<gy(b.x,b.z)+.3||rock(b.x,b.y,b.z)||")
    P("if(s.y<.05+(CQ?gy(s.x,s.z):0)","if(SN&&rock(s.x,s.y,s.z)){s.l=0;continue}if(s.y<.05+(CQ?gy(s.x,s.z):0)")
    P("if(y<Math.max(-1.8,floorAt(x,z,y+1),CQ?camG(x,z):-9)+.25||","if(y<Math.max(-1.8,floorAt(x,z,y+1),CQ?camG(x,z):-9)+.25||SN&&rock(x,y+.35,z)||")
    P("P.z=Math.max(P.z,BN_)}seatStep(d);","P.z=Math.max(P.z,BN_);if(SN&&!P.veh)P.z=Math.min(P.z,46)}seatStep(d);")
    # ---- who goes where
    P("function wayTo(x,z,tx,tz){","function wayTo(x,z,tx,tz){if(SN)return navTo(0,x,z,tx,tz);")
    P("function viaGap(x,z,tx,tz){","function viaGap(x,z,tx,tz){if(SN)return navTo(1,x,z,tx,tz);")
    P("function unitGround(u,ox,oz,d){","function unitGround(u,ox,oz,d){if(SN)slopeS(u,ox,oz);")
    P("const dq_=BRD?abNav(a.x,a.z,a.dest[0],a.dest[1]):","const dq_=BRD?abNav(a.x,a.z,a.dest[0],a.dest[1]):SN&&CQ?navTo(0,a.x,a.z,a.dest[0],a.dest[1]):")
    P("a.x+=vx*d;a.z+=vz*d;solid(a,.36);","a.x+=vx*d;a.z+=vz*d;solid(a,.36);if(SN)slopeS(a,px,pz);")
    P("a.x=P.sx+R(1.5,-1.5);a.z=P.sz+2;a.stk=0;a.nx=0}","a.x=P.sx+R(1.5,-1.5);a.z=P.sz+2;a.stk=0;a.nx=0;if(SN&&CQ&&!BRD)[a.x,a.z]=nearOK(0,a.x,a.z),a.y=gyA(a.x,a.z,P.sy+1)}")
    P("a.y=Math.max(0,floorAt(a.x,a.z,1));continue}","a.y=SN&&a.x<1000?gyA(a.x,a.z,a.y):Math.max(0,floorAt(a.x,a.z,1));continue}")
    P("if(floorAt(a.x,a.z,1)<-9)a.x=P.sx,a.z=P.sz","if(SN){a.x=P.sx;a.z=P.sz;a.y=P.sy}else if(floorAt(a.x,a.z,1)<-9)a.x=P.sx,a.z=P.sz")
    P("else e.vx=e.vz=0;solid(e,.55);","else e.vx=e.vz=0;solid(e,.55);if(SN)slopeS(e,nx-e.vx*d,nz-e.vz*d);")
    for a in ["V.t=R(16,9);V.goal=","V.t=R(20,11);V.goal="]:P(a+"goalFor(V.side,V.x,V.z)",a+"gfV(V)")
    def ws(s):
        a="const p=V.goal,[tx,tz]=wayTo(";assert s.count(a)==1;s=s.replace(a,"const p=V.goal,[tx,tz]=(SN?(a,b,c,e)=>navTo(1,a,b,c,e):wayTo)(")
        a="if(go){V.x+=mx*sp*go*d;V.z+=mz*sp*go*d;";assert s.count(a)==1;s=s.replace(a,"if(go){const ox_=V.x,oz_=V.z;V.x+=mx*sp*go*d;V.z+=mz*sp*go*d;if(SN)vehStop(V,ox_,oz_);")
        a="Math.max(-1,gy(V.x,V.z))";assert s.count(a)==1;return s.replace(a,"Math.max(SN?-1.55:-1,gy(V.x,V.z))")
    F('walkStep',ws)
    P("V.vz+=(dz-V.vz)*gk;V.x+=V.vx*d;V.z+=V.vz*d;","V.vz+=(dz-V.vz)*gk;{const ox_=V.x,oz_=V.z;V.x+=V.vx*d;V.z+=V.vz*d;if(SN){const n=vehStop(V,ox_,oz_);if(n){bump(V,n[0],n[1]);if(V.dead)return}}}")
    P("for(const k of[5,10])if(","for(const k of[5,10])if(SN&&!navT(1,V.x+q[0]*k,V.z+q[2]*k)||")
    # giants and Spindles keep out of the mountain
    def gs(s):
        a="V.goal=s&&CO&&CO.tgt&&CO.tgt.own!=1?CO.tgt:CQ.p.filter(p=>p.own!=s||p.n_[1-s])";assert s.count(a)==1;s=s.replace(a,"V.goal=s&&CO&&CO.tgt&&CO.tgt.own!=1&&!(SN&&CO.tgt.l=='C')?CO.tgt:CQ.p.filter(p=>(p.own!=s||p.n_[1-s])&&!(SN&&p.l=='C'))")
        a="dx=p.x+(s?4:-4)-V.x,dz=p.z+(s?-6:6)-V.z,l=";assert s.count(a)==1;s=s.replace(a,"[wx_,wz_]=SN?navTo(1,V.x,V.z,p.x+(s?4:-4),p.z+(s?-6:6)):[p.x+(s?4:-4),p.z+(s?-6:6)],dx=wx_-V.x,dz=wz_-V.z,l=")
        a="if(go){V.x=clamp(V.x+mx*sp*go*d,-BX+4,BX-4);V.z=clamp(V.z+mz*sp*go*d,-206,26)}";assert s.count(a)==1
        return s.replace(a,"if(go){const ox_=V.x,oz_=V.z;V.x=clamp(V.x+mx*sp*go*d,-BX+4,BX-4);V.z=clamp(V.z+mz*sp*go*d,-206,26);if(SN)vehStop(V,ox_,oz_)}")
    F('giantStep',gs)
    P("if(D<q)q=D,best=[X,Z]}if(best)[x,z]=best}","if(SN&&!navOK(1,X,Z))continue;if(D<q)q=D,best=[X,Z]}if(best)[x,z]=best}if(SN)[x,z]=nearOK(1,x,z);")
    P("[gx_,gz_]=D>24?wayTo(V.x,V.z,o.x,o.z):","[gx_,gz_]=D>24||SN&&!navOK(1,o.x,o.z)?(SN?navTo(1,V.x,V.z,o.x,o.z):wayTo(V.x,V.z,o.x,o.z)):")
    P("if(V.n%2||D>19||o.cy){V.st='lock'","if(V.n%2||D>19||o.cy||SN&&!navOK(1,o.x,o.z)){V.st='lock'")
    P("V.st!='leap'){V.x+=V.vx*d;V.z+=V.vz*d;","V.st!='leap'){V.x+=V.vx*d;V.z+=V.vz*d;if(SN&&vehStop(V,ox,oz))V.cwT=0;")
    P("z=p.z-7}const V=addSpin(x,z);","z=p.z-7}if(SN)[x,z]=nearOK(1,x,z);const V=addSpin(x,z);")
    P("const p=o.filter(p=>hyp(p.x-t.x,p.z-t.z)>42)","const p=o.filter(p=>hyp(p.x-t.x,p.z-t.z)>42&&!(SN&&p.l=='C'))")
    # where things turn up
    P("else{u.x=R(60,-60);u.z=homeZ(u.s)+R(3,-3)}u.hp=u.s?2.2:2.4;","else{u.x=SN?u.s?R(20,-20):R(32,-32):R(60,-60);u.z=homeZ(u.s)+(SN&&u.s?R(10,2):R(3,-3))}if(SN)[u.x,u.z]=nearOK(0,u.x,u.z);u.hp=u.s?2.2:2.4;")
    P("if(Math.random()<.75){u.x=R(70,-70);","if(Math.random()<.75){u.x=SN?R(u.s?40:30,u.s?-40:-30):R(70,-70);")
    P("addSkim(s,R(50,-50),s?-200:24)","addSkim(s,...(SN?nearOK(1,R(30,-30),s?-186:24):[R(50,-50),s?-200:24]))")
    P("p&&!p.n_[1-s]?addSkim(s,p.x+R(9,-9),p.z+(s?-8:8))","p&&!p.n_[1-s]&&!(SN&&p.l=='C')?addSkim(s,...(SN?nearOK(1,p.x+R(9,-9),p.z+(s?-8:8)):[p.x+R(9,-9),p.z+(s?-8:8)]))")
    P("||Math.abs(z-GZ)<7||(z-GZ)*(P.z-GZ)<0)continue;const h=","||Math.abs(z-GZ)<7||(z-GZ)*(P.z-GZ)<0||SN&&(!navOK(0,x,z)||roofed(x,z)))continue;const h=")
    P("||hyp(x-p.x,z-p.z)<24)continue;return[x,z]}return[p.x,p.z-22]}","||hyp(x-p.x,z-p.z)<24||SN&&!navOK(0,x,z))continue;return[x,z]}return SN?nearOK(0,p.x,p.z-22):[p.x,p.z-22]}")
    P("if(g<-.3)continue;","if(SN?!navOK(1,X,Z):g<-.3)continue;")
    P("CGUN=guns.map(g=>({x:g.x,z:g.z,hw:8,hd:8,h:9}))","CGUN=guns.map(g=>({x:g.x,z:g.z,hw:8,hd:8,h:9+(SN?hgt(g.x,g.z):0)}))")
    P("p.b={x:p.x,z:p.z,hw:1,hd:1,h:8}","p.b={x:p.x,z:p.z,hw:1,hd:1,h:8+(SN?p.y:0)}")
    P("const SLOT_=[","const SLOT_=SN?[{s:0,f:0,x:-13,z:17},{s:0,f:1,x:13,z:17},{s:0,f:0,x:-108,z:-88,p:1},{s:0,f:1,x:112,z:-92,p:3},{s:1,f:0,x:26,z:-190},{s:1,f:0,x:-126,z:-120,p:1,h:45},...[[-22,15],[22,15],[-27,13],[27,13]].map(([x,z])=>({s:0,f:2,x,z})),...[[-104,-100,1],[-122,-84,1],[9,-57,2],[6,-156,2],[130,-122,3],[140,-104,3],[18,-176,4],[15,-3,0],[-176,-14,null],[-174,-22,null],[-10,-158,2]].map(([x,z,p])=>({s:0,f:2,x,z,p}))]:[")
    P("bellsOn(1);","bellsOn(1);if(SN)navBuild();")
    P("inM=(x,z)=>","inM=(x,z)=>!SN&&")
    # ---- beacons
    # the Foundry already holds the river here as well as its own front door
    P("p.own=i==4?1:-1;p.c=i==4?-1:0;","p.own=i==4||SN&&i==3?1:-1;p.c=p.own==1?-1:0;")
    P("POST_=[{n:'Tide Beacon',l:'A',x:0,z:-14},","POST_=SN?[{n:'Lake Beacon',l:'A',x:0,z:-14},{n:'Ledge Beacon',l:'B',x:-116,z:-102},{n:'Heart Beacon',l:'C',x:0,z:-100},{n:'River Beacon',l:'D',x:124,z:-106},{n:'Gate Beacon',l:'E',x:0,z:-184}]:[{n:'Tide Beacon',l:'A',x:0,z:-14},")
    i=J.index("const DR=[[-5,-2.5]");j=J.index("\n",i);l=J[i:j];k=l.index(".map(([x,z])=>");J=J[:i]+"const DR=SN?SNW.drums.map(([x,z])=>({x,z,hp:2,t:0})):"+l[len("const DR="):]+J[j:]
    P("const flare=grp(CG);{const H_=(x,z)=>(Math.abs(x)>31?","const flare=grp(CG),sn0=[CG.children.length,CBL.length,W2PL.length];{const H_=(x,z)=>(SN||Math.abs(x)>31?")
    P("p.ring.geometry=g}}\n","p.ring.geometry=g}}\nif(SN){const k=new Set(DR.map(q=>q.m));for(const m of CG.children.slice(sn0[0]))if(!k.has(m))CG.remove(m);CBL.length=sn0[1];W2PL.length=sn0[2]}\n")
    P("{const toCG=m=>{CG.add(m);return m},","const sn1=CG.children.length;{const toCG=m=>{CG.add(m);return m},")
    P("h:hgt(x,z)+(a==b?8:4.6)})}","h:hgt(x,z)+(a==b?8:4.6)})}\nif(SN){for(const m of CG.children.slice(sn1))CG.remove(m);CBL.length=0}")
    P("const FL_=(()=>{","const FL_=SN?{out:[],all:[],t:0}:(()=>{")
    i=J.index("const me=mkSol(MINE)");J=J[:i]+open('snow2.js').read()+"\n"+J[i:]
    # ---- flying over it
    def fl(s):
        n=s.count("gy(V.x,V.z)");assert n>=3,n;return s.replace("gy(V.x,V.z)","gyT(V.x,V.z)")
    F('flyStep',fl)
    P("gy(V.x-d[0]*q,V.z-d[2]*q)+1);cam.position.set(V.x-d[0]*q,y,V.z-d[2]*q)}cam.rotation.set(pitch,yaw,V.bank","gyT(V.x-d[0]*q,V.z-d[2]*q)+1);cam.position.set(V.x-d[0]*q,y,V.z-d[2]*q)}cam.rotation.set(pitch,yaw,V.bank")
    P("y0=Math.max(c[1],gy(c[0],c[2])+4)","y0=Math.max(c[1],gyT(c[0],c[2])+4)")
    P("cv1.y=Math.max(y0+12,gy(cv1.x,cv1.z)+4);","cv1.y=Math.max(y0+12,gy(cv1.x,cv1.z)+4);if(SN&&s.l=='C'){cv1.set(s.x+Math.sin(D.a)*12.5,y0+4.6,s.z+Math.cos(D.a)*11.5)}")
    # ---- light and air
    P("fogC[0].set(m?'#b09c86':'#d4685f');","fogC[0].set(m?'#b09c86':'#d4685f');if(SN&&m)snMood();")
    P("else DU.iN.value=0;return}\n const A=BRD.A","else if(SN)snLamps();else DU.iN.value=0;return}\n const A=BRD.A")
    P("if(!POST||!GL2)return null;const N=64","if(!POST||!GL2||SN)return null;const N=64")
    P("planet.visible=halo.visible=airglow.visible=soft||k<.45;","planet.visible=halo.visible=airglow.visible=!SN&&(soft||k<.45);")
    P("sun.intensity=1.02*(1-.3*k)","sun.intensity=(SN?1.08:1.02)*(1-.3*k)");P("stormK=soft?k:0}let stormK=0;","stormK=soft?SN?Math.max(k,.42):k:0;if(SN)snStep(rdt||.016)}let stormK=0;")
    P("sc.fog.near=soft?(LV==2?80:38)","sc.fog.near=soft?(LV==2?SN?70:80:38)");P("sc.fog.far=soft?(LV==2?460:230)","sc.fog.far=soft?(LV==2?SN?620:460:230)")
    P("plA.setXYZW(i,p.t,p.sd||0,p.wet||0,0)","plA.setXYZW(i,p.t,p.sd||0,SN?1:p.wet||0,0)");P("if(D<85&&!wet)blast(x,1,z,","if(D<85&&!wet)blast(x,SN?p.y+1:1,z,")
    n=J.count("'#c9a283'");J=J.replace("DST=SN?'#e4eef8':'#c9a283'","DST=SN?'#e4eef8':@@D").replace("'#c9a283'","DST").replace("@@D","'#c9a283'")
    P("farBolt(R(70,-70),R(9,7),GZ,","farBolt(R(70,-70),R(9,7),SN?-60:GZ,")
    P("farBolt(R(12,-12),R(7,4),GZ+3,","farBolt(R(12,-12),R(7,4),SN?-50:GZ+3,")
    P("Math.abs(x)<34?-250:Math.min(GZ-12,front-R(110,40))","Math.abs(x)<34?-250:Math.min((SN?-65:GZ)-12,front-R(110,40))")
    P('l.position.set(near[i][0]+.7,2.7,near[i][1])','l.position.set(near[i][0]+.7,SN?gy(near[i][0]+.7,near[i][1])+4.2:2.7,near[i][1])')
    # ---- cloaks
    P("a=rd(M),g=rd(G),n=a.v+g.v","a=SN&&M===MINI.s?mantle(rd(M)):rd(M),g=rd(G),n=a.v+g.v")
    P("r.c=0;r.k=0;r.dn=0;return r}","r.c=0;r.k=0;r.dn=0;if(SN&&snCL)cloakOn(r,tint);return r}")
    P("function solPose(r,s,t){","function solPose(r,s,t){if(SN&&r.ck)cloakStep(r,s,t);")
    # ---- words
    def W(a,b,n=1):P(a,"(SN?"+b+":"+a+")",n)
    W("'Listen up, Mudlarks! Two minutes to the Iron Strand!'","'Listen up, Mudlarks! Two minutes to Whitefall!'")
    W("'I can see the wall from here. Why can I see the wall from here?'","'It is snowing. Nobody said it would be snowing.'")
    W("'Because it is big. Check your rifle.'","'That is why they gave you a cloak. Check your rifle.'")
    W("'Charge! Hold Shift and get to the irons.'","'Charge! Hold Shift and get off the landing.'")
    W("'Five beacons on this shore, and they feed the big cannon behind us. Get that one lit!'","'Five beacons in this pass, and they feed our big cannon. Get that one on the lake lit!'")
    W("'The Foundry has a cannon too, out to the east. Plant a charge on it to shut it down.'","'The Foundry has a cannon too, on the far side of the river. Plant a charge on it to shut it down.'")
    P("const t={B:['Wick',","const t=(SN?{B:['Wick','You can see the whole pass from up here. So can they.','Three snow ramps lead up to this ledge. Everywhere else is a cliff.'],C:['Pell','Would you look at that. The whole mountain is glowing.','Four tunnels lead in here, and no vehicle fits through any of them.'],D:['Osk','Nothing but ice out there. Do not stand still on it.','The frozen river is the quickest road on this map for a Skimmer.'],E:['Tam','That is the mine. Front door and everything.','Red drums explode when shot.']}:{B:['Wick',")
    P("Stairs on either side lead up to the catwalk.']}[nr.l];","Stairs on either side lead up to the catwalk.']})[nr.l];")
    W("'The shore is yours'","'The pass is yours'");W("'The Foundry holds the shore'","'The Foundry holds the pass'")
    P("function begin4(){","function begin4(){if(SN)sea.visible=false;")
    # ---- the corner map
    P("g.globalAlpha=.72;g.fillStyle='#170b20';g.fillRect(x0,y0,mw,mh);g.globalAlpha=.5;","g.globalAlpha=.72;g.fillStyle='#170b20';g.fillRect(x0,y0,mw,mh);if(SN){g.globalAlpha=.85;g.drawImage(snMap,x0,y0,mw,mh)}else{g.globalAlpha=.5;")
    P("g.fillStyle='#cfc4b4';g.globalAlpha=.3;g.fill();g.globalAlpha=.75;","g.fillStyle='#cfc4b4';g.globalAlpha=.3;g.fill()}g.globalAlpha=.9;" if 0 else "g.fillStyle='#cfc4b4';g.globalAlpha=.3;g.fill()}g.globalAlpha=.75;")
    # ---- choosing it: remember the form, then load the other battlefield
    P("setDif(+document.querySelector('[name=df]:checked').value);begin(","setDif(+document.querySelector('[name=df]:checked').value);if(SN)document.querySelector('[name=ms][value=\"4\"]').checked=true;begin(")
    X="""
{const f=$('f'),G=n=>[...f.querySelectorAll('[name='+n+']')];G('mp').forEach(r=>{r.checked=+r.value==SN;r.onchange=()=>{const k={nm:$('nm').value};for(const n of['ms','cl','vw'])k[n]=(G(n).find(q=>q.checked)||{}).value;try{sessionStorage.setItem('mudlarks_form',JSON.stringify(k))}catch(e){}try{localStorage.setItem('mudlarks_map',r.value)}catch(e){}$('go').disabled=true;$('go').textContent='Loading';location.hash=r.value=='1'?'whitefall':'strand';setTimeout(()=>location.reload(),60)}});
if(SN){document.querySelector('#f p').textContent='The Foundry is digging the heart out of a mountain. You are the newest soldier in the Mudlarks, river infantry who never leave anyone behind, a long way from any river.';const q=G('ms').find(q=>q.value=='3');q.disabled=true;q.closest('label').style.opacity=.5;G('ms').find(q=>q.value=='4').checked=true;$('cont').hidden=true}
try{const k=JSON.parse(sessionStorage.getItem('mudlarks_form')||'null');if(k){sessionStorage.removeItem('mudlarks_form');$('nm').value=k.nm||'Wren';for(const n of['ms','cl','vw']){const q=G(n).find(q=>q.value==k[n]&&!q.disabled);if(q&&!q.checked){q.checked=true;q.dispatchEvent(new Event('change',{bubbles:true}))}}}}catch(e){}}
"""
    i=J.rindex('</script>');J=J[:i]+X+J[i:]
    E,w=J.split("\x00")
    f='<fieldset class="two"><legend>Mode'
    assert h.count(f)==1
    h=h.replace(f,'<fieldset class="two"><legend>Battlefield</legend><label><input type="radio" name="mp" value="0" checked>Iron Strand<span>Desert shore, trenches and a fuel works</span></label><label><input type="radio" name="mp" value="1">Whitefall<span>Frozen pass, and a cave under the mountain</span></label></fieldset>\n'+f)
    return h,E,w
