// recipe(o): consts+scene strings for the 2x2 inverse recipe (swap, negate, divide)
const MAT=require('./mat.js');
module.exports=(o)=>({consts:MAT+`
const MX=110,MY=Y0+70,CW=96,CH=72;
const OLD=${JSON.stringify(o.old)},NEG=${JSON.stringify(o.neg)},FIN=${JSON.stringify(o.fin)},NOTES=${JSON.stringify(o.notes)},LBL=${JSON.stringify(o.lbl)};
function ctr(i,j){return [MX+CW*j+CW/2, MY+CH*i+CH/2+9]}
function mv(a,b,u,s){return [lerp(a.at(0),b.at(0),u), lerp(a.at(1),b.at(1),u)+s*34*Math.sin(Math.PI*u)]}`,
scene:`function scene(p){const u=seg(p,2);const k=Math.min(1,Math.max(0,(p-3.5)*2.5));const kp=Math.min(1,Math.max(0,(p-3)*4))*(1-k);const s3=Math.min(1,Math.max(0,(p-2)*2));const ci=Math.min(4,Math.max(0,Math.ceil(p-0.001)));
const pTL=mv(ctr(0,0),ctr(1,1),u,-1),pBR=mv(ctr(1,1),ctr(0,0),u,1);return(<g>
{2.6>p?<g>{band(MX+4,MY+4,CW-8,CH-8,BLUE,0.14)}{band(MX+CW+4,MY+CH+4,CW-8,CH-8,BLUE,0.14)}</g>:null}
{p>2&&3.4>p?<g opacity={fade(p,3)}>{band(MX+CW+4,MY+4,CW-8,CH-8,RED,0.12)}{band(MX+4,MY+CH+4,CW-8,CH-8,RED,0.12)}</g>:null}
{brk(MX,MY,CW*2,CH*2)}
{mt(MX+CW,MY-16,LBL.at(ci),{size:17,bold:true,color:ci===4?GREEN:T2})}
{p>3?<g opacity={kp}>{mt(MX-14,MY+CH+9,${JSON.stringify(o.pre)},{size:22,anchor:"end"})}</g>:null}
{mt(pTL.at(0),pTL.at(1),OLD.at(0),{size:24,bold:true,op:1-k})}
{mt(pBR.at(0),pBR.at(1),OLD.at(3),{size:24,bold:true,op:1-k})}
{mt(ctr(0,1).at(0),ctr(0,1).at(1),OLD.at(1),{size:24,bold:true,op:1-s3})}
{mt(ctr(1,0).at(0),ctr(1,0).at(1),OLD.at(2),{size:24,bold:true,op:1-s3})}
{p>2?<g>{mt(ctr(0,1).at(0),ctr(0,1).at(1),NEG.at(0),{size:24,bold:true,color:RED,op:s3*(1-k)})}{mt(ctr(1,0).at(0),ctr(1,0).at(1),NEG.at(1),{size:24,bold:true,color:RED,op:s3*(1-k)})}</g>:null}
{p>3?<g opacity={k}>{mt(ctr(0,0).at(0),ctr(0,0).at(1),FIN.at(0),{size:24,bold:true,color:GREEN})}{mt(ctr(0,1).at(0),ctr(0,1).at(1),FIN.at(1),{size:24,bold:true,color:GREEN})}{mt(ctr(1,0).at(0),ctr(1,0).at(1),FIN.at(2),{size:24,bold:true,color:GREEN})}{mt(ctr(1,1).at(0),ctr(1,1).at(1),FIN.at(3),{size:24,bold:true,color:GREEN})}</g>:null}
{NOTES.map((n,j)=><g key={"n"+j}>{p>n.at(0)-1?<g opacity={fade(p,n.at(0))}>{mt(430,Y0+30+28*j,n.at(1),{size:17,anchor:"start",color:n.at(2)==="r"?RED:n.at(2)==="g"?GREEN:n.at(2)==="s"?T2:TX,bold:n.at(2)==="g"})}</g>:null}</g>)}
</g>)}`});
