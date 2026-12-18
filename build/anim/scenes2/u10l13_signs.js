const XY=require('../xy.js');
module.exports = {
  id: 'u10l13_signs', body: 300,
  caps: [
    '$h(x)~=~(x − 3)/((x − 2)(x + 1))$. At $x~=~2$ the top is $2 − 3~=~−1$ and the bottom is $0$: nonzero over $0$. Read the direction from the signs of the pieces.',
    'Just left of 2, say $1.99$: $x − 3$ is negative, $x − 2$ is tiny and negative, $x + 1$ is positive. Negative over negative is positive: $∞$.',
    'Just right of 2, say $2.01$: $x − 3$ is still negative, $x − 2$ is now tiny and positive, $x + 1$ positive. Negative over positive: $−∞$.',
    'At $x~=~−1$ the top is $−4$. Left of $−1$ the fraction is negative, so $−∞$; right of $−1$ it is positive, so $∞$. The graph shows all four ends.',
  ],
  consts: XY(120,"Y0+150",28,-3,5,-4,4,{skipX:[-3,-2,-1,2,3],skipY:[-1,2]})+`
function fv(x){return (x-3)/((x-2)*(x+1))}
function pth(a,b){let s="";let pen=0;for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;const y=fv(x);if(y>4.4||-4.4>y){pen=0}else{s=s+(pen?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1);pen=1}}return s}
function sg(x,y,s,c){return mt(x,y,s,{size:16,anchor:"middle",bold:true,color:c})}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const dl=0.5*Math.pow(10,-1.6*u1),dr=0.5*Math.pow(10,-1.6*u2);const X=380;const C1=X+120,C2=X+200;return(<g>{grid()}
<path d={pth(-3,-1.0005)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-0.9995,1.9995)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(2.0005,5)}fill="none"stroke={AX}strokeWidth="2.5"/>
{ln(g(2,-4.4),g(2,-0.7),T2,1.5,1,"5 4")}{ln(g(2,0.4),g(2,4.4),T2,1.5,1,"5 4")}{ln(g(-1,-4.4),g(-1,-0.7),T2,1.5,1,"5 4")}{ln(g(-1,0.4),g(-1,4.4),T2,1.5,1,"5 4")}
{mt(g(2,0).at(0)-6,g(2,0).at(1)+16,"2",{size:12,color:T2,anchor:"end"})}{mt(g(-1,0).at(0)-6,g(-1,0).at(1)+16,"−1",{size:12,color:T2,anchor:"end"})}
{p>0&&1.001>p&&4.4>fv(2-dl)?dot(g(2-dl,fv(2-dl)),BLUE,6):null}{p>1&&2.001>p&&fv(2+dr)>-4.4?dot(g(2+dr,fv(2+dr)),RED,6):null}
{mt(X,Y0+26,"piece",{size:15,anchor:"start",color:T2})}{mt(C1,Y0+26,"left of 2",{size:15,anchor:"middle",color:BLUE})}{mt(C2,Y0+26,"right of 2",{size:15,anchor:"middle",color:RED})}
{mt(X,Y0+56,"*x* − 3",{size:16,anchor:"start"})}{mt(X,Y0+84,"*x* − 2",{size:16,anchor:"start"})}{mt(X,Y0+112,"*x* + 1",{size:16,anchor:"start"})}{mt(X,Y0+146,"fraction",{size:16,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>{sg(C1,Y0+56,"−",BLUE)}{sg(C1,Y0+84,"− (tiny)",BLUE)}{sg(C1,Y0+112,"+",BLUE)}{sg(C1,Y0+146,"+  so  ∞",BLUE)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{sg(C2,Y0+56,"−",RED)}{sg(C2,Y0+84,"+ (tiny)",RED)}{sg(C2,Y0+112,"+",RED)}{sg(C2,Y0+146,"−  so  −∞",RED)}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+190,"at −1:  left  −∞,  right  ∞",{size:16,anchor:"start",bold:true,color:PURPLE})}{mt(X,Y0+218,"two vertical asymptotes:  *x* = −1,  *x* = 2",{size:16,anchor:"start"})}</g>:null}
</g>)}`,
};
