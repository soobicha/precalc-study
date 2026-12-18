module.exports = {
  id: 'u10l2_mode', body: 300,
  consts: `const CX=60,CY=Y0+280,R=255;
function P(a,r){return[CX+r*Math.cos(a),CY-r*Math.sin(a)]}
function arcD(a,r){const q=P(a,r);return "M"+(CX+r)+" "+CY+" A"+r+" "+r+" 0 0 0 "+q.at(0).toFixed(2)+" "+q.at(1).toFixed(2)}
function wedgeD(a){const q=P(a,R);return "M"+CX+" "+CY+" L"+(CX+R)+" "+CY+" A"+R+" "+R+" 0 0 0 "+q.at(0).toFixed(2)+" "+q.at(1).toFixed(2)+" Z"}`,
  scene: `function scene(p){const th=2.0>p?lerp(0.5,0.1,seg(p,2)):lerp(0.1,Math.PI/1800,seg(p,3));const Q=P(th,R);const dg=th*180/Math.PI;return(<g>
<path d={"M"+(CX+R)+" "+CY+" A"+R+" "+R+" 0 0 0 "+CX+" "+(CY-R)}fill="none"stroke={AX}strokeWidth="1.5"/>{ln([CX-10,CY],[CX+R+20,CY],AX,1.4)}{ln([CX,CY+10],[CX,CY-R-10],AX,1.4)}{mt(CX+R,CY+18,"1",{size:13,color:T2})}
<path d={wedgeD(th)}fill={GRAY}fillOpacity="0.25"/>
{p>2?<g opacity={fade(p,3)}>{ln([CX,CY],P(0.1,R+15),T2,1.5,1,"5 4")}{mt(P(0.1,R+18).at(0)+4,P(0.1,R+18).at(1),"0.1 radians",{size:13,color:T2,anchor:"start"})}</g>:null}
{ln([CX,CY],P(th,R+15),AX,2.5)}<path d={arcD(th,R+7)}fill="none"stroke={ORANGE}strokeWidth="6"/>{dot(Q,AX,5)}
{p>0?<g opacity={fade(p,1)}>{ln([Q.at(0),CY],Q,RED,6,0.9)}</g>:null}
{3.001>p?<g opacity={1-fade(p,3)}>{mt(370,Y0+40,"radian mode: angle "+th.toFixed(3)+" radians",{size:17,anchor:"start"})}{mt(370,Y0+64,"which is about "+dg.toFixed(1)+"°",{size:16,anchor:"start",color:T2})}{mt(370,Y0+96,"orange arc length = *x* = "+th.toFixed(3),{size:17,anchor:"start",color:ORANGE})}</g>:null}
{p>0?(2.001>p?<g opacity={fade(p,1)}>{mt(370,Y0+124,"red height = sin *x* = "+Math.sin(th).toFixed(4),{size:17,anchor:"start",color:RED})}{mt(370,Y0+160,"*x* / sin *x* = "+(th/Math.sin(th)).toFixed(5),{size:18,anchor:"start",bold:true})}</g>:null):null}
{p>2?<g opacity={fade(p,3)}>{mt(370,Y0+40,"degree mode: you type 0.1,",{size:17,anchor:"start",color:PURPLE})}{mt(370,Y0+64,"it turns only 0.1° = 0.001745 radians",{size:17,anchor:"start",color:PURPLE})}{mt(370,Y0+88,"sin(0.1°) = 0.001745",{size:17,anchor:"start",color:RED})}{mt(370,Y0+124,"0.1 / 0.001745 = 57.2958",{size:18,anchor:"start",bold:true,color:PURPLE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(370,Y0+160,"57.2958 = 180/π, degrees in one radian",{size:16,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'In radian mode, $x~=~0.5$ is an angle of $0.5$ radians (about $28.6°$). On a radius-1 circle its orange arc is $0.5$ long.',
    'The red bar is $sin~0.5~=~0.4794$. So $x/sin~x~=~0.5/0.4794~=~1.043$: close to $1$, not equal.',
    'Shrink to $x~=~0.1$ radians (about $5.7°$). Arc and red bar are now almost the same length, so $x/sin~x~=~1.00167$. Its limit is $1$.',
    'Degree mode reads the same $0.1$ as $0.1°$, a tiny turn. Its sine is $0.001745$, so the calculator shows $57.2958$.',
    'That is $180/π$, the degrees in one radian. Limits with trig always mean radians: check the mode first.',
  ],
};
