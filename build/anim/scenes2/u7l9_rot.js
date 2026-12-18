const MAT=require('../mat.js');
module.exports = {
  id: 'u7l9_rot', iv: true, body: 300,
  consts: MAT+`const OX=250,OY=Y0+244,S=44,MX=520,MY=Y0+20,CW=46,CH=36;
function pr(x,y,z){return [OX+S*(y-0.62*x),OY+S*(0.42*x-z)]}
function rz(v,u){const t=Math.PI/2*u,c=Math.cos(t),s=Math.sin(t);return [v.at(0)*c-v.at(1)*s,v.at(0)*s+v.at(1)*c,v.at(2)]}
function add(a,b,k){return [a.at(0)+k*b.at(0),a.at(1)+k*b.at(1),a.at(2)+k*b.at(2)]}
function ar(A,B,c,w,d){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L;const E=[B.at(0)-ux*11,B.at(1)-uy*11];return <g>{ln(A,E,c,w||4,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*5.5,E.at(1)+ux*5.5,E.at(0)+uy*5.5,E.at(1)-ux*5.5].join(" ")} fill={c}/></g>}
function a3(a,b,c,w,d){return ar(pr(a.at(0),a.at(1),a.at(2)),pr(b.at(0),b.at(1),b.at(2)),c,w,d)}
function P3(v){return pr(v.at(0),v.at(1),v.at(2))}
const COLS=[[0,1,0],[-1,0,0],[0,0,1]],CC=[BLUE,RED,GREEN];
function axes(){return <g>
{ln(pr(-3.2,0,0),pr(2.7,0,0),AX,1.2)}{ln(pr(0,-4.4,0),pr(0,3.9,0),AX,1.2)}{ln(pr(0,0,0),pr(0,0,4.7),AX,1.2)}
{mt(pr(2.7,0,0).at(0)-10,pr(2.7,0,0).at(1)+4,"*x*",{size:16,color:T2,anchor:"end"})}{mt(pr(0,3.9,0).at(0)+12,pr(0,3.9,0).at(1)+5,"*y*",{size:16,color:T2})}{mt(pr(0,0,4.7).at(0)+12,pr(0,0,4.7).at(1)+4,"*z*",{size:16,color:T2})}
</g>}
function path(u,c,op){const e1=rz([1,0,0],u),e2=rz([0,1,0],u);const A=add([0,0,0],e1,2),B=add(A,e2,3),C=add(B,[0,0,1],4);return <g opacity={op}>{a3([0,0,0],A,BLUE,2.5,"5 4")}{a3(A,B,RED,2.5,"5 4")}{a3(B,C,GREEN,2.5,"5 4")}{dot(P3(C),c,5.5)}</g>}`,
  caps: [
    '$T$ turns space a quarter turn (90°) about the $z$-axis. Watch where the three unit arrows land.',
    'Blue $(1,~0,~0)$ lands on $(0,~1,~0)$. Red $(0,~1,~0)$ lands on $(−1,~0,~0)$: note the minus. Green stays. These landing points are the columns of $T$.',
    'The point $(2,~3,~4)$ is 2 blue steps, 3 red steps and 4 green steps up.',
    'Same weights, turned arrows: $2(0,~1,~0) + 3(−1,~0,~0) + 4(0,~0,~1) = (−3,~2,~4)$. The height 4 did not change.',
  ],
  scene: `function scene(p){const u=ease(p),w=ease(p-2);return(<g>
{axes()}
{p>1?<g opacity={fade(p,2)*(p>2?0.35:1)}>{path(0,TX,1)}{p>2?null:mt(P3([2,3,4]).at(0)+10,P3([2,3,4]).at(1)-6,"(2, 3, 4)",{size:15,bold:true,anchor:"start"})}</g>:null}
{p>2?<g>{path(w,PURPLE,1)}</g>:null}
{p>2.9?<g opacity={fade(p,3)}>{mt(P3([-3,2,4]).at(0)+10,P3([-3,2,4]).at(1)-8,"(−3, 2, 4)",{size:16,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{a3([0,0,0],rz([1,0,0],u),BLUE,4.5)}{a3([0,0,0],rz([0,1,0],u),RED,4.5)}{a3([0,0,0],[0,0,1],GREEN,4.5)}
{dot(P3([0,0,0]),TX,3.5)}
{brk(MX,MY,CW*3,CH*3)}{mt(MX-12,MY+CH*1.5+7,"*T* =",{size:19,anchor:"end"})}
{p>0.5?<g opacity={fade(p-0.5,1)}>{COLS.map((col,j)=><g key={"k"+j}>{col.map((v,i)=><g key={"e"+i}>{mt(MX+CW*j+CW/2,MY+CH*i+CH/2+7,String(v).replace("-","−"),{size:20,bold:true,color:CC.at(j)})}</g>)}</g>)}</g>:null}
{p>0.5?<g opacity={fade(p-0.5,1)}>{mt(MX+CW/2,MY+CH*3+20,"blue",{size:13,color:BLUE})}{mt(MX+CW*1.5,MY+CH*3+20,"red",{size:13,color:RED})}{mt(MX+CW*2.5,MY+CH*3+20,"green",{size:13,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(470,Y0+186,"2(0, 1, 0) = (0, 2, 0)",{size:16,anchor:"start",color:BLUE})}{mt(470,Y0+212,"3(−1, 0, 0) = (−3, 0, 0)",{size:16,anchor:"start",color:RED})}{mt(470,Y0+238,"4(0, 0, 1) = (0, 0, 4)",{size:16,anchor:"start",color:GREEN})}{mt(470,Y0+270,"sum: (−3, 2, 4)",{size:18,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
