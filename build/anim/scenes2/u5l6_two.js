module.exports = {
  id: 'u5l6_two', iv: true, body: 290,
  consts: 'const OX=300,S=48,AY=Y0+150;const gx=a=>OX+S*a;',
  caps: [
    'Solve $(x − 1)² = 16$. Two numbers square to $16$: $4$ and $−4$. So $x − 1$ can be either one.',
    'First case: $x − 1 = 4$, so $x = 5$. On the number line, $5$ is $4$ steps to the right of $1$.',
    'Second case: $x − 1 = −4$. Add $1$ to both sides: $x = −4 + 1 = −3$. That is $4$ steps to the left of $1$.',
    'The slip: writing $x = 3$ for the second case. But $3$ is only $2$ from $1$, and $(3 − 1)² = 4$, not $16$.',
    'Check: both answers are the same distance, $4$, from $1$. In this lesson they give the vertices $(5,~−1)$ and $(−3,~−1)$.',
  ],
  scene: `function hd(x,y,dir,c){return<polygon points={[x,y,x-dir*12,y-6,x-dir*12,y+6].join(" ")}fill={c}/>}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const a1=lerp(1,5,ease(p)),a2=lerp(1,-3,ease(p-1));const YA=AY-28;
return(<g>
{mt(380,Y0+44,"(*x* − 1)² = 16",{size:26,anchor:"middle"})}
{ln([gx(-5.4),AY],[gx(7.4),AY],AX,1.6)}
{[-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7].map(k=><g key={k}>{ln([gx(k),AY-5],[gx(k),AY+5],AX,1.3)}{mt(gx(k),AY+24,String(k).replace("-","−"),{size:15,color:k===1?TX:T2,bold:k===1})}</g>)}
{dot([gx(1),AY],TX,6)}
{p>0?<g opacity={f1}>{ln([gx(1),YA],[gx(a1)-4,YA],BLUE,4)}{hd(gx(a1),YA,1,BLUE)}{mt(gx(3),YA-12,"+4",{size:18,bold:true,color:BLUE})}{p>0.9?dot([gx(5),AY],BLUE,8):null}</g>:null}
{p>1?<g opacity={f2}>{ln([gx(1),YA],[gx(a2)+4,YA],PURPLE,4)}{hd(gx(a2),YA,-1,PURPLE)}{mt(gx(-1),YA-12,"−4",{size:18,bold:true,color:PURPLE})}{p>1.9?dot([gx(-3),AY],PURPLE,8):null}</g>:null}
{p>2?<g opacity={f3}>{xm2(gx(3),AY)}{mt(gx(3),AY+48,"only 2 from 1",{size:15,bold:true,color:RED})}</g>:null}
{p>3?<g opacity={f4}>{mt(gx(5),AY-70,"vertex (5, −1)",{size:16,bold:true,color:BLUE})}{mt(gx(-3),AY-70,"vertex (−3, −1)",{size:16,bold:true,color:PURPLE})}</g>:null}
{p>0?<g opacity={f1}>{mt(40,Y0+232,"*x* − 1 = 4,  so  *x* = 5",{size:19,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(40,Y0+266,"*x* − 1 = −4,  so  *x* = −3",{size:19,color:PURPLE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}><rect x="400"y={Y0+212}width="340"height="64"rx="6"fill={RED}opacity="0.08"/>{mt(412,Y0+238,"not  *x* = 3",{size:19,bold:true,color:RED,anchor:"start"})}{mt(412,Y0+265,"(3 − 1)² = 4, not 16",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}
function xm2(x,y){return<g>{ln([x-7,y-7],[x+7,y+7],RED,3.5)}{ln([x-7,y+7],[x+7,y-7],RED,3.5)}</g>}`,
};
