/* ========== the fleets: armoured capital ships, ours striped yellow, theirs striped orange ========== */
/* a hull skinned over eight-sided ribs: [z, half width, half height, centre y, flat top share, flat belly share] */
const loft=S=>{const P_=[],N=[],E=[],a=new T.Vector3,b=new T.Vector3,n=new T.Vector3,ring=([z,w,h,y=0,t=.62,u=.55])=>[[-w*u,y-h],[w*u,y-h],[w,y-h*.42],[w,y+h*.36],[w*t,y+h],[-w*t,y+h],[-w,y+h*.36],[-w,y-h*.42]].map(p=>new T.Vector3(p[0],p[1],z)),
 tri=(p,q,r,W,V,uv)=>{n.crossVectors(a.subVectors(q,p),b.subVectors(r,p));if(n.lengthSq()<1e-8)return;n.normalize();[p,q,r].forEach((v,i)=>{P_.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z);E.push(uv[i][0],uv[i][1],W,-V)})},R_=S.map(ring);
 for(let i=0;i<R_.length-1;i++)for(let k=0;k<8;k++){const A=R_[i][k],B=R_[i][(k+1)%8],C=R_[i+1][(k+1)%8],D=R_[i+1][k],W=A.distanceTo(B),V=A.distanceTo(D);tri(A,B,C,W,V,[[0,0],[1,0],[1,1]]);tri(A,C,D,W,V,[[0,0],[1,1],[0,1]])}
 for(const[q,f]of[[R_[0],1],[R_[R_.length-1],0]])for(let k=1;k<7;k++){const t=f?[q[0],q[k+1],q[k]]:[q[0],q[k],q[k+1]];tri(...t,0,-1,[[0,0],[0,0],[0,0]])}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P_,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aE',new T.Float32BufferAttribute(E,4));return g};
const fleetM=surf(new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.85,envMapIntensity:1.5}),9,10,0),bitternM=surf(new T.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.8,envMapIntensity:1.4,side:T.DoubleSide}),9,2.6,.25),litM=new T.MeshBasicMaterial({vertexColors:true,fog:false});
const gunT=(q,x,y,z,s,f,c,d)=>q.push([cyl(1.7*s,2.1*s,1.1*s,8),d,x,y+f*.5*s,z],[box(2.6*s,1.5*s,3.4*s),c,x,y+f*1.6*s,z],[cyl(.24*s,.3*s,5.4*s,6),d,x-.6*s,y+f*1.7*s,z+3.8*s,PI/2],[cyl(.24*s,.3*s,5.4*s,6),d,x+.6*s,y+f*1.7*s,z+3.8*s,PI/2]);
/* ours: a long keel, a stepped bridge, four slung engine pods and a blunt armoured bow */
const ARK_G=(()=>{const A='#5b5a62',B='#3a393f',C='#1c1b20',P='#77757c',Y='#e0a41c',te='#2f8584',q=[],l=[];
 q.push([loft([[-98,13,10],[-88,16.5,12.5],[-20,17.5,13.5],[32,17.5,13.5]]),A],[loft([[31,15.4,12],[38,15.4,12]]),C],[loft([[37,18.6,14.6,0,.6],[56,19.4,15,0,.58],[84,16,12.6,-1.4,.5],[103,8.6,7.4,-3.6,.42,.6],[110,5.4,4.2,-4.6,.4,.6]]),B]);
 // pale cheek plates on the bow and a long dark brow over them
 for(const s of[-1,1])q.push([loft([[44,.7,5],[66,.7,4.6],[78,.5,3]]),P,s*19,-2.4,0,0,s*.03,0],[loft([[62,1.2,2.2],[92,.5,1]]),P,s*23.8,19.2,0,.15,s*-.143]);
 q.push([loft([[34,11,2.2,15.4],[60,10,2.6,15.2],[90,6.6,2,10.6],[101,4,1.2,6.4]]),C],[box(.5,2.2,9),te,16.9,4.6,76,0,-.18,0],[box(.5,2.2,9),te,-16.9,4.6,76,0,.18,0]);
 // stepped spine and bridge
 q.push([loft([[-84,11.5,3.6,15.6,.8,1],[18,11.5,3.6,15.6,.8,1],[29,9.5,2,14.6,.8,1]]),B],[loft([[-48,8.6,3.2,21.6,.78,1],[8,8.6,3.2,21.6,.74,1],[17,7.4,1.2,19.8,.7,1]]),A],[loft([[-36,5.6,3.2,27,.7,1],[-8,5.6,3.2,27,.66,1],[0,4.6,1.4,25.4,.6,1]]),P],[box(10,1.1,.6),C,0,27.6,-5.2,-.5],[box(7,.5,7),te,0,30.3,-22]);
 for(const z of[-30,-20])q.push([cyl(1.6,1.6,.7,6),Y,0,30.3,z]);q.push([cyl(.18,.35,16,6),A,2.6,37,-31],[cyl(.12,.2,10,6),A,-2.6,34.5,-33],[box(4.6,.3,.5),A,2.6,41,-31],[cyl(1.9,.3,1,10),P,-2.6,39,-33,.9]);
 for(const s of[-1,1]){
  // the ribbed trench down each flank
  q.push([box(.8,5.2,106),C,s*17.25,3.1,-32]);for(let i=0;i<27;i++)q.push([box(1.1,5,.55),i%4?B:P,s*17.45,3.1,-83+i*4]);q.push([box(1.3,.7,107),P,s*17.4,6.1,-32],[box(1.3,.7,107),P,s*17.4,.2,-32]);
  // hazard panels, vents, hull doors
  for(const[z,w]of[[-70,17],[-27,20],[12,24]])q.push([box(.5,5,w),Y,s*17.6,-3.1,z,0,0,0],[box(.8,.5,w+1),P,s*17.6,-.4,z],[box(.8,.4,w+1),P,s*17.6,-5.7,z]);q.push([box(.6,8.4,4.4),Y,s*18.8,-.6,42]);for(const z of[-53,-45])q.push([cyl(2.5,2.5,1.2,14),P,s*17.6,-3.1,z,0,0,PI/2],[cyl(1.7,1.7,1.5,10),C,s*17.6,-3.1,z,0,0,PI/2]);
  for(let i=0;i<9;i++)q.push([box(1.4,1.6,3.6),i%3?A:C,s*13.6,-10.6,-78+i*12,0,0,s*.62]);
  // engine pods on pylons
  for(const[z,y,k]of[[-64,-9,1],[-20,-13,.72]]){q.push([loft([[-17,4.6,4.4],[-12,6.6,6.2],[7,6.6,6.2],[15,4.2,3.8]]),B,s*(25+k),y,z,0,0,0,k,k,k],[loft([[-7,6.9,6.5],[-3,6.9,6.5]]),Y,s*(25+k),y,z,0,0,0,k,k,k],[cyl(3.6,4.5,4.6,10),C,s*(25+k),y,z-18.6*k,PI/2,0,0,k,k,k],[box(13,2.6,12),A,s*18.5,y+2.6,z,0,0,s*-.22,1,1,k]);l.push([cyl(3,3,.4,12),'#8fefff',s*(25+k),y,z-21*k,PI/2,0,0,k,k,k])}
  // tail planes
  q.push([loft([[-102,.9,8,0,.8,1],[-78,1.1,6,-2,.8,1]]),B,s*9.6,24,0,0,0,s*-.2],[box(.7,3,10),te,s*11.1,30.6,-95,0,0,s*-.2]);
  gunT(q,s*13.4,13.4,-66,.95,1,P,C);gunT(q,s*13.4,13.4,22,1.05,1,P,C);gunT(q,s*8,-13.6,40,1,-1,P,C)}
 // belly: keel block with a lit hangar mouth
 q.push([loft([[-62,7,4.4,-16],[8,7,5,-16.6],[22,5,2.4,-14.6]]),B],[box(9,.6,26),C,0,-21.4,-22],[box(1,.5,30),Y,5.8,-21.4,-22],[box(1,.5,30),Y,-5.8,-21.4,-22]);l.push([box(7.6,.3,24),'#ffcf8a',0,-21.75,-22]);
 for(const[x,y]of[[-6.4,4.4],[6.4,4.4],[-6.4,-4.8],[6.4,-4.8]]){q.push([cyl(4.3,5,8,14),C,x,y,-101,PI/2],[tor(4.9,.5,16),P,x,y,-104.6]);l.push([cyl(3.9,3.9,.5,16),'#8fefff',x,y,-104.2,PI/2])}
 // small machinery, scattered but always the same
 for(let i=0;i<(PH?50:150);i++){const r=H(i+.21),z=-82+H(i+.63)*108,s=i%2?1:-1,h=.5+H(i+.4)*1.5,c=[A,B,C,P][i%4];r<.55?q.push([box(1+H(i+.8)*3,h,1.4+H(i+.9)*5),c,s*(9.4+H(i+.3)*3.4)*(H(i)<.5?.5:1),19.1+(H(i)<.5&&z<16&&z>-48?5.4:0)+h*.2,z]):q.push([box(h,1+H(i+.8)*2.2,1.4+H(i+.9)*5),c,s*(16.2+H(i+.3)*.8),-5.6+H(i+.7)*3-3,z])}
 for(let i=0;i<14;i++)l.push([box(.25,.25,.9),i%2?'#8fefff':'#fff2c8',(i%4<2?-1:1)*17.9,7.1,-80+i*8]);l.push([box(.5,.5,.5),'#ff5a3c',2.6,45.2,-31]);
 return{g:fuse(q),l:fuse(l)}})();
/* theirs: a split iron prow either side of a furnace mouth, chimneys down the back */
const DRD_G=(()=>{const A='#54474b',B='#37303a',C='#1b181e',P='#6e646a',R_='#6d2f2a',O='#e0611c',q=[],l=[];
 q.push([loft([[-96,17,8.5,0,.75],[-84,24,11,0,.78],[0,26,12,0,.78],[28,22,11,0,.74]]),A],[loft([[-90,20,3,12.6,.8,1],[6,21,3,12.6,.8,1],[24,15,1.6,11.4,.8,1]]),R_],[loft([[-70,12,4,18.6,.72,1],[-20,12,4,18.6,.72,1],[-8,9,1.6,16.6,.7,1]]),B]);
 for(const s of[-1,1]){q.push([loft([[16,9,11,0,.6],[56,8.4,10.4,0,.5],[88,5.4,7.4,-1,.4],[112,1.4,2.4,-3,.4]]),B,s*15.5,0,0,0,s*-.06,0],[loft([[22,1,4.4],[70,.8,3.6],[86,.5,2]]),P,s*25.2,1,0,0,s*-.12,0],[box(.6,5,26),O,s*26,-3.6,-34],[box(.6,5,20),O,s*25.6,-3.6,-66],[box(1.4,3.4,92),C,s*25.6,3.6,-42]);for(let i=0;i<16;i++)q.push([box(1.8,3.6,1),i%3?P:R_,s*25.9,3.6,-85+i*6]);
  q.push([loft([[-60,2,6,0,.7,.8],[-30,1.6,9,-3,.7,.8]]),R_,s*31,-8,0,0,0,s*-.35],[box(10,2,16),A,s*27,-5,-45,0,0,s*.5]);for(let i=0;i<3;i++)l.push([cyl(2.6,2.6,.4,12),'#ff8a3c',s*12,-12.2,-64+i*26]);for(let i=0;i<3;i++)q.push([tor(3.1,.7,14),C,s*12,-11.9,-64+i*26,PI/2]);
  gunT(q,s*17,14.6,-4,1.4,1,P,C);gunT(q,s*17,14.6,-52,1.4,1,P,C);gunT(q,s*17,-11.4,8,1.2,-1,P,C);q.push([box(2,.5,20),O,s*17,15.7,-28])}
 // furnace mouth between the prongs
 q.push([loft([[20,9,9,0,.7],[34,8,8,0,.7]]),C],[box(1.2,15,2),P,-4,0,34.6],[box(1.2,15,2),P,0,0,34.6],[box(1.2,15,2),P,4,0,34.6]);l.push([box(12.5,12,.5),'#ff7426',0,0,34.2]);
 for(let i=0;i<5;i++){const x=i%2?4.6:-4.6,z=-64+i*11,h=17-i*1.3;q.push([cyl(2.5,3.5,h,10),i%2?B:A,x,22+h/2-2,z],[cyl(3.1,3.1,1.4,10),R_,x,21+h,z],[cyl(3.5,3.9,1.2,10),P,x,24,z]);l.push([cyl(2.1,2.1,.2,10),'#ff9a4c',x,21.8+h,z])}
 for(const x of[-12,-4,4,12]){q.push([cyl(3.3,4,7,12),C,x,0,-98,PI/2],[tor(3.9,.5,14),R_,x,0,-101]);l.push([cyl(2.9,2.9,.5,14),'#ff8a3c',x,0,-101,PI/2])}
 for(let i=0;i<(PH?40:120);i++){const z=-86+H(i+.61)*100,s=i%2?1:-1,h=.6+H(i+.4)*1.8;q.push([box(1.4+H(i+.8)*3.4,h,1.6+H(i+.9)*5),[A,B,C,P,R_][i%5],s*(13+H(i+.3)*5.6),15.5+h*.2,z])}
 return{g:fuse(q),l:fuse(l)}})();
const bigShip=(G,x,y,z,r,s,p)=>{const m=new T.Mesh(G.g,fleetM);m.position.set(x,y,z);m.rotation.y=r;m.scale.setScalar(s);m.add(new T.Mesh(G.l,litM));if(p)p.add(m);return m};
/* the rust barges of old are escorts of the same yard now */
barges.forEach((b,i)=>{while(b.children.length)b.remove(b.children[0]);b.scale.setScalar(1);const[x,y,z,r]=[[-150,104,-150,1.1],[36,126,-214,-1.2],[176,98,-168,-1.05],[-52,142,-150,1.35],[112,142,-112,-.8],[-214,128,-70,.95]][i];b.position.set(x,y,z);b.r0=r;b.add(bigShip(DRD_G,0,0,0,0,[.42,.46,.36,.34,.32,.38][i]))});
const arks=[[-128,126,-14,.2,1],[104,134,118,-.15,1],[212,116,-24,-.34,.92],[-250,122,96,.3,1.05]].map(([x,y,z,r,s])=>bigShip(ARK_G,x,y,z,PI+r,s,L2)),dreads=[[226,142,-246,-1.1,1.15],[-236,150,-270,1.15,1.25]].map(([x,y,z,r,s])=>bigShip(DRD_G,x,y,z,r,s,L2));
