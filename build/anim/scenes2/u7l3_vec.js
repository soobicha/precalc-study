const XY=require('../xy.js');const MAT=require('../mat.js');
module.exports = {
  id: 'u7l3_vec', iv: true, body: 300,
  consts: XY(190,"Y0+160",40,-3,5,-2,3,{skipX:[-1]})+MAT+`const KS=[1,2,0.5,-1,0];const KL=["1","2","½","−1","0"];const EN=[["2","1"],["4","2"],["1","½"],["−2","−1"],["0","0"]];const NM=["𝐯","2𝐯","½𝐯","−𝐯","0𝐯"];`,
  caps: [
    'A one-column matrix is a vector. Here $𝐯$ has entries $2$ and $1$: the arrow to $(2,~1)$.',
    '$2𝐯$: both entries doubled, $(4,~2)$. Same direction, twice as long.',
    '$½𝐯$: both entries halved, $(1,~½)$. Same direction, half as long.',
    '$−𝐯$: both signs flip, $(−2,~−1)$. Same length, turned around.',
    '$0𝐯$: every entry becomes $0$. The arrow shrinks to a point, the zero vector.',
  ],
  scene: `function scene(p){const a=p>=4?3:Math.max(0,Math.floor(p));const u=p>=4?1:ease(p-a);const k=lerp(KS.at(a),KS.at(Math.min(4,a+1)),u);const st=Math.min(4,Math.max(0,Math.round(p)));const O=g(0,0),T=g(2*k,k);
return(<g>
{grid()}
{ln(g(-2.6,-1.3),g(4.6,2.3),GRAY,1,1,"4 5")}
{arr(O,g(2,1),GRAY,3,0.45)}
{arr(O,T,0>k?BLUE:PURPLE,4.5)}
{Math.abs(k)>0.05?mt(T.at(0)+(0>k?8:-8),T.at(1)+(0>k?24:-12),NM.at(st),{size:18,bold:true,color:0>k?BLUE:PURPLE,anchor:0>k?"start":"end"}):dot(O,PURPLE,6)}
{0.05>=Math.abs(k)?mt(O.at(0)-10,O.at(1)-14,"zero vector",{size:15,bold:true,color:PURPLE,anchor:"end"}):null}
{mt(560,Y0+40,"*k* = "+KL.at(st),{size:22,bold:true,anchor:"start"})}
{mt(540,Y0+130,KL.at(st)+" ·",{size:22,anchor:"end"})}
{brk(552,Y0+86,56,100)}{cells(552,Y0+86,[[2],[1]],56,50,22)}
{mt(642,Y0+130,"=",{size:22})}
{brk(664,Y0+86,64,100)}{cells(664,Y0+86,[[EN.at(st).at(0)],[EN.at(st).at(1)]],64,50,22)}
</g>)}`,
};
