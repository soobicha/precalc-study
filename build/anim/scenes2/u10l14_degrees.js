module.exports = {
  id: 'u10l14_degrees', body: 300,
  caps: [
    'For a quotient of polynomials, compare the highest power on top with the highest power on the bottom. Three cases, one at a time.',
    'Top degree lower: $4x/(x^2^~+~4)$. The leading terms give $4x/x^2^~=~4/x$, which shrinks to $0$. Horizontal asymptote $y~=~0$.',
    'Equal degrees: $(2x^2^~−~6)/(x^2^~+~3)$. The leading terms give $2x^2^/x^2^~=~2$, the ratio of the leading coefficients. Asymptote $y~=~2$.',
    'Top degree higher: $x^3^/(x^2^~+~4)$. The leading terms give $x^3^/x^2^~=~x$, which keeps growing: $∞$ on the right, $−∞$ on the left. No horizontal asymptote.',
  ],
  consts: `const GX=170,GY=Y0+150,SX=15,SY=30;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(k,x){return k===1?4*x/(x*x+4):k===2?(2*x*x-6)/(x*x+3):x*x*x/(x*x+4)}
function pth(k){let s="";let pen=0;for(let i=0;i<=200;i++){const x=-10+20*i/200;const y=fv(k,x);if(y>4.3||-4.3>y){pen=0}else{s=s+(pen?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1);pen=1}}return s}
function row(y,a,b,c,col,op){return <g opacity={op}>{mt(380,y,a,{size:15,anchor:"start",color:col,bold:true})}{mt(500,y,b,{size:15,anchor:"start",color:col})}{mt(640,y,c,{size:15,anchor:"start",color:col,bold:true})}</g>}`,
  scene: `function scene(p){const k=Math.max(1,Math.ceil(p-0.001));const op=p>0?fade(p,k):0;const cols=[BLUE,GREEN,RED];const c=cols.at(k-1);return(<g>
{ln(g(-10.5,0),g(10.5,0),AX,1.4)}{ln(g(0,-4.5),g(0,4.5),AX,1.4)}{mt(g(10.5,0).at(0)+4,g(10.5,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{[5,10].map(j=><g key={"t"+j}>{mt(g(j,0).at(0),g(j,0).at(1)+16,String(j),{size:12,color:T2})}</g>)}{[-10,-5].map(j=><g key={"n"+j}>{mt(g(j,0).at(0),g(j,0).at(1)-8,String(j).replace("-","−"),{size:12,color:T2})}</g>)}{[-4,4].map(j=><g key={"y"+j}>{mt(g(0,j).at(0)-6,g(0,j).at(1)+4,String(j).replace("-","−"),{size:12,color:T2,anchor:"end"})}</g>)}
{p>0?<g opacity={op}><path d={pth(k)}fill="none"stroke={c}strokeWidth="2.5"/>{k===2?<g>{ln(g(-10.5,2),g(10.5,2),PURPLE,1.5,1,"6 4")}{mt(g(10.5,2).at(0),g(10.5,2).at(1)-8,"*y* = 2",{size:13,color:PURPLE,anchor:"end"})}</g>:null}{k===1?mt(g(1,-2.2).at(0),g(1,-2.2).at(1),"asymptote *y* = 0 (the *x*-axis)",{size:13,color:PURPLE,anchor:"start"}):null}{k===3?<g>{ln(g(-4.3,-4.3),g(4.3,4.3),GRAY,1.5,1,"6 4")}{mt(g(-10,3.5).at(0),g(-10,3.5).at(1),"gray dashed line:  *y* = *x*",{size:13,color:T2,anchor:"start"})}</g>:null}</g>:null}
{mt(380,Y0+26,"degrees",{size:14,anchor:"start",color:T2})}{mt(500,Y0+26,"leading terms",{size:14,anchor:"start",color:T2})}{mt(640,Y0+26,"limit at ±∞",{size:14,anchor:"start",color:T2})}
{p>0?row(Y0+62,"top lower","4*x*/*x*^2^ = 4/*x*","0",BLUE,fade(p,1)):null}
{p>1?row(Y0+102,"equal","2*x*^2^/*x*^2^ = 2","2",GREEN,fade(p,2)):null}
{p>2?row(Y0+142,"top higher","*x*^3^/*x*^2^ = *x*","∞ and −∞",RED,fade(p,3)):null}
{p>2?<g opacity={fade(p,3)}>{mt(380,Y0+196,"the bigger bottom wins: 0",{size:15,anchor:"start",color:T2})}{mt(380,Y0+222,"same size: ratio of the front numbers",{size:15,anchor:"start",color:T2})}{mt(380,Y0+248,"the bigger top wins: no asymptote",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
