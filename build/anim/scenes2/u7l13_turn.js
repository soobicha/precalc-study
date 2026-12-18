const XY=require('../xy.js');const MAT=require('../mat.js');
module.exports = {
  id: 'u7l13_turn', iv: true, body: 300,
  consts: XY(170,"Y0+160",56,-2,2,-2,2,{skipX:[-1,1],skipY:[-1,1]})+MAT+`
function ang(p){if(1>=p){return -Math.PI/2*ease(p)}if(2>=p){return -Math.PI/2*(1-ease(p-1))}return 0}
function R2(a,x,y){return g(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a))}`,
  caps: [
    'Start: blue arrow $(1,~0)$ and red arrow $(0,~1)$ on the unit square.',
    'Apply $C$, a quarter turn clockwise: blue lands on $(0,~−1)$ and red on $(1,~0)$. Those are the columns of~$C$.',
    'Now apply $R$, a quarter turn counterclockwise: both arrows turn back to where they started.',
    'Doing $C$ and then $R$ moved nothing, so $RC~=~I$. $R$ undoes $C$: it is the inverse of $C$, written $C⁻¹$.',
  ],
  scene: `function scene(p){const a=ang(p);const O=g(0,0);const pts=[R2(a,0,0),R2(a,1,0),R2(a,1,1),R2(a,0,1)];return(<g>
{grid()}
{p>0&&2>p?poly([g(0,0),g(1,0),g(1,1),g(0,1)],GRAY,0.08,GRAY):null}
{poly(pts,GREEN,0.18,GREEN)}
{arr(O,R2(a,1,0),BLUE,5)}{arr(O,R2(a,0,1),RED,5)}
{dot(O,TX,4)}
{p>0?<g opacity={fade(p,1)}>{mt(360,Y0+40,"*C* =",{size:20,anchor:"end"})}{brk(372,Y0+12,100,80)}{cells(372,Y0+12,[[0,1],[-1,0]],50,40,20)}{mt(422,Y0+112,"clockwise",{size:14,color:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(560,Y0+40,"*R* =",{size:20,anchor:"end"})}{brk(572,Y0+12,100,80)}{cells(572,Y0+12,[[0,-1],[1,0]],50,40,20)}{mt(622,Y0+112,"counterclockwise",{size:14,color:T2})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(460,Y0+180,"*RC* =",{size:20,anchor:"end"})}{brk(472,Y0+152,100,80,GREEN)}{cells(472,Y0+152,[[1,0],[0,1]],50,40,20)}{mt(590,Y0+198,"= *I*",{size:22,bold:true,color:GREEN,anchor:"start"})}{mt(360,Y0+268,"*R* undoes *C*, so *R* = *C*⁻¹",{size:17,bold:true,color:GREEN,anchor:"start"})}</g>:null}
</g>)}`,
};
