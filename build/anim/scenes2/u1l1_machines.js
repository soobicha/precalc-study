module.exports = {
  id: 'u1l1_machines', body: 300,
  caps: [
    '$g(x)~=~x^2^~+~4x~−~2$ and $h(y)~=~2(y~+~1)^2^~−~7$. To find $h(g(−5))$, work from the inside out: $g$ acts first.',
    'Feed $−5$ into $g$: $(−5)^2^~+~4(−5)~−~2~=~25~−~20~−~2~=~3$. Keep $−5$ in parentheses when you square it.',
    'The output $3$ becomes the input of $h$: $h(3)~=~2(3~+~1)^2^~−~7~=~32~−~7~=~25$. So $(h~∘~g)(−5)~=~25$.',
    'Swap the order: $h$ first gives $h(−5)~=~2(−4)^2^~−~7~=~25$, then $g(25)~=~625~+~100~−~2~=~723$. Order matters.',
  ],
  consts: `const R1=Y0+70,R2=Y0+205;
function box(x,y,lab,c){return <g><rect x={x}y={y-30}width="120"height="60"rx="10"fill={c}fillOpacity="0.12"stroke={c}strokeWidth="2"/>{mt(x+60,y+8,lab,{size:24,bold:true,color:c})}</g>}
function tok(x,y,s,c){return <g><circle cx={x}cy={y}r="22"fill={c}/>{mt(x,y+5,s,{size:15,bold:true,color:"white"})}</g>}
function mv(u,a,b){return a+(b-a)*Math.min(1,Math.max(0,u))}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);return(<g>
{ln([40,R1],[180,R1],AX,1.2)}{ln([300,R1],[400,R1],AX,1.2)}{ln([520,R1],[700,R1],AX,1.2)}{box(180,R1,"*g*",BLUE)}{box(400,R1,"*h*",RED)}{mt(20,R1-42,"*h*(*g*(−5)):  *g* first, then *h*",{size:15,anchor:"start",color:T2})}
{p>0&&0.5>u1?tok(mv(u1*2,60,240),R1,"−5",AX):null}
{p>0&&u1>=0.5&&(p>=2?false:true)&&0.5>u2?tok(mv(u1*2-1,240,350)+mv(u2*2,0,110),R1,"3",BLUE):null}
{p>1&&u2>=0.5?tok(mv(u2*2-1,460,640),R1,"25",RED):null}
{0.001>p?tok(60,R1,"−5",AX):null}
{p>0?<g opacity={fade(p,1)}>{mt(240,R1+52,"*g*(−5) = 3",{size:15,color:BLUE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(460,R1+52,"*h*(3) = 25",{size:15,color:RED,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln([40,R2],[180,R2],AX,1.2)}{ln([300,R2],[400,R2],AX,1.2)}{ln([520,R2],[700,R2],AX,1.2)}{box(180,R2,"*h*",RED)}{box(400,R2,"*g*",BLUE)}{mt(20,R2-42,"*g*(*h*(−5)):  *h* first, then *g*",{size:15,anchor:"start",color:T2})}
{2.999>p?tok(u3>0.66?mv(u3*3-2,460,640):u3>0.33?mv(u3*3-1,240,460):mv(u3*3,60,240),R2,u3>0.66?"723":u3>0.33?"25":"−5",u3>0.66?BLUE:u3>0.33?RED:AX):tok(640,R2,"723",BLUE)}
{u3>0.4?mt(240,R2+52,"*h*(−5) = 25",{size:15,color:RED,bold:true}):null}{u3>0.75?mt(460,R2+52,"*g*(25) = 723",{size:15,color:BLUE,bold:true}):null}</g>:null}
</g>)}`,
};
