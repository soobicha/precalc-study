import sys
from PIL import Image
id=sys.argv[1]; ps=sys.argv[2:]
ims=[Image.open(f'out/shots/{id}_{p}.png') for p in ps]
w,h=ims[0].size; cols=2; rows=(len(ims)+1)//2
c=Image.new('RGB',(w*cols,h*rows),'white')
for i,im in enumerate(ims): c.paste(im,((i%cols)*w,(i//cols)*h))
c.save(f'out/shots/{id}_grid.png')
