module.exports = {
  id: 'u10l3_trap', body: 300,
  consts: `const XS=["3","3.9","3.99","3.999","4","4.001","4.01","4.1","5"],YS=["1.85","2.39","2.44","2.45","6.2","2.45","2.46","2.50","2.95"],XV=[3,3.9,3.99,3.999,4,4.001,4.01,4.1,5];
const TY=Y0+6,CW=72,C0=88;function cx(i){return C0+CW*i+CW/2}
function gx(v){return 450+(v-2.8)*120}function gy(v){return Y0+292-27*v}function fq(x){return 2.45+0.55*(x-4)-0.05*(x-4)*(x-4)}
function cpath(){let s="";for(let i=0;i<=40;i++){const x=2.85+2.3*i/40;s=s+(i?"L":"M")+gx(x).toFixed(1)+" "+gy(fq(x)).toFixed(1)}return s}
function arr(A,B,c,w){const dx=B.at(0)-A.at(0),L=Math.abs(dx),ux=dx/L;const E=[B.at(0)-ux*12,B.at(1)];return(<g>{ln(A,E,c,w)}<polygon points={[B.at(0),B.at(1),E.at(0),E.at(1)-6,E.at(0),E.at(1)+6].join(" ")}fill={c}/></g>)}
function colc(i){return 4>i?BLUE:i>4?RED:TX}`,
  scene: `function scene(p){return(<g>
<rect x="16"y={TY}width={C0-16+CW*9}height="68"fill="none"stroke={AX}strokeWidth="1"/>{ln([16,TY+34],[C0+CW*9,TY+34],AX,1)}{ln([C0,TY],[C0,TY+68],AX,1)}
{mt(52,TY+23,"*x*",{size:17})}{mt(52,TY+57,"*g*(*x*)",{size:16})}
{XS.map((s,i)=><g key={"c"+i}>{mt(cx(i),TY+23,s,{size:15,color:colc(i)})}{mt(cx(i),TY+57,YS.at(i),{size:15,color:colc(i)})}</g>)}
{p>0?<g opacity={fade(p,1)}>{arr([cx(1),TY+80],[cx(3)+10,TY+80],BLUE,2.5)}{mt(24,Y0+122,"from the left, read inward:",{size:16,anchor:"start",color:BLUE})}{mt(24,Y0+146,"2.39, 2.44, 2.45",{size:16,anchor:"start",color:BLUE})}{[1,2,3].map(i=><g key={"b"+i}>{dot([gx(XV.at(i)),gy(fq(XV.at(i)))],BLUE,4.5)}</g>)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{arr([cx(7),TY+80],[cx(5)-10,TY+80],RED,2.5)}{mt(24,Y0+178,"from the right, read inward:",{size:16,anchor:"start",color:RED})}{mt(24,Y0+202,"2.50, 2.46, 2.45",{size:16,anchor:"start",color:RED})}{[5,6,7].map(i=><g key={"r"+i}>{dot([gx(XV.at(i)),gy(fq(XV.at(i)))],RED,4.5)}</g>)}</g>:null}
{p>2?<g opacity={fade(p,3)}><rect x={C0+CW*4}y={TY}width={CW}height="68"fill={GRAY}fillOpacity="0.55"/>{mt(24,Y0+238,"*g*(4) = 6.2 is the value, not the limit",{size:16,anchor:"start",color:ORANGE})}{dot([gx(4),gy(6.2)],AX,6)}<circle cx={gx(4)}cy={gy(2.45)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>{mt(gx(4)+12,gy(6.2)+5,"(4, 6.2)",{size:13,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={fade(p,4)}><path d={cpath()}fill="none"stroke={AX}strokeWidth="2"/><circle cx={gx(4)}cy={gy(2.45)}r="6"fill="var(--cds-background-primary, white)"stroke={GREEN}strokeWidth="2.5"/>{mt(24,Y0+272,"limit ≈ 2.45, and that is fine as a decimal",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{ln([gx(2.8),gy(0)],[gx(5.2),gy(0)],AX,1.3)}{ln([gx(2.8),gy(0)],[gx(2.8),gy(7)],AX,1.3)}{[2,4,6].map(v=><g key={"y"+v}>{ln([gx(2.8)-4,gy(v)],[gx(2.8)+4,gy(v)],AX,1.3)}{mt(gx(2.8)-8,gy(v)+4,String(v),{size:12,color:T2,anchor:"end"})}</g>)}{[3,4,5].map(v=><g key={"t"+v}>{ln([gx(v),gy(0)-4],[gx(v),gy(0)+4],AX,1.3)}{mt(gx(v),gy(0)+18,String(v),{size:12,color:T2})}</g>)}
</g>)}`,
  caps: [
    'Here is a table for a function $g$. What is a reasonable estimate for its limit as $x$ approaches $4$?',
    'Read the left columns inward toward $4$: $2.39,~2.44,~2.45$. They close in on about $2.45$.',
    'Read the right columns inward: $2.50,~2.46,~2.45$. The same number again.',
    'Cover the column for $4$. Its $6.2$ is the value $g(4)$, a lone dot far above. It has no say in the limit.',
    'One graph that fits: a curve with a hole at height $2.45$ and a separate dot at $6.2$. The limit is about $2.45$.',
  ],
};
