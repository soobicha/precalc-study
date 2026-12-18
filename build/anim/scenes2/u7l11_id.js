const MAT=require('../mat.js');
module.exports = {
  id: 'u7l11_id', iv: true, body: 300,
  consts: MAT+`const IXp=40,TXp=250,RXp=500,MY=Y0+30,CW=50,CH=42;
const IV=[[1,0,0],[0,1,0],[0,0,1]],TV=[[2,-1,4],[0,3,5],[6,1,-2]];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    '$I$ has 1s on the main diagonal and 0s elsewhere. What does $I$ times $T$ give?',
    'Row 2 of $I$ is $(0,~1,~0)$. With column 3 of $T$: $0(4) + 1(5) + 0(−2) = 5$. The single 1 picks out the middle entry.',
    'Row 1 of $I$ is $(1,~0,~0)$. With column 1 of $T$: $1(2) + 0(0) + 0(6) = 2$, the top entry.',
    'Every entry is copied in the same way, so $IT = T$. $I$ acts like the number~1.',
  ],
  scene: `function scene(p){const k=Math.ceil(p-0.001);const ri=k===1?1:0,cj=k===1?2:0;const act=p>0&&2.5>p;return(<g>
{act?<g>{band(IXp+4,MY+CH*ri+4,CW*3-8,CH-8,BLUE,0.16)}{band(TXp+CW*cj+5,MY+4,CW-10,CH*3-8,RED,0.16)}{band(RXp+CW*cj+5,MY+CH*ri+4,CW-10,CH-8,PURPLE,0.16)}</g>:null}
{brk(IXp,MY,CW*3,CH*3)}{IV.map((row,i)=><g key={"i"+i}>{row.map((v,j)=><g key={"j"+j}>{mt(IXp+CW*j+CW/2,MY+CH*i+CH/2+7,String(v),{size:20,bold:i===j,color:i===j?BLUE:T2})}</g>)}</g>)}
{mt(IXp+CW*1.5,MY+CH*3+26,"*I*",{size:18})}
{brk(TXp,MY,CW*3,CH*3)}{cells(TXp,MY,TV,CW,CH,20)}{mt(TXp+CW*1.5,MY+CH*3+26,"*T*",{size:18})}
{mt(462,MY+CH*1.5+8,"=",{size:24})}
{brk(RXp,MY,CW*3,CH*3)}{mt(RXp+CW*1.5,MY+CH*3+26,"*IT*",{size:18})}
{p>0?<g opacity={fade(p,1)}>{mt(RXp+CW*2.5,MY+CH*1.5+7,"5",{size:20,bold:true,color:PURPLE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(RXp+CW*0.5,MY+CH*0.5+7,"2",{size:20,bold:true,color:PURPLE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{TV.map((row,i)=><g key={"t"+i}>{row.map((v,j)=><g key={"u"+j}>{(i===1&&j===2)||(i===0&&j===0)?null:mt(RXp+CW*j+CW/2,MY+CH*i+CH/2+7,sg(v),{size:20,bold:true,color:PURPLE})}</g>)}</g>)}</g>:null}
{p>0&&1.5>p?<g opacity={fade(p,1)}>{mt(40,Y0+236,"(0, 1, 0) · (4, 5, −2) = 0 + 5 + 0 = 5",{size:17,anchor:"start"})}{mt(40,Y0+266,"the 0s wipe out the other two entries",{size:15,anchor:"start",color:T2})}</g>:null}
{p>1.5&&2.5>p?<g opacity={fade(p,2)}>{mt(40,Y0+236,"(1, 0, 0) · (2, 0, 6) = 2 + 0 + 0 = 2",{size:17,anchor:"start"})}</g>:null}
{p>2.5?<g opacity={fade(p-0.5,3)}>{mt(40,Y0+236,"*IT* = *T*: nothing changed",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(40,Y0+266,"(and *TI* = *T* too, so *I* commutes with every square matrix of its size)",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
