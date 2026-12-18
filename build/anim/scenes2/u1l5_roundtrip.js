module.exports = {
  id: 'u1l5_roundtrip', body: 300,
  caps: [
    '$f(x)~=~(x~+~5)/2$ and $g(x)~=~2x~−~5$. Inverses must undo each other in both orders. Send $3$ through both machines, each way round.',
    'Row (a), $f$ first: $f(3)~=~(3~+~5)/2~=~8/2~=~4$.',
    'Then $g(4)~=~2~·~4~−~5~=~8~−~5~=~3$. The $3$ came back.',
    'Row (b), $g$ first: $g(3)~=~2~·~3~−~5~=~1$, then $f(1)~=~(1~+~5)/2~=~3$. Back again, in the other order.',
    'A few numbers coming back is not proof. The algebra covers every $x$: both compositions simplify to exactly $x$, so $f$ and $g$ are inverses.',
  ],
  consts: `const R1=Y0+60,R2=Y0+165;
function box(x,y,lab,c){return <g><rect x={x}y={y-28}width="120"height="56"rx="10"fill={c}fillOpacity="0.12"stroke={c}strokeWidth="2"/>{mt(x+60,y+8,lab,{size:24,bold:true,color:c})}</g>}
function tok(x,y,s,c){return <g><circle cx={x}cy={y}r="21"fill={c}/>{mt(x,y+5,s,{size:16,bold:true,color:"white"})}</g>}
function mv(u,a,b){return a+(b-a)*Math.min(1,Math.max(0,u))}
function row(y,a,b,ca,cb){return <g>{ln([40,y],[180,y],AX,1.2)}{ln([300,y],[400,y],AX,1.2)}{ln([520,y],[640,y],AX,1.2)}{box(180,y,a,ca)}{box(400,y,b,cb)}</g>}
function lab(x,s,m){return x>460?s.at(2):x>240?s.at(1):s.at(0)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const xa=p>1?mv(u2,350,630):mv(u1,60,350);const xb=mv(u3,60,630);return(<g>
{row(R1,"*f*","*g*",BLUE,RED)}{mt(20,R1-40,"(a)  *g*(*f*(3)):  *f* first, then *g*",{size:15,anchor:"start",color:T2})}
{tok(xa,R1,lab(xa,["3","4","3"]),xa>460?GREEN:xa>240?BLUE:AX)}
{p>0?<g opacity={fade(p,1)}>{mt(240,R1+50,"*f*(3) = 4",{size:15,color:BLUE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(460,R1+50,"*g*(4) = 3",{size:15,color:RED,bold:true})}{mt(690,R1+6,"back to 3",{size:15,color:GREEN,bold:true,anchor:"middle"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{row(R2,"*g*","*f*",RED,BLUE)}{mt(20,R2-40,"(b)  *f*(*g*(3)):  *g* first, then *f*",{size:15,anchor:"start",color:T2})}
{tok(xb,R2,lab(xb,["3","1","3"]),xb>460?GREEN:xb>240?RED:AX)}
{u3>0.45?mt(240,R2+50,"*g*(3) = 1",{size:15,color:RED,bold:true}):null}{u3>0.85?mt(460,R2+50,"*f*(1) = 3",{size:15,color:BLUE,bold:true}):null}{u3>0.95?mt(690,R2+6,"back to 3",{size:15,color:GREEN,bold:true}):null}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(380,Y0+252,"*f*(*g*(*x*)) = ((2*x* − 5) + 5) / 2 = 2*x* / 2 = *x*",{size:17,color:GREEN,bold:true})}{mt(380,Y0+284,"*g*(*f*(*x*)) = 2 · (*x* + 5)/2 − 5 = (*x* + 5) − 5 = *x*",{size:17,color:GREEN,bold:true})}</g>:null}
</g>)}`,
};
