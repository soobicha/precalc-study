module.exports = {
  id: 'u10l6_pyth', body: 300, circle: true,
  caps: [
    'The point at angle θ has height sin~θ (red). Its position cos~θ splits the diameter into $1~+~$cos~θ (blue, left) and $1~−~$cos~θ (green, right).',
    'At $2π/3$ radians ($120°$): $sin^2^θ~=~0.75$, and blue times green is $0.5~×~1.5~=~0.75$. That is the identity $sin^2^θ~=~(1~−~cos~θ)(1~+~cos~θ)$.',
    'Turn toward $π$ ($180°$). The red height and the blue piece both shrink to $0$, so $sin^2^θ/(1~+~cos~θ)$ gives $0/0$. But that ratio is always the green piece.',
    'The green piece grows to the whole diameter: $1~−~$cos~$π~=~1~−~(−1)~=~2$. So the limit is $2$, not $0$: cos~$π$ is $−1$.',
  ],
  consts: `const CX=190,CY=Y0+170,R=120;const A0=2*Math.PI/3;
function ang(p){if(2>=p){return A0+(Math.PI-A0)*(1-Math.pow(10,-2*seg(p,2)))}return Math.PI-(Math.PI-A0)*0.01}`,
  scene: `function scene(p){const a=ang(p);const c=Math.cos(a),s=Math.sin(a);const X=390;const L=1+c,G=1-c;return(<g>{axes(R*1.25)}
{p>0?wedge(28,0,a,GREEN,0.18):null}
{ln([CX-R,CY+16],[CX+R*c,CY+16],BLUE,7)}{ln([CX+R*c,CY+16],[CX+R,CY+16],GREEN,7)}
{ln([CX+R*c,CY],[CX+R*c,CY-R*s],RED,7)}{ray(a,TX,2.5,1,R)}
{mt(CX-R-10,CY+21,"−1",{size:13,color:T2,anchor:"end"})}{mt(CX+R+10,CY+21,"1",{size:13,color:T2,anchor:"start"})}
{mt(X,Y0+30,"θ = "+a.toFixed(4)+" radians  ("+(a*180/Math.PI).toFixed(2)+"°)",{size:17,anchor:"start"})}
{mt(X,Y0+60,"sin θ = "+s.toFixed(4),{size:17,anchor:"start",color:RED})}
{mt(X,Y0+88,"1 + cos θ = "+L.toFixed(4),{size:17,anchor:"start",color:BLUE})}{mt(X,Y0+116,"1 − cos θ = "+G.toFixed(4),{size:17,anchor:"start",color:GREEN})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+156,"sin^2^θ = "+(s*s).toFixed(4),{size:17,anchor:"start",color:RED})}{mt(X,Y0+182,"(1 + cos θ)(1 − cos θ) = "+(L*G).toFixed(4),{size:17,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+222,"sin^2^θ / (1 + cos θ) = "+(s*s/L).toFixed(4),{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+256,"1 − cos *π* = 1 − (−1) = 2",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(X,Y0+282,"slip: 1 − 1 = 0 uses cos *π* = 1",{size:15,anchor:"start",color:ORANGE})}</g>:null}
</g>)}`,
};
