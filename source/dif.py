# difficulty: applied to the joined source so each number lives in one table
def dif(h,E,w):
    def R(s,a,b,n=1):
        assert s.count(a)==n,(s.count(a),a[:120]);return s.replace(a,b)
    both=lambda a:('E' if a in E else 'w')
    T="""/* ---------- how hard it is: aim, reactions, numbers and nerve, never just thicker armour ----------
 a aim spread, q recovery, w wind-up, v shot speed, h hurt, g hits on your vehicle, rg healing, rd healing delay, f reinforcement gap, nr robots near you, m how soon the odd ones turn up, gr grenade gap, el special robots, u robot riflemen, p your squad's hurt, x extra robots aboard, esc seconds to get out, b wave size, sc score */
var DIFS=[{n:'Recruit',a:1.75,q:.72,w:1.3,v:.88,h:.62,g:.55,rg:1.6,rd:2.8,f:1.45,nr:5,m:.55,gr:1.8,el:.03,u:.9,p:.7,x:-1,esc:60,b:.78,sc:.7},{n:'Soldier',a:1,q:1,w:1,v:1,h:1,g:1,rg:1,rd:4,f:1,nr:7,m:1,gr:1,el:.1,u:1,p:1,x:0,esc:40,b:1,sc:1},{n:'Veteran',a:.62,q:1.3,w:.78,v:1.16,h:1.22,g:1.35,rg:.75,rd:5,f:.7,nr:10,m:2.2,gr:.55,el:.2,u:1.07,p:1.12,x:2,esc:30,b:1.22,sc:1.5}],dfi=1,DF=DIFS[1];
"""
    E=R(E,"const tc=()=>document.body.classList.contains('tc');","const tc=()=>document.body.classList.contains('tc');\n"+T)
    J=E+"\x00"+w
    def P(a,b,n=1):
        nonlocal J
        assert J.count(a)==n,(J.count(a),a[:140]);J=J.replace(a,b)
    # robots: aim, tempo
    P("shoot(...HUM.muz(e),t.x+R(.32,-.32),t.y+t.ch+R(.25,-.25),t.z+R(.32,-.32),19)","shoot(...HUM.muz(e),t.x+R(.32,-.32)*DF.a,t.y+t.ch+R(.25,-.25)*DF.a,t.z+R(.32,-.32)*DF.a,19*DF.v)")
    P("if(e.ml)e.atk=.3;else{e.burst=3;","if(e.ml)e.atk=.3;else{e.burst=dfi==2&&Math.random()<.5?4:3;")
    P("{e.ml=0;e.wind=.55}","{e.ml=0;e.wind=.55*DF.w}");P("if(e.t<=0&&los&&q<36){e.wind=1.5;","if(e.t<=0&&los&&q<36){e.wind=1.5*DF.w;")
    P("e.tp.x+R(.2,-.2),e.tp.y+e.tp.ch,e.tp.z+R(.2,-.2),17)","e.tp.x+R(.2,-.2)*DF.a,e.tp.y+e.tp.ch,e.tp.z+R(.2,-.2)*DF.a,17*DF.v)")
    P("if(e.stun<=0&&see){e.t-=d;","if(e.stun<=0&&see){e.t-=d*DF.q;")
    P("shoot(...mxz,P.x+R(1.3,-1.3),P.y+1.1+R(.5,-.5),P.z+R(1.3,-1.3),19)","shoot(...mxz,P.x+R(1.3,-1.3)*DF.a,P.y+1.1+R(.5,-.5),P.z+R(1.3,-1.3)*DF.a,19*DF.v)")
    P("(u.s?.125:.07)","(u.s?.125*DF.u:.07)")
    # you
    P("P.hp-=(n===1?3:n)*(CQ?.74:1)","P.hp-=(n===1?3:n)*DF.h*(CQ?.74:1)");P("a.hp-=n*(a.n?.7:1)/UP.sqh","a.hp-=n*DF.p*(a.n?.7:1)/UP.sqh")
    P("if(time-P.last>4&&live)P.hp=Math.min(UP.hp,P.hp+d*2.4*UP.regen)","if(time-P.last>DF.rd&&live)P.hp=Math.min(UP.hp,P.hp+d*2.4*UP.regen*DF.rg)")
    P("if(V.mk>time)n*=1.6;","if(V.mk>time)n*=1.6;if(V.pilot=='me'&&!mine)n*=DF.g;")
    P("const s=D*.05+1.6","const s=(D*.05+1.6)*(.5+.5*DF.a)")
    # who turns up
    P("n>(PH?3:7))return;E.ft2=R(6.5,3.5);","n>(PH?3+(dfi>1?1:0):DF.nr))return;E.ft2=R(6.5,3.5)*DF.f;");P("||st.time>75?2:1","||st.time>75/DF.m?dfi==2&&st.time>120?3:2:1")
    P("MIXES.filter(m=>m[0]<=st.time)","MIXES.filter(m=>m[0]<=st.time*DF.m)");P("CQ.w>4&&Math.random()<.1?","CQ.w>4/DF.m&&Math.random()<DF.el?")
    P("c.slice(0,Math.max(1,c.length>2?2:c.length-(walk.length<3?0:0)))","c.slice(0,dfi==0?1:Math.max(1,c.length>1?2:1))")
    P("Q.g=R(13,8)","Q.g=R(13,8)*DF.gr");P("(t.still||0)>2.6&&Q.st!='back'","(t.still||0)>2.6*(.5+.5*DF.gr)&&Q.st!='back'")
    # aboard
    P("F.melt=A?40:12","F.melt=A?DF.esc:12");P("B.rw=R(19,13)+F.ex*2","B.rw=R(19,13)*DF.f+F.ex*2")
    P("foes.length<(PH?4:7)&&!F.melt","foes.length<(PH?4:DF.nr)&&!F.melt")
    P("ABW[k].slice(0,n).forEach(q=>abFoe(...q))}","ABW[k].slice(0,Math.max(2,n+Math.min(0,DF.x))).forEach(q=>abFoe(...q));if(DF.x>0&&!PH)for(const q of(ABX[k]||[]).slice(0,k=='C'?3:k=='H'?1:2))abFoe(...q)}\nconst ABX={H:[['crock',-3,-14],['crock',10,-24]],S:[['crock',1,-50],['crock',-1,-82]],L:[['crock',-25,-44],['shield',-19,-66]],C:[['shield',-16,-102],['crock',15,-95],['spit',17,-116]]};")
    # endless
    P("if(w%5==0)b*=.6;","b*=DF.b;if(w%5==0)b*=.6;");P("*(1+.15*(E.cb-1)));if(UP.heal","*(1+.15*(E.cb-1))*DF.sc);if(UP.heal")
    P("try{best={...best,...JSON.parse(localStorage.getItem('mudlarks_best')||'{}')}}catch(e){}","const bestK=()=>'mudlarks_best'+(dfi==1?'':dfi),bestGet=()=>{best={w:0,s:0};try{best={...best,...JSON.parse(localStorage.getItem(bestK())||'{}')}}catch(e){}};bestGet();")
    P("localStorage.setItem('mudlarks_best',","localStorage.setItem(bestK(),")
    # choosing it
    P("function card(h,p,dl,bs){","function card(h,p,dl,bs){if(dl.some(q=>/^(Time|Score)$/.test(q[0])))dl=[['Difficulty',DF.n],...dl];")
    P("begin(+document.querySelector('[name=ms]:checked').value)};","setDif(+document.querySelector('[name=df]:checked').value);begin(+document.querySelector('[name=ms]:checked').value)};\nfunction setDif(i){dfi=clamp(i|0,0,2);DF=DIFS[dfi];bestGet();bestTxt();try{localStorage.setItem('mudlarks_dif',dfi)}catch(e){}}{let i=1;try{const v=localStorage.getItem('mudlarks_dif');if(v!=null)i=+v}catch(e){}setDif(i);document.querySelectorAll('[name=df]').forEach(r=>{r.checked=+r.value==dfi;r.onchange=()=>setDif(+r.value)})}")
    E,w=J.split("\x00")
    f='<fieldset><legend>View'
    assert h.count(f)==1
    h=h.replace(f,'<fieldset class="thr"><legend>Difficulty</legend><label><input type="radio" name="df" value="0">Recruit<span>Robots aim worse, you heal faster</span></label><label><input type="radio" name="df" value="1" checked>Soldier<span>A fair fight</span></label><label><input type="radio" name="df" value="2">Veteran<span>Sharper robots, and more of them</span></label></fieldset>\n'+f)
    h=h.replace('</style>\n<main','fieldset.thr{grid-auto-flow:row;grid-template-columns:repeat(3,1fr)}@media(max-width:560px){fieldset.thr{grid-template-columns:1fr}}\n</style>\n<main',1)
    assert 'fieldset.thr{' in h
    return h,E,w
