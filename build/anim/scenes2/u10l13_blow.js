const XY=require('../xy.js');
module.exports = {
  id: 'u10l13_blow', body: 300,
  caps: [
    '$f(x)~=~(x − 6)/(x − 4)$. Substitute $4$: $(4 − 6)/(4 − 4)~=~−2/0$. A nonzero number over $0$, so expect a blow-up at $x~=~4$.',
    'Just left of 4: top near $−2$, bottom a tiny negative number. Negative over negative is positive: $3.9$ gives $21$, $3.99$ gives $201$. Heading to $∞$.',
    'Just right of 4: top still near $−2$, bottom now tiny and positive. Negative over positive is negative: $4.01$ gives $−199$. Heading to $−∞$.',
    'The sides head opposite ways, so the two-sided limit does not exist. The line $x~=~4$ is a vertical asymptote.',
  ],
  consts: XY(60,"Y0+140",26,0,9,-5,5,{skipX:[4],skipY:[1]})+`
function fv(x){return (x-6)/(x-4)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function big(v){return (Math.abs(v)>=100?v.toFixed(0):v.toFixed(1)).replace("-","−")}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const dl=0.5*Math.pow(10,-2*u1),dr=0.5*Math.pow(10,-2*u2);const xl=4-dl,xr=4+dr;const X=340;return(<g>{grid()}
<path d={pth(0,3.55)}fill="none"stroke={BLUE}strokeWidth="2.5"/><path d={pth(4.32,9)}fill="none"stroke={RED}strokeWidth="2.5"/>{ln(g(4,-5.4),g(4,-0.7),T2,1.5,1,"5 4")}{ln(g(4,0.4),g(4,5.4),T2,1.5,1,"5 4")}{mt(g(4,0).at(0)+6,g(4,0).at(1)+16,"4",{size:12,color:T2,anchor:"start"})}
{mt(X,Y0+26,"at 4:  (4 − 6)/(4 − 4) = −2/0",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{1.001>p&&5.3>fv(xl)?dot(g(xl,fv(xl)),BLUE,6):null}{mt(X,Y0+66,"left:  *x* = "+xl.toFixed(3)+"  gives  "+big(fv(xl)),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+92,"(negative)/(tiny negative):  heading to ∞",{size:16,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{2.001>p&&fv(xr)>-5.3?dot(g(xr,fv(xr)),RED,6):null}{mt(X,Y0+132,"right:  *x* = "+xr.toFixed(3)+"  gives  "+big(fv(xr)),{size:16,anchor:"start",color:RED})}{mt(X,Y0+158,"(negative)/(tiny positive):  heading to −∞",{size:16,anchor:"start",bold:true,color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+204,"opposite ways:  no two-sided limit",{size:17,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+232,"vertical asymptote  *x* = 4",{size:17,anchor:"start",bold:true})}</g>:null}
</g>)}`,
};
