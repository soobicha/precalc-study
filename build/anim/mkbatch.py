# python3 mkbatch.py spec.json -> prints batch JSON (code2 files must exist)
import json,sys
sp=json.load(open(sys.argv[1]))
b=[];ops=[]
for i,it in enumerate(sp['items']):
    s,blk,intro,cap=it
    code=open(f"out2/{s}.code2.tsx").read()
    lid="abcdefgh"[i]
    b.append({"$lid":lid,"verb":"create","object":"node","engine":"widget","payload":{"parent":{"object":"file","id":sp['tab']},"code":code}})
    ops.append({"op":"insert","target":{"kind":"blocks","ids":[sp['prefix']+blk]},"side":"after","source":{"as":"markdown","blocks":{"e1":{"type":"embed","ref":"node/$lid:"+lid,"caption":cap}},"from":{"kind":"inline","content":intro+"\n\n<?claude block e1?>"}}})
b.append({"verb":"update","ref":{"object":"node","id":sp['prose']},"payload":{"ops":ops}})
print(json.dumps(b,ensure_ascii=False))
