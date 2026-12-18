import os,hashlib,json
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'app'); files=[]; tot=0
for root,ds,fs in os.walk(A):
    for f in sorted(fs):
        p=os.path.join(root,f); rel=os.path.relpath(p,A)
        if rel in ('files.json','sw.js') or f.startswith('.'): continue
        b=open(p,'rb').read(); tot+=len(b)
        files.append([rel,hashlib.sha1(b).hexdigest()[:12]])
files.sort()
ver=hashlib.sha1(json.dumps(files).encode()).hexdigest()[:12]
json.dump({'version':ver,'bytes':tot,'files':files},open(A+'/files.json','w'))
print(len(files),'files',round(tot/1e6,1),'MB version',ver)
