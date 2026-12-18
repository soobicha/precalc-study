module.exports = {
  id: 'u2l1_def', body: 360, circle: true,
  caps: [
    'The unit circle: radius $1$, centered at $(0,~0)$. Start on the positive *x*-axis.',
    'Turn counterclockwise by *θ* (here $π/3~=~60°$) and mark the point where you land.',
    'Drop a line straight down to the *x*-axis. That makes a right triangle. Its slanted side is a radius, so its length is $1$.',
    'The blue side is how far right the point is. CAH: adjacent ÷ hypotenuse = adjacent ÷ $1$ = adjacent. So the blue length is cos~*θ*.',
    'The red side is how high the point is. SOH: opposite ÷ $1$ = opposite = sin~*θ*. So the point is (cos~*θ*,~sin~*θ*)~$=~(1/2,~√3/2)$.',
  ],
  consts: `const CX=220,CY=Y0+190,R=150,T=Math.PI/3;`,
  scene: `function scene(p){const a=T*seg(p,1);const d=seg(p,2);const X=440;return(<g>{axes(R*1.2)}{mt(CX+R+8,CY+20,"1",{size:15,color:T2})}
{on(p,1)?wedge(30,0,a,GRAY,0.3):null}{on(p,1)?turn(44,0,a,GREEN):null}{on(p,1)&&p>1?mt(px(T/2,60),py(T/2,60)+6,"*θ*",{size:18}):null}
{on(p,2)?poly([[CX,CY],[px(T),CY],P(T)],GRAY,0.12*d):null}
{on(p,2)?ln(P(T),[px(T),lerp(py(T),CY,d)],TX,1.5,1,"5 4"):null}
{on(p,3)?ln([CX,CY+1],[px(T),CY+1],BLUE,7,fade(p,3)):null}
{on(p,4)?ln([px(T),CY],P(T),RED,7,fade(p,4)):null}
{on(p,2)?mt(px(T,R/2)-14,py(T,R/2),"1",{size:18,op:fade(p,2)}):null}
{ray(a,TX,3,1,R)}
{on(p,3)?mt((CX+px(T))/2,CY+26,"cos *θ* = 1/2",{size:17,color:BLUE,op:fade(p,3)}):null}
{on(p,4)?mt(px(T)+10,(CY+py(T))/2,"sin *θ* = √3/2",{size:17,color:RED,anchor:"start",op:fade(p,4)}):null}
{on(p,2)?mt(px(T)+10,py(T)-10,"(cos *θ*, sin *θ*)",{size:17,anchor:"start",op:fade(p,4)}):null}
{mt(X+20,Y0+40,"cos *θ* = how far right",{anchor:"start",color:BLUE,op:fade(p,3)})}
{mt(X+20,Y0+75,"sin *θ* = how high",{anchor:"start",color:RED,op:fade(p,4)})}
{mt(X+20,Y0+110,"hypotenuse = radius = 1",{anchor:"start",op:fade(p,2)})}</g>)}`,
};
