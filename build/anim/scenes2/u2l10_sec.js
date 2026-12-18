module.exports = {
  id: 'u2l10_sec', body: 320,
  caps: [
    'Start with the unit-circle triangle for angle *θ* (here $40°$): long side $1$, flat side cos~*θ* (blue), height sin~*θ* (red). Pythagoras: sin²*θ*~$+$~cos²*θ*~$= 1$.',
    'Divide every side by cos~*θ*. The triangle grows but keeps its shape, so the angle is still *θ*.',
    'Now the flat side is cos~*θ*/cos~*θ*~$= 1$, the height is sin~*θ*/cos~*θ*~$=$~tan~*θ*, and the long side is $1/$cos~*θ*~$=$~sec~*θ*.',
    'Pythagoras on the big triangle: tan²*θ*~$+ 1 =$~sec²*θ*. With *θ*~$= 40°$: $0.839²~+~1~≈~1.704$, and $1.305²~≈~1.704$.',
  ],
  consts: `const O=[70,Y0+270],U=200,TH=40,c=Math.cos(TH*Math.PI/180),s=Math.sin(TH*Math.PI/180);const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,cl,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={cl}fillOpacity={op}/>};`,
  scene: `function scene(p){const X=410;const k=lerp(1,1/c,seg(p,1));const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const Bx=O.at(0)+U*k*c,Ty=O.at(1)-U*k*s;const Bp=[Bx,O.at(1)],Tp=[Bx,Ty];const a0=1-f2,mid=at(O,TH,U*k/2);return(<g>
{p>0?<g opacity={0.5*f1}>{poly([O,[O.at(0)+U*c,O.at(1)],[O.at(0)+U*c,O.at(1)-U*s]],GRAY,0.15,AX)}</g>:null}
{poly([O,Bp,Tp],GRAY,0.08)}{ang(O,0,TH,40,GREEN,0.3)}{mt(at(O,TH/2,54).at(0),at(O,TH/2,54).at(1)+5,"*θ*",{size:17,color:GREEN})}
<path d={"M "+(Bx-12)+" "+O.at(1)+" L "+(Bx-12)+" "+(O.at(1)-12)+" L "+Bx+" "+(O.at(1)-12)}fill="none"stroke={T2}strokeWidth="1.2"/>
{ln(O,Bp,BLUE,6)}{ln(Bp,Tp,RED,6)}{ln(O,Tp,TX,3)}
{mt((O.at(0)+Bx)/2,O.at(1)+24,"cos *θ*",{size:17,color:BLUE,op:a0})}{mt(Bx+12,(O.at(1)+Ty)/2+5,"sin *θ*",{size:17,color:RED,anchor:"start",op:a0})}{mt(mid.at(0)-12,mid.at(1)-4,"1",{size:17,anchor:"end",op:a0})}
{p>1?<g opacity={f2}>{mt((O.at(0)+Bx)/2,O.at(1)+24,"1",{size:17,color:BLUE})}{mt(Bx+12,(O.at(1)+Ty)/2+5,"tan *θ*",{size:17,color:RED,anchor:"start"})}{mt(mid.at(0)-12,mid.at(1)-4,"sec *θ*",{size:17,anchor:"end"})}</g>:null}
{p>0?mt(X,Y0+105,"every side × 1/cos *θ*",{size:17,color:ORANGE,anchor:"start",op:f1}):null}
{mt(X,Y0+50,"sin²*θ* + cos²*θ* = 1",{size:17,anchor:"start"})}
{mt(X,Y0+160,"tan²*θ* + 1 = sec²*θ*",{size:18,bold:true,anchor:"start",op:f3})}{mt(X,Y0+200,"0.839² + 1 ≈ 1.704",{size:17,anchor:"start",op:f3})}{mt(X,Y0+228,"1.305² ≈ 1.704",{size:17,anchor:"start",op:f3})}</g>)}`,
};
