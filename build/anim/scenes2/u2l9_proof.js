module.exports = {
  id: 'u2l9_proof', body: 370,
  caps: [
    'Two right triangles stacked at corner~*A*: the top one (*ADC*) has angle~*x*, the bottom one (*ABC*) has angle~*y*. Together the angle at *A* is *x*~$+$~*y*, and *AD*~$= 1$.',
    'Top triangle, hypotenuse $1$: the side across from *x* is *DC*~$=$~sin~*x* (red), the side next to it is *AC*~$=$~cos~*x* (blue).',
    'Bottom triangle, hypotenuse cos~*x*: *CB*~$=$~cos~*x*~sin~*y* (across from *y*) and *AB*~$=$~cos~*x*~cos~*y* (next to *y*).',
    'The small triangle *DEC* also has angle *y* at *D*. Its hypotenuse is sin~*x*, so *DE*~$=$~sin~*x*~cos~*y* and *EC*~$=$~sin~*x*~sin~*y*.',
    'sin$($*x*$+$*y*$)$ is the height *DF* of the big triangle. Stack it: *DE*~$+$~*EF*, and *EF*~$=$~*CB*. So sin$($*x*$+$*y*$)~=$~sin~*x*~cos~*y*~$+$~cos~*x*~sin~*y*.',
    'cos$($*x*$+$*y*$)$ is the base *AF*. That is *AB* minus the piece *FB*, and *FB*~$=$~*EC*. So cos$($*x*$+$*y*$)~=$~cos~*x*~cos~*y*~$−$~sin~*x*~sin~*y*: a minus.',
  ],
  consts: `const S=320,A=[50,Y0+340];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const XA=35,YA=25,cx=Math.cos(XA*Math.PI/180);const Dp=at(A,XA+YA,S),Cp=at(A,YA,S*cx),Bp=[Cp.at(0),A.at(1)],Fp=[Dp.at(0),A.at(1)],Ep=[Dp.at(0),Cp.at(1)];const sq=(P,dx,dy)=><path d={"M "+(P.at(0)+dx)+" "+P.at(1)+" L "+(P.at(0)+dx)+" "+(P.at(1)+dy)+" L "+P.at(0)+" "+(P.at(1)+dy)}fill="none"stroke={T2}strokeWidth="1.2"/>;`,
  scene: `function scene(p){const X=400;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const dim=on(p,4)?0.35:1;return(<g>
{poly([A,Dp,Cp],GRAY,0.08)}{poly([A,Cp,Bp],GRAY,0.14)}
{ln(Dp,Fp,AX,1,0.7,"4 4")}{ln(Ep,Cp,AX,1,0.7,"4 4")}
{ang(A,0,YA,48,ORANGE,0.35)}{ang(A,YA,XA+YA,70,GREEN,0.3)}
{mt(at(A,12,60).at(0),at(A,12,60).at(1)+5,"*y*",{size:17,color:ORANGE})}{mt(at(A,43,84).at(0),at(A,43,84).at(1)+5,"*x*",{size:17,color:GREEN})}
{sq(Bp,-10,-10)}{sq(Ep,10,10)}{sq(Fp,10,-10)}
{ln(A,Dp,TX,2.5)}{ln(A,Cp,on(p,1)?BLUE:TX,on(p,1)&&!on(p,4)?5:2.5)}{ln(Dp,Cp,on(p,1)?RED:TX,on(p,1)&&!on(p,4)?5:2.5)}
{ln(Cp,Bp,on(p,2)?RED:TX,on(p,2)?4:2,on(p,2)?dim:1)}{ln(A,Bp,on(p,2)?BLUE:TX,on(p,2)?4:2,on(p,2)&&!on(p,5)?dim:1)}
{p>2?<g opacity={f3*dim}>{ang(Dp,270,270+YA,40,ORANGE,0.4)}{ln(Dp,Ep,RED,4)}{ln(Ep,Cp,BLUE,4)}{mt(Dp.at(0)+6,Dp.at(1)+56,"*y*",{size:16,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{ln([Fp.at(0)-6,Dp.at(1)],[Fp.at(0)-6,Ep.at(1)],RED,6)}{ln([Fp.at(0)-6,Ep.at(1)],[Fp.at(0)-6,Fp.at(1)],RED,6,0.55)}{ln(Cp,Bp,RED,6,0.55)}</g>:null}
{p>4?<g opacity={f5}>{ln([A.at(0),A.at(1)+10],[Fp.at(0),A.at(1)+10],BLUE,6)}{ln([Fp.at(0),A.at(1)+10],[Bp.at(0),A.at(1)+10],ORANGE,6)}{ln(Ep,Cp,ORANGE,6)}</g>:null}
{mt(A.at(0)-10,A.at(1)+6,"*A*",{size:17,anchor:"end"})}{mt(Dp.at(0)-4,Dp.at(1)-10,"*D*",{size:17})}{mt(Cp.at(0)+10,Cp.at(1),"*C*",{size:17,anchor:"start"})}{mt(Bp.at(0)+8,Bp.at(1)+18,"*B*",{size:17,anchor:"start"})}{mt(Fp.at(0)-4,Fp.at(1)+18,"*F*",{size:17,anchor:"end"})}{mt(Ep.at(0)-8,Ep.at(1)+4,"*E*",{size:17,anchor:"end"})}
{mt(at(A,XA+YA,S/2).at(0)-10,at(A,XA+YA,S/2).at(1),"1",{size:17,anchor:"end"})}
{mt(X,Y0+20,"*DC* = sin *x*,   *AC* = cos *x*",{size:16,anchor:"start",op:f1})}
{mt(X,Y0+50,"*CB* = cos *x* sin *y*",{size:16,color:RED,anchor:"start",op:f2})}{mt(X,Y0+75,"*AB* = cos *x* cos *y*",{size:16,color:BLUE,anchor:"start",op:f2})}
{mt(X,Y0+105,"*DE* = sin *x* cos *y*",{size:16,color:RED,anchor:"start",op:f3})}{mt(X,Y0+130,"*EC* = sin *x* sin *y*",{size:16,color:BLUE,anchor:"start",op:f3})}
{mt(X,Y0+185,"sin(*x*+*y*) = *DE* + *EF*",{size:16,color:RED,anchor:"start",op:f4})}{mt(X+20,Y0+210,"= sin *x* cos *y* + cos *x* sin *y*",{size:16,bold:true,color:RED,anchor:"start",op:f4})}
{mt(X,Y0+260,"cos(*x*+*y*) = *AB* − *FB*",{size:16,color:BLUE,anchor:"start",op:f5})}{mt(X+20,Y0+285,"= cos *x* cos *y* − sin *x* sin *y*",{size:16,bold:true,color:BLUE,anchor:"start",op:f5})}</g>)}`,
};
