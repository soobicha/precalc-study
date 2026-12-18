module.exports = {
  id: 'u9l3_square', body: 300,
  consts: `const SX=70,SY=Y0+8,PA=170,PB=110;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{p>0?<g opacity={a1}><rect x={SX}y={SY}width={PA}height={PA}fill={BLUE}fillOpacity="0.25"/><rect x={SX+PA}y={SY+PA}width={PB}height={PB}fill={GREEN}fillOpacity="0.25"/>{mt(SX+PA/2,SY+PA/2+8,"*a*^2^",{size:24,color:BLUE,bold:true})}{mt(SX+PA+PB/2,SY+PA+PB/2+8,"*b*^2^",{size:24,color:GREEN,bold:true})}</g>:null}
{p>1?<g opacity={a2}><rect x={SX+PA}y={SY}width={PB}height={PA}fill={ORANGE}fillOpacity="0.3"/><rect x={SX}y={SY+PA}width={PA}height={PB}fill={ORANGE}fillOpacity="0.3"/>{mt(SX+PA+PB/2,SY+PA/2+8,"*ab*",{size:22,color:ORANGE,bold:true})}{mt(SX+PA/2,SY+PA+PB/2+8,"*ab*",{size:22,color:ORANGE,bold:true})}</g>:null}
<rect x={SX}y={SY}width={PA+PB}height={PA+PB}fill="none"stroke={AX}strokeWidth="2.5"/>
{ln([SX+PA,SY],[SX+PA,SY+PA+PB],AX,1.5,1,"5 4")}{ln([SX,SY+PA],[SX+PA+PB,SY+PA],AX,1.5,1,"5 4")}
{mt(SX-12,SY+PA/2+6,"*a*",{size:20,anchor:"end"})}{mt(SX-12,SY+PA+PB/2+6,"*b*",{size:20,anchor:"end"})}
{mt(400,Y0+40,"side = *a* + *b*",{size:19,anchor:"start"})}{mt(400,Y0+70,"area = (*a* + *b*)^2^",{size:19,anchor:"start"})}
{p>0?<g opacity={a1}>{mt(400,Y0+110,"*a*^2^ + *b*^2^ fills only 2 pieces",{size:18,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={a2}>{mt(400,Y0+140,"+ *ab* + *ab* = 2*ab* was missing",{size:18,anchor:"start",color:ORANGE})}{mt(400,Y0+172,"(*a* + *b*)^2^ = *a*^2^ + 2*ab* + *b*^2^",{size:19,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={a3}>{mt(400,Y0+222,"(3 + 4)^2^ = 7^2^ = 49",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(400,Y0+250,"3^2^ + 4^2^ = 9 + 16 = 25",{size:18,anchor:"start",color:RED})}{mt(400,Y0+278,"missing 24 = 2 · 3 · 4",{size:18,anchor:"start",color:ORANGE})}</g>:null}
</g>)}`,
  caps: [
    'A square with side $a~+~b$ has area $(a~+~b)^2^$. Is that just $a^2^~+~b^2^$?',
    'The squares $a^2^$ and $b^2^$ fill only two corners of the big square.',
    'Two $a$-by-$b$ rectangles are left over, so $(a~+~b)^2^~=~a^2^~+~2ab~+~b^2^$. Never drop the $2ab$.',
    'Numbers agree: $(3~+~4)^2^~=~49$, but $3^2^~+~4^2^~=~25$. The missing $24$ is $2~·~3~·~4$.',
  ],
};
