const XY=require('../xy.js');
module.exports = {
  id: 'u10l13_sides', body: 300,
  caps: [
    'Three functions with trouble at $x~=~2$. Follow each curve toward the dashed line, once from each side: off the top means $∞$, off the bottom means $−∞$.',
    'Graph A: from the left it runs off the top, $∞$; from the right it comes up from the bottom, $−∞$. The sides disagree, so the two-sided limit does not exist.',
    'Graph B: both sides run off the top. The sides agree, so the limit as $x$ approaches $2$ is $∞$.',
    'Graph C: from the left it drops off the bottom, $−∞$; from the right it runs off the top, $∞$. No two-sided limit, but “from the right equals $∞$” is still true.',
  ],
  consts: XY(80,"Y0+150",28,-1,5,-4,4,{skipX:[-1,2,4,5]})+`
function fv(k,x){return k===1?-1/(x-2):k===2?1/((x-2)*(x-2)):1/(x-2)}
function pth(k,a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(k,x)).at(0).toFixed(1)+" "+g(x,fv(k,x)).at(1).toFixed(1)}return s}
function inr(y){return 4.3>y&&y>-4.3}
function row(y,lab,l,r,t,c){return(<g>{mt(380,y,lab,{size:16,anchor:"start",bold:true,color:c})}{mt(470,y,l,{size:16,anchor:"start",color:c})}{mt(540,y,r,{size:16,anchor:"start",color:c})}{mt(610,y,t,{size:16,anchor:"start",color:c})}</g>)}`,
  scene: `function scene(p){const k=Math.max(1,Math.ceil(p-0.001));const u=seg(p,k);const d=0.9*Math.pow(10,-1.5*u);const lo=k===2?1.53:1.775,hi=k===2?2.47:2.225;const xl=2-d,xr=2+d;const op=p>0?fade(p,k):1;return(<g>{grid()}{mt(g(2,0).at(0)+6,g(2,0).at(1)+16,"2",{size:12,color:T2,anchor:"start"})}{ln(g(2,-4.4),g(2,-0.7),T2,1.5,1,"5 4")}{ln(g(2,0.4),g(2,4.4),T2,1.5,1,"5 4")}
<g opacity={op}><path d={pth(k,-1,lo)}fill="none"stroke={BLUE}strokeWidth="2.5"/><path d={pth(k,hi,5)}fill="none"stroke={RED}strokeWidth="2.5"/>
{p>0&&0.98>u?<g>{inr(fv(k,xl))?dot(g(xl,fv(k,xl)),BLUE,6):null}{inr(fv(k,xr))?dot(g(xr,fv(k,xr)),RED,6):null}</g>:null}
{mt(g(3.0,3.6).at(0),g(3.0,3.6).at(1),"graph "+(k===1?"A":k===2?"B":"C"),{size:16,anchor:"start",bold:true})}</g>
{row(Y0+30,"graph","left","right","two-sided",T2)}
{p>0?row(Y0+66,"A","∞","−∞","does not exist",k===1?PURPLE:TX):null}
{p>1?row(Y0+100,"B","∞","∞","∞",k===2?PURPLE:TX):null}
{p>2?row(Y0+134,"C","−∞","∞","does not exist",k===3?PURPLE:TX):null}
</g>)}`,
};
