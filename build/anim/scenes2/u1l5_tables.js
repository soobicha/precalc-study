module.exports = {
  id: 'u1l5_tables', body: 300,
  caps: [
    'Are $T$ and $U$ inverses? Send each input of $T$ through $T$, then look up the answer in the top row of $U$, and see if it comes back.',
    'Input $4$: $T(4)~=~−2$. Find $−2$ in the top row of $U$: $U(−2)~=~4$. It came back.',
    'Input $9$: $T(9)~=~6$, and $U(6)~=~9$. Back again. Two passes, but that proves nothing yet.',
    'Input $15$: $T(15)~=~1$, but $U(1)~=~22$, and $22$ is not $15$. One mismatch settles it: $T$ and $U$ are not inverses. Stop here.',
    'For comparison, the table $S$ in the guide has $S(1)~=~15$, so it passes. $U$ is $S$ with two outputs swapped, and that one swap breaks it.',
  ],
  consts: `const CW=62,X0t=40,HW=80,TY=Y0+20,UY=Y0+165,RH=34;
const TX0=[4,9,15,22,30],TV=["−2","6","1","11","0"],UX=["−2","0","1","6","11"],UV=["4","30","22","9","15"];
function arw(A,B,c){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const E=[B.at(0)-ux*12,B.at(1)-uy*12];return <g>{ln(A,E,c,2.5)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>}
function cx(i){return X0t+HW+CW*i+CW/2}
function cell(x,y,w,s,hl,c,b){return <g><rect x={x}y={y}width={w}height={RH}fill={hl?c:"none"}fillOpacity={hl?0.18:0}stroke={AX}strokeWidth="1.2"/>{mt(x+w/2,y+RH/2+6,s,{size:17,bold:b,color:hl?c:TX})}</g>}
function tbl(y,nm,tr,bt,ht,hb,c){return <g>{cell(X0t,y,HW,"*x*",false,c,true)}{cell(X0t,y+RH,HW,nm,false,c,true)}{[0,1,2,3,4].map(i=><g key={"c"+i}>{cell(X0t+HW+CW*i,y,CW,tr.at(i),ht===i,c,true)}{cell(X0t+HW+CW*i,y+RH,CW,bt.at(i),hb===i,c,false)}</g>)}</g>}`,
  scene: `function scene(p){const k=p>3?(p>4?2:2):p>2?2:p>1?1:p>0?0:-1;const ti=[0,1,2];const uc=[0,3,2];const ok=k>=0;const mis=p>2;
const tcol=ok?ti.at(k):-1;const ucol=ok?uc.at(k):-1;const c=mis?RED:GREEN;return(<g>
{mt(X0t,TY-6,"table *T*",{size:14,anchor:"start",color:T2})}{mt(X0t,UY-6,"table *U*",{size:14,anchor:"start",color:T2})}
{tbl(TY,"*T*(*x*)",TX0.map(v=>String(v)),TV,tcol,tcol,BLUE)}{tbl(UY,"*U*(*x*)",UX,UV,ucol,ucol,c)}
{ok?<g opacity={fade(p,k+1)}>{arw([cx(tcol),TY+2*RH+4],[cx(ucol),UY-4],ORANGE)}</g>:null}
{p>0?<g opacity={p>1?0.5:fade(p,1)}>{mt(500,TY+30,"4  gives  −2  gives  4",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>1?<g opacity={p>2?0.5:fade(p,2)}>{mt(500,TY+65,"9  gives  6  gives  9",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(500,TY+100,"15  gives  1  gives  22",{size:17,anchor:"start",color:RED,bold:true})}{mt(500,TY+135,"22 is not 15:  not inverses",{size:17,anchor:"start",color:RED,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(500,UY+20,"*S*:  *S*(1) = 15,  *S*(11) = 22",{size:16,anchor:"start",color:T2})}{mt(500,UY+50,"*U*:  *U*(1) = 22,  *U*(11) = 15",{size:16,anchor:"start",color:T2})}{mt(500,UY+80,"one swap breaks the pair",{size:16,anchor:"start",color:ORANGE,bold:true})}</g>:null}
</g>)}`,
};
