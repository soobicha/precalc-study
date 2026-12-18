module.exports = {
  id: 'u10l8_wiggle', body: 300,
  caps: [
    'The green curve is $x^2^$~sin(1/x), between the dashed parabolas $y~=~x^2^$ and $y~=~−x^2^$. On its own, sin(1/x) has no limit at $0$; it keeps swinging between $−1$ and $1$.',
    'Zoom in toward $0$. The swings come faster and faster, but every one of them stays inside the parabolas.',
    'Zoom again, down to $x$ between $−0.01$ and $0.01$. Still trapped. Both $x^2^$ and $−x^2^$ head for $0$, so $x^2^$~sin(1/x) heads for $0$ too.',
    'With $x$ in place of $x^2^$, use the V-shaped bounds $−|x|$ and $|x|$. The pair $−x$ and $x$ fails for negative $x$: at $x~=~−0.5$, $−x~=~0.5$ is the top one.',
  ],
  consts: `const CX=230,CY=Y0+150,KX=200,KY=120;
function wpath(w,m){let s="";for(let i=0;i<=700;i++){const x=-w+2*w*i/700;const y=Math.abs(x)>1e-9?(m===0?x*x*Math.sin(1/x)/(w*w):x*Math.sin(1/x)/w):0;s=s+(i?"L":"M")+(CX+KX*x/w).toFixed(1)+" "+(CY-KY*y).toFixed(1)}return s}
function env(m,sg){let s="";for(let i=0;i<=60;i++){const t=-1+2*i/60;const y=m===0?sg*t*t:sg*Math.abs(t);s=s+(i?"L":"M")+(CX+KX*t).toFixed(1)+" "+(CY-KY*y).toFixed(1)}return s}`,
  scene: `function scene(p){const w=Math.pow(10,-seg(p,1)-seg(p,2));const X=470;const m=p>2?1:0;return(<g>
{ln([CX-KX-10,CY],[CX+KX+10,CY],AX,1.3)}{ln([CX,CY-KY-14],[CX,CY+KY+14],AX,1.3)}
{p>2?<g>{mt(CX-KX,CY+20,"−1",{size:13,color:T2})}{mt(CX+KX,CY+20,"1",{size:13,color:T2})}</g>:null}
{2.001>p?<g><path d={env(0,1)}fill="none"stroke={RED}strokeWidth="2"strokeDasharray="7 5"/><path d={env(0,-1)}fill="none"stroke={BLUE}strokeWidth="2"strokeDasharray="7 5"/><path d={wpath(w,0)}fill="none"stroke={GREEN}strokeWidth="1.6"/>
{mt(X,Y0+40,"window:  *x* from −"+w.toFixed(3)+" to "+w.toFixed(3),{size:16,anchor:"start"})}{mt(X,Y0+68,"top of window:  *x*^2^ = "+(w*w).toFixed(6),{size:16,anchor:"start",color:RED})}{mt(X,Y0+96,"bottom:  −*x*^2^ = −"+(w*w).toFixed(6),{size:16,anchor:"start",color:BLUE})}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+150,"both bounds head for 0",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(X,Y0+176,"so  *x*^2^ sin(1/*x*)  heads for 0",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}</g>:null}
{p>2?<g opacity={fade(p,3)}><path d={env(1,1)}fill="none"stroke={RED}strokeWidth="2"strokeDasharray="7 5"/><path d={env(1,-1)}fill="none"stroke={BLUE}strokeWidth="2"strokeDasharray="7 5"/><path d={wpath(1,1)}fill="none"stroke={GREEN}strokeWidth="1.6"/>
{dot([CX-KX*0.5,CY-KY*0.5],ORANGE,6)}{dot([CX-KX*0.5,CY+KY*0.5],PURPLE,6)}
{mt(X,Y0+40,"green:  *x* sin(1/*x*)",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+68,"bounds:  −|*x*|  and  |*x*|",{size:16,anchor:"start"})}
{mt(X,Y0+120,"at *x* = −0.5:",{size:16,anchor:"start",bold:true})}{mt(X,Y0+146,"−*x* = 0.5   (orange, on top)",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+172,"*x* = −0.5   (purple, below)",{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+208,"so −*x* ≤ ... ≤ *x* is upside down",{size:15,anchor:"start",color:T2})}{mt(X,Y0+232,"for negative *x*",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
