module.exports = {
  id: 'u4l3_blow', iv: true, body: 270,
  caps: [
    'Watch $f(x) = (x − 6)/(x + 6)$ near *x*~$= −6$, where the bottom is $0$. Start at *x*~$= −3$: the top is $−9$, the bottom is $3$, so *f*~$= −3$.',
    'Move to *x*~$= −5.9$. The bottom shrinks to $0.1$ while the top stays near $−12$, so *f*~$= −11.9/0.1 = −119$: far below the picture.',
    'At *x*~$= −5.99$ the bottom is $0.01$ and *f*~$= −1,199$. The closer *x* gets to $−6$, the deeper the drop: dividing by something tiny gives something huge.',
    'Now come from the left, at *x*~$= −6.1$. The bottom is $−0.1$ and the top is $−12.1$. A negative divided by a negative is positive: *f*~$= 121$.',
    'At *x*~$= −6.01$, *f*~$= 1,201$. Up on the left, down on the right: the line *x*~$= −6$ (red, dashed) is a vertical asymptote.',
  ],
  scene: `function scene(p){const tg=[-3,-5.9,-5.99,-6.1,-6.01];const fr=[0,-3,-5.9,-9,-6.1];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const x=p<=0?-3:lerp(fr.at(m),tg.at(m),seg(p,m));
const F=v=>(v-6)/(v+6);const GX=200,GY=Y0+140,sx=30,sy=4;const gg=(a,b)=>[GX+sx*(a+6),GY-sy*b];
function br(a,b){let d="";let pen=false;for(let i=0;i<=300;i++){const v=a+(b-a)*i/300;const y=F(v);if(27>=Math.abs(y)){d+=(pen?" L ":"M ")+gg(v,y).join(" ");pen=true}else{pen=false}}return d}
const fm=v=>{const r=Math.round(v*100)/100;return(0>r?"−":"")+Math.abs(r).toLocaleString("en-US",{maximumFractionDigits:2})};
const fv=F(x),tp=x-6,bt=x+6;const X=430;const big=Math.abs(fv)>27;const up=fv>0;
return(<g>
{ln(gg(-11.3,0),gg(-0.7,0),AX,1.4)}{mt(gg(-0.7,0).at(0)+4,gg(-0.7,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{ln(gg(-10,0.8),gg(-10,-0.8),AX,1.2)}{mt(gg(-10,0).at(0),gg(-10,0).at(1)+20,"−10",{size:13,color:T2})}
{ln(gg(-2,0.8),gg(-2,-0.8),AX,1.2)}{mt(gg(-2,0).at(0),gg(-2,0).at(1)-9,"−2",{size:13,color:T2})}
{ln(gg(-6,29),gg(-6,-29),RED,2.2,1,"6 4")}{mt(GX-16,GY+108,"*x* = −6",{size:15,bold:true,color:RED,anchor:"end"})}
<path d={br(-11,-6.0005)}fill="none"stroke={BLUE}strokeWidth="2.4"opacity="0.55"/><path d={br(-5.9995,-1)}fill="none"stroke={BLUE}strokeWidth="2.4"opacity="0.55"/>
{big?(up?<g>{poly([[gg(x,27).at(0)-7,GY-100],[gg(x,27).at(0)+7,GY-100],[gg(x,27).at(0),GY-114]],BLUE,1)}{mt(GX+14,GY-100,"off the chart: "+fm(fv),{size:15,bold:true,color:BLUE,anchor:"start"})}</g>:<g>{poly([[gg(x,-27).at(0)-7,GY+100],[gg(x,-27).at(0)+7,GY+100],[gg(x,-27).at(0),GY+114]],BLUE,1)}{mt(GX+40,GY+104,"off the chart: "+fm(fv),{size:15,bold:true,color:BLUE,anchor:"start"})}</g>):dot(gg(x,fv),BLUE,7)}
{mt(X,Y0+40,"*x* = "+fm(x),{size:19,anchor:"start"})}
{mt(X,Y0+78,"top: *x* − 6 = "+fm(tp),{size:17,anchor:"start"})}
{mt(X,Y0+112,"bottom: *x* + 6 = "+fm(bt),{size:17,color:ORANGE,anchor:"start"})}
<rect x={X}y={Y0+122}width={Math.max(0.5,Math.min(160,50*Math.abs(bt)))}height="14"fill={ORANGE}opacity="0.85"/>
{mt(X,Y0+175,"*f*(*x*) = top / bottom",{size:17,anchor:"start"})}
{mt(X+20,Y0+205,"= "+fm(fv),{size:21,bold:true,color:BLUE,anchor:"start"})}
</g>)}`,
};
