const XY=require('../xy.js');
module.exports = {
  id: 'u6l2_split', iv: true, body: 290,
  consts: XY(0,"0",1,0,0,0,0)+'const TX0=60,TY0=Y0+250,K=80;const tp=(a,b)=>[TX0+K*a,TY0-K*b];',
  caps: [
    'Vector $𝐚$ has magnitude $3$. Start it pointing east and turn it $30°$ counterclockwise. How far does it then go across, and how far up?',
    'Turn $30°$ from east. The arrow, $3$ long, is the hypotenuse of a right triangle.',
    'Across first: the side *next to* the $30°$ angle. CAH: $Δx = 3 cos 30° = 3√3/2~≈~2.60$.',
    'Then up: the side *opposite* the $30°$ angle. SOH: $Δy = 3 sin 30° = 3/2$, the short leg, half the hypotenuse.',
    'Trap: the short leg sits opposite the *smallest* angle, $30°$. Putting $3/2$ across instead draws the $60°$ vector, a different one.',
    'Check with Pythagoras: $(3√3/2)² + (3/2)² = 27/4 + 9/4 = 36/4 = 9$, and $√9~=~3$.',
  ],
  scene: `function wedge(a1,r){let d="M "+TX0+" "+TY0;for(let i=0;i<=20;i++){const t=a1*i/20*Math.PI/180;d+=" L "+(TX0+r*Math.cos(t)).toFixed(1)+" "+(TY0-r*Math.sin(t)).toFixed(1)}return<path d={d+" Z"}fill={GRAY}fillOpacity="0.25"/>}
function scene(p){const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const ang=lerp(0,30,ease(p));const c=Math.cos(ang*Math.PI/180),s=Math.sin(ang*Math.PI/180);const H=tp(3*c,3*s);const ux=2.598,uy=1.5;const qx=ease(p-1),qy=ease(p-2);
return(<g>
{ln([TX0-10,TY0],[TX0+300,TY0],GRAY,1.2,1,"4 4")}{mt(TX0+306,TY0+5,"east",{size:14,color:T2,anchor:"start"})}
{wedge(ang,48)}{p>0.5?mt(TX0+66*Math.cos(15*Math.PI/180),TY0-66*Math.sin(15*Math.PI/180)+5,"30°",{size:15,bold:true}):null}
{p>3?<g opacity={f4}>{arr([TX0,TY0],tp(1.5,2.598),GRAY,2.5,0.9,"6 5")}{mt(tp(1.5,2.598).at(0)+10,tp(1.5,2.598).at(1)+6,"3/2 across gives this 60° vector",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{ln([TX0,TY0],tp(ux*qx,0),BLUE,7)}{p>1.8?mt(tp(1.3,0).at(0),TY0+24,"Δ*x* ≈ 2.60",{size:16,bold:true,color:BLUE}):null}</g>:null}
{p>2?<g opacity={f3}>{ln(tp(ux,0),tp(ux,uy*qy),RED,7)}{p>2.8?mt(tp(ux,0.75).at(0)+12,tp(ux,0.75).at(1)+5,"Δ*y* = 1.5",{size:16,bold:true,color:RED,anchor:"start"}):null}</g>:null}
{arr([TX0,TY0],H,TX,4)}
{p>0.9?mt(tp(1.3,0.75).at(0)-10,tp(1.3,0.75).at(1)-16,"3",{size:18,bold:true}):null}
{mt(420,Y0+40,"‖𝐚‖ = 3,  30° from east",{size:19,anchor:"start"})}
{p>1?<g opacity={f2}>{mt(420,Y0+86,"Δ*x* = 3 cos 30° = 3√3/2 ≈ 2.60",{size:18,color:BLUE,anchor:"start"})}{mt(420,Y0+108,"next to the angle: CAH",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(420,Y0+142,"Δ*y* = 3 sin 30° = 3/2",{size:18,color:RED,anchor:"start"})}{mt(420,Y0+164,"opposite the angle: SOH",{size:14,color:T2,anchor:"start"})}{mt(420,Y0+200,"𝐚 = (3√3/2, 3/2)",{size:20,bold:true,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(420,Y0+246,"2.60² + 1.5² = 9,  √9 = 3",{size:18,bold:true,color:GREEN,anchor:"start"})}</g>:null}
</g>)}`,
};
