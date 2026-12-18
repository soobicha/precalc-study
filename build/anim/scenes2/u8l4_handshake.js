module.exports = {
  id: 'u8l4_handshake', body: 300,
  consts: `const NM=["A","B","C","D","E"],CX=200,CY=Y0+150,R=120,WX=430;const V=k=>[CX+R*Math.sin(2*Math.PI*k/5),CY-R*Math.cos(2*Math.PI*k/5)];
const PAIRS=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
function half(i,j,f){const A=V(i),B=V(j);return[lerp(A.at(0),B.at(0),f),lerp(A.at(1),B.at(1),f)]}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const g1=seg(p,1),g2=seg(p,2);return(<g>
{PAIRS.map((q,n)=><g key={"s"+n}>
{p>0&&q.at(0)===0?ln(V(0),half(0,q.at(1),0.5*g1),BLUE,3,1):null}
{p>1&&q.at(0)>0?ln(V(q.at(0)),half(q.at(0),q.at(1),0.5*g2),BLUE,3,1):null}
{p>1?ln(V(q.at(1)),half(q.at(1),q.at(0),0.5*g2),RED,3,1):null}
{p>2?<g opacity={a3}>{dot(half(q.at(0),q.at(1),0.5),GREEN,4)}</g>:null}
</g>)}
{NM.map((n,k)=><g key={"v"+k}><circle cx={V(k).at(0)}cy={V(k).at(1)}r="18"fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="2"/>{mt(V(k).at(0),V(k).at(1)+6,n,{size:17,bold:true})}</g>)}
{p>0?<g opacity={a1}>{mt(WX,Y0+40,"A reaches out to 4 people",{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+76,"everyone: 5 × 4 = 20 half-lines",{size:16,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+112,"each handshake = 2 halves",{size:16,anchor:"start",color:GREEN})}{mt(WX,Y0+140,"20 ÷ 2 = 10 handshakes",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+184,"AB AC AD AE BC",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+204,"BD BE CD CE DE",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+240,"5 choose 2 = 5 · 4 / 2 = 10",{size:17,anchor:"start",bold:true})}{mt(WX,Y0+268,"n people: n(n − 1)/2",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'Five people, A to E, and every pair shakes hands once. How many handshakes?',
    'Person A reaches out to each of the other $4$ people. Draw each reach as half a line.',
    'Everyone does the same: $5~×~4~=~20$ half-lines. This is the tempting answer $20$.',
    'But every handshake is made of two halves that meet in the middle, so $20$ counts each one twice: $20~÷~2~=~10$.',
    'Listing agrees: $10$ pairs. A handshake is a choice of $2$ people where order does not matter: $5~·~4/2~=~10$.',
  ],
};
