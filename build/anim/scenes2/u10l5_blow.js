module.exports = {
  id: 'u10l5_blow', body: 300,
  caps: [
    'Find the limit of $x/$ln~$x$ as $x$ approaches $1$. Substitute: the top heads for $1$, and the bottom heads for ln~$1~=~0$.',
    'From the left, ln~$x$ is a small negative number. $1$ divided by it is a big negative number, and it grows as $x$ closes in.',
    'From the right, ln~$x$ is a small positive number, and the outputs shoot up instead.',
    'So sort what substitution gave you. A nonzero number over $0$ means the outputs blow up: the limit does not exist.',
  ],
  consts: `function gx(x){return 50+110*x}function gy(y){return Y0+150-12*y}function fv(x){return x/Math.log(x)}
function br(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;const y=Math.max(-9.5,Math.min(9.5,fv(x)));s=s+(i?"L":"M")+gx(x).toFixed(1)+" "+gy(y).toFixed(1)}return s}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}
function cl(y){return Math.max(-9.5,Math.min(9.5,y))}
function box(y,t1,t2,hi){return(<g><rect x="440"y={y}width="300"height="56"rx="8"fill={hi?RED:"none"}fillOpacity={hi?0.12:0}stroke={hi?RED:AX}strokeWidth={hi?2.5:1.2}/>{mt(452,y+23,t1,{size:16,anchor:"start",bold:true,color:hi?RED:TX})}{mt(452,y+45,t2,{size:15,anchor:"start",color:hi?RED:T2})}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const xl=1-0.1*Math.pow(10,-2*u1),xr=1+0.1*Math.pow(10,-2*u2);const yl=fv(xl),yr=fv(xr);return(<g>
{ln([gx(0),gy(0)],[gx(3),gy(0)],AX,1.3)}{ln([gx(0),gy(-9.6)],[gx(0),gy(9.6)],AX,1.3)}
{[1,2,3].map(v=><g key={"x"+v}>{ln([gx(v),gy(0)-4],[gx(v),gy(0)+4],AX,1.3)}{mt(gx(v)+(v===1?-8:0),gy(0)+17,String(v),{size:13,color:v===1?TX:T2,bold:v===1})}</g>)}
{[-5,5].map(v=><g key={"y"+v}>{ln([gx(0)-4,gy(v)],[gx(0)+4,gy(v)],AX,1.3)}{mt(gx(0)-8,gy(v)+4,String(v).replace("-","−"),{size:12,color:T2,anchor:"end"})}</g>)}
{ln([gx(1),gy(-9.6)],[gx(1),gy(9.6)],T2,1.3,0.9,"6 5")}
<path d={br(0.02,0.9088)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={br(1.1258,3)}fill="none"stroke={AX}strokeWidth="2.5"/>
{mt(gx(2.2),gy(7),"*y* = *x* / ln *x*",{size:15,color:T2})}
{2.001>p?<g>{p>0?<g opacity={fade(p,1)}>{dot([gx(xl),gy(cl(yl))],BLUE,6)}{mt(440,Y0+40,"*x* = "+xl.toFixed(4)+":  ln *x* = "+Math.log(xl).toFixed(5).replace("-","−"),{size:16,anchor:"start",color:BLUE})}{mt(440,Y0+64,"output = "+yl.toFixed(1).replace("-","−")+(-9.3>yl?"  (off the chart)":""),{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ring([gx(xr),gy(cl(yr))],RED)}{mt(440,Y0+112,"*x* = "+xr.toFixed(4)+":  ln *x* = "+Math.log(xr).toFixed(5),{size:16,anchor:"start",color:RED})}{mt(440,Y0+136,"output = "+yr.toFixed(1)+(yr>9.3?"  (off the chart)":""),{size:16,anchor:"start",color:RED})}</g>:null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(440,Y0+18,"substitution gives:",{size:16,anchor:"start",bold:true})}{box(Y0+32,"an ordinary number","for a continuous function, that is the limit",false)}{box(Y0+100,"a nonzero number over 0:  1/0","the outputs blow up: no limit",true)}{box(Y0+168,"0 over 0","not decided yet: more work (lesson 6)",false)}</g>:null}
</g>)}`,
};
