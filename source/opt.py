# speed: graphics levels picked before anything is built, small shaders, background compiling
def opt(h,E,w):
    J=E+"\x00"+w
    def P(a,b,n=1):
        nonlocal J
        assert J.count(a)==n,(J.count(a),a[:140]);J=J.replace(a,b)
    # ---- which level: a choice, or a guess from the graphics card, never higher than what worked last time
    P("DST=SN?'#e4eef8':'#c9a283';\n","""DST=SN?'#e4eef8':'#c9a283';
const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const GPU=(()=>{try{const g=document.createElement('canvas').getContext('webgl2')||document.createElement('canvas').getContext('webgl');if(!g)return'none';const x=g.getExtension('WEBGL_debug_renderer_info'),s=String(g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER));g.getExtension('WEBGL_lose_context')?.loseContext();return s}catch(e){return''}})(),
 SOFT=/swiftshader|llvmpipe|softpipe|basic render|software/i.test(GPU);
const GFX=(()=>{const q=/gfx=([012a])/.exec(location.hash);return q?q[1]:LS.g('mudlarks_gfx')||'a'})(),FELL=LS.g('mudlarks_try')=='1';
/* 0 fast, 1 balanced, 2 high */
const QT=(()=>{if(GFX!='a')return+GFX;if(SOFT||FELL)return 0;const g=GPU;let t=/nvidia|geforce|quadro|radeon (rx|pro)|\\barc\\b|apple m\\d|apple gpu/i.test(g)?2:/intel|iris|uhd|radeon|vega|adreno|mali|powervr/i.test(g)?1:1;if(/(geforce|nvidia)[^,]*\\b(gt|mx|[4-9]\\d\\dm?)\\b/i.test(g)||/hd graphics (\\d{3}\\b(?<![56]\\d\\d)|[2-5]\\d{3})/i.test(g))t=Math.min(t,1);if(document.body.classList.contains('tc'))t=Math.min(t,1);const c=LS.g('mudlarks_cap');return c!=null?Math.min(t,+c):t})();
LS.s('mudlarks_try','1');
""")
    P("new T.WebGLRenderer({canvas:$('v'),antialias:!tc()})","new T.WebGLRenderer({canvas:$('v'),antialias:!tc()&&QT==0&&!SOFT,powerPreference:'high-performance'})")
    i=J.index(";",J.index("new T.PerspectiveCamera(68,1,.08,1400)"))+1;J=J[:i]+"\n"+open('optgl.js').read()+J[i:]
    P("const PH=tc(),","const PH=tc()||QT==0,")
    P("Math.min(devicePixelRatio||1,hq?(tc()?1.25:1.75):1)","Math.min(devicePixelRatio||1,hq?(tc()?1.25:QT>1?1.5:1):1)*DPK")
    P("let hq=true;const POST=","let hq=QT>0,DPK=SOFT?.6:1;const POST=")
    P("RT=tc()?new T.WebGLRenderTarget(w,h,o):new T.WebGLMultisampleRenderTarget(w,h,o);","RT=tc()||noAA?new T.WebGLRenderTarget(w,h,o):new T.WebGLMultisampleRenderTarget(w,h,o);if(RT.samples)RT.samples=QT>1?4:2;")
    P("function sizePost(w,h){","let noAA=false;\nfunction sizePost(w,h){")
    P("rn.shadowMap.enabled=!tc();rn.shadowMap.type=T.PCFSoftShadowMap;","rn.shadowMap.enabled=!tc()&&!SOFT;rn.shadowMap.type=QT>1?T.PCFSoftShadowMap:QT?T.PCFShadowMap:T.BasicShadowMap;")
    P("sun.shadow.mapSize.set(2048,2048)","sun.shadow.mapSize.set(QT>1?2048:1024,QT>1?2048:1024)")
    P("vq=tc()?1:2","vq=tc()?1:QT")
    P("DU.dQ.value=!GL2||!hq?0:vq>1?2:1","DU.dQ.value=!GL2||!hq||!QT?0:vq>1?2:1")
    # ---- surface textures: smaller for smaller machines
    P("const S=tc()?512:1024,NLY=9","const S=QT==0?256:tc()||QT<2?512:1024,NLY=9")
    P("precision highp float;uniform float L;varying vec2 v;","precision highp float;const float L=@L@;varying vec2 v;")
    i=J.index("void main(){vec2 e=vec2(1./${S}.,0.);vec3 c=H(v);");j=J.index("const t=new T.DataTexture2DArray(px,S,S,NLY);",i)
    J=J[:i]+"""void main(){gl_FragColor=vec4(H(v),1.);}`}),sms=Array.from({length:NLY},(_,i)=>{const m=sm.clone();m.fragmentShader=sm.fragmentShader.replace('@L@',i+'.');return m}),
 fl_=!!rn.getContext().getExtension('EXT_color_buffer_float'),hr=new T.WebGLRenderTarget(S,S,{depthBuffer:false,type:fl_?T.FloatType:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}),
 // heights first, then slopes from the finished heights
 nm=new T.ShaderMaterial({uniforms:{h:{value:hr.texture}},depthTest:false,depthWrite:false,vertexShader:sm.vertexShader,fragmentShader:`precision highp float;uniform sampler2D h;varying vec2 v;void main(){vec2 e=vec2(1./${S}.,0.);vec3 c=texture2D(h,v).xyz;float x=texture2D(h,v+e.xy).x-texture2D(h,v-e.xy).x,y=texture2D(h,v+e.yx).x-texture2D(h,v-e.yx).x;vec2 g=vec2(x,y)*c.z*${S/2}.;gl_FragColor=vec4(clamp(g*.5+.5,0.,1.),clamp(c.x,0.,1.),clamp(c.y,0.,1.));}`});
 const q=new T.Scene,qm=new T.Mesh(new T.PlaneGeometry(2,2),nm),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),px=new Uint8Array(S*S*4*NLY);qm.frustumCulled=false;q.add(qm);
 GLP.ahead(q,[...sms,nm].map(m=>new T.Mesh(qm.geometry,m)),qc,hr);
 for(let i=0;i<NLY;i++){qm.material=sms[i];rn.setRenderTarget(hr);rn.render(q,qc);qm.material=nm;rn.setRenderTarget(rt);rn.render(q,qc);rn.readRenderTargetPixels(rt,0,0,S,S,px.subarray(i*S*S*4,(i+1)*S*S*4))}rn.setRenderTarget(null);rt.dispose();hr.dispose();sms.forEach(m=>m.dispose());nm.dispose();
 """+J[j:]
    # ---- the big surface shader, cut to what each kind of surface needs
    P("float dAo=1.;\nif(dQ>.5&&dK>-.5){vec3 N0=","float dAo=1.;\n${QT?'':LITE}#ifndef NOD\nif(dQ>.5&&dK>-.5){vec3 N0=")
    P(" if(dK>6.5&&dK<7.5){/* the ground"," \n#ifdef GRD\n{/* the ground")
    P("rk);\n }else{float V=max(c0.r","rk);\n }\n#else\n{float V=max(c0.r")
    P("A*=1.-du*.35;}\n vec3 px_=dFdx(vDp)","A*=1.-du*.35;}\n#endif\n vec3 px_=dFdx(vDp)")
    P("roughnessFactor=clamp(roughnessFactor,.06,1.);}`)","roughnessFactor=clamp(roughnessFactor,.06,1.);}\n#endif\n`).replace(/dQ<1\\.5/g,QT==1?'true':'dQ<1.5').replace(/dQ>1\\.5/g,QT==1?'false':'dQ>1.5')")
    P("for(int i=0;i<16;i++){if(i>=iN)break;vec3 a=iA[i].xyz","for(int i=0;i<${LN_};i++){if(i>=iN)break;vec3 a=iA[i].xyz")
    P("'#include <aomap_fragment>\\nif(iN>0){","`#include <aomap_fragment>\nif(iN>0){")
    P("reflectedLight.directSpecular*=cs_;}');","reflectedLight.directSpecular*=cs_;}`);")
    P("(dot(ab,ab),.0001);vec3 c=a+ab*clamp(dot(vp-a,ab)/L2","(dot(ab,ab),.0001);vec3 c=a+ab*clamp(dot(vp-a,ab)/L2")
    P(" lib.fragmentShader=`precision highp sampler2DArray;",""" const LN_=QT?16:6,LITE=`#define NOD
#ifdef GRD
{vec3 n0=normalize(vDn);float s=smoothstep(${SN?'.3,.42':'.1,.26'},1.-n0.y);diffuseColor.rgb=mix(diffuseColor.rgb,${SN?'vec3(.24,.27,.33)':'vec3(.5,.4,.32)'}*(.93+.07*sin(vDp.y*.9+vDp.x*.31+vDp.z*.23)),s)${SN?'*.62':''};}
#endif
`;
 lib.fragmentShader=`precision highp sampler2DArray;""")
    P("s.uniforms.dD={value:u.d??.7}};","s.uniforms.dD={value:u.d??.7};const k=u.k??0;if(k==7)s.fragmentShader='#define GRD\\n'+s.fragmentShader;else if(k<0||!QT)s.fragmentShader='#define NOD\\n'+s.fragmentShader};")
    P("return String(this._of||'')}","const k=this.userData.k??0;return String(this._of||'')+(k==7?'G':k<0?'N':'')}")
    J=J.replace("LITE=`#define NOD\n#ifdef GRD","LITE=`#ifdef GRD")
    # ---- cheaper arithmetic while building, same answers
    P("for(const c of CRA){if(!c.c)continue;const d=","for(const c of CRA){if(!c.c||Math.abs(x-c.x)>c.r*1.7||Math.abs(z-c.z)>c.r*1.7)continue;const d=")
    P("let s=0;for(const c of CRA){const d=","let s=0;for(const c of CRA){if(Math.abs(x-c.x)>c.r*1.5||Math.abs(z-c.z)>c.r*1.5)continue;const d=")
    if "const r2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vn=(x,y)=>{" in J:
        P("const r2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vn=(x,y)=>{","const r2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},cX=new Int32Array(65536).fill(1e9),cY=new Int32Array(65536),cV=new Float64Array(65536),rl=(x,y)=>{const k=(x*73+y*19349)&65535;if(cX[k]===x&&cY[k]===y)return cV[k];cX[k]=x;cY[k]=y;return cV[k]=r2(x,y)},vn=(x,y)=>{")
        P("return(r2(i,j)*(1-u)+r2(i+1,j)*u)*(1-v)+(r2(i,j+1)*(1-u)+r2(i+1,j+1)*u)*v},\n fb=","return(rl(i,j)*(1-u)+rl(i+1,j)*u)*(1-v)+(rl(i,j+1)*(1-u)+rl(i+1,j+1)*u)*v},\n fb=")
    # ---- shadows every other frame below high; the aurora far less often
    P("rn.shadowMap.autoUpdate=true;rn.setRenderTarget(RT);rn.render(sc,cam);","rn.shadowMap.autoUpdate=QT>1||(shF=!shF);rn.setRenderTarget(RT);rn.render(sc,cam);")
    P("function drawScene(){if(!RT){rn.setRenderTarget(null);","let shF=false;\nfunction drawScene(){if(!RT){rn.shadowMap.autoUpdate=(shF=!shF);rn.setRenderTarget(null);")
    P("if(n++%(PH?4:2)==0)draw()","if(SOFT)return;if(n++%(QT>1?3:QT?6:12)==0)draw()")
    P("const r=hq?PH?34:52:30;","const r=!QT?18:hq?PH?34:QT>1?52:38:24;")
    P("near.length?lampPick(near,1)","near.length?lampPick(near,1,QT?16:6)")
    P("function lampPick(L,mul){","function lampPick(L,mul,mx=QT?16:6){");P("N=Math.min(L.length,tc()?8:16)","N=Math.min(L.length,tc()?8:16,mx)")
    P("sc.fog.near=soft?(LV==2?SN?70:80:38):lerp(24,.5,k);sc.fog.far=soft?(LV==2?SN?620:460:230):lerp(150,34,k);skyU.du.value=soft?0:sm(.1,.62,k);","if(LV==2&&!soft){sc.fog.near=SN?45:50;sc.fog.far=SN?380:330;skyU.du.value=0}else{sc.fog.near=soft?(LV==2?SN?70:80:38):lerp(24,.5,k);sc.fog.far=soft?(LV==2?SN?620:460:230):lerp(150,34,k);skyU.du.value=soft?0:sm(.1,.62,k)}")
    # ---- background compiling
    P("const pass=(u,f)=>new T.ShaderMaterial({","const PASS_=[],pass=(u,f)=>{const m=pass0(u,f);PASS_.push(m);return m},pass0=(u,f)=>new T.ShaderMaterial({")
    i=J.index("size();titleScene();setCls(cls);$('go').disabled=false;");k="requestAnimationFrame(frame);\n";j=J.index(k,i)
    J=J[:i]+J[i:j].replace("$('go').disabled=false;$('go').textContent='Join the squad';","")+open('opt.js').read()+J[j+len(k):]
    # ---- adapt everywhere, and idle quietly
    a=J.index("function frame(t){");b=J.index("if(mode=='play'){acc+=d;",a)
    J=J[:a]+"""/* menus do not need sixty frames a second; slow machines step down wherever they are */
let rawL=16,fT=0,fN=0,fS=0,fH=0;
function stepDown(){fS=0;fN=Math.max(-20,-3-Math.round(600/Math.max(16,rawL)));if(hq&&vq>0){vq--;size();return}if(hq&&!noAA){noAA=true;size();return}if(hq){armS.count=armS.count*.55|0;armR.count=armR.count*.55|0;farB.count=farB.count*.6|0;setHQ(false);if(GFX=='a')LS.s('mudlarks_cap','0');if(mode=='play')hint('Switched to fast graphics to keep things smooth. You can change this on the title screen.',5);return}if(DPK>.55){DPK-=.15;size();return}auto=false}
function frame(t){requestAnimationFrame(frame);if(mode!='play'&&t-pt<(mode=='title'?30:60))return;const raw=t-pt,d=Math.min(.06,raw/1000||0);pt=t;rdt=d;rawL=raw;
 if(auto&&!document.hidden){fN++;if(fN>0&&raw<8000){const lim=mode=='play'?34:mode=='title'?55:90;fS=raw>300?fS+18:raw>lim*2.2?fS+4:raw>lim?fS+1:Math.max(0,fS-1.5);if(fS>50)stepDown()}if(!fT)fT=t+4000;if(fT>0&&t>fT&&fN>0){fT=-1;LS.s('mudlarks_try',null);if(GFX=='a'&&hq)LS.s('mudlarks_cap',vq<QT&&vq<1?'1':null)}}
"""+J[b:]
    P("render();requestAnimationFrame(frame)}","render()}")
    P("['Graphics: '+(hq?'high':'fast'),()=>{setHQ(!hq);auto=false;mode='play';pause()},1]","...(QT?[['Graphics: '+(hq?['','balanced','high'][QT]:'fast'),()=>{setHQ(!hq);auto=false;mode='play';pause()},1]]:[])")
    # ---- a choice on the title screen
    P("const f=$('f'),G=n=>[...f.querySelectorAll('[name='+n+']')];","const f=$('f'),G=n=>[...f.querySelectorAll('[name='+n+']')],keepF=()=>{const k={nm:$('nm').value};for(const n of['ms','cl','vw'])k[n]=(G(n).find(q=>q.checked)||{}).value;try{sessionStorage.setItem('mudlarks_form',JSON.stringify(k))}catch(e){}$('go').disabled=true;$('go').textContent='Loading';LS.s('mudlarks_try',null)};G('gx').forEach(r=>{r.checked=r.value==GFX;r.onchange=()=>{keepF();LS.s('mudlarks_gfx',r.value);LS.s('mudlarks_cap',null);location.hash=(SN?'whitefall':'strand')+'&gfx='+r.value;setTimeout(()=>location.reload(),60)}});")
    P("location.hash=r.value=='1'?'whitefall':'strand';","LS.s('mudlarks_try',null);location.hash=(r.value=='1'?'whitefall':'strand')+(GFX!='a'?'&gfx='+GFX:'');")
    E,w=J.split("\x00")
    f='<fieldset><legend>View';assert h.count(f)==1
    h=h.replace(f,'<fieldset class="four"><legend>Graphics</legend><label><input type="radio" name="gx" value="a" checked>Auto</label><label><input type="radio" name="gx" value="0">Fast</label><label><input type="radio" name="gx" value="1">Balanced</label><label><input type="radio" name="gx" value="2">High</label></fieldset>\n'+f)
    h=h.replace('<label for="nm">','<p id="gn" hidden></p>\n<label for="nm">',1).replace('</style>\n<main','#title #gn{background:#4a2410;border-radius:10px;padding:10px 12px;margin:0 0 12px}@media(max-width:420px){fieldset.four{grid-auto-flow:row;grid-template-columns:1fr 1fr}}\n</style>\n<main',1);assert '#gn{' in h
    return h,E,w
