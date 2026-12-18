module.exports = {
  id: 'u1l1_minus', body: 300,
  caps: [
    'Example 2 gives $h(k(x))~=~(x~−~2)^2^~−~3(x~−~2)$. Two pieces to expand. Start with the square.',
    '$(x~−~2)^2^$ means $(x~−~2)(x~−~2)$. The grid gives four pieces: $x^2^$, $−2x$, $−2x$ and $+4$. The two middle pieces make $−4x$. Do not drop them.',
    'Now $−3(x~−~2)$. The $−3$ multiplies both terms: $−3~·~x~=~−3x$ and $(−3)(−2)~=~+6$. Missing the $+6$ is the common slip.',
    'Add it all: $x^2^~−~4x~+~4~−~3x~+~6~=~x^2^~−~7x~+~10$. Check at $x~=~4$: $16~−~28~+~10~=~−2$, and $h(k(4))~=~h(2)~=~4~−~6~=~−2$.',
  ],
  consts: `const GX=70,GY=Y0+70,C1=90,C2=60,RH=44,RH2=44;
function cell(x,y,w,h,t,c,op){return <g opacity={op}><rect x={x}y={y}width={w}height={h}fill={c}fillOpacity="0.14"stroke={c}strokeWidth="1.5"/>{mt(x+w/2,y+h/2+6,t,{size:16,bold:true,color:c})}</g>}`,
  scene: `function scene(p){const X2=430;return(<g>
{mt(40,Y0+28,"(*x* − 2)^2^   −   3(*x* − 2)",{size:20,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>
{mt(GX+C1/2,GY-8,"*x*",{size:15,color:BLUE})}{mt(GX+C1+C2/2,GY-8,"−2",{size:15,color:BLUE})}{mt(GX-12,GY+RH/2+5,"*x*",{size:15,color:RED,anchor:"end"})}{mt(GX-12,GY+RH+RH2/2+5,"−2",{size:15,color:RED,anchor:"end"})}
{cell(GX,GY,C1,RH,"*x*^2^",AX,Math.min(1,seg(p,1)*4))}{cell(GX+C1,GY,C2,RH,"−2*x*",ORANGE,Math.min(1,Math.max(0,seg(p,1)*4-1)))}{cell(GX,GY+RH,C1,RH2,"−2*x*",ORANGE,Math.min(1,Math.max(0,seg(p,1)*4-2)))}{cell(GX+C1,GY+RH,C2,RH2,"+4",GREEN,Math.min(1,Math.max(0,seg(p,1)*4-3)))}
{mt(GX,GY+2*RH+34,"*x*^2^ − 4*x* + 4",{size:18,anchor:"start",bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X2,GY+20,"−3",{size:20,bold:true,color:PURPLE})}{mt(X2+70,GY+20,"*x*",{size:20,bold:true})}{mt(X2+140,GY+20,"−2",{size:20,bold:true})}
<path d={"M"+(X2+4)+" "+(GY)+" Q "+(X2+36)+" "+(GY-40)+" "+(X2+66)+" "+(GY-2)}fill="none"stroke={PURPLE}strokeWidth="2"/><path d={"M"+(X2+8)+" "+(GY+28)+" Q "+(X2+74)+" "+(GY+70)+" "+(X2+134)+" "+(GY+30)}fill="none"stroke={PURPLE}strokeWidth="2"/>
{mt(X2-20,GY+2*RH+34,"−3*x*",{size:18,anchor:"start",bold:true})}{seg(p,2)>0.5?mt(X2+40,GY+2*RH+34,"+ 6",{size:18,anchor:"start",bold:true,color:RED}):null}{seg(p,2)>0.5?mt(X2+90,GY+2*RH+34,"(−3)(−2) = +6",{size:14,anchor:"start",color:RED}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(40,Y0+260,"*x*^2^ − 4*x* + 4 − 3*x* + 6  =  *x*^2^ − 7*x* + 10",{size:19,anchor:"start",bold:true,color:BLUE})}</g>:null}
</g>)}`,
};
