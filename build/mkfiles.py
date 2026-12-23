import os,hashlib,json
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'app'); files=[]; tot=0
for root,ds,fs in os.walk(A):
    for f in sorted(fs):
        p=os.path.join(root,f); rel=os.path.relpath(p,A)
        if rel in ('files.json','sw.js') or f.startswith('.') or rel.startswith('media'+os.sep): continue  # unit packs are saved separately (js/media.js)
        b=open(p,'rb').read(); tot+=len(b)
        files.append([rel,hashlib.sha1(b).hexdigest()[:12]])
files.sort()
ver=hashlib.sha1(json.dumps(files).encode()).hexdigest()[:12]
import glob
packs=sorted((lambda s:int(s) if s.isdigit() else s)(os.path.basename(os.path.dirname(f))[1:]) for f in glob.glob(A+'/media/u*/index.json'))  # unit packs this site serves
json.dump({'version':ver,'bytes':tot,'files':files,'packs':packs},open(A+'/files.json','w'))
print(len(files),'files',round(tot/1e6,1),'MB version',ver)
