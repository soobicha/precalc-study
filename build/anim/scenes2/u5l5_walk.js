module.exports = {
  id: 'u5l5_walk', iv: true, body: 300,
  consts: 'const OX=380,S=50,AY=Y0+95;const gx=a=>OX+S*a;',
  caps: [
    'Why is the difference always the distance between the vertices? Take $x²/9~−~y²/16~=~1$ and stand at the right vertex *V*~$= (3,~0)$.',
    'Everything is on one line here. Call the gap from *V* to the near focus $F₂$ the letter *g*. Here $g = 5 − 3 = 2$.',
    'By symmetry, the left vertex is the same gap *g* from $F₁$: flip the picture across the center.',
    'Now walk from *V* to the far focus $F₁$: first across both vertices, $2a = 6$, then the gap *g*. So $h = 2a + g = 8$.',
    'Larger minus smaller: $h − g = (2a + g) − g = 2a$. The *g*’s cancel, so the difference is $2a = 6$, the distance between the vertices.',
  ],
  scene: `function arcs(){let d="";for(let s=-1;s<=1;s+=2){for(let i=0;i<=20;i++){const t=-0.2+0.4*i/20;const x=s*3*Math.cosh(t),y=4*Math.sinh(t);d+=(i===0?" M ":" L ")+gx(x).toFixed(1)+" "+(AY-S*y).toFixed(1)}}return d}
function xm(x,c){return<g>{ln([x-7,AY-7],[x+7,AY+7],c,3)}{ln([x-7,AY+7],[x+7,AY-7],c,3)}</g>}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const R1=Y0+170,R2=Y0+225;
const u=ease(p-1);const ga=lerp(3,-3,u),gb=lerp(5,-5,u);const q1=Math.min(1,ease((p-2)*1.6)),q2=ease((p-2.55)*2.2);
return(<g>
{[-5,-3,3,5].map(k=><g key={k}>{ln([gx(k),AY+28],[gx(k),R2+16],GRAY,1.2,0.6,"3 4")}</g>)}
{ln([gx(-6.4),AY],[gx(6.4),AY],AX,1.6)}
{[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(k=><g key={"t"+k}>{ln([gx(k),AY-4],[gx(k),AY+4],AX,1.2)}{[-5,-3,3,5].includes(k)?null:mt(gx(k),AY+21,String(k).replace("-","−"),{size:13,color:T2})}</g>)}
<path d={arcs()}fill="none"stroke={PURPLE}strokeWidth="3"/>
{xm(gx(-5),TX)}{xm(gx(5),TX)}{dot([gx(-3),AY],TX,5)}{dot([gx(3),AY],TX,6)}
{mt(gx(-5),AY-50,"*F*₁",{size:17})}{mt(gx(5),AY-50,"*F*₂",{size:17})}{mt(gx(-3),AY-50,"left vertex",{size:15})}{mt(gx(3),AY-50,"*V*",{size:18,bold:true})}
{p>0?<g opacity={f1}>{ln([gx(3),R1],[gx(5),R1],BLUE,12)}{mt(gx(5)+16,R1+6,"*g* = 2",{size:18,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{ln([gx(ga),R1],[gx(gb),R1],BLUE,12,0.55)}{p>1.9?mt(gx(-5)-16,R1+6,"*g* = 2",{size:18,bold:true,color:BLUE,anchor:"end"}):null}</g>:null}
{p>2?<g opacity={f3}>{ln([gx(3),R2],[gx(lerp(3,-3,q1)),R2],PURPLE,12)}{p>2.5?ln([gx(-3),R2],[gx(lerp(-3,-5,q2)),R2],BLUE,12):null}
{mt(gx(0.5),R2-14,"2*a* = 6",{size:17,bold:true,color:PURPLE})}{p>2.6?mt(gx(-4),R2-14,"*g*",{size:17,bold:true,color:BLUE}):null}
{p>2.9?ln([gx(3),R2+16],[gx(-5),R2+16],RED,3):null}{p>2.9?mt(gx(3)+16,R2+6,"*h* = 2*a* + *g* = 8",{size:18,bold:true,color:RED,anchor:"start"}):null}</g>:null}
{p>3?<g opacity={f4}>{mt(380,R2+66,"*h* − *g* = (2*a* + *g*) − *g* = 2*a* = 6",{size:22,bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
