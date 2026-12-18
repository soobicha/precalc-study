const MAT=require('../mat.js');
module.exports = {
  id: 'u7l2_sums', iv: true, body: 300,
  consts: MAT+`const MX=170,MY=Y0+50,MW=80,MH=56;const RV=[[0,2,2],[1,1,1],[1,1,0]];const RS=[4,3,2],CS=[2,4,3];`,
  caps: [
    'The route matrix. Every route leaving city~1 is counted somewhere in row~1; every route arriving at city~2, in column~2.',
    'Add along each row for routes leaving: $4$, $3$, $2$. City~1 has the most routes leaving.',
    'Add down each column for routes arriving: $2$, $4$, $3$. City~2 has the most routes arriving.',
    'The loop at city~2 sits on the diagonal, so it counts once in row~2 and once in column~2: it leaves and arrives.',
    'Mirror entries across the diagonal compare directions: $2$ routes from city~1 to city~2, only $1$ back.',
  ],
  scene: `function scene(p){const W=MW*3,Hh=MH*3;const q1=Math.min(1,Math.max(0,p)),q2=Math.min(1,Math.max(0,p-1));const fr=1-ease(p-1),fc=1-ease(p-2);
return(<g>
{[0,1,2].map(k=><g key={"rb"+k}>{band(MX+4,MY+MH*k+4,W-8,MH-8,BLUE,0.2*fr*Math.min(1,Math.max(0,(q1*3-k)*2)))}{p>0?<g opacity={Math.min(1,Math.max(0,(q1*3-k)*2))}>{mt(MX+W+46,MY+MH*k+MH/2+7,"= "+RS.at(k),{size:21,bold:true,color:BLUE,anchor:"start"})}</g>:null}</g>)}
{[0,1,2].map(k=><g key={"cb"+k}>{band(MX+MW*k+4,MY+4,MW-8,Hh-8,RED,0.2*fc*Math.min(1,Math.max(0,(q2*3-k)*2)))}{p>1?<g opacity={Math.min(1,Math.max(0,(q2*3-k)*2))}>{mt(MX+MW*k+MW/2,MY+Hh+34,String(CS.at(k)),{size:21,bold:true,color:RED})}</g>:null}</g>)}
{[1,2,3].map(k=><g key={"rl"+k}>{mt(MX-12,MY+MH*(k-1)+MH/2+6,"from "+k,{size:15,color:BLUE,anchor:"end"})}{mt(MX+MW*(k-1)+MW/2,MY-12,"to "+k,{size:15,color:RED})}</g>)}
{brk(MX,MY,W,Hh)}{cells(MX,MY,RV,MW,MH,22)}
{p>0?<g opacity={fade(p,1)}>{mt(MX+W+46,MY-12,"leaving",{size:15,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(MX-12,MY+Hh+34,"arriving",{size:15,color:RED,anchor:"end"})}</g>:null}
{p>2?<g opacity={fade(p,3)*(1-fade(p,4))}><rect x={MX+MW+6} y={MY+MH+6} width={MW-12} height={MH-12} rx="5" fill="none" stroke={GREEN} strokeWidth="3"/>{mt(MX+W+46,MY+Hh+72,"loop: in row 2 and in column 2",{size:16,bold:true,color:GREEN,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{[0,1,2].map(k=><g key={"d"+k}>{band(MX+MW*k+6,MY+MH*k+6,MW-12,MH-12,GRAY,0.25)}</g>)}<rect x={MX+MW+6} y={MY+6} width={MW-12} height={MH-12} rx="5" fill="none" stroke={ORANGE} strokeWidth="3"/><rect x={MX+6} y={MY+MH+6} width={MW-12} height={MH-12} rx="5" fill="none" stroke={ORANGE} strokeWidth="3"/>{mt(MX+W+46,MY+Hh+72,"1 to 2: two routes; 2 to 1: one",{size:16,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
};
