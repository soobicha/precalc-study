const XY=require('../xy.js');
module.exports = {
  id: 'u6l4_dial', iv: true, body: 300,
  consts: XY(140,"Y0+184",22,-3,4,-5,7,{skipX:[-3,-2,-1,1,2,3,4],skipY:[-5,-4,-3,-2,-1,1,2,3,4,5,6,7]}),
  caps: [
    'Start with $𝐰 = (1,~2)$, length $√5 ≈ 2.24$. Now multiply it by different numbers $k$ and watch the arrow.',
    '$k = 3$: $3(1,~2) = (3,~6)$. Same direction, $3$ times as long: length $3√5$.',
    '$k = ½$: $½(1,~2) = (½,~1)$. Same direction, half as long.',
    '$k = 0$: $0(1,~2) = (0,~0)$, the zero vector. It has no length and no direction.',
    '$k = −1$: $(−1,~−2)$, the opposite vector $−𝐰$. Turned around, same length $√5$.',
    '$k = −2$: $(−2,~−4)$. The minus sign turns it around and the $2$ doubles it. Length $2√5$, not $−2√5$.',
  ],
  scene: `function kof(p){if(p>4){return lerp(-1,-2,ease(p-4))}if(p>3){return lerp(0,-1,ease(p-3))}if(p>2){return lerp(0.5,0,ease(p-2))}if(p>1){return lerp(3,0.5,ease(p-1))}return lerp(1,3,ease(p))}
function nf(x){const r=Math.round(x*100)/100;if(r===0.5){return "½"}return String(r).replace("-","−")}
function scene(p){const k=kof(p);const O=g(0,0);const H=g(k,2*k);const ak=Math.abs(k);
return(<g>
{grid()}
{ln(g(-2.7,-5.4),g(3.5,7),GRAY,1.2,1,"4 5")}
{ak>0.03?arr(O,H,k>0?BLUE:RED,5):null}
{arr(O,g(1,2),TX,3,0.9)}
{dot(O,TX,4)}
{mt(g(1,2).at(0)+10,g(1,2).at(1)+12,"𝐰",{size:17,bold:true,anchor:"start"})}
{0.03>ak?mt(O.at(0)+10,O.at(1)+22,"zero vector",{size:15,color:T2,anchor:"start"}):null}
{mt(360,Y0+40,"𝐰 = (1, 2),  ‖𝐰‖ = √5",{size:19,anchor:"start"})}
{mt(360,Y0+96,"*k* = "+nf(k),{size:26,bold:true,color:k>0?BLUE:k<0?RED:TX,anchor:"start"})}
{mt(360,Y0+142,"*k*𝐰 = (*k*, 2*k*) = ("+nf(k)+", "+nf(2*k)+")",{size:19,anchor:"start"})}
{mt(360,Y0+186,"length = |*k*| · √5 = "+nf(ak)+" · √5",{size:19,anchor:"start"})}
{mt(360,Y0+230,k>0.03?"same direction as 𝐰":k<-0.03?"opposite direction to 𝐰":"no direction",{size:18,bold:true,color:k>0?BLUE:k<0?RED:T2,anchor:"start"})}
{mt(360,Y0+262,"blue: k positive,  red: k negative",{size:14,color:T2,anchor:"start"})}
</g>)}`,
};
