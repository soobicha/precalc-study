module.exports = {
  id: 'u7l10_size', iv: true, body: 300,
  consts: `const XS=[90,150,230,290];
function sizes(y,a,b,c,d,col){return <g>{mt(66,y,"(",{size:26,color:T2})}{mt(XS.at(0),y,a,{size:26,bold:true})}{mt(120,y,"×",{size:22,color:T2})}{mt(XS.at(1),y,b,{size:26,bold:true,color:col})}{mt(174,y,")",{size:26,color:T2})}{mt(206,y,"(",{size:26,color:T2})}{mt(XS.at(2),y,c,{size:26,bold:true,color:col})}{mt(260,y,"×",{size:22,color:T2})}{mt(XS.at(3),y,d,{size:26,bold:true})}{mt(314,y,")",{size:26,color:T2})}</g>}
function inArc(y,c,op){return <path d={"M 150 "+(y+10)+" Q 190 "+(y+42)+" 230 "+(y+10)} fill="none" stroke={c} strokeWidth="2.5" opacity={op}/>}
function outArc(y,op){return <path d={"M 90 "+(y-26)+" Q 190 "+(y-62)+" 290 "+(y-26)} fill="none" stroke={BLUE} strokeWidth="2.5" opacity={op}/>}
function box(x,y,r,c,op){const k=[];for(let i=0;r>i;i++){for(let j=0;c>j;j++){k.push([i,j])}}return <g opacity={op}>{k.map(q=><rect key={q.join("_")} x={x+q.at(1)*24} y={y+q.at(0)*24} width="21" height="21" rx="3" fill={PURPLE} fillOpacity="0.18" stroke={PURPLE} strokeWidth="1"/>)}</g>}`,
  caps: [
    'Write the two sizes side by side: $E$ is 2 × 3 and $F$ is 3 × 2. Rows come first in each size.',
    'The two inside numbers must match: 3 and 3. A row of $E$ has 3 entries and a column of $F$ has 3 entries, so they pair up.',
    'The two outside numbers give the size of the answer: $EF$ is 2 × 2.',
    'Two 2 × 3 matrices: the inside numbers are 3 and 2. They do not match, so the product is undefined.',
    'Swap the order: $FE$ is (3 × 2)(2 × 3). Inside 2 and 2 match; outside gives 3 × 3. The order changed the size.',
  ],
  scene: `function scene(p){const y1=Y0+70,y2=Y0+168,y3=Y0+266;return(<g>
{sizes(y1,"2","3","3","2",p>0?GREEN:TX)}{mt(360,y1,"*E F*",{size:18,anchor:"start",color:T2})}
{p>0?<g>{inArc(y1,GREEN,fade(p,1))}<g opacity={fade(p,1)}>{mt(244,y1+40,"3 = 3, match",{size:14,color:GREEN,bold:true,anchor:"start"})}</g></g>:null}
{p>1?<g>{outArc(y1,fade(p,2))}<g opacity={fade(p,2)}>{mt(440,y1,"gives  2 × 2",{size:20,anchor:"start",bold:true,color:PURPLE})}</g>{box(600,y1-34,2,2,fade(p,2))}</g>:null}
{p>2?<g opacity={fade(p,3)}>{sizes(y2,"2","3","2","3",RED)}{inArc(y2,RED,1)}{mt(244,y2+40,"3 ≠ 2, no match",{size:14,color:RED,bold:true,anchor:"start"})}{mt(440,y2,"undefined",{size:20,anchor:"start",bold:true,color:RED})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{sizes(y3,"3","2","2","3",GREEN)}{inArc(y3,GREEN,1)}{outArc(y3,1)}{mt(360,y3,"*F E*",{size:18,anchor:"start",color:T2})}{mt(440,y3,"gives  3 × 3",{size:20,anchor:"start",bold:true,color:PURPLE})}{box(600,y3-58,3,3,1)}</g>:null}
</g>)}`,
};
