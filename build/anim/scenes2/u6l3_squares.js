const XY=require('../xy.js');
module.exports = {
  id: 'u6l3_squares', iv: true, body: 300,
  consts: XY(70,"Y0+150",24,-1,9,-4,5,{skipX:[-1,1,2,3,4,5,6,7,8,9],skipY:[-4,-3,-2,-1,1,2,3,4,5]}),
  caps: [
    'Find the magnitude of $𝐚 = (5,~−3)$. Draw it with its tail at the origin: $5$ to the right and $3$ down.',
    'The across move is the blue leg: $5$ long.',
    'The down move is the red leg. The component is $−3$, but the leg is $3$ long: the minus sign only says *down*.',
    'Square each leg: $5² = 25$ and $(−3)² = 9$. A square has the same area whichever sign you start from.',
    'Add, then take the root: $‖𝐚‖ = √(25 + 9) = √34 ≈ 5.83$. That is the hypotenuse.',
    'Trap: $−3²$ without brackets is $−9$, giving $√(25 − 9) = 4$. But the hypotenuse must beat the $5$ leg, so $4$ is impossible.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const qx=ease(p),qy=ease(p-1),sq=ease(p-2);
const O=g(0,0),A=g(5,-3);
return(<g>
{grid()}
{p>2?<g opacity={f3}>{poly([g(0,0),g(5,0),g(5,5*sq),g(0,5*sq)],BLUE,0.15,BLUE)}{poly([g(5,0),g(5+3*sq,0),g(5+3*sq,-3),g(5,-3)],RED,0.15,RED)}
{p>2.7?mt(g(2.5,3).at(0),g(2.5,3).at(1)+8,"5² = 25",{size:20,bold:true,color:BLUE}):null}{p>2.7?mt(g(6.5,-1.5).at(0),g(6.5,-1.5).at(1)+7,"9",{size:20,bold:true,color:RED}):null}</g>:null}
{p>0?<g opacity={f1}>{ln(O,g(5*qx,0),BLUE,7)}{p>0.8?mt(g(2.5,0.5).at(0),g(2.5,0.5).at(1)+4,"5",{size:17,bold:true,color:BLUE}):null}</g>:null}
{p>1?<g opacity={f2}>{ln(g(5,0),g(5,-3*qy),RED,7)}{p>1.8?mt(g(5,-1.5).at(0)-10,g(5,-1.5).at(1)+6,"3",{size:17,bold:true,color:RED,anchor:"end"}):null}</g>:null}
{arr(O,A,TX,4)}{dot(A,TX,5)}
{mt(A.at(0)-6,A.at(1)+28,"(5, −3)",{size:15,bold:true})}
{p>3?<g opacity={f4}>{mt(g(2.5,-1.5).at(0)-16,g(2.5,-1.5).at(1)+26,"√34",{size:18,bold:true,anchor:"end"})}</g>:null}
{mt(400,Y0+36,"𝐚 = (5, −3)",{size:20,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(400,Y0+76,"across 5",{size:18,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(400,Y0+106,"down 3   (component −3)",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(400,Y0+146,"5² = 25,   (−3)² = 9",{size:19,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(400,Y0+188,"‖𝐚‖ = √(25 + 9) = √34 ≈ 5.83",{size:20,bold:true,anchor:"start"})}{mt(400,Y0+212,"longer than 5, shorter than 5 + 3",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}><rect x="390"y={Y0+230}width="352"height="62"rx="6"fill={RED}opacity="0.08"/>{mt(402,Y0+255,"−3² = −9 gives √(25 − 9) = 4",{size:17,bold:true,color:RED,anchor:"start"})}{mt(402,Y0+280,"shorter than the 5 leg: impossible",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
