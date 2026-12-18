module.exports = {
  id: 'u8l3_chairs', body: 300,
  consts: `const CX=[110,230,350],CY=Y0+64,SY=Y0+244,WX=480;const PX=i=>50+66*i;const NM=["A","B","C","D","E"];const PICK=[2,4,0];
function chairOf(i){return PICK.indexOf(i)}
function pos(i,p){const c=chairOf(i);if(0>c){return[PX(i),SY]}const u=seg(p,c+1);return[lerp(PX(i),CX.at(c),u),lerp(SY,CY,u)]}`,
  scene: `function scene(p){const a=[fade(p,1),fade(p,2),fade(p,3)],a4=fade(p,4);const seated=Math.min(3,Math.max(0,Math.floor(p+0.001)));return(<g>
{CX.map((x,c)=><g key={"c"+c}><rect x={x-34}y={CY-28}width="68"height="56"rx="8"fill="none"stroke={AX}strokeWidth="2"strokeDasharray="5 4"/>{mt(x,CY-36,"chair "+(c+1),{size:14,color:T2})}</g>)}
<line x1="20"x2="380"y1={SY+30}y2={SY+30}stroke={AX}strokeWidth="1.5"/>{mt(24,SY+50,"standing: "+(5-seated),{size:15,anchor:"start",color:T2})}
{CX.map((x,c)=><g key={"n"+c}>{p>c?<g opacity={a.at(c)}><rect x={x-24}y={CY+42}width="48"height="38"rx="6"fill={BLUE}fillOpacity="0.15"stroke={BLUE}strokeWidth="1.5"/>{mt(x,CY+68,String(5-c),{size:22,bold:true,color:BLUE})}{mt(x,CY+100,(5-c)+" to choose",{size:13,color:BLUE})}</g>:null}</g>)}
{NM.map((n,i)=><g key={"p"+i}><circle cx={pos(i,p).at(0)}cy={pos(i,p).at(1)}r="20"fill="var(--cds-chart-reference-tint)"stroke={chairOf(i)>=0&&p>chairOf(i)?BLUE:AX}strokeWidth="2.5"/>{mt(pos(i,p).at(0),pos(i,p).at(1)+6,n,{size:17,bold:true})}</g>)}
{p>0?<g>{mt(WX,Y0+60,p>2?"5 × 4 × 3 = 60":p>1?"5 × 4":"5",{size:24,anchor:"start",color:p>2?GREEN:BLUE,bold:true})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+120,"5 × 4 × 3",{size:19,anchor:"start"})}{mt(WX+82,Y0+120,"× 2 × 1",{size:19,anchor:"start",color:T2})}{ln([WX+80,Y0+114],[WX+146,Y0+114],RED,2)}{mt(WX+82,Y0+146,"no chairs left",{size:13,anchor:"start",color:RED})}
{mt(WX,Y0+196,"= 5!/2! = 120/2 = 60",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+226,"2 = people left standing",{size:14,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'Five people, A to E, and only three chairs. Who sits in which chair matters. Fill the chairs one at a time.',
    'Chair 1: any of the $5$ people could take it. Say C sits down.',
    'Chair 2: C is seated, so $4$ people are left to choose from. Say E sits down.',
    'Chair 3: $3$ are left. Then the chairs run out: $5~×~4~×~3~=~60$ seatings.',
    'The count is $5!$ cut off after three factors: the $2~×~1$ belongs to the people still standing. So $60~=~5!/2!$.',
  ],
};
