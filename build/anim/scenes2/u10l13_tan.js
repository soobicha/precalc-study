module.exports = {
  id: 'u10l13_tan', body: 300,
  caps: [
    '$tan~x~=~sin~x/cos~x$: the red height over the blue width. At $45°$ (that is $π/4$) both are about $0.707$, so $tan~x~=~1$.',
    'Turn toward $π/2$, which is $90°$, not $1.57°$. The red height grows to almost $1$, but the blue width shrinks to a tiny positive number. Almost $1$ over tiny positive: $tan~x$ heads to $∞$.',
    'Cross just past $90°$ into the second quadrant. Now the width is a tiny negative number: almost $1$ over tiny negative heads to $−∞$.',
    'So $tan~x$ has a vertical asymptote at $π/2~(90°)$: $∞$ from the left, $−∞$ from the right. The same happens at $3π/2~(270°)$ and every half-turn after.',
  ],
  consts: `const CX=150,CY=Y0+160,R=110;function deg(k,u){return k===1?lerp(45,89.4,u):k===2?lerp(89.4,90.6,u):90.6}
function tv(d){return Math.tan(d*Math.PI/180)}`,
  scene: `function scene(p){const k=p>2?3:p>1?2:p>0?1:0;const d=k===0?45:deg(k,seg(p,k));const t=d*Math.PI/180;const c=Math.cos(t),s=Math.sin(t);const P=[CX+R*c,CY-R*s];const X=330;const tt=tv(d);return(<g>
{ln([CX-R-20,CY],[CX+R+20,CY],AX,1.4)}{ln([CX,CY+R+16],[CX,CY-R-16],AX,1.4)}<circle cx={CX}cy={CY}r={R}fill="none"stroke={AX}strokeWidth="1.5"/>
{ln([CX,CY],P,AX,2.5)}{ln([CX,CY],[P.at(0),CY],BLUE,6)}{ln([P.at(0),CY],P,RED,6)}{dot(P,AX,5)}
{mt(X,Y0+30,"angle  "+d.toFixed(1)+"°",{size:18,anchor:"start",bold:true})}
{mt(X,Y0+66,"height  sin *x* = "+s.toFixed(4),{size:16,anchor:"start",color:RED})}
{mt(X,Y0+94,"width  cos *x* = "+c.toFixed(4).replace("-","−"),{size:16,anchor:"start",color:BLUE})}
{mt(X,Y0+130,"tan *x* = "+(Math.abs(tt)>=100?tt.toFixed(0):tt.toFixed(2)).replace("-","−"),{size:18,anchor:"start",bold:true,color:tt>0?GREEN:ORANGE})}
{k===1?mt(X,Y0+166,"almost 1 over tiny positive:  heading to ∞",{size:16,anchor:"start",color:GREEN}):null}
{k>=2&&d>90?mt(X,Y0+166,"almost 1 over tiny negative:  heading to −∞",{size:16,anchor:"start",color:ORANGE}):null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+206,"asymptote at π/2 (90°)",{size:17,anchor:"start",bold:true,color:PURPLE})}{mt(X,Y0+232,"left  ∞,   right  −∞",{size:17,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
