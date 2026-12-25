import re,json,os,glob,html,sys
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__)); FIG=os.environ.get('FIG','/mnt/project-files/figures')  # FIG: the figure PNGs, needed only for figures not yet in app/figs
os.makedirs(f'{B}/pre',exist_ok=True)
amap=json.load(open(f'{B}/animmap.json'))
amap['2-2']=['u2l2_landmarks','u2l2_pi_minus','u2l2_plus_minus','u2l2_quarter','u2l2_tan','u2l2_7pi4']
IMG=re.compile(r'^&#91;image: (.*)\\\]\s*$')
WID=re.compile(r'^\*Diagram: Step-by-step animation \((.*)\)\*\s*$')
# A figure added in the middle of a guide moves the numbers after it. The app's file names stay with the picture, not the
# number, because ink drawn on a figure is stored under its file name: (lesson, figure number) -> file number.
FILENO={('2-2',8):'7b',('2-2',9):'8',('2-2',10):'9',('2-2',11):'10',
        ('7-15',3):'4',('7-15',4):'3',
        ('9-4',5):'6',('9-4',6):'5'}
if os.path.exists(f'{B}/figfiles.json'):  # the same for the figures of December 25, 2026 (written by the script that drew them)
    for k,d in json.load(open(f'{B}/figfiles.json')).items(): FILENO.update({(k,int(n)):v for n,v in d.items()})
report=[];nfig=0
unesc=lambda t: re.sub(r'\\([\\`*_{}\[\]()#+\-.!|<>~])', r'\1', t)  # markdown escapes left in alt text
for f in sorted(glob.glob(f'{B}/md/*.md')):
    key=os.path.basename(f)[:-3]; U,L=key.split('-')
    lines=open(f,encoding='utf8').read().split('\n')
    out=[];seq=0;wi=0;anims=amap.get(key,[])
    i=0
    # drop byline
    while i<len(lines):
        ln=lines[i]
        if re.match(r'^[A-Z][a-z]{2} \d+, 20\d\d · @',ln): i+=1; continue
        m=IMG.match(ln)
        if m:
            alt=unesc(m.group(1)); seq+=1
            fm=re.match(r'Figure (\d+)\.',alt); n=int(fm.group(1)) if fm else seq
            if not fm: alt=f'Figure {n}. {alt}'  # unit 1's older descriptions leave the number out; the picture shows it
            dst=f'figs/u{U}l{L}-f{FILENO.get((key,n),n)}.webp'
            if not os.path.exists(f'{B}/app/{dst}'):  # new figure: convert its PNG from FIG
                c=glob.glob(f'{FIG}/unit{U}/lesson{L}/fig{n}-*.png')
                if len(c)!=1: report.append(f'{key} fig {n}: {len(c)} files'); i+=1; continue
                im=Image.open(c[0]).convert('RGB'); w=min(1600,im.width)
                im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(f'{B}/app/{dst}','WEBP',quality=90,method=4)
            nfig+=1
            fw,fh=Image.open(f'{B}/app/{dst}').size  # width/height let the page reserve the space before the picture loads
            tall=U[0].isalpha() and fh/fw>.72  # a narrow calculus figure is shown smaller, so that all of it fits on the screen (.tall in app.css); not in precalculus, where pictures may already carry handwriting
            out.append(f'<figure class="fig{" tall" if tall else ""}"><img loading="lazy" src="{dst}" width="{fw}" height="{fh}"'+(f' style="--r:{fw/fh:.4f}"' if tall else '')+f' alt="{html.escape(alt,quote=True)}"></figure>'); i+=1; continue
        m=WID.match(ln)
        if m:
            if wi<len(anims): out.append(f'<div class="anim" data-id="{anims[wi]}" data-title="{html.escape(unesc(m.group(1)),quote=True)}"></div>')
            else: report.append(f'{key} widget {wi+1} unmapped: {m.group(1)}')
            wi+=1; i+=1; continue
        if ln.strip() in ('- Answer','* Answer'):  # * when a list comes right before the answer
            i+=1; body=[]
            while i<len(lines) and (lines[i].strip()=='' or lines[i].startswith('  ')):
                body.append(lines[i][2:] if lines[i].startswith('  ') else ''); i+=1
            while body and body[-1]=='': body.pop()
            out+=['<details class="ans"><summary>Answer</summary>','',*body,'','</details>','']
            continue
        out.append(ln); i+=1
    if wi!=len(anims): report.append(f'{key}: {wi} widget lines vs {len(anims)} mapped')
    open(f'{B}/pre/{key}.md','w',encoding='utf8').write('\n'.join(out))
print('figs',nfig); print('\n'.join(report) or 'no problems')
