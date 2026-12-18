module.exports = {
  id: 'u1l2_spinner', body: 300,
  caps: [
    'Speed as a function of wing width is $V(A(w))$. Put the whole $A(w)~=~0.5w^2^$ in place of $A$ in $V(A)~=~√(18/A)$.',
    'Dividing by $0.5$ doubles: each of the $18$ units holds two halves, so $18~÷~0.5~=~36$. Now the root holds $36/w^2^$.',
    'The root splits over a fraction: $√36~=~6$ on top and $√(w^2^)~=~w$ below, since a width $w$ is positive. So $V(A(w))~=~6/w$.',
    'Check at $w~=~3$. Formula: $6/3~=~2$. Inside first: $A(3)~=~0.5(3^2^)~=~4.5$, then $V(4.5)~=~√(18/4.5)~=~√4~=~2$. Both give $2$ m/s.',
  ],
  consts: `const EY=Y0+60;
function rt(x,y,w,h,c){return <path d={"M"+(x-14)+" "+(y-h*0.35)+" L"+(x-9)+" "+(y-h*0.45)+" L"+(x-3)+" "+(y+8)+" L"+(x+2)+" "+(y-h)+" L"+(x+w)+" "+(y-h)}fill="none"stroke={c||TX}strokeWidth="1.8"/>}
function fr(x,y,a,b,w,c){return <g>{mt(x+w/2,y-8,a,{size:20,color:c})}{ln([x,y],[x+w,y],c||TX,1.6)}{mt(x+w/2,y+22,b,{size:20,color:c})}</g>}`,
  scene: `function scene(p){const u1=seg(p,1);return(<g>
{mt(30,EY+6,"*V*(*A*(*w*)) =",{size:20,anchor:"start",bold:true})}
{rt(190,EY+26,110,52)}{fr(195,EY,"18","0.5*w*^2^",100)}
{p>0?<g opacity={fade(p,1)}>{mt(330,EY+6,"=",{size:20})}{rt(370,EY+26,70,52)}{fr(375,EY,"36","*w*^2^",60,RED)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(470,EY+6,"=",{size:20})}{fr(500,EY,"√36","√*w*^2^",60)}{mt(590,EY+6,"=",{size:20})}{fr(620,EY,"6","*w*",40,BLUE)}</g>:null}
{p>0&&2>p?<g opacity={Math.min(fade(p,1),1-seg(p,2))}>{[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(i=><g key={"b"+i}><rect x={40+i*36}y={Y0+150}width="34"height="26"fill={AX}fillOpacity="0.12"stroke={AX}strokeWidth="1"/>{u1>0.3?<g>{ln([57+i*36,Y0+150],[57+i*36,Y0+176],ORANGE,1.5)}</g>:null}</g>)}
{mt(40,Y0+140,"18 whole units",{size:15,anchor:"start",color:T2})}{u1>0.3?mt(40,Y0+204,"each unit holds two halves:  18 ÷ 0.5 = 36 halves",{size:16,anchor:"start",color:ORANGE,bold:true}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(40,Y0+150,"formula",{size:15,anchor:"start",color:T2})}{mt(40,Y0+182,"6/3 = 2",{size:20,anchor:"start",bold:true,color:BLUE})}
{mt(330,Y0+150,"inside first",{size:15,anchor:"start",color:T2})}{mt(330,Y0+182,"*A*(3) = 0.5(3^2^) = 4.5",{size:18,anchor:"start"})}{mt(330,Y0+214,"*V*(4.5) = √(18/4.5) = √4 = 2",{size:18,anchor:"start"})}
{p>2.99?mt(40,Y0+262,"both routes:  2 m/s",{size:20,anchor:"start",bold:true,color:GREEN}):null}</g>:null}
</g>)}`,
};
