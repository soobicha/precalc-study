module.exports = {
  id: 'u1l1_table', body: 300,
  caps: [
    'A table gives $f$ and $g$ at six inputs. Find $f(g(1))$: inside first, so start with $g$.',
    'In the $g$ row, under $x~=~1$, read $g(1)~=~−2$.',
    'The key move: carry $−2$ back up to the $x$ row as the new input. Do not read it from the $g$ row again.',
    'Under $x~=~−2$, the $f$ row gives $f(−2)~=~5$. So $f(g(1))~=~5$.',
    'Now try $f(g(3))$: $g(3)~=~4$, but $4$ is not in the $x$ row. The table cannot give $f(4)$, so $f(g(3))$ cannot be found.',
  ],
  consts: `const XS=[200,280,360,440,520,600];const YX=Y0+40,YF=Y0+90,YG=Y0+140;
function walk(u,a,b,c){const P=[[a,YG+12],[a,YG+32],[b,YG+32],[b,YX+14]];const L=[20,Math.abs(a-b),YG+18-YX];const tot=L.at(0)+L.at(1)+L.at(2);let d=u*tot,i=0,out=[];const pts=[P.at(0)];while(3>i){const l=L.at(i);const A=P.at(i),B=P.at(i+1);if(d>=l){pts.push(B);d-=l}else{pts.push([lerp(A.at(0),B.at(0),d/l),lerp(A.at(1),B.at(1),d/l)]);break}i++}const e=pts.at(-1);return <g><polyline points={pts.map(q=>q.at(0)+","+q.at(1)).join(" ")}fill="none"stroke={c}strokeWidth="2.5"strokeDasharray="6 4"/>{dot(e,c,6)}</g>}
function hl(x,y,c){return <rect x={x-28}y={y-24}width="56"height="34"rx="6"fill={c}fillOpacity="0.15"stroke={c}strokeWidth="2"/>}`,
  scene: `function scene(p){const xs=["−2","−1","0","1","2","3"],fs=["5","3","1","−1","0","2"],gs=["0","2","3","−2","1","4"];const u2=seg(p,2),u4=seg(p,4);return(<g>
{mt(70,YX,"*x*",{size:18,anchor:"start",color:T2})}{mt(70,YF,"*f*(*x*)",{size:18,anchor:"start",color:RED})}{mt(70,YG,"*g*(*x*)",{size:18,anchor:"start",color:BLUE})}
{ln([60,YX+16],[640,YX+16],AX,1)}
{[0,1,2,3,4,5].map(i=><g key={"c"+i}>{mt(XS.at(i),YX,xs.at(i),{size:18,bold:true})}{mt(XS.at(i),YF,fs.at(i),{size:18,color:RED})}{mt(XS.at(i),YG,gs.at(i),{size:18,color:BLUE})}</g>)}
{p>0&&3.001>p?<g opacity={fade(p,1)}>{hl(XS.at(3),YX,AX)}{hl(XS.at(3),YG,BLUE)}</g>:null}
{p>1&&3.001>p?walk(u2,XS.at(3),XS.at(0)-34,ORANGE):null}
{p>2&&3.001>p?<g opacity={fade(p,3)}>{hl(XS.at(0),YX,ORANGE)}{hl(XS.at(0),YF,RED)}</g>:null}
{p>0&&3.001>p?<g opacity={fade(p,1)}>{mt(70,Y0+200,"*g*(1) = −2",{size:18,anchor:"start",color:BLUE,bold:true})}</g>:null}
{p>1&&3.001>p?<g opacity={fade(p,2)}>{mt(240,Y0+200,"−2 goes back to the *x* row",{size:18,anchor:"start",color:ORANGE})}</g>:null}
{p>2&&3.001>p?<g opacity={fade(p,3)}>{mt(70,Y0+240,"*f*(−2) = 5,   so   *f*(*g*(1)) = 5",{size:19,anchor:"start",color:RED,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{hl(XS.at(5),YX,AX)}{hl(XS.at(5),YG,BLUE)}{walk(u4,XS.at(5),680,ORANGE)}{u4>0.98?mt(680,YX,"4",{size:17,bold:true,color:ORANGE}):null}
{mt(70,Y0+200,"*g*(3) = 4",{size:18,anchor:"start",color:BLUE,bold:true})}{p>3.99?mt(70,Y0+240,"no 4 in the *x* row:  *f*(*g*(3)) cannot be found",{size:19,anchor:"start",color:ORANGE,bold:true}):null}</g>:null}
</g>)}`,
};
