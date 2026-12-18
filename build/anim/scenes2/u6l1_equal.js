const XY=require('../xy.js');
module.exports = {
  id: 'u6l1_equal', iv: false, body: 290,
  consts: XY(118,"Y0+140",22,-4,9,-5,5,{step:2,skipX:[2,4,-2],skipY:[2,-2,4,-4]}),
  caps: [
    'Vector $𝐚$ goes $3$ squares right and $2$ squares up. Its length and its direction are all that make it $𝐚$.',
    'Slide $𝐚$ to a new place without turning or stretching it. The copy $𝐛$ still goes $3$ right and $2$ up, so $𝐛$ = $𝐚$.',
    'Slide it again, anywhere: $𝐜$ = $𝐚$ too. Where an arrow starts does not matter.',
    'Stretch it to $6$ right and $4$ up: same direction, but twice as long. That is a different vector.',
    'Turn it to $3$ right and $2$ down: same length, but a different direction. Also a different vector.',
    'Flip it to $3$ left and $2$ down: same length, opposite direction. Equal needs *both* the length and the direction to match.',
  ],
  scene: `function va(A,B,c,w,op){return arr(g(A.at(0),A.at(1)),g(B.at(0),B.at(1)),c,w,op)}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const s1=ease(p-0),s2=ease(p-1);const b0=[lerp(0,5,s1),lerp(0,1,s1)],c0=[lerp(0,5,s2),lerp(0,-4,s2)];
const ang=Math.atan2(2,3),L=Math.sqrt(13);const td=lerp(ang,-ang,ease(p-3)),tf=lerp(-ang,-Math.PI+ang,ease(p-4));const st=lerp(1,2,ease(p-2));
const row=(y,lab,txt,ok,c)=><g>{mt(400,y,lab,{size:19,bold:true,color:c,anchor:"start"})}{mt(426,y,txt,{size:15,color:T2,anchor:"start"})}{mt(740,y,ok?"equal":"not equal",{size:16,bold:true,color:ok?GREEN:RED,anchor:"end"})}</g>;
return(<g>
{grid()}
{p>2?<g opacity={f3}>{va([0,0],[3*st,2*st],TX,3)}{mt(g(6,4).at(0)+8,g(6,4).at(1)+4,"e",{size:18,bold:true,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{va([0,0],[L*Math.cos(td),L*Math.sin(td)],TX,3)}{p>3.9?mt(g(3,-2).at(0)+8,g(3,-2).at(1)+12,"d",{size:18,bold:true,anchor:"start"}):null}</g>:null}
{p>4?<g opacity={f5}>{va([0,0],[L*Math.cos(tf),L*Math.sin(tf)],TX,3)}{p>4.9?mt(g(-3,-2).at(0)-8,g(-3,-2).at(1)+12,"f",{size:18,bold:true,anchor:"end"}):null}</g>:null}
{p>0?<g opacity={f1}>{va(b0,[b0.at(0)+3,b0.at(1)+2],BLUE,4,p>0.999?1:0.6)}{p>0.9?mt(g(b0.at(0)+3,b0.at(1)+2).at(0)+6,g(b0.at(0)+3,b0.at(1)+2).at(1)-4,"b",{size:18,bold:true,color:BLUE,anchor:"start"}):null}</g>:null}
{p>1?<g opacity={f2}>{va(c0,[c0.at(0)+3,c0.at(1)+2],BLUE,4,p>1.999?1:0.6)}{p>1.9?mt(g(8,-2).at(0)+8,g(8,-2).at(1)+6,"c",{size:18,bold:true,color:BLUE,anchor:"start"}):null}</g>:null}
{va([0,0],[3,2],BLUE,5)}{mt(g(1.2,1.4).at(0)-4,g(1.2,1.4).at(1)-4,"a",{size:19,bold:true,color:BLUE,anchor:"end"})}
{p>=0?<g>{ln(g(0,0),g(3,0),BLUE,1.5,0.5,"4 4")}{ln(g(3,0),g(3,2),RED,1.5,0.5,"4 4")}</g>:null}
{mt(400,Y0+40,"a",{size:19,bold:true,color:BLUE,anchor:"start"})}{mt(426,Y0+40,"3 right, 2 up",{size:16,anchor:"start"})}
{p>0?<g opacity={f1}>{row(Y0+82,"b","same length, same direction",true,BLUE)}</g>:null}
{p>1?<g opacity={f2}>{row(Y0+116,"c","same length, same direction",true,BLUE)}</g>:null}
{p>2?<g opacity={f3}>{row(Y0+160,"e","twice as long",false,TX)}</g>:null}
{p>3?<g opacity={f4}>{row(Y0+194,"d","turned: 3 right, 2 down",false,TX)}</g>:null}
{p>4?<g opacity={f5}>{row(Y0+228,"f","flipped: 3 left, 2 down",false,TX)}{mt(400,Y0+270,"equal = same length and same direction",{size:16,bold:true,anchor:"start"})}</g>:null}
</g>)}`,
};
