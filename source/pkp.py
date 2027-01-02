def peek(h,E,w):
    J=E+"\x00"+w
    def P(a,b,n=1):
        nonlocal J
        assert J.count(a)==n,(J.count(a),a[:140]);J=J.replace(a,b)
    i=J.index("P.peek=P.cr&&P.sl<=0");j=J.index("P.low=P.cr&&!P.peek;",i)
    J=J[:i]+"meleeStep(d,live);if(coverStep(fx,fz,mx,mz,d,live))mx=mz=0;P.peek=P.cr&&P.sl<=0&&(P.aim||K.fire&&P.rl<=0)&&!!P.cv&&P.cv.k==1;"+J[j:]
    P("const live=!P.down&&!over&&!ending&&!ride&&!P.veh;","const live=!P.down&&!over&&!ending&&!ride&&!P.veh;if(P.ml>0)K.fire_=1;")
    J=J.replace("if(P.ml>0)K.fire_=1;","")
    P("P.aim=K.aim&&live&&P.rl<=0?1:0","P.aim=K.aim&&live&&P.rl<=0&&!(P.ml>0)?1:0")
    P("if(K.fire&&P.cd<=0&&P.rl<=0&&!P.run)fireGun()","if(K.fire&&P.cd<=0&&P.rl<=0&&!P.run&&!(P.ml>0)&&!pkWait())fireGun()")
    P("k=Math.min(1,d*(P.on?11:P.jet?4.5:3));","k=Math.min(1,d*(P.lung>0?1.5:P.on?11:P.jet?4.5:3));")
    P("KeyX:'scan',","KeyX:'scan',KeyZ:'melee',")
    P("if(e.button==2)K.aim=1});","if(e.button==2)K.aim=1;if(e.button==1){e.preventDefault();tap.melee=1}});")
    # body, camera
    P("'YXZ'),gq=bq.clone()","'YXZ'),_m=s.ml?meleePose(gp,ge,s.ml):0,gq=bq.clone()")
    P("down:P.down>0,fl:P.fl,hurt:0},t)}","down:P.down>0,fl:P.fl,hurt:0,ml:P.ml>0?1-P.ml/MLT:0},t);me.g.rotation.z=P.lr||0}")
    P("sd=.72-.12*a,","sd=(.72-.12*a)*(P.shd??1),")
    P("P.mv,P.z+dz*.1);cam.rotation.set(pitch+(P.rk||0)*Math.cos(P.ph*2)*.006,yaw,(P.rk||0)*Math.sin(P.ph)*.011+(P.st||0)*.07)","P.mv,P.z+dz*.1);cam.rotation.set(pitch+(P.rk||0)*Math.cos(P.ph*2)*.006,yaw,(P.rk||0)*Math.sin(P.ph)*.011+(P.st||0)*.07-(P.lr||0)*.8)")
    P("cam.rotation.set(pitch,yaw,P.down?.12:(P.st||0)*.045)","cam.rotation.set(pitch,yaw,P.down?.12:(P.st||0)*.045-(P.lr||0)*.25)")
    P("reticle(g,w,h,d);","reticle(g,w,h,d);if(!P.veh&&!P.down&&mode=='play')coverMark(g,w,h);")
    P("cockpit();const X=$('x');","mlFp();cockpit();const X=$('x');")
    # placed just before stepping starts, after the soldier exists
    k=J.index("function place(){if(!P)return;");J=J[:k]+open('peek.js').read()+"\n"+J[k:]
    h=h.replace('<button data-k="fire" class="big">Fire</button>','<button data-k="fire" class="big">Fire</button><button data-k="melee" id="mlb">Melee</button>',1)
    assert 'id="mlb"' in h
    h=h.replace('</style>\n<main','#tb .big{grid-column:1/3}#tb #mlb{height:64px}\n</style>\n<main',1)
    a='<b>Q</b> uses your class ability.';n=(h+J).count(a);assert n>=1,n
    h=h.replace(a,a+' <b>Z</b> or middle click swings your axe. Crouch against cover and aim to peek out.');J=J.replace(a,a+' <b>Z</b> or middle click swings your axe. Crouch against cover and aim to peek out.')
    E,w=J.split("\x00");return h,E,w
