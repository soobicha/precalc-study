module.exports = {
  id: 'u2l3_acos', body: 390, circle: true,
  caps: [
    'arccos$(−1/2)$ asks: which angle has cosine $−1/2$? Cosine is how far right (or left) the point is.',
    'Arccosine answers from the top half of the circle, $0$ to $π$~$(0°$ to $180°)$. Each left-right position appears there exactly once.',
    'Go $1/2$ to the left, then straight up to the circle. That point is in quadrant II.',
    'Drop the triangle. Flat side $1/2$, slanted side $1$. The $1/2$ side sits across from $30°$, so the angle at the center, from the negative *x*-axis, is $60°$.',
    'Measure from the positive *x*-axis instead: $180°~−~60°~=~120°$. So arccos$(−1/2)~=~2π/3$.',
  ],
  consts: `const CX=250,CY=Y0+200,R=140,T=2*Math.PI/3;`,
  scene: `function scene(p){const X=470;const g=seg(p,2);const xx=px(T);return(<g>{on(p,1)?wedge(R,0,Math.PI,GREEN,0.12*fade(p,1)):null}{axes(R*1.25)}{quads()}
{on(p,1)?mt(CX+R*0.62,CY-R*0.9,"arccosine’s half",{size:16,color:GREEN,anchor:"start",op:fade(p,1)}):null}
{on(p,2)?ln([xx,CY],[xx,lerp(CY,py(T),g)],BLUE,1.5,1,"6 4"):null}
{on(p,2)?mt(xx,CY+24,"−1/2",{size:17,color:BLUE,op:fade(p,2)}):null}
{on(p,3)?poly([[CX,CY],[xx,CY],P(T)],GRAY,0.15*fade(p,3)):null}
{on(p,3)?ln([CX,CY],[xx,CY],BLUE,7,fade(p,3)):null}
{on(p,3)?ln([xx,CY],P(T),RED,5,fade(p,3)):null}
{on(p,3)?wedge(40,T,Math.PI,GRAY,0.4*fade(p,3)):null}
{on(p,3)?mt(px(5*Math.PI/6,58),py(5*Math.PI/6,58)+6,"60°",{size:16,op:fade(p,3)}):null}
{on(p,3)?mt(px(T,R/2)+14,py(T,R/2)-2,"1",{size:18,anchor:"start",op:fade(p,3)}):null}
{on(p,2)?ray(T,TX,3,fade(p,2),R):null}
{on(p,4)?turn(28,0,T*seg(p,4),ORANGE):null}
{on(p,4)?mt(px(Math.PI/3,46),py(Math.PI/3,46),"120°",{size:16,color:ORANGE,anchor:"start",op:fade(p,4)}):null}
{mt(X,Y0+40,"top half: 0 to *π*",{anchor:"start",color:GREEN,op:fade(p,1)})}
{mt(X,Y0+75,"*x* = cos = −1/2",{anchor:"start",color:BLUE,op:fade(p,2)})}
{mt(X,Y0+110,"60° from the left side",{anchor:"start",op:fade(p,3)})}
{mt(X,Y0+145,"180° − 60° = 120°",{anchor:"start",color:ORANGE,op:fade(p,4)})}
{mt(X,Y0+200,"arccos(−1/2) = 2*π*/3",{anchor:"start",size:22,bold:true,op:fade(p,4)})}</g>)}`,
};
