module.exports = {
  id: 'u3l9_count', body: 265,
  caps: [
    'A degree-$7$ polynomial with real coefficients has $7$ roots: $7$ seats to fill. Non-real roots come in mirror pairs, so they fill seats two at a time.',
    'All $7$ real: allowed. Zero non-real roots is fine.',
    '$6$ real leaves $1$ non-real root. Its mirror image would have to be a root too, but there is no seat left. Not allowed.',
    '$5$ real and $2$ non-real (one pair): allowed.',
    '$4$ real would leave $3$ non-real, an odd number, so skip it. $3$ real and $4$ non-real (two pairs): allowed.',
    '$2$ real would leave $5$, odd, so skip it. $1$ real and $6$ non-real (three pairs): allowed. $0$ real would leave $7$: odd, not allowed.',
    'So the possible numbers of real roots are $7$, $5$, $3$ and $1$: start at the degree and subtract $2$ each time. An odd degree always keeps at least one real root.',
  ],
  scene: `function scene(p){const ST=["eeeeeee","rrrrrrr","rrrrrrx","rrrrrnn","rrrnnnn","rnnnnnn","rnnnnnn"];const m=Math.min(6,Math.max(0,Math.ceil(p-0.001)));const f=m===0?1:fade(p,m);const prev=ST.at(Math.max(0,m-1)),cur=ST.at(m);
const sx=k=>52+k*48,SY=Y0+70;
const col=s=>s==="r"?BLUE:s==="n"?RED:s==="x"?ORANGE:"none";
const seat=(s,k,op)=>s==="e"?<circle key={"e"+k}cx={sx(k)}cy={SY}r="17"fill="none"stroke={T2}strokeWidth="1.5"strokeDasharray="4 3"opacity={op}/>:<circle key={s+k}cx={sx(k)}cy={SY}r="17"fill={col(s)}fillOpacity="0.85"stroke={col(s)}strokeWidth="2"opacity={op}/>;
const pairs=st=>{const r=[];for(let k=6;k>=1;k-=2){if(st.at(k)==="n"&&st.at(k-1)==="n"){r.push(k)}}return r};
const arc=(k,op)=><path key={"a"+k}d={"M "+sx(k-1)+" "+(SY+21)+" Q "+(sx(k-1)+24)+" "+(SY+46)+" "+sx(k)+" "+(SY+21)}fill="none"stroke={RED}strokeWidth="2"opacity={op}/>;
const rows=[["7 real + 0 non-real","✓",GREEN],["6 real + 1 non-real","✗",ORANGE],["5 real + 2 non-real","✓",GREEN],["3 real + 4 non-real","✓",GREEN],["1 real + 6 non-real","✓",GREEN]];
const X=430;
return(<g>
{mt(sx(3),Y0+30,"7 roots = 7 seats",{size:17})}
{prev.split("").map((s,k)=>s!==cur.at(k)?seat(s,k,1-f):null)}
{cur.split("").map((s,k)=>seat(s,k,s!==prev.at(k)?f:1))}
{pairs(prev).map(k=>pairs(cur).includes(k)?null:arc(k,1-f))}
{pairs(cur).map(k=>arc(k,pairs(prev).includes(k)?1:f))}
{m===2?<circle cx={sx(7)}cy={SY}r="17"fill="none"stroke={ORANGE}strokeWidth="2"strokeDasharray="4 3"opacity={f}/>:null}
{m===2?mt(sx(7),SY+44,"no seat",{size:14,color:ORANGE,op:f}):null}
<g>{dot([52,Y0+160],BLUE,8)}{mt(68,Y0+165,"real root",{size:16,anchor:"start"})}{dot([170,Y0+160],RED,8)}{dot([190,Y0+160],RED,8)}{mt(206,Y0+165,"mirror pair *a* ± *bi*",{size:16,anchor:"start"})}</g>
{rows.map((q,j)=>p>j?<g key={"r"+j}opacity={fade(p,j+1)}>{mt(X,Y0+35+j*32,q.at(0),{size:17,anchor:"start"})}{mt(X+190,Y0+35+j*32,q.at(1),{size:19,bold:true,color:q.at(2),anchor:"start"})}</g>:null)}
{p>5?<g opacity={fade(p,6)}>{mt(X,Y0+215,"real roots: 7, 5, 3 or 1",{size:19,bold:true,color:PURPLE,anchor:"start"})}{mt(X,Y0+245,"(never an even number)",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
