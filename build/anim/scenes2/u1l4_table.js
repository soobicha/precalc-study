module.exports = {
  id: 'u1l4_table', body: 300,
  caps: [
    '$g^−1^(31)$ asks: which input did $g$ send to $31$? So search for $31$ among the outputs, in the $g(x)$ row.',
    '$31$ sits in the $g(x)$ row under $8$. So $g(8)~=~31$, and $g^−1^(31)~=~8$.',
    'Trap: $31$ is also in the $x$ row. Reading down from there gives $g(31)~=~40$, which answers a different question.',
    '$g^−1^(23)$: scan the $g(x)$ row for $23$. It is not there, so the table cannot say which input gives $23$.',
    'Round trip: $g(23)~=~8$, then $g^−1^(8)~=~23$. Search $8$ in the $g(x)$ row, read $23$ above it. You end where you started.',
  ],
  consts: `const XS=[200,280,360,440,520,600];const YX=Y0+40,YG=Y0+100;
function hl(x,y,c){return <rect x={x-28}y={y-24}width="56"height="34"rx="6"fill={c}fillOpacity="0.15"stroke={c}strokeWidth="2"/>}
function arw(x,y1,y2,c){return <g>{ln([x+34,y1],[x+34,y2+8],c,2)}<polygon points={[x+34,y2,x+29,y2+10,x+39,y2+10].join(" ")}fill={c}/></g>}`,
  scene: `function scene(p){const xs=["8","15","23","31","40","52"],gs=["31","66","8","40","52","15"];const k=Math.min(4,Math.ceil(p-0.001));const u3=seg(p,3);const sc=Math.min(5,Math.floor(u3*6));return(<g>
{mt(70,YX,"*x*",{size:18,anchor:"start",color:T2})}{mt(70,YG,"*g*(*x*)",{size:18,anchor:"start",color:BLUE})}{ln([60,YX+16],[640,YX+16],AX,1)}
{[0,1,2,3,4,5].map(i=><g key={"c"+i}>{mt(XS.at(i),YX,xs.at(i),{size:18,bold:true})}{mt(XS.at(i),YG,gs.at(i),{size:18,color:BLUE})}</g>)}
{k===1?<g opacity={fade(p,1)}>{hl(XS.at(0),YG,BLUE)}{hl(XS.at(0),YX,GREEN)}{arw(XS.at(0)-74,YG-10,YX+4,GREEN)}{mt(70,Y0+170,"*g*^−1^(31) = 8",{size:22,anchor:"start",bold:true,color:GREEN})}{mt(70,Y0+204,"found 31 among the outputs, read the input above",{size:16,anchor:"start",color:T2})}</g>:null}
{k===2?<g opacity={fade(p,2)}>{hl(XS.at(3),YX,RED)}{hl(XS.at(3),YG,RED)}{mt(70,Y0+170,"*g*(31) = 40",{size:22,anchor:"start",bold:true,color:RED})}{mt(70,Y0+204,"that answers  *g*(31),  not  *g*^−1^(31)",{size:16,anchor:"start",color:RED})}{mt(70,Y0+240,"*g*^−1^(31) = 8  but  *g*(31) = 40",{size:18,anchor:"start",bold:true})}</g>:null}
{k===3?<g>{hl(XS.at(2),YX,AX)}{hl(XS.at(sc),YG,ORANGE)}{u3>0.98?<g>{mt(70,Y0+170,"no 23 in the *g*(*x*) row",{size:20,anchor:"start",bold:true,color:ORANGE})}{mt(70,Y0+204,"*g*^−1^(23) cannot be found from this table",{size:16,anchor:"start",color:ORANGE})}</g>:null}</g>:null}
{k===4?<g opacity={fade(p,4)}>{hl(XS.at(2),YX,AX)}{hl(XS.at(2),YG,BLUE)}{mt(70,Y0+170,"*g*(23) = 8",{size:20,anchor:"start",bold:true,color:BLUE})}{seg(p,4)>0.5?<g>{hl(XS.at(2),YX,GREEN)}{mt(260,Y0+170,"then  *g*^−1^(8) = 23",{size:20,anchor:"start",bold:true,color:GREEN})}{mt(70,Y0+210,"*g*^−1^(*g*(23)) = 23:  back where you started",{size:17,anchor:"start"})}</g>:null}</g>:null}
</g>)}`,
};
