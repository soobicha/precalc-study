import sys,re,json
# usage: idcheck.py xmlfile spec.json  -> checks each insert id is a paragraph/heading-free paragraph id
x=open(sys.argv[1]).read()
try: x=json.loads(x)['data']['xml']
except Exception: pass
s=json.load(open(sys.argv[2]))
for it in s['items']:
    i=it[1]; m=re.search(r"<(\w+) id='"+re.escape(i)+"'",x)
    print(i, m.group(1) if m else 'NOT FOUND')
