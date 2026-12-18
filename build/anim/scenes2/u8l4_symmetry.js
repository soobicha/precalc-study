module.exports = {
  id: 'u8l4_symmetry', body: 300,
  consts: `const NM=["A","B","C","D","E","F"],PX=k=>70+60*k,WX=440;const S1=[1,1,1,1,0,0],S2=[1,0,1,1,0,1];`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const S=p>1.5?S2:S1;const on=k=>p>0.5&&S.at(k)===1;const ys=(A,k)=>A.at(k)===1?Y0+70:Y0+150;const yy=k=>1>p?lerp(Y0+150,ys(S1,k),seg(p,1)):lerp(ys(S1,k),ys(S2,k),seg(p,2));return(<g>
{NM.map((n,k)=><g key={"v"+k}><circle cx={PX(k)}cy={yy(k)}r="20"fill={on(k)?BLUE:"var(--cds-chart-reference-tint)"}fillOpacity={on(k)?0.2:1}stroke={on(k)?BLUE:AX}strokeWidth="2.5"/>{mt(PX(k),yy(k)+6,n,{size:17,bold:true})}</g>)}
{mt(30,Y0+40,"chosen to sit (4)",{size:14,anchor:"start",color:BLUE})}{mt(30,Y0+190,"left standing (2)",{size:14,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{mt(WX,Y0+44,p>1.5?"in: A, C, D, F":"in: A, B, C, D",{size:17,anchor:"start",color:BLUE})}{mt(WX,Y0+70,p>1.5?"out: B, E":"out: E, F",{size:17,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+104,"each 4 in = exactly one 2 out",{size:15,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{mt(40,Y0+236,"6 choose 4 = (6 · 5 · 4 · 3)/(4 · 3 · 2 · 1) = 360/24 = 15",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+270,"6 choose 2 = (6 · 5)/(2 · 1) = 30/2 = 15",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(WX+40,Y0+150,"same 15,",{size:16,anchor:"start",color:GREEN})}{mt(WX+40,Y0+172,"less work",{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Six people, A to F. Choose $4$ of them to sit down. How many groups of $4$ are there?',
    'Pick a group: A, B, C and D sit. That leaves E and F standing.',
    'A different group, A, C, D and F, leaves B and E standing. Every group of $4$ in matches exactly one pair of $2$ out.',
    'Counting the $4$ directly: $6~·~5~·~4~·~3$ orders, divided by $4!$, gives $360/24~=~15$.',
    'Counting the $2$ left out is shorter: $6~·~5/(2~·~1)~=~15$. So $6$~choose~$4$ equals $6$~choose~$2$.',
  ],
};
