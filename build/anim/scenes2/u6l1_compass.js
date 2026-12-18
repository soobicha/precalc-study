module.exports = {
  id: 'u6l1_compass', iv: true, body: 330,
  consts: 'const OX=240,OY=Y0+160,R=135;const pt=(r,dg)=>[OX+r*Math.cos(dg*Math.PI/180),OY-r*Math.sin(dg*Math.PI/180)];',
  caps: [
    'Directions such as “20° south of east” name two compass points. Read them in a fixed order: face the *second* one, then turn toward the *first*.',
    '“20° south of east”: the second word is east, so face east first.',
    'Now turn $20°$ toward the first word, south. That ray points $20°$ south of east.',
    '“20° east of south” swaps the words. Now the second word is south, so face south first.',
    'Turn $20°$ toward east. This ray is $20°$ from south, so it is $90° − 20° = 70°$ from east.',
    'Same numbers, different directions: the two rays are $70° − 20° = 50°$ apart. Swapping the words changes the vector.',
  ],
  scene: `function wedge(a0,a1,r,c,op){let d="M "+OX+" "+OY;for(let i=0;i<=24;i++){const P=pt(r,lerp(a0,a1,i/24));d+=" L "+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}stroke="none"/>}
function arcp(a0,a1,r,c){let d="";for(let i=0;i<=24;i++){const P=pt(r,lerp(a0,a1,i/24));d+=(i===0?"M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1)}return<path d={d}fill="none"stroke={c}strokeWidth="2.5"/>}
function ray(dg,c,op){const E=pt(R,dg),B=pt(R-14,dg),L=pt(R-14,dg+4),Rr=pt(R-14,dg-4);return<g opacity={op}>{ln([OX,OY],B,c,4)}<polygon points={[E.at(0),E.at(1),L.at(0),L.at(1),Rr.at(0),Rr.at(1)].join(" ")}fill={c}/></g>}
function scene(p){const f1=fade(p,1),f3=fade(p,3),f5=fade(p,5);const t1=lerp(0,-20,ease(p-1)),t2=lerp(-90,-70,ease(p-3));
return(<g>
<circle cx={OX}cy={OY}r={R}fill="none"stroke="var(--cds-chart-grid)"strokeWidth="1.5"/>
{ln(pt(R,90),pt(R,-90),GRAY,1.3,1,"4 4")}{ln(pt(R,0),pt(R,180),GRAY,1.3,1,"4 4")}
{mt(pt(R+16,90).at(0),pt(R+16,90).at(1)+2,"N",{size:18,bold:true})}{mt(pt(R+24,-90).at(0),pt(R+24,-90).at(1)+2,"S",{size:18,bold:true})}{mt(pt(R+18,0).at(0),pt(R+18,0).at(1)+6,"E",{size:18,bold:true})}{mt(pt(R+18,180).at(0),pt(R+18,180).at(1)+6,"W",{size:18,bold:true})}
{p>1?<g opacity={fade(p,2)}>{wedge(0,t1,R-15,GRAY,0.25)}{p>1.6?mt(pt(100,-10).at(0),pt(100,-10).at(1)+5,"20°",{size:14,bold:true}):null}</g>:null}
{p>3?<g opacity={fade(p,4)}>{wedge(-90,t2,R-10,BLUE,0.18)}{p>3.6?mt(OX+5,OY+100,"20°",{size:14,bold:true,color:BLUE,anchor:"start"}):null}</g>:null}
{p>4?<g opacity={f5}>{arcp(-20,-70,62,ORANGE)}{mt(pt(42,-45).at(0),pt(42,-45).at(1)+5,"50°",{size:14,bold:true,color:ORANGE})}</g>:null}
{p>0?ray(t1,TX,f1):null}
{p>2?ray(t2,BLUE,f3):null}
{dot([OX,OY],TX,4)}
{p>0?<g opacity={f1}>{mt(450,Y0+46,"20° south of east",{size:21,bold:true,anchor:"start"})}{mt(450,Y0+74,"face east, turn 20° toward south",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(450,Y0+130,"20° east of south",{size:21,bold:true,color:BLUE,anchor:"start"})}{mt(450,Y0+158,"face south, turn 20° toward east",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(450,Y0+186,"which is 70° south of east",{size:16,color:BLUE,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(450,Y0+244,"different directions,",{size:18,bold:true,color:ORANGE,anchor:"start"})}{mt(450,Y0+270,"50° apart",{size:18,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
};
