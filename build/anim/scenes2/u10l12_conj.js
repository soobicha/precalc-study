module.exports = {
  id: 'u10l12_conj', body: 300,
  caps: [
    '$f(x)~=~(√(x + 12) − 4)/(x − 4)$. Substitute $4$: $(√16 − 4)/0~=~(4 − 4)/0~=~0/0$. Nothing to factor, but a square root minus $4$ calls for the conjugate.',
    'Multiply top and bottom by $√(x + 12) + 4$. The top becomes $(x~+~12)~−~4^2^~=~x~+~12~−~16~=~x~−~4$. Careful: the $4^2^$ is subtracted, so $−16$.',
    'Cancel the $x − 4$ and substitute: $1/(√16 + 4)~=~1/(4 + 4)~=~1/8~=~0.125$. Leave the bottom unmultiplied so the factor stays visible.',
    'The graph agrees: inputs closing in on $4$ from both sides give heights closing in on $0.125$. Set $c~=~1/8$ to fill the hole.',
  ],
  consts: `function PX(x){return 46+(x+12)*11.5}function PY(y){return Y0+262-y*800}
function fv(x){return 1/(Math.sqrt(x+12)+4)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+PX(x).toFixed(1)+" "+PY(fv(x)).toFixed(1)}return s}
function hole(x,y){return(<circle cx={PX(x)}cy={PY(y)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u3=seg(p,3);const dd=4*Math.pow(10,-1.6*u3);const X=360;return(<g>
{ln([PX(-12)-6,PY(0)],[PX(12)+6,PY(0)],AX,1.4)}{ln([PX(0),PY(0)+4],[PX(0),PY(0.27)],AX,1.4)}
{[-12,-8,-4,4,8,12].map(k=><g key={"t"+k}>{ln([PX(k),PY(0)-3],[PX(k),PY(0)+3],AX,1)}{mt(PX(k),PY(0)+17,String(k).replace("-","−"),{size:12,color:T2})}</g>)}
{[0.1,0.2].map(k=><g key={"y"+k}>{ln([PX(0)-3,PY(k)],[PX(0)+3,PY(k)],AX,1)}{mt(PX(0)-6,PY(k)+4,String(k),{size:12,color:T2,anchor:"end"})}</g>)}
<path d={pth(-12,12)}fill="none"stroke={AX}strokeWidth="2.5"/>{dot([PX(-12),PY(0.25)],AX,5)}
{ln([PX(4),PY(0)],[PX(4),PY(0.125)+7],"var(--cds-chart-grid)",1,1,"3 3")}
{p>2?<g opacity={fade(p,3)}>{0.98>u3?<g>{dot([PX(4-dd),PY(fv(4-dd))],BLUE,6)}{dot([PX(4+dd),PY(fv(4+dd))],RED,6)}</g>:null}{u3>0.98?dot([PX(4),PY(0.125)],GREEN,7):hole(4,0.125)}</g>:hole(4,0.125)}
{mt(X,Y0+26,"at 4:  (√16 − 4)/0 = 0/0",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+58,"× (√(*x* + 12) + 4) on top and bottom",{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+84,"top:  (*x* + 12) − 16 = *x* − 4",{size:16,anchor:"start"})}{mt(X,Y0+110,"bottom:  (*x* − 4)(√(*x* + 12) + 4)",{size:16,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+144,"cancel:  1/(√(*x* + 12) + 4)",{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+170,"at 4:  1/(4 + 4) = 1/8 = 0.125",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+206,"*x* = "+(4-dd).toFixed(3)+"  gives  "+fv(4-dd).toFixed(5),{size:15,anchor:"start",color:BLUE})}{mt(X,Y0+230,"*x* = "+(4+dd).toFixed(3)+"  gives  "+fv(4+dd).toFixed(5),{size:15,anchor:"start",color:RED})}{mt(X,Y0+262,"set  *c* = 1/8",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
