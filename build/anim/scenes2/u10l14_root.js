module.exports = {
  id: 'u10l14_root', body: 300,
  caps: [
    '$f(x)~=~3x/√(x^2^~+~4)$. For huge $x$ the $4$ hardly matters, so the bottom is close to $√(x^2^)$.',
    'The trap: $√(x^2^)$ is $|x|$, not $x$. At $x~=~−5$: $√((−5)^2^)~=~√25~=~5$, which is $|−5|$, not $−5$.',
    'Right end: $x$ is positive, so $|x|~=~x$ and $3x/|x|~=~3$. Check: $100$ gives $2.9994$. The limit at $∞$ is $3$.',
    'Left end: $x$ is negative, so $|x|~=~−x$ and $3x/|x|~=~−3$. Check: $−100$ gives $−2.9994$. Writing $√(x^2^)~=~x$ would wrongly give $3$ here too.',
  ],
  consts: `const GX=170,GY=Y0+150,SX=15,SY=30;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(x){return 3*x/Math.sqrt(x*x+4)}
function pth(a,b){let s="";for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function nm(v){return v.toFixed(4).replace("-","−")}`,
  scene: `function scene(p){const X=380;const u2=seg(p,2),u3=seg(p,3);const xr=Math.pow(10,2*u2),xl=-Math.pow(10,2*u3);return(<g>
{ln(g(-10.5,0),g(10.5,0),AX,1.4)}{ln(g(0,-4.5),g(0,4.5),AX,1.4)}{mt(g(10.5,0).at(0)+4,g(10.5,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{[-10,-5,5,10].map(j=><g key={"t"+j}>{mt(g(j,0).at(0),g(j,0).at(1)+16,String(j).replace("-","−"),{size:12,color:T2})}</g>)}
<path d={pth(-10,10)}fill="none"stroke={GRAY}strokeWidth="2"/>
{p>1?<g opacity={fade(p,2)}>{ln(g(0.3,3),g(10.5,3),RED,1.5,1,"6 4")}{mt(g(10.5,3).at(0),g(10.5,3).at(1)-8,"*y* = 3",{size:13,color:RED,anchor:"end"})}<path d={pth(0,10)}fill="none"stroke={RED}strokeWidth="2.5"/></g>:null}
{p>2?<g opacity={fade(p,3)}>{ln(g(-10.5,-3),g(-0.3,-3),BLUE,1.5,1,"6 4")}{mt(g(-10.5,-3).at(0),g(-10.5,-3).at(1)+20,"*y* = −3",{size:13,color:BLUE,anchor:"start"})}<path d={pth(-10,0)}fill="none"stroke={BLUE}strokeWidth="2.5"/></g>:null}
{p>1&&2.001>p&&10>=xr?dot(g(xr,fv(xr)),RED,6):null}
{p>2&&3.001>p&&xl>=-10?dot(g(xl,fv(xl)),BLUE,6):null}
{mt(X,Y0+28,"bottom  √(*x*^2^ + 4)  is close to  √(*x*^2^)",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+64,"√((−5)^2^) = √25 = 5",{size:16,anchor:"start",color:ORANGE,bold:true})}{mt(X,Y0+90,"so  √(*x*^2^) = |*x*|,  not *x*",{size:16,anchor:"start",color:ORANGE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+130,"right:  *x* = "+Math.round(xr)+"  gives  "+nm(fv(xr)),{size:16,anchor:"start",color:RED})}{p>1.99?mt(X,Y0+156,"3*x*/*x* = 3",{size:16,anchor:"start",color:RED,bold:true}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+196,"left:  *x* = "+String(Math.round(xl)).replace("-","−")+"  gives  "+nm(fv(xl)),{size:16,anchor:"start",color:BLUE})}{p>2.99?mt(X,Y0+222,"3*x*/(−*x*) = −3",{size:16,anchor:"start",color:BLUE,bold:true}):null}</g>:null}
{p>2.99?mt(X,Y0+262,"two horizontal asymptotes",{size:17,anchor:"start",bold:true,color:PURPLE}):null}
</g>)}`,
};
