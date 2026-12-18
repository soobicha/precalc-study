const MAT=require('../mat.js');
module.exports = {
  id: 'u7l6_pct', iv: true, body: 300,
  consts: MAT+`const LX=18,AX1=96,AX2=290,AX3=484,MY=Y0+44,CW=64,CH=50;
const MV=[[4,7],[3.5,6],[5,8.5]];const RL=["green","black","herbal"],CL=["small","large"];
function f2(v){return (Math.round(v*100)/100).toFixed(2)}
function heads(x){return <g>{CL.map((c,j)=><g key={"h"+j}>{mt(x+CW*j+CW/2,MY-10,c,{size:13,color:RED})}</g>)}</g>}
function mat(x,k,col,bold){return <g>{heads(x)}{brk(x,MY,CW*2,CH*3)}{MV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(x+CW*j+CW/2,MY+CH*i+CH/2+7,f2(v*k),{size:18,color:col,bold:bold})}</g>)}</g>)}</g>}`,
  caps: [
    'Prices $M$, in dollars per box. First every price goes up 10%: multiply by~$1.1$.',
    'Each entry is multiplied by $1.1$. Top left: $4.00 × 1.1 = 4.40$.',
    'Then 20% off: multiply the new prices by~$0.8$. Top left: $4.40 × 0.8 = 3.52$.',
    'Together: $0.8 × 1.1 = 0.88$, so prices end 12% below the start, not 10% below.',
  ],
  scene: `function scene(p){return(<g>
{RL.map((r,i)=><g key={"l"+i}>{mt(LX,MY+CH*i+CH/2+6,r,{size:15,color:BLUE,anchor:"start"})}</g>)}
{p>2.5?<g opacity={fade(p,3)}>{band(AX1+4,MY+4,CW-8,CH-8,ORANGE,0.22)}{band(AX2+4,MY+4,CW-8,CH-8,ORANGE,0.22)}{band(AX3+4,MY+4,CW-8,CH-8,ORANGE,0.22)}</g>:null}
{mat(AX1,1,TX,false)}{mt(AX1+CW,MY+CH*3+28,"*M*",{size:20})}
{p>0?<g opacity={fade(p,1)}>{mt((AX1+CW*2+AX2)/2,MY+CH*1.5-4,"× 1.1",{size:17,color:ORANGE,bold:true})}{mat(AX2,1.1,TX,false)}{mt(AX2+CW,MY+CH*3+28,"1.1*M*",{size:20})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt((AX2+CW*2+AX3)/2,MY+CH*1.5-4,"× 0.8",{size:17,color:ORANGE,bold:true})}{mat(AX3,0.88,BLUE,true)}{mt(AX3+CW,MY+CH*3+28,"0.8(1.1*M*) = 0.88*M*",{size:18})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(380,MY+CH*3+66,"4.00 × 0.88 = 3.52: that is 12% below 4.00",{size:18,bold:true,color:GREEN})}{mt(380,MY+CH*3+92,"10% below would be 3.60, and 3.52 is lower",{size:16,color:RED})}</g>:null}
</g>)}`,
};
