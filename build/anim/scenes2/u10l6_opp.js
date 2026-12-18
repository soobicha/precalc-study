module.exports = {
  id: 'u10l6_opp', body: 300,
  caps: [
    '$a − b$ and $b − a$ are opposites: the same distance, walked in opposite directions. So $(5 − 3)/(3 − 5)~=~2/(−2)~=~−1$.',
    'Now cos~2θ/(1~−~√2~cos~θ) near $π/4$ ($45°$). The top factors as $(√2~$cos~$θ~−~1)(√2~$cos~$θ~+~1)$, and the bottom is the opposite of the first factor.',
    'As θ closes in on $π/4$, the two opposite factors (green and orange) both shrink to $0$, but their ratio stays exactly $−1$.',
    'What is left is $−(√2~$cos~$θ~+~1)$, heading for $−(1~+~1)~=~−2$. Dropping the $−1$ gives $+2$: the right size with the wrong sign.',
  ],
  consts: `const LY=Y0+60;function nx(v){return 120+60*v}const MY=Y0+190,MX=190,K=700;
function harr(x0,x1,yy,c){const dir=x1>x0?1:-1;if(Math.abs(x1-x0)<3){return null}const E=x1-dir*11;return(<g>{ln([x0,yy],[E,yy],c,4)}<polygon points={[x1,yy,E,yy-7,E,yy+7].join(" ")}fill={c}/></g>)}`,
  scene: `function scene(p){const u2=seg(p,2);const th=Math.PI/4-0.25*Math.pow(10,-2.2*u2);const t=Math.SQRT2*Math.cos(th)-1;const X=430;return(<g>
{ln([nx(0),LY],[nx(8),LY],AX,1.4)}{[0,1,2,3,4,5,6,7,8].map(v=><g key={"t"+v}>{ln([nx(v),LY-5],[nx(v),LY+5],AX,1.2)}{mt(nx(v),LY+20,String(v),{size:12,color:v===3||v===5?TX:T2,bold:v===3||v===5})}</g>)}
{harr(nx(3),nx(5),LY-16,GREEN)}{mt(nx(4),LY-26,"5 − 3 = 2",{size:15,color:GREEN})}{harr(nx(5),nx(3),LY+36,ORANGE)}{mt(nx(4),LY+58,"3 − 5 = −2",{size:15,color:ORANGE})}
{mt(nx(6.3),LY+42,"2 / (−2) = −1",{size:18,bold:true,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{ln([MX-150,MY],[MX+150,MY],AX,1.3)}{ln([MX,MY-8],[MX,MY+8],AX,1.3)}{mt(MX,MY+24,"0",{size:12,color:T2})}
{harr(MX,MX+K*t,MY-14,GREEN)}{harr(MX,MX-K*t,MY+14,ORANGE)}{mt(MX,MY-40,"√2 cos θ − 1  (top factor)",{size:14,color:GREEN})}{mt(MX,MY+50,"1 − √2 cos θ  (bottom)",{size:14,color:ORANGE})}
{mt(X,Y0+130,"θ = "+th.toFixed(4)+"  (*π*/4 ≈ 0.7854)",{size:16,anchor:"start"})}{mt(X,Y0+156,"top factor = "+t.toFixed(5),{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+180,"bottom = "+(-t).toFixed(5).replace("-","−"),{size:16,anchor:"start",color:ORANGE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+206,"ratio = −1 every time",{size:16,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+240,"−(√2 cos θ + 1) = "+(-(t+2)).toFixed(4).replace("-","−"),{size:17,anchor:"start",bold:true,color:GREEN})}{mt(X,Y0+266,"heads for −(1 + 1) = −2,  not +2",{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
};
