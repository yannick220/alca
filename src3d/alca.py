import asyncio,base64,io,sys,time
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
N=480;F=25;X=9
def im(u):return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
def prem(a):a=a.astype(np.float32);a[...,:3]*=a[...,3:]/255;return a
def boucle(L,n):
  O=[]
  for i in range(n):
    if i<X and n+i<len(L):
      w=(i+1)/(X+1);a=prem(np.asarray(L[n+i]))*(1-w)+prem(np.asarray(L[i]))*w;al=a[...,3:];a[...,:3]=np.where(al>0,a[...,:3]*255/np.maximum(al,1e-3),0);O.append(Image.fromarray(np.clip(a+.5,0,255).astype(np.uint8)))
    else:O.append(L[i])
  return O
async def main():
  test='test' in sys.argv;only=[a for a in sys.argv[1:] if a!='test']
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=await b.new_page();g.on('pageerror',lambda e:print('ERR',e));await g.goto('http://localhost:8123/rendu/alca.html');await g.wait_for_function('window.G3',timeout=60000)
    PER=await g.evaluate('PER');r=lambda k,m,t,n=N:g.evaluate('([k,m,t,n])=>rend(k,m,t,n)',[k,m,t,n])
    if test:
      sh=Image.new('RGBA',(5*220,4*220),(211,120,60,255));t0=time.time();i=0
      for k,m in [('vin','pl'),('vin','cl'),('vin','pf')]+[(k,'ob') for k in PER]:
        a=im(await r(k,m,1.5)).resize((220,220));sh.alpha_composite(a,((i%5)*220,(i//5)*220));i+=1
      sh.save('/tmp/planche.png');t1=time.time();[await r('vin','ob',i/25) for i in range(5)];print('s/image',(time.time()-t1)/5)
    else:
      if not only:
        for m,n in(('pl','assiette'),('cl','cloche'),('pf','vapeur')):im(await r('vin',m,0,200 if m=='pf' else 640)).save(f'alca/{n}.webp',quality=86,method=6)
      tot=0
      for k,P in PER.items():
        if only and k not in only:continue
        n=round(P*F);t0=time.time();L=[im(await r(k,'ob',i/F)) for i in range(n+X)];O=boucle(L,n)
        im(await r(k,'ob',1.5,440)).save(f'alca/{k}-fixe.webp',quality=84,method=6)
        O[0].save(f'alca/{k}.webp',save_all=True,append_images=O[1:],duration=1000//F,loop=0,quality=66,alpha_quality=70,method=4,minimize_size=False)
        import os;z=os.path.getsize(f'alca/{k}.webp')//1024;tot+=z;print(k,n,z,'Ko',round(time.time()-t0),'s',flush=True)
      print('total',tot)
    await b.close()
asyncio.run(main())
