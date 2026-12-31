from press import *
R=random.Random(3)
def night(s,stars=60,y=700,c='C'):
    s.rect(0,0,W,H,'K')
    for _ in range(stars):s.circ(R.random()*W,R.random()*y,R.choice((2,2.5,3,4)),c)
def man(s,x,y,k,c='C',flip=1):# tiny running dreamer
    p=lambda u,v:(x+u*k*flip,y+v*k)
    s.circ(*p(3,-43),6.5*k,c)
    for L in(((0,-34),(-3,-16)),((-3,-16),(9,-10),(5,0)),((-3,-16),(-11,-8),(-20,-11)),((0,-31),(10,-25),(17,-31)),((0,-31),(-11,-26),(-14,-17))):s.path('M'+' L'.join('%.1f %.1f'%p(*q) for q in L),c,stroke=5*k)
    s.path('M%.1f %.1f L%.1f %.1f'%(*p(0,-32),*p(-2,-17)),c,stroke=9*k)
def hill(s,y0,amp,ph,A,B,g,f=.004):
    s.poly([(0,H)]+[(x,y0+amp*math.sin(x*f+ph)+amp*.4*math.sin(x*f*2.3+ph*2)) for x in range(0,W+20,20)]+[(W,H)],A,B,g)
def cloud(s,x,y,w,A,B=None,g=0):
    k=w/300;d=f'M{x} {y}h{w}'
    d+=f'a{42*k} {42*k} 0 0 0 {-8*k} {-82*k} a{62*k} {62*k} 0 0 0 {-98*k} {-44*k} a{66*k} {66*k} 0 0 0 {-118*k} {24*k} a{52*k} {52*k} 0 0 0 {-76*k} {102*k}Z';s.path(d,A,B,g)
def mire():
    s=Scene('Dread');night(s,46,480)
    s.circ(1130,430,330,'X','C',lin(1130,150,1130,760,(0,.75),(1,0)))
    # the crossing: a long stone bridge
    top=560;d=f'M0 {top} Q842 {top-90} {W} {top} V900 H0Z';s.path(d,'P','K',lin(0,500,0,840,(0,.04),(1,.95)))
    for x,w in((40,250),(400,270),(790,290),(1200,270),(1580,250)):s.path(f'M{x} 940 V{735} a{w/2} {w/2} 0 0 1 {w} 0 V940Z','K')
    s.path(f'M-10 {top} Q842 {top-90} {W+10} {top}','C',stroke=9)
    for x in range(30,W,82):y=top-90*(1-((x-842)/842)**2)*.5;s.path(f'M{x} {y} v-34','C',stroke=6)
    s.path(f'M-10 {top-34} Q842 {top-124} {W+10} {top-34}','C',stroke=6)
    man(s,300,520,1.75,'C',-1)
    s.rect(0,880,W,420,'K','P',lin(0,880,0,1300,(0,.5),(.35,.06),(1,0)))
    for _ in range(34):
        x,y=R.random()*W,890+R.random()*380;w=40+R.random()*170;s.path(f'M{x} {y} q{w/4} -9 {w/2} 0 t{w/2} 0','P',stroke=4)
    c=creature('mire','Dread',[.05,.13,.2,.33,.5,.62],[0,.1,.42,.56,.8,1],900,880,800,warm=1)
    return s,c,'P'
def gullet():
    s=Scene('Nightmare');s.rect(0,0,W,H,'K')
    cx,cy=842,120;n=26
    for i in range(0,n,2):
        a,b=(math.pi*(-.06+1.12*(i+k)/n) for k in(0,1));L=2300
        s.poly([(cx,cy),(cx+L*math.cos(a),cy+L*math.sin(a)*.86),(cx+L*math.cos(b),cy+L*math.sin(b)*.86)],'P','K',rad(cx,cy,1150,(0,.0),(.35,.08),(1,.85)))
    for x0,x1 in zip(range(-60,W,150),range(90,W+200,150)):s.path(f'M{x0} 0 H{x1} V58 a75 62 0 0 1 -150 0Z','C' if (x0//150)%2 else 'P','K',lin(0,0,0,130,(0,0),(1,.2)))
    for t in range(9):# strings of lamps
        x=180+t*166;s.circ(x,205+70*math.sin(math.pi*t/8),13,'X')
    s.path('M180 205 Q842 345 1508 205','C',stroke=3)
    s.ell(842,1120,1000,215,'C','K',lin(0,930,0,1330,(0,.0),(1,.7)));s.ell(842,1120,1000,215,'K',stroke=10)
    s.ell(850,1180,680,52,'K')
    c=creature('gullet','Nightmare',[.1,.2,.27,.42,.62,.78],[0,.06,.46,.54,.9,1],800,850,800)
    s.at=s.front
    man(s,1475,1225,1.6,'K',1)
    return s,c,'C'
def aster():
    s=Scene('Wonder');s.rect(0,0,W,H,'C','P',lin(0,0,0,900,(0,.03),(.45,.12),(1,.95)))
    s.circ(400,455,215,'X');s.circ(400,455,215,'C',stroke=10)
    P=[(130,250),(255,135),(470,190),(610,95),(760,175)]
    s.path('M'+' L'.join(f'{x} {y}' for x,y in P),'K',stroke=4)
    for x,y in P:s.circ(x,y,11,'K')
    for x,y,w in((-60,760,300),(1390,560,330)):cloud(s,x,y,w,'C')
    s.rect(0,850,W,450,'K','P',lin(0,850,0,1290,(0,.75),(.3,.2),(1,0)))
    for _ in range(40):
        x,y=R.random()*W,868+R.random()*400;w=50+R.random()*190;s.path(f'M{x} {y} q{w/4} -10 {w/2} 0 t{w/2} 0','P',stroke=4)
    # small boat following the star
    s.path('M205 905 h190 l-34 46 h-124Z','C');s.path('M300 895 V735','K',stroke=7);s.path('M308 742 Q412 815 398 884 H308Z','C','X',lin(300,0,410,0,(0,0),(1,.6)));s.path('M291 765 Q225 830 224 884 H291Z','C')
    # headland
    s.path(f'M620 {H} C700 1190 700 1130 850 1112 C1050 1090 1250 1105 1420 1080 C1540 1062 1610 1000 {W} 985 V{H}Z','K','P',lin(0,1070,0,1300,(0,.35),(.35,.0),(1,0)))
    c=creature('aster','Wonder',[.08,.16,.24,.42,.6,.74],[0,.03,.4,.55,.85,1],1130,1080,590)
    return s,c,'C'
def skip():
    s=Scene('Daydream');s.rect(0,0,W,H,'C','P',lin(0,0,0,950,(0,.72),(.5,.4),(.8,.08),(1,0)))
    s.circ(1290,330,170,'X')
    for x,y,w in((60,400,330),(560,235,250),(1130,520,430)):cloud(s,x,y,w,'C')
    # lighthouse
    s.path('M0 1090 C150 1000 330 1000 470 1110 L520 1300 H0Z','K')
    s.path('M195 1040 L226 690 H314 L345 1040Z','C','K',lin(215,0,345,0,(0,0),(.55,.08),(1,.75)))
    for y in(760,870,975):k=(y-690)/350*31;s.path(f'M{226-k} {y} H{314+k} l5 48 H{221-k}Z','Y','K',lin(215,0,345,0,(0,0),(1,.8)))
    s.rect(212,672,116,20,'K');s.rect(236,612,68,62,'X');s.rect(236,612,68,62,'K',stroke=7);s.path('M226 612 L270 560 L314 612Z','Y');
    s.poly([(304,630),(1500,520),(1500,760),(304,656)],'C','P',lin(304,0,1500,0,(0,.0),(1,.12)))
    s.path('M0 1120 q105 -46 210 0 t210 0 t210 0 t210 0 t210 0 t210 0 t210 0 t210 0 V1300 H0Z','Y','K',lin(0,1090,0,1300,(0,.0),(1,.75)))
    s.path('M-90 1205 q105 -46 210 0 t210 0 t210 0 t210 0 t210 0 t210 0 t210 0 t210 0 t210 0 V1300 H-90Z','K','Y',lin(0,1180,0,1300,(0,.4),(1,.05)))
    # kite and its owner
    c=creature('skip','Daydream',[.25,.4,.52,.66,.8,.92],[0,.2,.48,.56,.86,1],640,930,640,rot=-9)
    s.at=s.front
    s.path('M1290 1100 h170 l-30 46 h-110Z','K');s.path('M1375 1098 V965','K',stroke=7);s.path('M1383 972 L1456 1084 H1383Z','X');s.path('M1366 1000 L1312 1084 H1366Z','K')
    return s,c,'K'

def house(s,x,y,w,h,k,win=1):
    s.rect(x,y,w,h+400,k)
    s.poly([(x-18,y+4),(x+w/2,y-w*.45),(x+w+18,y+4)],k)
    s.rect(x+w*.68,y-w*.42,w*.12,w*.35,k)
    if win:s.rect(x+w*.38,y+34,w*.24,w*.3,'X');s.path(f'M{x+w*.5} {y+34} v{w*.3} M{x+w*.38} {y+34+w*.15} h{w*.24}',k,stroke=5)
def lurch():
    s=Scene('Dread');night(s,40,300);s.rect(0,0,W,H,'K','P',lin(0,250,0,1200,(0,0),(1,.95)))
    for x,y,w in((-80,300,430),(1290,250,460)):cloud(s,x,y,w,'P','K',lin(0,y-130,0,y,(0,.05),(1,.9)))
    for x,y,w in((-30,1010,190),(250,1050,170),(560,1030,200),(900,1060,170),(1180,1020,190),(1470,1045,190)):house(s,x,y,w,200,'K')
    s.path(f'M0 1240 H{W} V{H} H0Z','K')
    c=creature('lurch','Dread',[.08,.2,.33,.5,.64,.78],[0,.1,.47,.56,.88,1],1130,842,610,warm=1)
    s.at=s.front;man(s,1428,1238,1.3,'K',1)
    return s,c,'K'
def pursuit():
    s=Scene('Dread');night(s,50,430);vx,vy=1290,450
    s.poly([(0,vy+20),(0,330),(160,300),(330,380),(520,290),(700,390),(900,330),(1080,430),(1300,400),(1500,340),(W,300),(W,vy+20)],'P','K',.72);s.rect(0,vy,W,H-vy,'P','K',lin(0,vy,0,H,(0,.1),(.5,.6),(1,.95)))
    s.poly([(vx-7,vy),(vx+7,vy),(1500,H),(-120,H)],'C','P',lin(0,vy,0,H,(0,0),(.4,.05),(1,.75)))
    t=.03
    while t<1:# center line
        a,b=t,min(1,t*1.32);f=lambda q,o:(vx+(690+o-vx)*q,vy+(H-vy)*q);s.poly([f(a,-13),f(a,13),f(b,13),f(b,-13)],'K');t*=1.75
    for q in(.07,.12,.2,.34,.58,1.0):# street lamps, getting closer
        for e in(1640,):
            x=vx+(e-vx)*q;y=vy+(H-vy)*q;h=860*q;k=1 if e<vx else -1
            s.path(f'M{x} {y} V{y-h} q0 {-60*q} {80*q*k} {-60*q}','C',stroke=max(3,20*q));s.ell(x+88*q*k,y-h-40*q,44*q,24*q,'X')
    man(s,1283,505,1.35,'K',1)
    c=creature('pursuit','Dread',[.08,.17,.25,.36,.5,.66],[0,.1,.42,.54,.75,.98],850,770,800,warm=1)
    return s,c,'C'
def pine(s,x,y,h,A,B=None,g=0):
    for i in range(4):k=i/4;w=h*(.12+.09*i);s.poly([(x,y-h+h*.2*i),(x-w,y-h+h*(.42+.2*i)*.98),(x+w,y-h+h*(.42+.2*i)*.98)],A,B,g)
def tuck():
    s=Scene('Slumber');night(s,80,600)
    s.poly([(-50,820),(250,420),(420,600),(640,330),(960,700),(1190,480),(1500,760),(1760,560),(1760,H),(-50,H)],'P','K',lin(0,330,0,900,(0,.25),(1,.98)))
    for a in(((250,420),(190,500),(245,480),(290,530),(330,505)),((640,330),(570,425),(640,400),(690,455),(745,452)),((1190,480),(1120,535),(1185,525),(1225,560),(1290,568))):s.poly(a,'C')
    hill(s,880,38,1.2,'P','K',lin(0,840,0,1200,(0,.0),(1,.7)))
    for x,h in((40,330),(150,260),(1290,250),(1600,390),(1470,300)):pine(s,x,960,h,'K')
    s.path('M1190 985 L1310 800 L1430 985Z','X');s.path('M1282 985 L1310 860 L1338 985Z','K');s.path('M1310 800 L1500 965 L1430 985Z','X','K',.4);s.path('M1300 785 L1310 800 L1322 784','C',stroke=6)
    hill(s,1090,30,3.4,'K','P',lin(0,1060,0,1300,(0,.5),(.6,.1),(1,0)))
    c=creature('tuck','Slumber',[.1,.17,.24,.4,.6,.8],[0,.1,.46,.54,.9,1],960,760,730,warm=1)
    return s,c,'C'
def andor():
    s=Scene('Hallucination');night(s,60,700)
    s.rect(0,300,W,1000,'K','P',lin(0,300,0,1250,(0,0),(1,.8)))
    for x,y,w in((-20,640,240),(230,800,190),(430,900,200),(1010,880,190),(1210,740,210),(1430,600,280)):
        s.rect(x,y,w,900,'K')
        for u in range(int(w//58)):
            for v in range(int((1230-y)//82)):
                if R.random()<.36:s.rect(x+22+u*56,y+34+v*82,26,40,'X' if R.random()<.7 else 'P')
    s.rect(0,1190,W,110,'P','K',lin(0,1190,0,1300,(0,.1),(1,.7)))
    c=creature('andor','Hallucination',[.15,.3,.42,.58,.72,.86],[0,.2,.47,.55,.86,1],1010,842,560,warm=1)
    s.at=s.front
    s.path('M842 1010 L590 1235 H1094Z','X','C',.5)
    s.path('M1120 1240 V1010 q0 -46 -60 -46 H842','K',stroke=20);s.path('M1120 1240 V1010 q0 -46 -60 -46 H842','C',stroke=6);s.path('M786 1012 q56 -78 112 0Z','C');s.path('M786 1012 q56 -78 112 0Z','K',stroke=6)
    s.circ(842,1118,15,'K');s.path('M822 1222 L829 1138 q13 -10 26 0 L862 1222Z','K')
    return s,c,'K'
def gear(s,x,y,r,n,A,B=None,g=0,hole='K'):
    p=[]
    for i in range(n*4):a=2*math.pi*(i+.5)/(n*4);q=r*(1 if i%4<2 else .84);p.append((x+q*math.cos(a),y+q*math.sin(a)))
    s.poly(p,A,B,g);s.circ(x,y,r*.42,hole)
def lapse():
    s=Scene('Hallucination');s.rect(0,0,W,H,'K','P',rad(842,650,1100,(0,.9),(.55,.5),(1,.05)))
    gear(s,120,1130,300,14,'X','K',lin(0,850,0,1400,(0,.1),(1,.8)));gear(s,1590,1080,250,12,'C','X',lin(0,850,0,1300,(0,.1),(1,.7)));gear(s,1560,240,190,10,'X','K',lin(0,50,0,450,(0,.1),(1,.7)));gear(s,95,330,170,10,'C','X',lin(0,200,0,500,(0,.1),(1,.6)))
    s.circ(842,650,628,'K');s.circ(842,650,600,'C','P',rad(842,650,600,(0,0),(.7,.03),(1,.45)));s.circ(842,650,560,'K',stroke=5)
    for i in range(60):
        a=i*math.pi/30;q=470 if i%5==0 else 525;s.path(f'M{842+545*math.sin(a)} {650-545*math.cos(a)} L{842+q*math.sin(a)} {650-q*math.cos(a)}','K',stroke=20 if i%5==0 else 5)
    for a,l,t in((-.92,400,26),(.62,500,16)):
        x,y=842+l*math.sin(a),650-l*math.cos(a);s.path(f'M842 650 L{x} {y}','K',stroke=t)
    c=creature('lapse','Hallucination',[.12,.22,.32,.5,.68,.85],[0,.1,.46,.55,.88,1],880,842,668,warm=1)
    return s,c,'K'
def shroom(s,x,y,h,w,A,B,g,stem='C'):
    s.path(f'M{x-w*.07} {y} C{x-w*.05} {y-h*.4} {x-w*.1} {y-h*.6} {x-w*.06} {y-h} H{x+w*.06} C{x+w*.1} {y-h*.6} {x+w*.04} {y-h*.4} {x+w*.09} {y}Z',stem,'K',lin(x-w*.1,0,x+w*.12,0,(0,.02),(1,.7)))
    s.ell(x,y-h,w*.5,w*.09,'C','K',lin(0,y-h-w*.09,0,y-h+w*.09,(0,.7),(1,.1)))
    for i in range(-6,7):s.path(f'M{x} {y-h-w*.06} L{x+i*w*.075} {y-h+w*.085*math.sqrt(max(0,1-(i/6.7)**2))}','K',stroke=3)
    s.path(f'M{x-w*.5} {y-h} C{x-w*.46} {y-h-w*.5} {x+w*.46} {y-h-w*.5} {x+w*.5} {y-h} Q{x} {y-h+w*.07} {x-w*.5} {y-h}Z',A,B,g)
    for u,v,r in((-.24,-.15,.045),(-.02,-.26,.06),(.2,-.14,.05),(.34,-.06,.028)):s.ell(x+u*w,y-h+v*w,r*w,r*w*.8,'C')
def spore():
    s=Scene('Hallucination');s.rect(0,0,W,H,'K','P',rad(930,560,1000,(0,1),(.45,.95),(1,.2)))
    s.circ(930,560,455,'C','X',rad(930,560,455,(0,.05),(.5,.12),(1,.9)))
    shroom(s,1545,1180,760,480,'Y','K',lin(0,60,0,420,(0,.0),(1,.6)));shroom(s,175,1180,690,430,'Y','K',lin(0,250,0,520,(0,.0),(1,.6)))
    for _ in range(130):s.circ(R.random()*W,R.random()*1050,R.choice((2.5,3,4,6)),R.choice('CCX'))
    hill(s,1130,22,.6,'K','P',lin(0,1110,0,1300,(0,.6),(.5,.12),(1,0)))
    for x,h,w in((90,95,110),(1530,120,130),(1300,60,80),(320,55,70)):shroom(s,x,1262,h,w,'Y','C',.2)
    c=creature('spore','Hallucination',[.24,.34,.44,.6,.74,.86],[0,.06,.5,.56,.84,1],1060,820,680,warm=1)
    return s,c,'K'
def plane(s,x,y,k,f=1):
    p=lambda *q:[(x+a*k*f,y+b*k) for a,b in q];s.poly(p((0,0),(120,-46),(44,16)),'C');s.poly(p((44,16),(120,-46),(56,46)),'X');s.poly(p((0,0),(120,-46),(44,16)),'K',stroke=5);s.poly(p((44,16),(120,-46),(56,46)),'K',stroke=5)
def margin():
    s=Scene('Daydream');s.rect(0,0,W,H,'C')
    for y in range(120,1020,76):s.path(f'M0 {y} H{W}','Y',stroke=4)
    s.path('M250 0 V1010','P',stroke=5);s.path('M264 0 V1010','P',stroke=5)
    # spilled blue behind him
    s.path('M420 610 C330 330 640 150 860 200 C1010 80 1330 160 1330 400 C1500 470 1480 760 1300 800 C1250 960 950 960 860 900 C700 1000 470 880 420 610Z','P','K',lin(0,150,0,980,(0,0),(.5,.04),(1,.5)))
    for x,y,r in((360,400,30),(320,470,13),(1480,330,26),(1535,395,11),(1440,860,20),(520,210,16)):s.circ(x,y,r,'P')
    s.rect(0,1010,W,290,'K','Y',lin(0,1010,0,1300,(0,.55),(.4,.12),(1,0)));s.path(f'M0 1010 H{W}','K',stroke=12)
    s.path('M1330 1190 v-170 q0 -40 44 -46 v-60 h132 v60 q44 6 44 46 v170 q0 26 -26 26 h-168 q-26 0 -26 -26Z','C','P',lin(1330,0,1550,0,(0,0),(1,.55)));s.path('M1330 1190 v-130 h220 v130 q0 26 -26 26 h-168 q-26 0 -26 -26Z','P','K',lin(1330,0,1550,0,(0,.2),(1,.95)));s.rect(1360,880,160,44,'K',r=8);s.path('M1330 1190 v-170 q0 -40 44 -46 v-60 h132 v60 q44 6 44 46 v170 q0 26 -26 26 h-168 q-26 0 -26 -26Z','K',stroke=8)
    plane(s,60,330,1.35);plane(s,1420,190,.8,1)
    s.path('M55 370 q-60 60 -90 20','K',stroke=4)
    c=creature('margin','Daydream',[.12,.22,.3,.5,.68,.85],[0,.03,.12,.6,.94,1],1070,770,650,warm=1)
    return s,c,'C'
def seed(s,x,y,a,k,c='C',tip='K'):
    """One dandelion seed: x, y is the grain; it floats on a tuft pointing along angle a."""
    L=78*k;X,Y=x+L*math.cos(a),y+L*math.sin(a);s.path(f'M{x} {y} L{X} {Y}',c,stroke=max(2.2,3.4*k))
    for i in range(-5,6):
        b=a+i*.21;l=(44-abs(i)*1.6)*k;s.path(f'M{X} {Y} L{X+l*math.cos(b)} {Y+l*math.sin(b)}',c,stroke=max(1.8,2.8*k))
        s.circ(X+l*math.cos(b),Y+l*math.sin(b),2.6*k,c)
    u,v=math.cos(a),math.sin(a);s.path(f'M{x-13*k*u} {y-13*k*v} L{x+7*k*u} {y+7*k*v}',tip,stroke=9*k)
def clock(s,x,y,r,k,bare=()):
    """A dandelion clock. bare: angles (from, to) already blown away."""
    for q in(1,.62):
        n=int(34*q)
        for i in range(n):
            a=2*math.pi*(i+.5*(q<1))/n
            if bare and bare[0]<((a+math.pi)%(2*math.pi)-math.pi)<bare[1]:continue
            m=r*q-78*k-40*k;seed(s,x+max(16*k,m)*math.cos(a),y+max(16*k,m)*math.sin(a),a,k)
    s.circ(x,y,30*k,'X');s.circ(x,y,30*k,'K',stroke=5*k)
def atom():
    s=Scene('Wonder');s.rect(0,0,W,H,'P','K',lin(0,0,0,1100,(0,.62),(.55,.12),(1,0)))
    s.circ(1065,560,400,'X');s.circ(1065,560,428,'X',stroke=6)
    hill(s,985,34,.4,'P','K',lin(0,950,0,1180,(0,.35),(1,.95)))
    for x,y,h,k in((95,1010,150,.36),(1490,985,190,.42),(1290,1010,110,.28)):
        s.path(f'M{x} {y+80} Q{x+10} {y-h*.4} {x+4} {y-h}','C',stroke=9*k+2);clock(s,x+4,y-h,150*k*1.5,k)
    hill(s,1130,24,2.6,'K','P',lin(0,1100,0,1300,(0,.4),(.6,.08),(1,0)))
    s.path('M330 1300 C350 1080 420 900 392 560','K',stroke=30);s.path('M330 1300 C350 1080 420 900 392 560','C',stroke=15)
    for d in('M338 1240 C250 1130 150 1120 60 1170 C110 1180 100 1205 150 1205 C190 1215 200 1235 240 1235 C280 1250 300 1290 330 1300Z','M335 1250 C420 1130 540 1120 640 1180 C590 1185 590 1210 545 1210 C500 1220 490 1240 450 1240 C410 1255 370 1290 338 1300Z'):s.path(d,'P','K',lin(0,1110,0,1300,(0,.1),(1,.8)));s.path(d,'K',stroke=6)
    clock(s,392,545,300,1,(-.95,.75))
    for x,y,a,k in((640,420,-.5,1),(690,600,.05,.95),(600,705,.5,.9),(610,265,-.9,.85),(760,300,-.7,.7),(1400,190,-.6,.75),(1500,420,-.2,.8),(1470,690,.15,.7),(1290,110,-.9,.55),(850,130,-.8,.6)):seed(s,x,y,a,k,'K' if x==690 else 'C','K')
    T,M,Q=creature('atom','Wonder',[.3,.45,.6,.72,.86,.95],[0,.0,.05,.5,.8,1],1120,1060,575,smooth=3)
    M=np.clip(gaussian_filter(M,1)*2.9,0,1);return s,(T,(M>G*.8+.1).astype(float),Q),None

PALS=dict(skip='coral gold blue',margin='coral gold teal',andor='blue gold coral',lapse='teal gold violet',spore='teal gold coral',mire='coral gold teal',lurch='violet gold green',pursuit='rose gold teal',gullet='teal gold coral',tuck='green gold blue',aster='rose gold violet',atom='teal gold violet')
