module.exports = {
  id: 'u7l12_tx', iv: true, body: 300,
  consts: `const LO=[70,Y0+250],LS=34,RO=[330,Y0+266],RS=22;
function gl(x,y){return [LO.at(0)+LS*x,LO.at(1)-LS*y]}
function gr(x,y){return [RO.at(0)+RS*x,RO.at(1)-RS*y]}
function ar(A,B,c,w,d){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(11,L*0.5);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return <g>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*5,E.at(1)+ux*5,E.at(0)+uy*5,E.at(1)-ux*5].join(" ")} fill={c}/></g>}
function grid(f,x0,x1,y0,y1){const xs=[],ys=[];for(let k=x0;x1>=k;k++){xs.push(k)}for(let k=y0;y1>=k;k++){ys.push(k)}return <g>{xs.map(k=><g key={"x"+k}>{ln(f(k,y0-0.3),f(k,y1+0.3),"var(--cds-chart-grid)",1)}</g>)}{ys.map(k=><g key={"y"+k}>{ln(f(x0-0.3,k),f(x1+0.3,k),"var(--cds-chart-grid)",1)}</g>)}{ln(f(x0-0.4,0),f(x1+0.4,0),AX,1.3)}{ln(f(0,y0-0.4),f(0,y1+0.4),AX,1.3)}</g>}`,
  caps: [
    'Picture 2: $A$ moves vectors. The input $(3,~2)$ is 3 blue steps along $(1,~0)$ and 2 red steps along $(0,~1)$.',
    '$A$ sends $(1,~0)$ to its first column $(1,~3)$ and $(0,~1)$ to its second column $(2,~−1)$.',
    'So $A$ sends $(3,~2)$ to 3 steps along $(1,~3)$, reaching $(3,~9)$, then 2 steps along $(2,~−1)$.',
    'It lands on $(7,~7)$, which is $b$. So $(3,~2)$ is the input the equation asks for: the solution $x = 3$, $y = 2$.',
  ],
  scene: `function scene(p){const a=ease(p-1),b2=ease((p-2)*2),c2=ease((p-2)*2-1);
const P1=[3*b2,9*b2],P2=[3+4*c2,9-2*c2];return(<g>
{mt(LO.at(0)+LS*2.5,Y0+20,"input",{size:16,bold:true,color:T2})}{mt(RO.at(0)+RS*4,Y0+20,"output",{size:16,bold:true,color:T2})}
{grid(gl,0,5,0,4)}
{ar(gl(0,0),gl(3,0),BLUE,3,"6 4")}{ar(gl(3,0),gl(3,2),RED,3,"6 4")}{dot(gl(3,2),TX,5)}{mt(gl(3,2).at(0)+8,gl(3,2).at(1)-10,"(3, 2)",{size:15,bold:true,anchor:"start"})}
{grid(gr,-1,8,-1,9)}
{p>0?<g opacity={fade(p,1)}>{ar(gr(0,0),gr(1,3),BLUE,4.5)}{ar(gr(0,0),gr(2,-1),RED,4.5)}{mt(gr(1,3).at(0)+10,gr(1,3).at(1)+16,"(1, 3)",{size:14,color:BLUE,anchor:"start"})}{mt(gr(2,-1).at(0)+8,gr(2,-1).at(1)+16,"(2, −1)",{size:14,color:RED,anchor:"start"})}</g>:null}
{p>2?<g>{ar(gr(0,0),gr(P1.at(0),P1.at(1)),BLUE,3,"6 4")}{p>2.5?ar(gr(3,9),gr(P2.at(0),P2.at(1)),RED,3,"6 4"):null}</g>:null}
{p>2.4?<g opacity={fade(p-0.4,3)}>{mt(gr(3,9).at(0)-8,gr(3,9).at(1)+4,"(3, 9)",{size:14,anchor:"end",color:BLUE})}</g>:null}
{p>2.9?<g opacity={fade(p,3)}>{dot(gr(7,7),PURPLE,6)}{mt(gr(7,7).at(0)+10,gr(7,7).at(1)-8,"(7, 7) = *b*",{size:16,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(560,Y0+190,"3(1, 3) + 2(2, −1)",{size:16,anchor:"start"})}</g>:null}
{p>2.9?<g opacity={fade(p,3)}>{mt(560,Y0+218,"= (3 + 4, 9 − 2)",{size:16,anchor:"start"})}{mt(560,Y0+248,"= (7, 7)",{size:18,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
