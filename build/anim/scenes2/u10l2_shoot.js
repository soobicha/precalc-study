module.exports = {
  id: 'u10l2_shoot', body: 310,
  consts: `const AXc=190,BXc=560,SX=65,AY=Y0+250,SA=33,BY=Y0+140,SB=16;
function fy(k,x){return k===0?1/(x*x):1/x}
function pt(k,x0){const xc=k===0?0.389:0.1515;const x=xc>Math.abs(x0)?(0>x0?-xc:xc):x0;const y=fy(k,x);return k===0?[AXc+SX*x,AY-SA*Math.min(6.6,y)]:[BXc+SX*x,BY-SB*Math.max(-6.6,Math.min(6.6,y))]}
function cp(k,s){let r="";const a=k===0?0.39:0.152;for(let i=0;i<=40;i++){const x=s*(a+(2-a)*i/40);const q=pt(k,x);r=r+(i?"L":"M")+q.at(0).toFixed(1)+" "+q.at(1).toFixed(1)}return r}
function cm(v){const s=String(Math.round(Math.abs(v)));let o="";for(let i=0;i<s.length;i++){if(i>0&&(s.length-i)%3===0){o=o+","}o=o+s.charAt(i)}return(0>v?"−":"")+o}
function axA(){return(<g>{ln([AXc-150,AY],[AXc+150,AY],AX,1.4)}{ln([AXc,AY+8],[AXc,Y0+18],AX,1.4)}{mt(AXc+SX,AY+16,"1",{size:12,color:T2})}{mt(AXc-SX,AY+16,"−1",{size:12,color:T2})}{mt(AXc-6,AY-SA*5+4,"5",{size:12,color:T2,anchor:"end"})}{mt(AXc+154,AY+5,"*x*",{size:14,color:T2,anchor:"start"})}</g>)}
function axB(){return(<g>{ln([BXc-150,BY],[BXc+150,BY],AX,1.4)}{ln([BXc,BY+120],[BXc,BY-120],AX,1.4)}{mt(BXc+SX,BY+16,"1",{size:12,color:T2})}{mt(BXc-SX,BY-8,"−1",{size:12,color:T2})}{mt(BXc-6,BY-SB*5+4,"5",{size:12,color:T2,anchor:"end"})}{mt(BXc+6,BY+SB*5+4,"−5",{size:12,color:T2,anchor:"start"})}{mt(BXc+154,BY+5,"*x*",{size:14,color:T2,anchor:"start"})}</g>)}
function trc(k,u){const d=Math.pow(10,-3*u);const L=pt(k,-d),R=pt(k,d);const cx=k===0?AXc:BXc;return(<g>{dot(L,BLUE,6)}<circle cx={R.at(0)}cy={R.at(1)}r="8"fill="none"stroke={RED}strokeWidth="3"/>{mt(cx,Y0+284,"*x* = −"+d.toFixed(3)+", height "+cm(fy(k,-d)),{size:14,color:BLUE})}{mt(cx,Y0+304,"*x* = "+d.toFixed(3)+", height "+cm(fy(k,d)),{size:14,color:RED})}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u3=seg(p,3);return(<g>
{axA()}<path d={cp(0,-1)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={cp(0,1)}fill="none"stroke={AX}strokeWidth="2.5"/>{mt(AXc+95,Y0+60,"*y* = 1/*x*^2^",{size:17,anchor:"start"})}
{axB()}<path d={cp(1,-1)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={cp(1,1)}fill="none"stroke={AX}strokeWidth="2.5"/>{mt(BXc+60,BY-80,"*y* = 1/*x*",{size:17,anchor:"start"})}
{p>0?(p>2.001?null:<g opacity={fade(p,1)}>{trc(0,u1)}</g>):null}
{p>1?<g opacity={fade(p,2)}>{mt(AXc-60,Y0+140,"up",{size:15,color:BLUE,anchor:"end"})}{mt(AXc+60,Y0+140,"up",{size:15,color:RED,anchor:"start"})}{mt(AXc+95,Y0+92,"unbounded: no limit",{size:16,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{trc(1,u3)}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(BXc-24,BY+112,"down",{size:15,color:BLUE,anchor:"end"})}{mt(BXc+24,BY-104,"up",{size:15,color:RED,anchor:"start"})}{mt(BXc+50,BY+60,"opposite ways:",{size:16,bold:true,color:ORANGE,anchor:"start"})}{mt(BXc+50,BY+82,"no limit",{size:16,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
  caps: [
    'Two graphs that shoot off near $x~=~0$: $y~=~1/x^2^$ on the left and $y~=~1/x$ on the right.',
    'Trace $1/x^2^$ in toward $0$. At $±0.01$ the height is $10,000$; at $±0.001$ it is $1,000,000$. Squaring kills the minus.',
    'Both sides climb without bound, so the heights settle on no number. We call this unbounded, and the limit does not exist.',
    'Now $1/x$. From the left, $1/(−0.001)~=~−1,000$: it dives. From the right, $1/0.001~=~1,000$: it climbs.',
    'The two sides go opposite ways, so again there is no limit. A limit has to be one number.',
  ],
};
