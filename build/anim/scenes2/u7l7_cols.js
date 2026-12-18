const XY=require('../xy.js');
module.exports = {
  id: 'u7l7_cols', iv: true, body: 300,
  consts: XY(110,"Y0+200",44,-1,3,-1,3,{skipX:[-1,1,2,3],skipY:[-1,1,2,3]})+`
const MX=470,MYY=Y0+60,MC=56,MR=46;
function brk2(x,y,w,h,c){return <g>{ln([x,y],[x,y+h],c,2.5)}{ln([x,y],[x+8,y],c,2.5)}{ln([x,y+h],[x+8,y+h],c,2.5)}{ln([x+w,y],[x+w,y+h],c,2.5)}{ln([x+w,y],[x+w-8,y],c,2.5)}{ln([x+w,y+h],[x+w-8,y+h],c,2.5)}</g>}`,
  caps: [
    'A transformation sends $(1,~0)$ to $(0,~2)$ and $(0,~1)$ to $(1,~1)$. What is its matrix?',
    'The first landing point, $(0,~2)$, goes down the first column.',
    'The second, $(1,~1)$, goes down the second column. The matrix has rows $0,~1$ and $2,~1$.',
    'The slip: writing them as rows. That matrix has first column $(0,~1)$, so it sends $(1,~0)$ to the wrong place.',
  ],
  scene: `function scene(p){const O=g(0,0);const a=ease(p),b=ease(p-1);
const s1=[[lerp(g(0,2).at(0)+30,MX+MC/2,a),lerp(g(0,2).at(1)-10,MYY+30,a)],[lerp(g(0,2).at(0)+52,MX+MC/2,a),lerp(g(0,2).at(1)-10,MYY+30+MR,a)]];
const s2=[[lerp(g(1,1).at(0)+34,MX+MC*1.5,b),lerp(g(1,1).at(1)+4,MYY+30,b)],[lerp(g(1,1).at(0)+56,MX+MC*1.5,b),lerp(g(1,1).at(1)+4,MYY+30+MR,b)]];
return(<g>
{grid()}
{arr(O,g(1,0),BLUE,2.5,0.35)}{arr(O,g(0,1),RED,2.5,0.35)}
{arr(O,g(0,2),BLUE,5)}{arr(O,g(1,1),RED,5)}
{mt(g(0,2).at(0)+12,g(0,2).at(1)-10,"(",{size:17,color:BLUE,anchor:"start"})}{mt(g(0,2).at(0)+41,g(0,2).at(1)-10,",",{size:17,color:BLUE})}{mt(g(0,2).at(0)+62,g(0,2).at(1)-10,")",{size:17,color:BLUE,anchor:"start"})}
{mt(g(1,1).at(0)+16,g(1,1).at(1)+4,"(",{size:17,color:RED,anchor:"start"})}{mt(g(1,1).at(0)+45,g(1,1).at(1)+4,",",{size:17,color:RED})}{mt(g(1,1).at(0)+66,g(1,1).at(1)+4,")",{size:17,color:RED,anchor:"start"})}
{mt(g(0,2).at(0)+30,g(0,2).at(1)-10,"0",{size:19,bold:true,color:BLUE,op:0.45})}{mt(g(0,2).at(0)+52,g(0,2).at(1)-10,"2",{size:19,bold:true,color:BLUE,op:0.45})}{mt(g(1,1).at(0)+34,g(1,1).at(1)+4,"1",{size:19,bold:true,color:RED,op:0.45})}{mt(g(1,1).at(0)+56,g(1,1).at(1)+4,"1",{size:19,bold:true,color:RED,op:0.45})}
{mt(s1.at(0).at(0),s1.at(0).at(1),"0",{size:19,bold:true,color:BLUE})}{mt(s1.at(1).at(0),s1.at(1).at(1),"2",{size:19,bold:true,color:BLUE})}
{mt(s2.at(0).at(0),s2.at(0).at(1),"1",{size:19,bold:true,color:RED})}{mt(s2.at(1).at(0),s2.at(1).at(1),"1",{size:19,bold:true,color:RED})}
{brk2(MX,MYY,MC*2,MR*2,TX)}
{p>0?<g opacity={fade(p,1)}>{mt(MX+MC/2,MYY+MR*2+26,"column 1",{size:13,color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(MX+MC*1.5,MYY+MR*2+26,"column 2",{size:13,color:RED})}{mt(MX+MC*2+18,MYY+MR+8,"correct",{size:16,bold:true,color:GREEN,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>
{brk2(MX,MYY+150,MC*2,MR*2,RED)}
{mt(MX+MC/2,MYY+180,"0",{size:19,color:RED})}{mt(MX+MC*1.5,MYY+180,"2",{size:19,color:RED})}{mt(MX+MC/2,MYY+180+MR,"1",{size:19,color:RED})}{mt(MX+MC*1.5,MYY+180+MR,"1",{size:19,color:RED})}
{mt(MX+MC*2+18,MYY+150+MR+8,"rows: wrong",{size:16,bold:true,color:RED,anchor:"start"})}
{arr(O,g(0,1),PURPLE,3,0.9,"6 4")}{mt(g(0,1).at(0)-10,g(0,1).at(1)+4,"(0, 1)",{size:14,color:PURPLE,anchor:"end"})}</g>:null}
{dot(O,TX,4)}
</g>)}`,
};
