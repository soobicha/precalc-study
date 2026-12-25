"""python3 calc/figs.py c1-1 [c1-2 ...] [sheet.png]: draws the figures of these lessons (calc/fig/<key>.py); with a .png name last, also one picture with all of them for a look"""
import sys,os,re,glob,math,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); import cfig,c3d
from PIL import Image
PNG=os.environ.get('PNG','/home/user/calc/figs'); keys=[a for a in sys.argv[1:] if not a.endswith('.png')]; sheet=[a for a in sys.argv[1:] if a.endswith('.png')]
al=[]
for k in keys:
    u,l=k.split('-'); d=f'{PNG}/{u}/lesson{l}'; os.makedirs(d,exist_ok=True)
    for f in glob.glob(f'{d}/fig*.png')+glob.glob(f'{H}/../app/figs/u{u}l{l}-f*.webp'): os.remove(f)
    src=f'{H}/src/{k}.txt'; names=re.findall(r'(?m)^@fig ([\w-]+) \|',open(src,encoding='utf8').read()) if os.path.exists(src) else []
    cfig.CTX.update(key=k,out=f'{H}/../app/figs',png=d,num={q:i for i,q in enumerate(names,1)})
    env={n:getattr(cfig,n) for n in dir(cfig) if not n.startswith('_')}; env.update({n:getattr(c3d,n) for n in('S3','cmap','vfield','gmap','heat')}); env.update({n:getattr(math,n) for n in('pi','e')},**{n:getattr(np,n) for n in('sin','cos','tan','exp','log','sqrt','arctan','arcsin','sign','abs','floor','cbrt','linspace','arange')})
    exec(compile(open(f'{H}/fig/{k}.py',encoding='utf8').read(),f'{k}.py','exec'),env)
    drawn={os.path.basename(f).split('-',1)[1][:-4] for f in glob.glob(f'{d}/fig*.png')}; miss=[q for q in names if q not in drawn]; extra=[q for q in drawn if q not in names]
    if names and (miss or extra): print(f'  {k}: figures not drawn {miss}, drawn but not in the text {extra}')
    fs=sorted(glob.glob(f'{d}/fig*.png'),key=lambda f:int(os.path.basename(f)[3:].split('-')[0])); al+=fs; print(k,len(fs),'figures')
if sheet:
    W=760; ims=[]
    for f in al:
        i=Image.open(f).convert('RGB'); s=min(1,W/i.width); ims.append(i.resize((int(i.width*s),int(i.height*s))))
    cols=2; H2=[0]*cols; pos=[]
    for i in ims:
        c=H2.index(min(H2)); pos.append((c*(W+8),H2[c])); H2[c]+=i.height+8
    S=Image.new('RGB',(cols*(W+8),max(H2)),'#888')
    for i,p in zip(ims,pos): S.paste(i,p)
    S.save(sheet[0])
