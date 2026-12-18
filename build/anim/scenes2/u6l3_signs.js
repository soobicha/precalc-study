const XY=require('../xy.js');
module.exports = {
  id: 'u6l3_signs', iv: true, body: 300,
  consts: XY(175,"Y0+150",25,-5,5,-5,5,{skipX:[-5,-4,-3,-2,-1,1,2,3,4,5],skipY:[-5,-4,-3,-2,-1,1,2,3,4,5]}),
  caps: [
    'Start with $(3,~4)$: across $3$, up $4$. Its length is $√(9 + 16) = √25 = 5$.',
    'Flip the across sign: $(−3,~4)$. Squaring drops the sign, $(−3)² = 9$, so the length is $√25 = 5$ again.',
    'Flip both signs: $(−3,~−4)$, the *opposite* of $(3,~4)$. The same squares $9$ and $16$, the same length $5$.',
    'Flip only the up sign: $(3,~−4)$. Still $9 + 16 = 25$, still length $5$.',
    'All four heads sit on the circle of radius $5$. The signs choose the direction; squaring erases them, so the length never changes.',
  ],
  scene: `function hd(a){return[5*Math.cos(a*Math.PI/180),5*Math.sin(a*Math.PI/180)]}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const a0=53.13,a1=126.87,a2=233.13,a3=306.87;
const ang=p>2?lerp(a2,a3,ease(p-2)):p>1?lerp(a1,a2,ease(p-1)):lerp(a0,a1,ease(p));
const h=hd(ang);const O=g(0,0),Hp=g(h.at(0),h.at(1));const R=125;const st=g(3,4);
const large=ang-a0>180?1:0;
return(<g>
{grid()}
{p>0?<path d={"M "+st.at(0)+" "+st.at(1)+" A "+R+" "+R+" 0 "+large+" 0 "+Hp.at(0).toFixed(1)+" "+Hp.at(1).toFixed(1)}fill="none"stroke={GRAY}strokeWidth="2"strokeDasharray="5 4"/>:null}
{p>3?<g opacity={f4}><circle cx={O.at(0)}cy={O.at(1)}r={R}fill="none"stroke={GREEN}strokeWidth="2.5"/></g>:null}
{p>0.98?<g opacity="0.45">{arr(O,g(3,4),GRAY,3)}</g>:null}
{p>1.98?<g opacity="0.45">{arr(O,g(-3,4),GRAY,3)}</g>:null}
{p>2.98?<g opacity="0.45">{arr(O,g(-3,-4),GRAY,3)}</g>:null}
{ln(O,g(h.at(0),0),BLUE,6)}{ln(g(h.at(0),0),Hp,RED,6)}
{arr(O,Hp,TX,4)}{dot(Hp,TX,5)}
{mt(g(3,4).at(0)+8,g(3,4).at(1)-4,"(3, 4)",{size:15,bold:true,anchor:"start"})}
{p>0.9?mt(g(-3,4).at(0)-8,g(-3,4).at(1)-4,"(−3, 4)",{size:15,bold:true,anchor:"end"}):null}
{p>1.9?mt(g(-3,-4).at(0)-8,g(-3,-4).at(1)+16,"(−3, −4)",{size:15,bold:true,anchor:"end"}):null}
{p>2.9?mt(g(3,-4).at(0)+8,g(3,-4).at(1)+16,"(3, −4)",{size:15,bold:true,anchor:"start"}):null}
{mt(380,Y0+40,"3² + 4² = 9 + 16 = 25,  length 5",{size:18,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(380,Y0+80,"(−3)² + 4² = 9 + 16 = 25,  length 5",{size:18,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(380,Y0+120,"(−3)² + (−4)² = 9 + 16 = 25,  length 5",{size:18,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(380,Y0+160,"3² + (−4)² = 9 + 16 = 25,  length 5",{size:18,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(380,Y0+206,"every head is on the circle of radius 5:",{size:16,color:GREEN,anchor:"start"})}{mt(380,Y0+236,"signs pick the direction,",{size:18,bold:true,color:GREEN,anchor:"start"})}{mt(380,Y0+262,"squares erase them",{size:18,bold:true,color:GREEN,anchor:"start"})}</g>:null}
</g>)}`,
};
