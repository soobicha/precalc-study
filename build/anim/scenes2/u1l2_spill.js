module.exports = {
  id: 'u1l2_spill', body: 300,
  caps: [
    'A spill with radius $r(t)~=~2t~+~1$ meters after $t$ hours. At $t~=~0$: $r~=~1$, area $π(1)^2^~=~π$.',
    'At $t~=~1$: $r~=~3$, area $π(3)^2^~=~9π$.',
    'At $t~=~2$: $r~=~5$, area $25π$.',
    'At $t~=~3$: $r~=~7$, area $A(r(3))~=~49π~≈~153.9$ square meters. Here $π$ is just the number $3.14159…$, not an angle.',
    'From $t~=~0$ to $t~=~3$ the radius grows $7$ times, but the area grows $49$ times, because the radius is squared.',
  ],
  consts: `const CX=170,CY=Y0+150,K=18,BX0=380;`,
  scene: `function scene(p){const t=Math.min(3,p);const r=2*t+1;const done=[0,1,2,3].filter(k=>t>=k-0.001);return(<g>
{done.map(k=><circle key={"d"+k}cx={CX}cy={CY}r={K*(2*k+1)}fill="none"stroke={GRAY}strokeWidth="1.2"strokeDasharray="4 3"/>)}
<circle cx={CX}cy={CY}r={K*r}fill={BLUE}fillOpacity="0.18"stroke={BLUE}strokeWidth="2"/>
{ln([CX,CY],[CX+K*r,CY],RED,3)}{dot([CX,CY],AX,3)}
{mt(BX0,Y0+40,"*t* = "+t.toFixed(1)+" h",{size:18,anchor:"start",bold:true})}
{mt(BX0,Y0+90,"radius  "+r.toFixed(1)+" m",{size:16,anchor:"start",color:RED})}{ln([BX0+130,Y0+85],[BX0+130+12*r,Y0+85],RED,8)}
{mt(BX0,Y0+140,"area  "+(r*r).toFixed(1)+"π",{size:16,anchor:"start",color:BLUE})}{ln([BX0+130,Y0+135],[BX0+130+4.4*r*r,Y0+135],BLUE,8)}
{p>3?<g opacity={fade(p,4)}>{mt(BX0,Y0+200,"radius:  1 to 7,  7 times",{size:17,anchor:"start",color:RED,bold:true})}{mt(BX0,Y0+232,"area:  π to 49π,  49 times",{size:17,anchor:"start",color:BLUE,bold:true})}{mt(BX0,Y0+262,"7^2^ = 49",{size:17,anchor:"start",bold:true})}</g>:null}
</g>)}`,
};
