module.exports = {
  id: 'u10l14_cross', body: 300,
  caps: [
    'Graph (a): $f(x)~=~2~+~4x/(x^2^~+~1)$. The dashed line is $y~=~2$. Does the curve have to stay on one side of it?',
    'No. At $x~=~0$ the extra part $4x/(x^2^~+~1)$ is $0$, so $f(0)~=~2$ and the curve crosses the line. Crossing is allowed: a horizontal asymptote only describes the far ends.',
    'Run right: $10$ gives $2.396$, $100$ gives $2.040$, $1000$ gives $2.004$. The extra part shrinks toward $0$, from above.',
    'Run left: $−10$ gives $1.604$, $−1000$ gives $1.996$, just under $2$. The limit is $2$ at both ends, so $y~=~2$ is the horizontal asymptote.',
  ],
  consts: `const GX=180,GY=Y0+215,SX=12.5,SY=42;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(x){return 2+4*x/(x*x+1)}
function pth(a,b){let s="";for(let i=0;i<=200;i++){const x=a+(b-a)*i/200;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function nm(v){return v.toFixed(3).replace("-","−")}
function xs(v){return String(Math.round(v)).replace("-","−")}`,
  scene: `function scene(p){const X=380;const u2=seg(p,2),u3=seg(p,3);const xr=Math.pow(10,3*u2),xl=-Math.pow(10,3*u3);return(<g>
{ln(g(-13,0),g(13,0),AX,1.4)}{ln(g(0,-0.4),g(0,4.6),AX,1.4)}{mt(g(13,0).at(0)+4,g(13,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{[-10,-5,5,10].map(k=><g key={"t"+k}>{mt(g(k,0).at(0),g(k,0).at(1)+16,String(k).replace("-","−"),{size:12,color:T2})}</g>)}{[3,4].map(k=><g key={"y"+k}>{mt(g(0,k).at(0)-6,g(0,k).at(1)+4,String(k),{size:12,color:T2,anchor:"end"})}</g>)}
{ln(g(-13,2),g(13,2),PURPLE,1.5,1,"6 4")}{mt(g(13,2).at(0)-2,g(13,2).at(1)+18,"*y* = 2",{size:13,color:PURPLE,anchor:"end"})}
<path d={pth(-12.5,12.5)}fill="none"stroke={AX}strokeWidth="2.5"/>
{p>0?<g opacity={fade(p,1)}>{dot(g(0,2),ORANGE,7)}{mt(g(0,2).at(0)+10,g(0,2).at(1)+22,"crosses at (0, 2)",{size:13,color:ORANGE,anchor:"start"})}</g>:null}
{p>1&&2.001>p&&12.5>xr?dot(g(xr,fv(xr)),RED,6):null}
{p>2&&3.001>p&&xl>-12.5?dot(g(xl,fv(xl)),BLUE,6):null}
{mt(X,Y0+30,"*f*(*x*) = 2 + extra part",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+62,"at 0:  extra part 0,  *f* = 2",{size:16,anchor:"start",color:ORANGE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+104,"right:  *x* = "+xs(xr)+"  gives  "+nm(fv(xr)),{size:16,anchor:"start",color:RED})}{p>1.99?mt(X,Y0+130,"heading to 2 from above",{size:16,anchor:"start",bold:true,color:RED}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+172,"left:  *x* = "+xs(xl)+"  gives  "+nm(fv(xl)),{size:16,anchor:"start",color:BLUE})}{p>2.99?mt(X,Y0+198,"heading to 2 from below",{size:16,anchor:"start",bold:true,color:BLUE}):null}</g>:null}
{p>2.99?mt(X,Y0+240,"horizontal asymptote  *y* = 2",{size:17,anchor:"start",bold:true,color:PURPLE}):null}
</g>)}`,
};
