import sys,scenes
from press import *
from playwright.sync_api import sync_playwright as P
N=sys.argv[1:]
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':H})
    for n in N:
        PAL.update(zip('PXY',scenes.PALS[n].split()));s,c,r=getattr(scenes,n)();press(g,s,c,n,r)
q=Image.new('RGB',(2*W+30,((len(N)+1)//2)*(H+30)))
for k,n in enumerate(N):q.paste(Image.open(n+'.png'),(k%2*(W+30),k//2*(H+30)))
q.save('sheet.png')
