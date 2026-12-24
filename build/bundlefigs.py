# claude.ai copy (p/) only: at most 512 files are allowed there, so the figures of a lesson go into one
# file (p/figpack/u7l1.json). js/app.js puts them in the page.
import base64,glob,json,os,re
UNITS=sorted({re.match(r'u([a-z]?\d+)',os.path.basename(f))[1] for f in glob.glob('p/guidepack/u*.json')}); n=0
os.makedirs('p/figpack',exist_ok=True)
for u in UNITS:
    f=f'p/guidepack/u{u}.json'; pack=json.load(open(f,encoding='utf8'))
    for key,html in pack.items():
        names=re.findall(r'src="(figs/[^"]+)"',html)
        if not names: continue
        json.dump({s:base64.b64encode(open('p/'+s,'rb').read()).decode() for s in names},open(f"p/figpack/u{u}l{key.split('-')[1]}.json",'w'))
        pack[key]=re.sub(r'src="(figs/[^"]+)"',r'data-fig="\1"',html); n+=len(names)
    json.dump(pack,open(f,'w',encoding='utf8'),ensure_ascii=False)
    for s in glob.glob(f'p/figs/u{u}l*.webp'): os.remove(s)
print('figures bundled in the claude.ai copy',n)
