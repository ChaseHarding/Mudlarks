import re
g=open('../g3/game.js').read();w=open('war.js').read();h=open('../g3/head.html').read()
ix=open('../g3/index.html').read();aud=ix[ix.index('/* ---------- sound'):ix.index('/* ---------- renderer and')]
def cut(a,b,s=None):
    s=s or g;i=s.index(a);return s[i:s.index(b,i)]
E=g[:g.index('/* ---------- state ----------')].replace('@@AUDIO@@',open('snd.js').read())
def r(a,b):
    global E
    assert a in E,a[:80];E=E.replace(a,b,1)
r("deck(0,-78,2.6,2.6);deck(2,-85,2.5,2.4,.4);deck(-1,-92,2.5,2.4,.8);deck(0,-99,2.6,2.4,.6,2.2);deck(1,-106,2.6,2.6,.3);","deck(0,-93,3.5,20.5);")
i=E.index("[[-7,-4],[-8.2,-5]");j=E.index("\n",i)+1
E=E[:j]+"""/* woven baskets of river stone: the only cover on the marsh */
@@FUSE@@const BARS=[],SMOKE=[[-12,-14],[17,-30],[-20,-58],[14,-70],[-22,-128],[17,-150],[-24,-190],[24,-205]];
const barM=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:.45}),barG=[0,1,2].map(v=>{const q=[];for(let i=0;i<3;i++){const X=(i-1)*.94,Z=(i%2)*.06;q.push([cyl(.47,.44,1.08,14),(i+v)%2?'#8f6a44':'#a37a4e',X,.54,Z]);for(let k=0;k<4;k++)q.push([tor(.468,.026,14),'#5f4530',X,.16+k*.27,Z,PI/2]);for(let k=0;k<4;k++)q.push([new T.DodecahedronGeometry(.17,0),k%2?'#6d6478':'#7d7284',X+(H(v*7+i*3+k)-.5)*.5,1.08,Z+(H(v*5+i+k*9)-.5)*.5,k,i])}return fuse(q)});
const bar=(x,z)=>{BARS.push({x,z});BL.push({x,z,hw:1.45,hd:.42,h:1.16});mesh(barG[BARS.length%3],barM,x,0,z)};
[[-5,-7],[4.5,-6.5],[0,-13.5],[9,-17],[-6,-20],[-1,-26],[7,-28],[-6,-42],[5,-43.5],[0,-49],[-9,-53],[9,-52],[-4,-59],[5,-61],[-1.9,-80],[1.9,-87],[-1.9,-94],[1.9,-101],[-1.9,-107],[-5,-119],[4.5,-120],[-1,-126.5],[-9,-130],[3,-133],[-4,-140],[1,-147],[-6.5,-177.5],[6.5,-178],[0,-184],[-12,-187],[12,-187.5],[-8,-197],[9,-198]].forEach(b=>bar(...b));
for(const[x,z,r]of[[-9,-12,1.7],[3,-22,2.1],[11,-24,1.4],[-3,-34,1.8],[-12,-48,2],[3,-55,2.3],[12,-64,1.6],[-7,-66,1.9],[9,-126,2],[-15,-133,1.7],[-2,-135,2.2],[6,-150,1.8],[-9,-183,2.2],[6,-190,2.6],[-3,-205,2],[15,-196,1.8]]){const c=mesh(new T.CircleGeometry(r,22),new T.MeshStandardMaterial({color:'#33262f',roughness:1,transparent:true,opacity:.82,polygonOffset:true,polygonOffsetFactor:-2}),x,.012,z,sc,false);c.rotation.x=-PI/2;c.receiveShadow=true;const e=mesh(tor(r,.16,22),'#4a3a3a',x,-.02,z);e.rotation.x=PI/2;e.scale.z=.6}
"""+E[j:]
r("const PL=[],BL=[];","const PL=[],BL=[],nL1=sc.children.length;")
r("grass.full=grass.count;","const L1g=grp();for(const c of sc.children.slice(nL1))if(c!==L1g&&!barges.includes(c)&&!motes.includes(c)&&!trac.some(t=>t.m===c))L1g.add(c);\ngrass.full=grass.count;")
r("sc.add(new T.HemisphereLight('#ffb59a','#4a3a86',.4));","const hemiL=new T.HemisphereLight('#ffb59a','#4a3a86',.4),moodU={value:0};sc.add(hemiL);")
r("const SKYF=`uniform float t;uniform vec3 sd;","const SKYF=`uniform float t,mo;uniform vec3 sd;")
r("float s=max(dot(d,sd),0.);c+=vec3(1.,.55,.25)","vec3 g2=mix(vec3(.97,.84,.66),vec3(.76,.72,.67),smoothstep(0.,.16,y));g2=mix(g2,vec3(.5,.54,.6),smoothstep(.12,.42,y));g2=mix(g2,vec3(.25,.31,.41),smoothstep(.4,1.,y));c=mix(c,g2,mo);float s=max(dot(d,sd),0.);c+=vec3(1.,.55,.25)")
r("vec3 cl=mix(vec3(.42,.17,.36),vec3(1.,.66,.46),lit)","vec3 cl=mix(mix(vec3(.42,.17,.36),vec3(.36,.37,.42),mo),mix(vec3(1.,.66,.46),vec3(.98,.88,.74),mo),lit)")
r("sd:{value:SUN}},dome=","sd:{value:SUN},mo:moodU},dome=");r("const seaU={t:{value:0},","const seaU={mo:moodU,t:{value:0},")
r("vec3 c=mix(vec3(.13,.09,.24)+vec3(.05,.16,.18)*a","vec3 c=mix(mix(vec3(.13,.09,.24),vec3(.1,.16,.18),mo)+vec3(.05,.16,.18)*a")
r("{const e=new T.Scene,m=new T.Mesh(dome.geometry,dome.material);","const envM=()=>{const e=new T.Scene,m=new T.Mesh(dome.geometry,dome.material);")
r("sc.environment=pm.fromScene(e,.02,.1,1500).texture;pm.dispose()}","const t=pm.fromScene(e,.02,.1,1500).texture;pm.dispose();return t};sc.environment=envM();")
# rig library shared by robots and soldiers
r("const MAN=(()=>{const R0=self.ROBOT,","const rigLib=R0=>{const ")
r("A('position',tk(Float32Array,n*3),3);A('uv',tk(Float32Array,n*2),2);","A('position',tk(Float32Array,n*3),3);if(R0.tex)A('uv',tk(Float32Array,n*2),2);")
r("geo.setIndex(new T.BufferAttribute(ix,1));\n","geo.setIndex(new T.BufferAttribute(ix,1));if(!R0.tex){A('color',tk(Uint8Array,n*3),3,true);A('aF',tk(Uint8Array,n*4),4,true)}\n")
r("const tx=R0.tex.map(","const tx=(R0.tex||[]).map(")
r("function make(tint,par){const g=grp(par),m=new T.MeshStandardMaterial({map:tx[0]","function make(tint,par){const g=grp(par),m=!R0.tex?vMat(true,tint):new T.MeshStandardMaterial({map:tx[0]")
r("m.userData.tc={value:new T.Color(tint)};m.onBeforeCompile=","if(R0.tex)m.userData.tc={value:new T.Color(tint)};if(R0.tex)m.onBeforeCompile=")
r("m.customProgramCacheKey=()=>'manul';","if(R0.tex)m.customProgramCacheKey=()=>'manul';")
r("r.eye.material.dispose()}}})();","r.eye.material.dispose()}}};\n"+w[w.index("const WBAL="):w.index("const gunG=")]+"const MAN=rigLib(self.ROBOT),SOL=rigLib(self.SOLDIER),SOL2=rigLib(self.SOLDIER2);")
E=E.replace('/* ---------- pooled effects',(open('cloud.js').read()+open('vol.js').read())+'\n/* ---------- pooled effects',1)
r("RT=tc()?new T.WebGLRenderTarget(w,h,o):new T.WebGLMultisampleRenderTarget(w,h,o);","RT=tc()?new T.WebGLRenderTarget(w,h,o):new T.WebGLMultisampleRenderTarget(w,h,o);RT.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);")
r("const n={...o,depthBuffer:false};","const n={...o,depthBuffer:false},q=Math.max(vq?2:3,w/(vq>1?960:560));[V0,V1,R2].forEach(b=>b&&b.dispose());V0=new T.WebGLRenderTarget(w/q|0,h/q|0,n);V1=new T.WebGLRenderTarget(w/q|0,h/q|0,n);R2=new T.WebGLRenderTarget(w,h,n);cldSize(w,h,n);")
r("function drawScene(){if(!RT){rn.setRenderTarget(null);rn.render(sc,cam);return}","function drawScene(){if(!RT){rn.setRenderTarget(null);rn.render(sc,cam);xray(null);return}")
r("front?clamp(1.7-far,0,1):0)","front?clamp(1.7-far,0,1)*(1-.88*Math.min(1,stormK*1.6)):0)")
r("brP.uniforms.a.value=RT.texture;","volume();xray(R2);brP.uniforms.a.value=R2.texture;");r("u.a.value=RT.texture;","u.a.value=R2.texture;")
r("const skyU={t:{value:0},","const skyU={vc:{value:0},du:{value:0},t:{value:0},");r("fragmentShader:SKYF+`varying vec3 d;void main(){","fragmentShader:SKYF+`uniform float du,vc;varying vec3 d;void main(){")
r("gl_FragColor=vec4(c,1.);\n#include <encodings","c=mix(c,vec3(.74,.46,.31)+vec3(.35,.22,.1)*pow(s,6.),du*(1.-.45*smoothstep(.1,.7,n.y)));gl_FragColor=vec4(c,1.);\n#include <encodings")
w=w[:w.index("const WBAL=")]+w[w.index("const gunG="):]
r("Math.atan2(P.y+1.1-e.y-1.6,Math.max(1,hyp(P.x-e.x,P.z-e.z)))","Math.atan2(e.tp.y+e.tp.ch-e.y-1.6,Math.max(1,hyp(e.tp.x-e.x,e.tp.z-e.z)))")
r("roughness:1,metalness:.9,envMapIntensity:1.5,skinning:true});","roughness:1,metalness:R0.plain?1:.9,envMapIntensity:R0.plain?1:1.5,skinning:true});")
r("s.uniforms.tc=m.userData.tc;s.fragmentShader='uniform vec3 tc;\\n'","s.uniforms.tc=m.userData.tc;s.uniforms.ta={value:R0.tint||0};s.fragmentShader='uniform vec3 tc;uniform float ta;\\n'")
r("{vec3 q=diffuseColor.rgb;float k=","${R0.plain?'{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,tc*l*1.45,ta*smoothstep(.12,.45,l));}':''}\n ${R0.plain?'if(false)':''}{vec3 q=diffuseColor.rgb;float k=")
r("m.customProgramCacheKey=()=>'manul'","m.customProgramCacheKey=()=>R0.plain?'plain':'manul'")
r("SOL2=rigLib(self.SOLDIER2)","SOL2=self.SOLDIER2===self.SOLDIER?SOL:rigLib(self.SOLDIER2),SOL3=self.SOLDIER3?rigLib(self.SOLDIER3):null")
# robot tactics, now aimed at anyone
gn=cut("const clear=e=>","/* ---------- step ----------")
gn=gn.replace("const t=pals.length&&e.at<.25?pals[(e.at*4*pals.length)|0]:P;","const t=e.tp;").replace("BL.some(b=>y<b.h","BL.some(b=>b.h>2&&y<b.h").replace("t.y+1.1","t.y+t.ch")
gn=re.sub(r"\bP\.y\+1\.(1|05)","e.tp.y+e.tp.ch",gn);gn=re.sub(r"\bP\.","e.tp.",gn);gn=gn.replace("hurt(e.x,e.z,1)","bash(e)").replace(".length<2)",".length<5)").replace("q<19&&los","q<26&&los").replace("q>9||!los?3.8","q>13||!los?3.6").replace("R(3.3,2.3)","R(2.5,1.3)").replace("e.t=R(3.2,2.3)","e.t=R(2.8,1.7)").replace("14.5)","19)").replace("R(.45,-.45)","R(.32,-.32)")
gn="const bash=e=>e.tp==P?hurt(e.x,e.z,3):hurtPal(e.tp,2.5);\n"+gn
fo=cut(" for(const e of foes){const dx=P.x-e.x"," if(arena){if(arena.lim")
fo=fo.replace("if(P.hp<maxHp()&&Math.random()<.2){P.hp++;sfx.pick()}","").replace("let t=P,ty=P.y+1.1;if(pals.length&&Math.random()<.3)t=pals[pals.length*Math.random()|0],ty=t.y+1;","let t=e.tp,ty=t.y+t.ch;")
fo=re.sub(r"\bP\.","e.tp.",fo).replace("hurt(e.x,e.z,1)","bash(e)").replace("e.k=='crock'?19:34","e.k=='crock'?30:42").replace("1.4,d*(e.stun","1.4,d*(e.stun")
def z(t,a,b):
    assert a in t,a[:80];return t.replace(a,b,1)
gn=z(gn,"tone(1180,.16,.16,'triangle')","snd('ping',.5,at3(e,1.6),{r:.7,j:0,ref:14})")
gn=z(gn,"noise(.16,.5,2600);tone(300,.3,.3,'sawtooth',60);","snd('rail',.95,at3(e,1.5),{ref:17,s:.4});")
gn=z(gn,"e.wind=1.5;","e.wind=1.5;snd('railup',.6,at3(e,1.6),{ref:15,j:.02});")
gn=z(gn,"tone(130,.3,.4,'square',50);noise(.18,.6,700);","snd('cannon',.85,at3(e,1.4),{ref:13,s:.35});")
gn=z(gn,"tone(320,.25,.2,'sawtooth',180);noise(.2,.25,1500)","snd('clank',.7,at3(e),{r:.8})")
gn=z(gn,"sfx.shot();","snd('foe',.72,at3(e,1.5),{ref:11,j:.08,gap:.035});")
fo=z(fo,"(sfx.crack(),tone(R(420,260),.35,.18,'square',90))","snd('crunch',.85,at3(e,.8),{j:.14,ref:12,s:.3})")
fo=z(fo,'sfx.shot();',"snd('foe',.6,at3(e,.6),{ref:11,r:1.3,j:.08});")
fo=z(fo,'noise(.3,.4,500);',"snd('splash',.8,at3(e,0),{ref:12});")
print('left foes',re.findall(r"(?:sfx\.\w+|noise|tone)\([^;]{0,60}",gn+fo))
assert " P." not in fo and "hoop" not in fo
bs=cut("function bossStep(d)","function hitBoss(").replace("foes.length<3","foes.length<5").replace("sfx.shot();open()","snd('cannon',1.1,[b.x,4,b.z],{r:.85,ref:20,s:.4});open()").replace("b.y=0;sfx.boom();","b.y=0;bang(b.x,.5,b.z,1.1,.7);snd('crunch',.8,[b.x,1,b.z],{r:.5,ref:20});").replace("b.s='leap';","b.s='leap';snd('whoosh',1,[b.x,4,b.z],{r:.35,ref:22});")
fl=cut("const floorAt=","function foe(").replace('floorAt.p=p;return b}','floorAt.p=p||{};if(CQ&&b<=0){const g=gy(x,z);return g>y+2.4?-99:g}return b}');dr=cut("function drop(e)","function addPal")
ef=cut(" // effects\n","let camD=")
st=cut("{const s=$('stick')","document.querySelectorAll('#tb button')")
E=E.replace('@@FUSE@@',open('fuse.js').read())
def y9(t,a,b,n=1):
    assert a in t,a[:90];return t.replace(a,b,n)
E=y9(E,'c=mix(c,cl,k*.72);','c=mix(c,cl,k*.72*(1.-vc*.72));');E=y9(E,'*.034*s.z','*.012*s.z');E=y9(E,"if(R0.tex)m.userData.tc={value:new T.Color(tint)};","if(R0.tex){m.userData.tc={value:new T.Color(tint)};surf(m,10,.8,.45)}")
i9=E.index("const rn=new T.WebGLRenderer(");j9=E.index(";",E.index("new T.PerspectiveCamera(",i9))+1
E=E[:j9]+"\n"+open('mat.js').read()+E[j9:]
E=y9(E,"new T.MeshStandardMaterial({map:turf,color:'#a9b8a4',roughness:1,envMapIntensity:.16})","surf(new T.MeshStandardMaterial({map:turf,color:'#a9b8a4',roughness:1,envMapIntensity:.16}),-1)")
E=y9(E,"const grassM=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8,envMapIntensity:.4});","const grassM=surf(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.8,envMapIntensity:.4}),-1);")
E=y9(E,"function setHQ(v){hq=v;","function setHQ(v){hq=v;detailQ();")
w=w.replace('@@SKY@@',open('sky.js').read()).replace('@@L2@@',open('l2.js').read().replace('/*@FLEET*/',open('fleet.js').read()).replace('/*@GUNS*/',open('guns.js').read())).replace('@@KIT@@',(open('kit.js').read()+open('sights.js').read())).replace('@@END@@',open('end.js').read()).replace('@@CQ@@',open('cq.js').read()).replace('@@BEACON@@',open('beacon.js').read()+open('ship.js').read()).replace('@@FLORA@@',open('flora.js').read()).replace('@@GIANT@@',(open('giant.js').read()+open('hold.js').read()+open('board.js').read()+open('boss.js').read())).replace('@@SQUAD@@',open('squad.js').read()).replace('@@BELLS@@',open('bells.js').read()).replace('@@SKIM@@',(open('skim.js').read()+open('cock.js').read())).replace('@@CLS@@',open('cls.js').read())
for k,v in dict(FLOOR=fl,DROP=dr,BOSS=bs,GUNNER=gn,FOES=fo,EFFECTS=ef,STICK=st).items():
    assert '@@'+k+'@@' in w;w=w.replace('@@'+k+'@@',v)
# page shell
def q(a,b):
    global h
    assert a in h,a[:70];h=h.replace(a,b,1)
def qc(a,b,n):
    global h
    i=h.index(a);j=h.index(b,i);h=h[:i]+n+h[j:]
q("<title>The ninth bell 3D</title>","<title>Mudlarks</title>")
qc('<meta name="claude:search"','\n','<meta name="claude:search" content="A playable 3D battlefield shooter in first or third person. Ride a landing craft onto the beach with the Mudlarks, then fight robots for five beacons that power a great cannon and bring down the enemy flagship, with five soldier classes, walkers, fighters and speeders, or hold out in an endless wave mode. Mouse, keyboard and touch.">')
h=re.sub(r"family=Alegreya\+Sans:wght@400;500;700&family=Caprasimo","family=Saira:wght@400;500;700&family=Saira+Stencil+One",h).replace('"Alegreya Sans"','Saira').replace("Caprasimo,Georgia,serif",'"Saira Stencil One",Impact,sans-serif').replace("Caprasimo,serif",'"Saira Stencil One",Impact,sans-serif')
qc("#hearts{","#btns{","""#hp{width:220px;height:14px;background:#170b20c0;border-radius:4px;overflow:hidden}@media(min-width:761px){#hud #hint{max-width:calc(100vw - 480px)}}#hp i{display:block;height:100%;background:#fbe9d2}#sta{width:160px;height:5px;margin-top:5px;background:#170b20c0;border-radius:3px;overflow:hidden}#sta i{display:block;height:100%;background:#7fd0c8}#sta.lo i{background:#ff9a80}
#sq{list-style:none;margin:8px 0 6px;padding:8px 10px 4px;width:200px;background:#170b20b8;border-radius:8px;font-size:14px;text-shadow:0 1px 3px #000}#sq li{display:grid;grid-template-columns:1fr auto;gap:0 8px;margin-bottom:6px}#sq span{opacity:.85}#sq i{grid-column:1/-1;height:4px;background:#170b20c0;border-radius:3px;overflow:hidden}#sq u{display:block;height:100%}#sq .dn span{color:#ff9a80;font-weight:700;opacity:1}
#vz,#rim,#scope{position:fixed;inset:0;pointer-events:none}#vz{width:100%;height:100%}#rim{display:none}#rim svg{position:absolute;inset:0;width:100%;height:100%}#fog{position:absolute;inset:0;opacity:0;background:radial-gradient(70% 55% at 50% 108%,#dff3f5b0,#dff3f500)}
#scope{opacity:0;background:radial-gradient(circle at 50% 50%,#cfefff00 0 min(36vh,36vw),#0a1a2066 min(43.4vh,43.4vw),#08080b min(44vh,44vw) min(45.2vh,45.2vw),#35333b min(45.5vh,45.5vw),#16151a min(47vh,47vw),#08080b min(49vh,49vw))}
fieldset .wide{grid-column:1/-1}#up{background:#170b20f2}#up>div{margin:auto;width:min(980px,100%)}#up h2{font-size:clamp(32px,6vw,52px)}#up p{margin:8px 0 20px}#ug{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}#ug button{display:grid;align-content:start;gap:6px;text-align:left;background:var(--plum);color:var(--bone);border:2px solid #6b4a78;border-radius:16px;padding:18px;min-height:170px;font-weight:400}#ug button:hover,#ug button:focus-visible{border-color:var(--brass);background:#3a2047}#ug strong{font-size:22px;line-height:1.15;color:var(--brass)}#ug kbd{font:700 15px Saira,sans-serif;width:28px;height:28px;display:grid;place-items:center;border-radius:8px;background:#170b20;margin-bottom:4px}#ug em{font-style:normal;font-size:15px;opacity:.8}@media(max-width:680px){#ug{grid-template-columns:1fr}#ug button{min-height:0;padding:14px}#ug kbd{display:none}}fieldset.two{grid-auto-flow:row;grid-template-columns:1fr 1fr}#dep{position:absolute;left:0;right:0;bottom:0;padding:34px 20px 18px;display:grid;justify-items:center;gap:10px;pointer-events:auto;background:linear-gradient(#170b2000,#170b20e6 40%)}#dep[hidden]{display:none}#dc{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}#dc button{padding:6px 13px;font-size:15px;font-weight:600;background:#2a1533d0;color:var(--bone);border-radius:10px}#dc button.on{background:var(--bone);color:#331506}#dd{margin:0;font-size:15px;text-align:center;text-shadow:0 1px 3px #000}#dg{min-width:230px;font-size:18px}#dg:disabled{background:#3a2c42;color:#cdbfd2;cursor:not-allowed}#dp{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;width:min(860px,100%)}#dp button{display:grid;justify-items:center;gap:2px;padding:9px 4px 8px;background:#170b20d8;color:var(--bone);border:2px solid transparent;border-bottom:4px solid var(--c);border-radius:12px;font-weight:400}#dp button:hover{background:#2f1b3a}#dp button.on{border-color:var(--c);background:#3a2047}#dp i{font-style:normal;font-weight:700;font-size:18px;line-height:30px;width:34px;height:34px;border-radius:50%;border:2px solid var(--c);color:var(--c)}#dp button.on i{background:var(--c);color:#170b20}#dp b{font-size:15px;font-weight:700}#dp span{font-size:14px;color:var(--c)}#dp .hot span{color:#ffc34d}.dep #gun,.dep #x,.dep #sq,.dep #hp,.dep #sta,.dep #or,.dep #use,.dep #cap,.dep #hint,.dep #touch{display:none!important}@media(max-width:680px){#dep{padding:30px 10px 12px;gap:8px}#dp{gap:4px}#dp b{display:none}#dp button{padding:8px 0 6px}#dp span{font-size:12px;line-height:1.15;min-height:2.3em;display:grid;place-items:center;text-align:center}#dg{width:100%}#dc button{padding:7px 10px;font-size:14px}}#ab{font-weight:700;color:var(--brass)}#wn{font-size:15px}#wn b{font-weight:500;opacity:.6;margin-left:10px}#wn b.on{opacity:1;color:var(--brass);font-weight:700}
.vis #hp i{background:#9ff0ea}.vis #top>div:first-child{transform:perspective(700px) rotateY(9deg);transform-origin:0 0}.vis #gun{transform:perspective(700px) rotateY(-9deg);transform-origin:100% 100%;color:#d9fbf8}.vis #hud{padding:34px 74px}.vis #gun{right:96px;bottom:76px}.vis #cap{bottom:44px}
#or{font-size:14px;text-shadow:0 1px 3px #000}
#gun{position:absolute;right:20px;bottom:18px;text-align:right;text-shadow:0 2px 6px #000}#am{font:44px/1 "Saira Stencil One",Impact,sans-serif}
#cap{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);background:#170b20cc;border-radius:8px;padding:8px 16px;max-width:min(560px,70vw);text-align:center}
#use{pointer-events:auto;z-index:3;position:absolute;left:50%;top:60%;transform:translateX(-50%);background:#ffc34d;color:#331506;font-weight:700;border-radius:8px;padding:6px 14px;white-space:nowrap}
""")
qc("#x{position","#ouch{","""#x{position:absolute;left:50%;top:50%;--g:10px}#x i{position:absolute;background:#fff;box-shadow:0 0 3px #000}#x i:nth-child(1),#x i:nth-child(2){width:9px;height:2px;top:-1px}#x i:nth-child(1){right:var(--g)}#x i:nth-child(2){left:var(--g)}#x i:nth-child(3),#x i:nth-child(4){width:2px;height:9px;left:-1px}#x i:nth-child(3){bottom:var(--g)}#x i:nth-child(4){top:var(--g)}#x.on i{background:var(--brass);transform:scale(1.5)}
""")
q("#ouch{position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 130px 30px #ff3c28;opacity:0}","#ouch{position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 130px 30px #d92a1c;opacity:0}")
q("#res{width:120px}","#hp{width:130px}#sta{width:130px}#top #sq{position:absolute;left:14px;right:14px;top:106px;width:auto;margin:0;display:flex;gap:10px;padding:6px 10px 2px}#sq li{flex:1}#sq span{display:none}#sq .dn b{text-decoration:line-through}#or{margin-top:6px}#hud #goal{top:148px}#hud #boss{top:172px}#hud #hint{top:224px}#cap{bottom:auto;top:290px;max-width:92vw;width:max-content}#gun{right:14px;bottom:302px}.vis #hud{padding:14px 16px}.vis #top>div:first-child,.vis #gun{transform:none}.vis #gun{right:18px;bottom:306px}.vis #cap{bottom:auto}#am{font-size:30px}");q("#hearts svg{width:15px}","")
qc('<div id="hud" hidden>','<style>\n.scr{','''<canvas id="vz"></canvas><div id="scope"></div><div id="rim"><div id="fog"></div><svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3742"/><stop offset=".5" stop-color="#1b191f"/><stop offset="1" stop-color="#0e0d11"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f6ff" stop-opacity=".2"/><stop offset="1" stop-color="#d8f6ff" stop-opacity="0"/></linearGradient></defs><path d="M150 92C330 42 520 34 700 34L300 640C160 560 70 420 84 260C90 180 110 130 150 92Z" fill="url(#gl)" opacity=".4"/><path d="M1330 830C1480 770 1546 640 1546 480L1490 470C1484 620 1420 730 1290 800Z" fill="#d8f6ff" opacity=".06"/><g id="cks"></g><path fill-rule="evenodd" fill="url(#rg)" d="M-90 -90H1690V990H-90ZM800 14C1360 14 1588 104 1588 440C1588 790 1370 888 800 888C230 888 12 790 12 440C12 104 240 14 800 14Z"/><path d="M800 14C1360 14 1588 104 1588 440C1588 790 1370 888 800 888C230 888 12 790 12 440C12 104 240 14 800 14Z" fill="none" stroke="#d3a24e" stroke-width="4"/><path d="M800 24C1350 24 1576 112 1576 440C1576 780 1362 877 800 877C238 877 24 780 24 440C24 112 250 24 800 24Z" fill="none" stroke="#000" stroke-width="12" opacity=".35"/></svg></div><div id="hud" hidden><div id="top"><div><div id="hp" role="img" aria-label="Health"><i></i></div><div id="sta" aria-hidden="true"><i></i></div><ul id="sq" aria-label="Your squad"></ul><div id="or"></div></div>
<div id="btns"><button id="view">First person</button><button id="mute">Sound on</button><button id="pause">Pause</button></div></div>
<div id="goal"></div><div id="boss" hidden>Old Slag<div><i></i></div></div><div id="hint" hidden></div><div id="use" hidden></div><div id="cap" hidden aria-live="polite"></div><div id="gun"><div id="wn"></div><div id="am"></div><div id="gr"></div><div id="ab"></div></div><div id="x"><i></i><i></i><i></i><i></i></div><div id="dep" hidden><div id="dc" role="group" aria-label="Class"></div><p id="dd"></p><div id="dp" role="group" aria-label="Spawn points"></div><button id="dg" type="button">Spawn here</button></div></div>
<div id="touch"><div id="stick"><i></i></div><div id="tb"><button data-k="reload">Reload</button><button data-k="swap">Swap</button><button data-k="charge">Charge</button><button data-k="scan">Scan</button><button data-k="order">Squad</button><button data-k="crouch">Crouch</button><button data-k="aim">Aim</button><button data-k="jump">Jump</button><button data-k="abil">Strike</button><button data-k="fire" class="big">Fire</button></div></div>
''')
q("#tb button.dn{","#tb button{font-size:14px}#tb .big{grid-column:1/-1;width:auto;height:64px;background:#a8362bcc}#tb button.dn{")
qc("#talk{position","#card{background","")
qc("<h1>The ninth bell</h1>",'<label for="nm">',"<h1>Mudlarks</h1>\n<p>The Foundry holds the shore with walkers, fighters and iron. You are the newest soldier in the Mudlarks, river infantry who never leave anyone behind.</p>\n")
qc("<fieldset><legend>Temperament",'<div class="row"><button id="go"','')
qc('<b>Mouse</b> looks','</p><p id="cr">','<b>WASD</b> moves, <b>Shift</b> sprints, <b>C</b> crouches, or slides mid-sprint. <b>Left click</b> fires, <b>right click</b> aims, <b>R</b> reloads, <b>G</b> throws a charge. <b>F</b> orders your squad, <b>E</b> helps someone up, <b>V</b> switches view. <b>T</b> swaps weapon, <b>X</b> scans, <b>Q</b> uses your class ability. Hold <b>Space</b> in the air to fly.')
qc('<section id="talk"','<section id="card"','')
q('<fieldset><legend>View','<fieldset class="two"><legend>Mode</legend><label class="wide"><input type="radio" name="ms" value="4" checked>The Five Beacons<span>Hold beacons to power your cannon and bring down the enemy flagship. Walkers, fighters and speeders to use.</span></label><label class="wide"><input type="radio" name="ms" value="3">Hold the Line<span id="bw">Endless waves, new upgrades</span></label></fieldset>\n<fieldset class="two"><legend>Class</legend><label><input type="radio" name="cl" value="0" checked>Rifleman<span>Air strike, extra charges</span></label><label><input type="radio" name="cl" value="1">Heavy<span>Rotary cannon, shield</span></label><label><input type="radio" name="cl" value="2">Scout<span>Long rifle, marks robots</span></label><label><input type="radio" name="cl" value="3">Medic<span>Healing lantern, quick revives</span></label><label class="wide"><input type="radio" name="cl" value="4">Engineer<span>Turret, arc launcher, repairs vehicles</span></label></fieldset>\n<fieldset><legend>View')
q('<script src="robot.js"></script>','<section id="up" class="scr" hidden><div><h2 id="uh"></h2><p id="us"></p><div id="ug"></div></div></section>\n<script src="robot.js"></script>')
q('<script src="robot.js"></script>','<script src="robot.js"></script>\n<script src="soldier.js"></script>\n<script src="army.js"></script>')
w=w.replace("slam down.',[]","slam down. Enemy robots: Robot M.A.N.U.L. by Milin Andrei, CC BY 4.0, modified.'+(CQ?' In a Heron, the mouse steers, W and S change speed, Shift boosts and G drops a bomb. In a Mudcrab, G launches rockets. On a Skimmer, Shift boosts, Space hops and G drops a charge. In Ironback, G launches rockets and Space stomps. Hold E to get in or out.':''),[]")
_t="o.man.m.emissive.copy(o.m.emissive);"
assert E.count(_t)==1
def zz(t,a,b,n=1):
    assert a in t,a[:90];return t.replace(a,b,n)
E=zz(E,"{crock:0,spit:1,shield:2,drift:0}","{crock:0,spit:1,shield:2,drift:0,mend:0,rigg:0}")
E=zz(E,"const FL={drift:[.07,.86,.9],","const FL={mend:[.07,.86,.8],rigg:[.07,.86,1],drift:[.07,.86,.9],")
E=zz(E,"EY={drift:","EY={mend:['#8fffa0','#e8ffe8',1.3],rigg:['#8fc0ff','#ffffff',1.3],drift:")
E=zz(E,"const TINT={","const TINT={mend:'#3fae58',rigg:'#3f6fd0',")
E=zz(E,"o.k=0;o.pose=(e,t)=>pose(o,e,t);","if(k=='mend'||k=='rigg')gearUp(o,k);o.k=0;o.pose=(e,t)=>pose(o,e,t);")
w=zz(w,"drift:1,shield:2.3}[k],","drift:1,shield:2.3}[k]||2.1,")
w=zz(w,"[want,str]=gunner(e,q,d);","{[want,str]=gunner(e,q,d);if(e.sq)[want,str]=sqMove(e,want,str);if(e.ab)[want,str]=abMove(e,want,str)}")
w=zz(w,"clamp(angd(Math.atan2(dx,dz),e.a)","clamp(angd(e.fa??Math.atan2(dx,dz),e.a)")
w=zz(w,"{e.dead=1;st.broke++;shatter(","{e.dead=1;st.broke++;foeDown(e);shatter(")
w=zz(w,"function gunner(e,q,d){const los=clear(e),sw=Math.sin(time*.8+e.id*3);","function gunner(e,q,d){if(e.k=='mend'||e.k=='rigg'){const r=crewAct(e,q,d);if(r)return r}const los=clear(e),sw=Math.sin(time*.8+e.id*3);")
w=zz(w,"const clear=e=>{for(let i=1;i<12;i++){const k=i/12,x=e.x+(e.tp.x-e.x)*k,z=e.z+(e.tp.z-e.z)*k,y=e.y+1.6+(e.tp.y+e.tp.ch-e.y-1.6)*k;","const clear=e=>{for(let i=1;i<12;i++){const k=i/12,x=e.x+(e.tp.x-e.x)*k,z=e.z+(e.tp.z-e.z)*k,y=e.y+1.6+(e.tp.y+e.tp.ch-e.y-1.6)*k;if(CQ&&extraH(x,z)>.3&&gy(x,z)>y)return false;")
_f='if(e.vy<=0&&e.y<=f){e.y=f;'
assert _f in w,'foe floor'
w=w.replace(_f,'if(e.vy<=0&&e.y<=f){e.y=CQ&&f-e.y>.5?e.y+.1:f;',1)
E=E.replace(_t,_t+"if(e.el&&e.hurt<=0){const k=e.el=='volatile'?.55+.45*Math.sin(t*9+e.id):1;o.man.m.emissive.set(e.el=='tough'?'#6a4800':e.el=='fast'?'#00506a':'#b01800').multiplyScalar(k)}")
_i=E.index("mesh(lathe([[2.7,-5],[2.1,-4.4]");_j=E.index("bellG);",E.index("mesh(sph(.5)",_i))+7
E=E[:_i]+"bellG.position.y=11;{const m=glo('#ffcf8a'),k=mesh(new T.OctahedronGeometry(1.1,0),m,0,0,0,bellG,false);k.scale.y=2.2;for(const r of[2,2.7])mesh(tor(r,.09,36),m,0,0,0,bellG,false).rotation.set(PI/2+r*.2,r*.15,0)}"+E[_j:]
_b='b.rotation.y=t*.1+i;'
assert _b in E+w
E,w=[q.replace(_b,'b.rotation.y=b.r0+Math.sin(t*.03+i)*.06;') for q in(E,w)]
a_='function solid(o,r){for(const b of BL)'
assert (E+w).count(a_)==1
E=E.replace(a_,'function solid(o,r){if(o.x>1000)abSolid(o,r);for(const b of BL)');w=w.replace(a_,'function solid(o,r){if(o.x>1000)abSolid(o,r);for(const b of BL)')
assert '||e.ar;e.ph' in w
w=w.replace('||e.ar;e.ph','||e.ar||e.rush;e.ph',1)
from dif import dif
h,E,w=dif(h,E,w)
from pkp import peek
h,E,w=peek(h,E,w)
from snp import snow
h,E,w=snow(h,E,w)
from opt import opt
h,E,w=opt(h,E,w)
open('index.html','w').write(h+E+w)

print('left all',sorted(set(re.findall(r'(?:sfx\.\w+|noise|windSnd)\([^;]{0,60}',(h+E+w)))))
