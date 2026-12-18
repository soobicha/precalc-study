const MAT=require('../mat.js');
module.exports = {
  id: 'u7l9_4d', iv: true, body: 300,
  consts: MAT+`const MX=40,MY=Y0+24,CW=46,CH=36,VX=250,WX=340;
const AV=[[1,0,2,-1],[0,3,1,0],[-2,1,0,1],[1,1,-1,2]],VV=[2,-1,0,3],CC=[BLUE,RED,GRAY,GREEN];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    'A 4 × 4 matrix and a vector with four entries: one weight for each of the four columns. Nothing to draw, same method.',
    'The weight on column 3 is 0, and 0 times anything is 0. That whole column drops out.',
    'Scale the other three columns, carrying every sign: $2(1,~0,~−2,~1)$, $−1(0,~3,~1,~1)$ and $3(−1,~0,~1,~2)$.',
    'Add matching entries: $(−1,~−3,~−2,~7)$. Row check, bottom row: $2~−~1~+~0~+~6~=~7$.',
    'Sizes must match. A 3 × 3 matrix has only three columns, so a vector with four entries has a weight with no column to go to.',
  ],
  scene: `function scene(p){const z=p>0?ease(p):0;const work=3.5>p?1:Math.max(0,1-(p-3.5)*3);return(<g>
{CC.map((c,j)=><g key={"b"+j}>{band(MX+CW*j+5,MY+3,CW-10,CH*4-6,c,j===2?0.07+0.15*z:0.08)}</g>)}
{brk(MX,MY,CW*4,CH*4)}{AV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(MX+CW*j+CW/2,MY+CH*i+CH/2+7,sg(v),{size:19,color:CC.at(j),op:j===2?1-0.75*z:1})}</g>)}</g>)}
{brk(VX,MY,CW,CH*4)}{VV.map((v,i)=><g key={"v"+i}>{mt(VX+CW/2,MY+CH*i+CH/2+7,sg(v),{size:19,bold:true,color:CC.at(i)})}</g>)}
{VV.map((v,j)=><g key={"w"+j}>{mt(MX+CW*j+CW/2,MY+CH*4+24,"×"+(0>v?"("+sg(v)+")":String(v)),{size:16,bold:true,color:CC.at(j)})}</g>)}
{mt(VX+CW/2,MY+CH*4+24,"*v*",{size:18,bold:true})}
<g opacity={work}>
{p>0?<g opacity={fade(p,1)}>{mt(WX,Y0+40,"0(2, 1, 0, −1) = (0, 0, 0, 0)",{size:17,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(WX,Y0+74,"2(1, 0, −2, 1) = (2, 0, −4, 2)",{size:17,anchor:"start",color:BLUE})}{mt(WX,Y0+104,"−1(0, 3, 1, 1) = (0, −3, −1, −1)",{size:17,anchor:"start",color:RED})}{mt(WX,Y0+134,"3(−1, 0, 1, 2) = (−3, 0, 3, 6)",{size:17,anchor:"start",color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln([WX,Y0+150],[WX+300,Y0+150],TX,1.3)}{mt(WX,Y0+182,"sum = (−1, −3, −2, 7)",{size:20,anchor:"start",bold:true,color:PURPLE})}{mt(WX,Y0+222,"bottom row (1, 1, −1, 2) with (2, −1, 0, 3):",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+248,"2 − 1 + 0 + 6 = 7",{size:17,anchor:"start"})}</g>:null}
</g>
{p>3.5?<g opacity={Math.min(1,(p-3.5)*3)}>
{brk(WX+10,MY+18,CW*3,CH*3)}{[[1,0,2],[0,3,1],[2,1,0]].map((row,i)=><g key={"s"+i}>{row.map((v,j)=><g key={"t"+j}>{mt(WX+10+CW*j+CW/2,MY+18+CH*i+CH/2+7,sg(v),{size:18,color:T2})}</g>)}</g>)}
{mt(WX+10+CW*1.5,MY+18+CH*3+24,"3 columns",{size:15,color:T2})}
{brk(WX+190,MY,CW,CH*4)}{[1,2,3,4].map((v,i)=><g key={"q"+i}>{mt(WX+190+CW/2,MY+CH*i+CH/2+7,String(v),{size:19,bold:true,color:i===3?RED:TX})}</g>)}
{mt(WX+190+CW/2,MY+CH*4+24,"4 entries",{size:15,color:T2})}
{mt(WX+250,MY+CH*3.5+7,"no 4th column",{size:15,anchor:"start",color:RED,bold:true})}
{mt(WX+10,Y0+262,"not defined",{size:20,anchor:"start",bold:true,color:RED})}
</g>:null}
</g>)}`,
};
