module.exports = {
  id: 'u1l2_match', body: 300,
  caps: [
    'Library models: $P(t)$ gives people $t$ hours after opening, $W(n)$ gives the wait in minutes with $n$ people, $S(w)$ gives satisfaction after a $w$-minute wait.',
    '$W(P(t))$: $P$ puts out a number of people, and $W$ takes a number of people. They match, so it makes sense.',
    '$S(W(n))$: $W$ puts out a wait time, and $S$ takes a wait time. They match.',
    '$S(P(t))$: $P$ puts out people, but $S$ takes a wait time. No match, so it means nothing.',
    '$P(W(n))$: $W$ puts out minutes of waiting, $P$ takes hours after opening. Both are times, but different quantities, so no match.',
  ],
  consts: `const RY=[Y0+60,Y0+120,Y0+180,Y0+240];
function pill(x,y,t,c){return <g><rect x={x}y={y-20}width="170"height="30"rx="15"fill={c}fillOpacity="0.15"stroke={c}strokeWidth="2"/>{mt(x+85,y,t,{size:15,color:c,bold:true})}</g>}
function row(i,e,a,b,ok,op){const y=RY.at(i);return <g opacity={op}>{mt(30,y,e,{size:18,anchor:"start",bold:true})}{pill(170,y,a,BLUE)}{mt(375,y+1,ok?"=":"≠",{size:24,bold:true,color:ok?GREEN:RED})}{pill(400,y,b,ok?BLUE:PURPLE)}{mt(600,y,ok?"makes sense":"no meaning",{size:16,anchor:"start",bold:true,color:ok?GREEN:RED})}</g>}`,
  scene: `function scene(p){return(<g>
{mt(255,Y0+22,"inside puts out",{size:14,color:T2})}{mt(485,Y0+22,"outside takes in",{size:14,color:T2})}
{1>p?<g opacity={1-fade(p,1)}>{mt(60,RY.at(0),"*P*:  put in hours after opening, get out a number of people",{size:17,anchor:"start"})}{mt(60,RY.at(1),"*W*:  put in a number of people, get out a wait in minutes",{size:17,anchor:"start"})}{mt(60,RY.at(2),"*S*:  put in a wait in minutes, get out a satisfaction score",{size:17,anchor:"start"})}</g>:null}
{p>0?row(0,"*W*(*P*(*t*))","people","people",true,fade(p,1)):null}
{p>1?row(1,"*S*(*W*(*n*))","wait (min)","wait (min)",true,fade(p,2)):null}
{p>2?row(2,"*S*(*P*(*t*))","people","wait (min)",false,fade(p,3)):null}
{p>3?row(3,"*P*(*W*(*n*))","wait (min)","hours open",false,fade(p,4)):null}
</g>)}`,
};
