const XY=require('../xy.js');
module.exports = {
  id: 'u10l6_cancel', body: 300,
  caps: [
    'Substitute $x~=~4$ into $(x^2^ − 2x − 8)/(x − 4)$: the top is $16 − 8 − 8~=~0$ and the bottom is $4 − 4~=~0$. $0/0$ is not an answer; it says rewrite.',
    'Factor the top: $(x − 4)(x + 2)$. Now $(x − 4)$ multiplies the whole top and the whole bottom, so it is a factor and it cancels, leaving $x + 2$ for $x~≠~4$.',
    'The graph is the line $y~=~x + 2$ with a hole at $4$. From both sides the heights close in on $4 + 2~=~6$, so the limit is $6$.',
    'Only factors cancel, never terms. In $(x + 5)/x$ you cannot strike out the $x$’s: at $x~=~1$ it is $6/1~=~6$, not $5$.',
  ],
  consts: XY(60,"Y0+290",32,0,6,0,8,{step:2})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}
function fbox(x,y,w,t,c,cross){return(<g><rect x={x}y={y}width={w}height="34"rx="6"fill={c}fillOpacity="0.12"stroke={c}strokeWidth="1.6"/>{mt(x+w/2,y+23,t,{size:17,color:TX})}{cross?<g>{ln([x+4,y+4],[x+w-4,y+30],ORANGE,3)}{ln([x+4,y+30],[x+w-4,y+4],ORANGE,3)}</g>:null}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const d=0.9*Math.pow(10,-2*u2);const X=340;const cr=p>1.4;return(<g>{grid()}
{ln(g(0,2),g(6,8),AX,2.5)}{hole(g(4,6))}
{2.001>p?<g>{mt(X,Y0+28,"*f*(*x*) = (*x*^2^ − 2*x* − 8) / (*x* − 4)",{size:18,anchor:"start"})}{mt(X,Y0+56,"at 4:  (16 − 8 − 8) / (4 − 4) = 0/0",{size:17,anchor:"start",color:RED})}</g>:null}
{p>0&&2.001>p?<g opacity={fade(p,1)}>{mt(X,Y0+100,"top",{size:15,anchor:"start",color:T2})}{fbox(X+50,Y0+78,110,"(*x* − 4)",BLUE,cr)}{fbox(X+170,Y0+78,110,"(*x* + 2)",GREEN,false)}
{ln([X+50,Y0+124],[X+290,Y0+124],TX,1.5)}{mt(X,Y0+156,"bottom",{size:15,anchor:"start",color:T2})}{fbox(X+50,Y0+134,110,"(*x* − 4)",BLUE,cr)}
{mt(X,Y0+200,"= *x* + 2   for *x* ≠ 4",{size:18,anchor:"start",bold:true,color:GREEN,op:fade(p,1)})}</g>:null}
{p>1&&2.001>p?<g opacity={fade(p,2)}>{dot(g(4-d,6-d),BLUE,6)}{ring(g(4+d,6+d),RED)}{mt(X,Y0+236,"*x* = "+(4-d).toFixed(3)+"  gives  "+(6-d).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+260,"*x* = "+(4+d).toFixed(3)+"  gives  "+(6+d).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(g(4,6).at(0)-12,g(4,6).at(1)-12,"limit 6",{size:15,anchor:"end",color:GREEN,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+36,"terms never cancel:",{size:18,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+72,"(*x* + 5) / *x*   is not   5",{size:18,anchor:"start"})}{mt(X,Y0+112,"test *x* = 1:   (1 + 5) / 1 = 6",{size:18,anchor:"start",color:GREEN})}{mt(X,Y0+150,"factors cancel; terms joined by + or − do not",{size:16,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
