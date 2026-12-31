import numpy as np,cv2,io,math,random
from PIL import Image
from scipy.ndimage import gaussian_filter
W,H=1684,1300
INK,CREAM=(29,26,33),(243,233,218)
TYPE=dict(Dread=(142,156,44),Nightmare=(217,52,43),Slumber=(76,92,204),Hallucination=(214,62,146),Daydream=(44,134,206),Wonder=(234,138,28))
TINT=dict(coral=(230,86,52),gold=(244,176,50),teal=(28,138,140),blue=(46,112,196),violet=(124,86,204),rose=(222,84,136),green=(104,142,62))
PAL={}
hx=lambda c:'#%02x%02x%02x'%c
rng=np.random.default_rng(5)
def grain(s=1.05):
    n=gaussian_filter(rng.random((H,W)),s);r=np.empty(H*W);r[np.argsort(n.ravel())]=np.linspace(0,1,H*W);return r.reshape(H,W)
G=grain()
class Scene:
    """Shapes are listed once. Each has two inks (A, B) and a shade (0 to 1) saying how much B is stippled over A."""
    def __init__(s,typ):s.typ=typ;s.back=[];s.front=[];s.n=0;s.defs=[];s.at=s.back
    def add(s,el,A,B=None,g=0,stroke=0):
        s.at.append((el,A,B or A,g,stroke))
    def path(s,d,*a,**k):s.add(f'<path d="{d}" stroke-linejoin="round" stroke-linecap="round" @/>',*a,**k)
    def circ(s,x,y,r,*a,**k):s.add(f'<circle cx="{x}" cy="{y}" r="{r}" @/>',*a,**k)
    def ell(s,x,y,r,q,*a,**k):s.add(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{q}" @/>',*a,**k)
    def rect(s,x,y,w,h,*a,r=0,**k):s.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" @/>',*a,**k)
    def poly(s,p,*a,**k):s.path('M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z',*a,**k)
    def svg(s,L,mode):
        C=dict(K=hx(INK),C=hx(CREAM),P=hx(TINT[PAL['P']]),X=hx(TINT[PAL['X']]),Y=hx(TINT[PAL['Y']]));defs='';out=''
        for i,(el,A,B,g,st) in enumerate(L):
            if mode=='A':f=C[A]
            elif mode=='B':f=C[B]
            elif isinstance(g,(int,float)):v=int(g*255);f=f'rgb({v},{v},{v})'
            else:
                kind,co,stops=g;q=''.join(f'<stop offset="{o}" stop-color="rgb({int(v*255)},{int(v*255)},{int(v*255)})"/>' for o,v in stops)
                if kind=='l':x1,y1,x2,y2=co;defs+=f'<linearGradient id="g{i}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{q}</linearGradient>'
                else:x,y,r=co;defs+=f'<radialGradient id="g{i}" gradientUnits="userSpaceOnUse" cx="{x}" cy="{y}" r="{r}">{q}</radialGradient>'
                f=f'url(#g{i})'
            out+=el.replace('@',f'fill="none" stroke="{f}" stroke-width="{st}"' if st else f'fill="{f}"')
        return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{defs}</defs>{out}</svg>'
def lin(x1,y1,x2,y2,*st):return('l',(x1,y1,x2,y2),st)
def rad(x,y,r,*st):return('r',(x,y,r),st)
def shot(page,svg):
    page.set_content('<style>*{margin:0}</style>'+svg);return np.asarray(Image.open(io.BytesIO(page.screenshot(omit_background=True))).convert('RGBA')).astype(float)
def layer(page,s,L):
    a,b,g=(shot(page,s.svg(L,m)) for m in 'ABG');return a[...,:3],b[...,:3],g[...,0]/255,a[...,3]/255
def creature(name,typ,xp,fp,size,cx,cy,smooth=9,flip=False,rot=0,sat=0,warm=None):
    """Turns a painted cut-out into three flat inks. xp, fp: how light the paint is, against ink (0), type color (.5) and cream (1)."""
    m=Image.open(f'/home/claude/insomnia/Site/cards/{name}-basic-character.webp').convert('RGBA');m=m.crop(m.getbbox())
    if flip:m=m.transpose(Image.FLIP_LEFT_RIGHT)
    if rot:m=m.rotate(rot,expand=True,resample=Image.BICUBIC)
    k=size/m.height;m=m.resize((round(m.width*k),size),Image.LANCZOS);p=np.asarray(m).astype(np.uint8);al=p[...,3]/255
    c=p[...,:3].copy()
    for _ in range(2):c=cv2.bilateralFilter(c,9,42,smooth)
    f=c.astype(float)/255;L=f@[.3,.59,.11];S=f.max(-1)-f.min(-1);L=L+sat*S
    t=np.interp(L,xp,fp)
    hotm=(f[...,0]>.5)&(f[...,0]>f[...,1]*1.12)&(S>.32)&(f[...,2]<f[...,0]*.66)&(f[...,1]>f[...,0]*.3) if warm else np.zeros_like(L,bool)
    if warm:t=np.where(hotm,np.interp(L,[.25,.38,.8,.95],[.2,.5,.56,1]),t)
    T=np.zeros((H,W));M=np.zeros((H,W));x0,y0=round(cx-m.width/2),round(cy-size/2)
    X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(W,x0+m.width),min(H,y0+size)
    T[Y0:Y1,X0:X1]=t[Y0-y0:Y1-y0,X0-x0:X1-x0];M[Y0:Y1,X0:X1]=al[Y0-y0:Y1-y0,X0-x0:X1-x0];Q=np.zeros((H,W));Q[Y0:Y1,X0:X1]=hotm[Y0-y0:Y1-y0,X0-x0:X1-x0];return T,M,Q
def ink3(T,Q,g):
    I,P,C,X=(np.array(x,float) for x in(INK,TINT[PAL['Y']],CREAM,TINT[PAL['X']]));P=np.where((Q>.5)[...,None],X,P)
    lo=(T*2).clip(0,1);hi=(T*2-1).clip(0,1);o=np.where((g<lo)[...,None],P,I);return np.where((g<hi)[...,None],C,o)
def over(b,t,m):return b*(1-m[...,None])+t*m[...,None]
def press(page,s,char,name,rim=None,rimw=6):
    a,b,g,_=layer(page,s,s.back);im=np.where((G<g)[...,None],b,a)
    T,M,Q=char
    if rim:
        k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(rimw*2+1,)*2);R=gaussian_filter(cv2.dilate(M,k),.8);im=over(im,np.array(dict(K=INK,C=CREAM,P=TINT[PAL['P']],X=TINT[PAL['X']],Y=TINT[PAL['Y']])[rim],float),R)
    im=over(im,ink3(T,Q,G),M)
    if s.front:a,b,g,m=layer(page,s,s.front);im=over(im,np.where((G<g)[...,None],b,a),m)
    im=gaussian_filter(im,(.55,.55,0));paper=gaussian_filter(rng.standard_normal((H,W)),1.6);paper/=paper.std();im=im+paper[...,None]*2.2
    # ink never lays down perfectly even
    wear=gaussian_filter(rng.standard_normal((H,W)),26);wear/=abs(wear).max();im*=1+wear[...,None]*.03
    Image.fromarray(im.clip(0,255).astype('uint8')).save(f'{name}.png')
