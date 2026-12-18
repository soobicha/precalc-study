const MAT=require('../mat.js');
module.exports = {
  id: 'u7l9_img', iv: true, body: 300,
  consts: MAT+`const MX=50,MY=Y0+24,CW=50,CH=40,VX=250,WX=360;
const AV=[[1,0,2],[-1,3,1],[2,1,0]],VV=[2,-1,3],CC=[BLUE,RED,GREEN];`,
  caps: [
    'Find $Av$. The entries of $v$, which are 2, −1 and 3, are the weights for the three columns of $A$.',
    'Weight 2 on column 1: $2(1,~−1,~2) = (2,~−2,~4)$. The 2 multiplies every entry.',
    'Weight −1 on column 2 flips every sign: $−1(0,~3,~1) = (0,~−3,~−1)$. Easy to flip only the first entry; flip all three.',
    'Weight 3 on column 3: $3(2,~1,~0) = (6,~3,~0)$.',
    'Add matching entries: $Av = (8,~−2,~3)$. Row check for the middle entry: $(−1)(2)~+~3(−1)~+~1(3)~=~−2$.',
  ],
  scene: `function scene(p){const hi=Math.min(3,Math.max(1,Math.ceil(p-0.001)));const on2=p>0&&3.5>p;return(<g>
{CC.map((c,j)=><g key={"b"+j}>{band(MX+CW*j+5,MY+3,CW-10,CH*3-6,c,on2&&hi===j+1?0.18:0.07)}</g>)}
{brk(MX,MY,CW*3,CH*3)}{AV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(MX+CW*j+CW/2,MY+CH*i+CH/2+7,String(v).replace("-","−"),{size:20,color:CC.at(j)})}</g>)}</g>)}
{mt(MX+CW*1.5,MY+CH*3+26,"*A*",{size:18})}
{brk(VX,MY,CW,CH*3)}{VV.map((v,i)=><g key={"v"+i}>{mt(VX+CW/2,MY+CH*i+CH/2+7,String(v).replace("-","−"),{size:20,bold:true,color:CC.at(i)})}</g>)}
{mt(VX+CW/2,MY+CH*3+26,"*v*",{size:18,bold:true})}
{VV.map((v,j)=><g key={"w"+j}>{p>j?<g opacity={fade(p,j+1)}>{mt(MX+CW*j+CW/2,MY+CH*3+52,"×"+(0>v?"("+String(v).replace("-","−")+")":String(v)),{size:17,bold:true,color:CC.at(j)})}</g>:null}</g>)}
{p>0?<g opacity={fade(p,1)}>{mt(WX,Y0+44,"2(1, −1, 2) = (2, −2, 4)",{size:18,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(WX,Y0+84,"−1(0, 3, 1) = (0, −3, −1)",{size:18,anchor:"start",color:RED})}</g>:null}
{p>1&&3>p?<g opacity={fade(p,2)}>{mt(WX+20,Y0+110,"every sign flips, not just the first",{size:15,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(WX,Y0+124,"3(2, 1, 0) = (6, 3, 0)",{size:18,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{ln([WX,Y0+142],[WX+240,Y0+142],TX,1.3)}{mt(WX,Y0+170,"add:  (2 + 0 + 6,  −2 − 3 + 3,  4 − 1 + 0)",{size:16,anchor:"start"})}{mt(WX,Y0+204,"*Av* = (8, −2, 3)",{size:21,anchor:"start",bold:true,color:PURPLE})}{mt(WX,Y0+246,"row check, middle:",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+272,"(−1)(2) + 3(−1) + 1(3) = −2",{size:16,anchor:"start"})}</g>:null}
</g>)}`,
};
