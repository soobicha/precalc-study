module.exports = {
  id: 'u10l15_gap', body: 300,
  caps: [
    '$f(a)~=~1$ and $f(b)~=~5$, and $L~=~3$ is between them. Draw a graph from the left dot to the right dot without lifting the pencil.',
    'The pencil has to cross the dashed line $y~=~3$ somewhere: here at $x~=~2$. That crossing is the $c$ the theorem promises.',
    'Now lift the pencil: this graph jumps from $2.2$ straight up to $3.8$ at $x~=~2$. It never touches $y~=~3$, even though $3$ is between $1$ and $5$.',
    'So the theorem needs continuity on the whole closed interval. With a break, it promises nothing.',
  ],
  consts: `const GX=50,GY=Y0+262,SX=70,SY=40;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(x){return 1+x+0.6*Math.sin(Math.PI*x/2)}
function pth(a,b){let s="";for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u=seg(p,1);const xe=4*u;const op1=p>1?1-0.7*fade(p,2):1;const X=400;return(<g>
{poly([g(0,1),g(4.3,1),g(4.3,5),g(0,5)],GRAY,0.18)}
{ln(g(-0.2,0),g(4.5,0),AX,1.4)}{ln(g(0,-0.4),g(0,6.2),AX,1.4)}{mt(g(4.5,0).at(0)+4,g(4.5,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{[1,2,3,4].map(j=><g key={"t"+j}>{mt(g(j,0).at(0),g(j,0).at(1)+16,String(j),{size:12,color:T2})}</g>)}{[5].map(j=><g key={"y"+j}>{mt(g(0,j).at(0)-6,g(0,j).at(1)+4,String(j),{size:12,color:T2,anchor:"end"})}</g>)}
{ln(g(0,3),g(4.3,3),PURPLE,2,1,"6 4")}{mt(g(0,3).at(0)-6,g(0,3).at(1)+4,"3",{size:12,color:PURPLE,anchor:"end"})}
{mt(g(0,0).at(0)+8,g(0,0).at(1)+16,"*a*",{size:13,color:T2,anchor:"start"})}{mt(g(4,0).at(0)+8,g(4,0).at(1)+16,"*b*",{size:13,color:T2,anchor:"start"})}
{p>0&&xe>0.01?<g opacity={op1}><path d={pth(0,xe)}fill="none"stroke={BLUE}strokeWidth="2.5"/>{1.001>p?dot(g(xe,fv(xe)),BLUE,5):null}</g>:null}
{p>0&&xe>=2?<g opacity={op1}>{dot(g(2,3),ORANGE,7)}{ln(g(2,3),g(2,0),ORANGE,1.5,1,"2 4")}{mt(g(2,0).at(0)+8,g(2,0).at(1)-8,"*c* = 2",{size:13,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ln(g(0,1),g(2,2.2),RED,2.5)}{ln(g(2,3.8),g(4,5),RED,2.5)}{dot(g(2,2.2),RED,5)}<circle cx={g(2,3.8).at(0)}cy={g(2,3.8).at(1)}r="5"fill="white"stroke={RED}strokeWidth="2"/></g>:null}
{dot(g(0,1),AX,6)}{dot(g(4,5),AX,6)}
{mt(X,Y0+30,"*f*(*a*) = 1,   *f*(*b*) = 5,   *L* = 3",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+72,"no breaks:  crosses  *y* = 3  at  *x* = 2",{size:16,anchor:"start",color:BLUE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+114,"jump at  *x* = 2:  2.2  then  3.8",{size:16,anchor:"start",color:RED,bold:true})}{mt(X,Y0+140,"never equals 3",{size:16,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+188,"continuous on [*a*, *b*]:  required",{size:17,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
