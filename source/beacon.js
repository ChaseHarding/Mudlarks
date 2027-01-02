/* ---------- uplink beacons: an armoured bud on a mast that opens when somebody owns it ---------- */
const beacM=surf(new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.82,envMapIntensity:1.5,side:T.DoubleSide}),9,1.7,.3),
 beamT=canv(64,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=Math.abs(x+.5-w/2)/(w/2),v=y/h,c=255*(.16*(1-u)**2+.84*Math.exp(-u*u*26))*Math.min(1,.12+v*1.1)*sst(0,.12,v)*sst(1,.992,v)*(1-u*u);d.data.set([c,c,c,255],(y*w+x)*4)}g.putImageData(d,0,0)});
const BEA=(()=>{const pal=i=>i==4?{A:'#54454a',B:'#37303a',C:'#1b181e',P:'#7d6c70',Y:'#e0611c',t:'#8a3329'}:{A:'#85848c',B:'#4b4a52',C:'#1d1c21',P:'#aeacb2',Y:'#e0a41c',t:'#5d5c66'};
 const mast=i=>{const{A,B,C,P,Y,t}=pal(i),q=[[ring8([[0,1.95],[.3,1.95],[.62,1.5]]),B,0,0,0,UPR],[ring8([[.55,1],[1,.8],[4.4,.62],[6,.8]]),A,0,0,0,UPR],[ring8([[2.5,.86],[3.3,.82]]),Y,0,0,0,UPR],[ring8([[5.7,.95],[6.5,1.5],[6.95,1.55],[7.2,1.2]]),B,0,0,0,UPR],[ring8([[6.45,1.62],[6.75,1.62]]),Y,0,0,0,UPR],[ring8([[1.25,.96],[1.5,.94]]),C,0,0,0,UPR],[ring8([[4.5,.78],[4.7,.78]]),C,0,0,0,UPR],[cyl(.5,.9,.5,8),C,0,7.4,0]];
  for(let k=0;k<4;k++){const a=k*TAU/4+PI/4,x=Math.sin(a),z=Math.cos(a);
   // buttress fins, flush ground anchors, and conduits up the mast
   q.push([plate([[.55,.5],[1.75,.5],[1.5,1.5],[.55,4.6]],.24,.1),k%2?A:P,0,0,0,-PI/2,0,a-PI/2],[box(.55,.22,1.9),B,x*2.5,.08,z*2.5,0,a,0],[box(.7,.3,.5),Y,x*3.2,.1,z*3.2,0,a,0],[cyl(.07,.07,5,6),C,Math.sin(a+.5)*.85,3.4,Math.cos(a+.5)*.85],[box(.34,.6,.3),t,Math.sin(a+.79)*.92,1.9+k*.13,Math.cos(a+.79)*.92,0,a+.79,0])}
  return fuse(q)},
 petal=i=>{const{A,B,C,P,Y}=pal(i);return fuse([[loft([[-.2,.55,.16,-.1],[.5,.9,.2,-.28],[1.9,1.12,.18,-.62],[3.7,.8,.15,-.42],[5.3,.1,.07,.62]]),A,0,0,0,UPR],[loft([[.7,.5,.06,-.54],[1.9,.66,.06,-.85],[3.3,.5,.05,-.68]]),i==4?B:P,0,0,0,UPR],[loft([[2.5,1.1,.06,-.78],[2.95,1,.06,-.73]]),Y,0,0,0,UPR],[cyl(.2,.2,1.3,8),C,0,0,0,0,0,PI/2]])};
 return[0,4].map(i=>({m:mast(i),p:petal(i)}))})();
/* what each one is hooked up to */
const beaX=i=>{const q=[],tube=(a,b,sag,r,c)=>{const m=a.clone().lerp(b,.5);m.y-=sag;q.push([new T.TubeGeometry(new T.CatmullRomCurve3([a,m,b]),14,r,6),c])},V=(x,y,z)=>new T.Vector3(x,y,z);
 if(i==0)for(const s of[-1,1])q.push([cyl(.34,.4,1.1,8),'#4b4a52',s*2.6,.4,-1.3],[cyl(.42,.42,.16,8),'#e0a41c',s*2.6,.95,-1.3]);
 if(i==1)for(const s of[-1,1])for(const k of[0,1,2])tube(V(s*.9,6.2-k*.3,(k-1)*.3),V(s*6.4,4.1,(k-1)*1.9),1+k*.35,.075,k==1?'#e0a41c':'#1d1c21');
 if(i==2)q.push([cyl(.06,.06,1.3,6),'#1d1c21',1.15,5,0,0,0,-1.1],[lathe([[.05,0],[.5,.1],[.85,.36]],14),'#aeacb2',1.8,5.3,0,0,0,-1.1],[box(.8,1,.5),'#4b4a52',-1.5,1,0,0,PI/2,0]);
 if(i==3)for(const s of[-1,1])q.push([cyl(.26,.26,5.6,10),'#8a3329',s*1.12,3.4,.35],[tor(.3,.07,14),'#aeacb2',s*1.12,2,.35,PI/2],[tor(.3,.07,14),'#aeacb2',s*1.12,4.2,.35,PI/2],[cyl(.24,.24,.3,8),'#e0a41c',s*1.12,3.2,.68,PI/2]);
 if(i==4)for(let k=0;k<4;k++)q.push([plate([[.6,1.7],[1.5,2.6],[2.15,4.3],[2.3,6.4],[1.5,5.2],[.7,4]],.34,.13),k%2?'#8a3329':'#37303a',0,0,0,-PI/2,0,k*TAU/4],[box(.5,.34,.44),'#e0611c',Math.sin(k*TAU/4)*1.5,4.1,Math.cos(k*TAU/4)*1.5,0,k*TAU/4,0]);
 return q.length?fuse(q):null};
{const core=new T.OctahedronGeometry(.62,0),rg=new T.TorusGeometry(1,.05,6,40),bar=box(.16,1.5,.06),bmG=new T.PlaneGeometry(1,250).translate(0,125,0);
POST_.forEach((p,i)=>{const g=grp(CG),G=BEA[i==4?1:0],M=(x,par)=>{const m=new T.Mesh(x,beacM);m.castShadow=m.receiveShadow=true;par.add(m);return m};p.y=gy(p.x,p.z);g.position.set(p.x,p.y,p.z);const b=grp(g);b.scale.setScalar(i==4?1.3:1.1);M(G.m,b);const x=beaX(i);if(x)M(x,b);
 p.lm=new T.MeshBasicMaterial({color:'#cfc4b4',fog:false});p.hd=grp(b);p.hd.position.y=7.1;p.pt=[0,1,2,3].map(k=>{const a=grp(p.hd);a.rotation.y=k*TAU/4;const h=grp(a);h.position.z=.95;M(G.p,h);for(const s of[-1,1]){const m=mesh(bar,p.lm,s*.34,1.95,.94,h,false);m.rotation.x=-.06}return h});
 p.core=mesh(core,p.lm,0,2.3,0,p.hd,false);p.core.scale.y=2.3;p.rg=[1.5,2.05].map((r,k)=>{const m=mesh(rg,p.lm,0,2.3,0,p.hd,false);m.userData.r=r;return m});for(let k=0;k<4;k++){const a=k*TAU/4;mesh(box(.12,1.1,.05),p.lm,Math.sin(a)*.72,3.85,Math.cos(a)*.72,b,false).rotation.y=a}
 p.gl=glow(b,'#cfc4b4',7,0,9.4,0,.5);
 p.mat=new T.MeshBasicMaterial({color:'#cfc4b4',transparent:true,opacity:.75,depthWrite:false,side:T.DoubleSide});p.ring=mesh(new T.RingGeometry(PR-.35,PR,56).rotateX(-PI/2),p.mat,0,.09,0,g,false);
 p.bm=new T.MeshBasicMaterial({color:'#cfc4b4',map:beamT,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});p.bs=[7.5].map(w=>{const m=mesh(bmG,p.bm,0,i==4?12:10,0,g,false);m.userData.w=w;m.frustumCulled=false;return m});
 p.g=g;p.sw=0;p.op=0;p.b={x:p.x,z:p.z,hw:1,hd:1,h:8}})}
const wht=new T.Color('#fff4dc');
function beaStep(p,d,rate){const own=p.own>=0,T_=own?1:Math.abs(p.c)*.42,f=rate?.5+.5*Math.sin(time*9):1;p.op+=(T_-p.op)*Math.min(1,d*(own?1.7:3));const o=p.op,e=o*o*(3-2*o),s=p.sw;p.sw=Math.max(0,s-d*.3);
 p.pt.forEach((h,k)=>h.rotation.x=.02+e*.82+Math.sin(time*.9+k*1.6)*.015*e+s*s*.14);p.lm.color.copy(p.mat.color).multiplyScalar(.42+.5*o*f+s*1.3).lerp(wht,Math.min(.6,s*.7+o*.22));
 const y=2.3+e*.9+Math.sin(time*1.4+p.x)*.1*e;p.core.position.y=y;p.core.rotation.y=time*(.6+o*1.6+s*9);p.core.scale.set(.7+o*.45+s*.4,1.6+o+s*.9,.7+o*.45+s*.4);p.rg.forEach((m,k)=>{const q=m.userData.r*(.28+.72*e)*(1+s*.5);m.scale.setScalar(q);m.position.y=y;m.rotation.set(PI/2+Math.sin(time*(k?.7:-.9))*.5*e,time*(k?-1.1:1.5)*e,0);m.visible=e>.06});
 p.gl.material.color.copy(p.mat.color);p.gl.material.opacity=.14+.7*o*f+s*.5;p.gl.scale.setScalar((5+o*4+s*12));p.gl.position.y=7.1+y;
 const v=Math.max(0,o-.45)/.55;p.bm.opacity=(own?.85:.25)*v*(.85+.15*Math.sin(time*3+p.z))*(rate?.6+.4*f:1)+s*.6;p.bs.forEach(m=>{const w=m.userData.w*(.62+s*1.5);m.scale.set(w,1,1);m.rotation.y=Math.atan2(cam.position.x-p.x,cam.position.z-p.z);m.visible=p.bm.opacity>.01})}
/* the win: the side with the lock brings its whole fleet's guns down */
function fleetFire(s){const S=s?[...dreads,...barges]:arks,px_=P.veh?P.veh.x:P.x,pz_=P.veh?P.veh.z:P.z;for(let i=0;i<34;i++)later(.4+i*.125,()=>{if(!CQ)return;const a=S[i%S.length].position,D=R(74,30),A_=R(1,-1),x=clamp(px_+Math.sin(A_)*D,-160,160),z=clamp(pz_-Math.cos(A_)*D*(s&&pz_<-120?-1:1),-205,22);farBolt(a.x+R(14,-14),a.y-16,a.z+R(20,-20),x,0,z,s?1:0,230,6);later(.5,()=>CQ&&burst(x,z,R(2.6,1.5)))})}
