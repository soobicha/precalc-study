module.exports = {
  id: 'u10l6_conj', body: 300,
  caps: [
    'Substitute $x~=~2$ in $(√(x~+~7) − 3)/(x − 2)$: the top is $3 − 3~=~0$ and the bottom is $0$, so $0/0$. The root hides the factor $(x − 2)$.',
    'Multiply top and bottom by the conjugate $√(x~+~7) + 3$: the same two terms with the opposite sign. On top, multiply all four pairs.',
    'The middle products cancel and squaring removes the root: $(x~+~7)~−~9~=~x~−~2$. Now $(x − 2)$ is a factor top and bottom, so it cancels.',
    'What is left is $1/(√(x~+~7) + 3)$. Substitute: $1/(√9 + 3)~=~1/6~≈~0.1667$, and the heights near $2$ close in on it.',
  ],
  consts: `function gx(x){return 50+22*(x+7)}function gy(y){return Y0+262-600*y}function fv(x){return 1/(Math.sqrt(x+7)+3)}
function cpath(){let s="";for(let i=0;i<=80;i++){const x=-7+13*i/80;s=s+(i?"L":"M")+gx(x).toFixed(1)+" "+gy(fv(x)).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}
function cell(x,y,t,c,cross,op){return(<g opacity={op}><rect x={x}y={y}width="118"height="34"rx="5"fill={c}fillOpacity="0.1"stroke={c}strokeWidth="1.3"/>{mt(x+59,y+23,t,{size:15,color:TX})}{cross?<g>{ln([x+6,y+5],[x+112,y+29],ORANGE,2.5)}{ln([x+6,y+29],[x+112,y+5],ORANGE,2.5)}</g>:null}</g>)}`,
  scene: `function scene(p){const u3=seg(p,3);const d=1.5*Math.pow(10,-2*u3);const X=400;const f2=fade(p,2);return(<g>
{ln([gx(-7),gy(0.1)],[gx(6),gy(0.1)],AX,1.3)}{ln([gx(0),gy(0.1)],[gx(0),gy(0.36)],AX,1.3)}
{[-6,-4,-2,2,4,6].map(v=><g key={"x"+v}>{ln([gx(v),gy(0.1)-4],[gx(v),gy(0.1)+4],AX,1.3)}{mt(gx(v),gy(0.1)+17,String(v).replace("-","−"),{size:12,color:v===2?TX:T2,bold:v===2})}</g>)}
{[1/6,1/3].map((v,i)=><g key={"y"+i}>{ln([gx(0)-4,gy(v)],[gx(0)+4,gy(v)],AX,1.3)}{mt(gx(0)-7,gy(v)+4,i===0?"1/6":"1/3",{size:12,color:T2,anchor:"end"})}</g>)}
<path d={cpath()}fill="none"stroke={AX}strokeWidth="2.5"/>{dot([gx(-7),gy(1/3)],AX,5)}{hole([gx(2),gy(1/6)])}
{p>0?<g opacity={fade(p,1)}>{mt(X+150,Y0+22,"× ( √(*x* + 7) + 3 )",{size:16,color:BLUE})}
{mt(X-6,Y0+64,"√(*x* + 7)",{size:15,anchor:"end"})}{mt(X-6,Y0+102,"− 3",{size:15,anchor:"end"})}
{cell(X+20,Y0+40,"*x* + 7",GREEN,false,fade(p,1))}{cell(X+148,Y0+40,"+3√(*x* + 7)",AX,p>2.2,fade(p,1))}{cell(X+20,Y0+78,"−3√(*x* + 7)",AX,p>2.2,fade(p,1))}{cell(X+148,Y0+78,"−9",GREEN,false,fade(p,1))}</g>:null}
{p>1&&2.001>p?<g opacity={f2}>{mt(X-30,Y0+150,"top:  (*x* + 7) − 9 = *x* − 2",{size:17,anchor:"start",color:GREEN,bold:true})}{mt(X-30,Y0+184,"(*x* − 2) / [ (*x* − 2)( √(*x* + 7) + 3 ) ]",{size:16,anchor:"start"})}{mt(X-30,Y0+214,"= 1 / ( √(*x* + 7) + 3 )   for *x* ≠ 2",{size:17,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{dot([gx(2-d),gy(fv(2-d))],BLUE,6)}{ring([gx(2+d),gy(fv(2+d))],RED)}{mt(X-30,Y0+150,"1 / ( √9 + 3 ) = 1/6 ≈ 0.16667",{size:17,anchor:"start",color:GREEN,bold:true})}{mt(X-30,Y0+184,"*x* = "+(2-d).toFixed(3)+"  gives  "+fv(2-d).toFixed(5),{size:16,anchor:"start",color:BLUE})}{mt(X-30,Y0+208,"*x* = "+(2+d).toFixed(3)+"  gives  "+fv(2+d).toFixed(5),{size:16,anchor:"start",color:RED})}</g>:null}
</g>)}`,
};
