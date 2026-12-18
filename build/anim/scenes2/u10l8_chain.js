module.exports = {
  id: 'u10l8_chain', body: 300,
  caps: [
    'An inequality is about order on the number line: $2 < 6$ says blue sits to the left of red. Watch what each move does to that order.',
    'Divide both by $2$: $2$ goes to $1$ and $6$ goes to $3$. Blue is still on the left, so $1 < 3$. A positive number keeps the order.',
    'Multiply both by $−1$: each point jumps to its mirror image across $0$. Now red is on the left: $−2 > −6$. A negative number flips the order.',
    'Take reciprocals of $2 < 4$: $1/2$ and $1/4$. The bigger bottom gives the smaller fraction, so $½ > 1/4$. Reciprocals of positives flip the order.',
  ],
  consts: `function nx(v){return 380+46*v}function rx(v){return 60+140*v}
function row(yy,k){return(<g>{ln([k===2?rx(0)-10:nx(-7),yy],[k===2?rx(4.5):nx(7),yy],AX,1.4)}{(k===2?[0,1,2,3,4]:[-6,-4,-2,0,2,4,6]).map(v=><g key={"t"+v}>{ln([k===2?rx(v):nx(v),yy-5],[k===2?rx(v):nx(v),yy+5],AX,1.2)}{mt(k===2?rx(v):nx(v),yy+20,String(v).replace("-","−"),{size:12,color:T2})}</g>)}</g>)}
function pt(x,yy,v,c,lab){return(<g>{dot([x,yy],c,7)}{mt(x,yy-14,lab,{size:15,color:c,bold:true})}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const Y1=Y0+70,Y2=Y0+170,Y3=Y0+270;
const a1=lerp(2,1,u1),b1=lerp(6,3,u1);const a2=lerp(2,-2,u2),b2=lerp(6,-6,u2);const a3=lerp(2,0.5,u3),b3=lerp(4,0.25,u3);
return(<g>{row(Y1,0)}{pt(nx(a1),Y1,a1,BLUE,a1.toFixed(2))}{pt(nx(b1),Y1,b1,RED,b1.toFixed(2))}
{mt(20,Y1-42,p>0?"divide by 2:   1 < 3,  order kept":"2 < 6",{size:16,anchor:"start",color:p>0?GREEN:TX,op:1})}
{p>1?<g opacity={fade(p,2)}>{row(Y2,1)}{pt(nx(a2),Y2,a2,BLUE,a2.toFixed(2).replace("-","−"))}{pt(nx(b2),Y2,b2,RED,b2.toFixed(2).replace("-","−"))}{mt(20,Y2-42,"times −1:   −2 > −6,  order flips",{size:16,anchor:"start",color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{row(Y3,2)}{pt(rx(a3),Y3,a3,BLUE,a3.toFixed(2))}{pt(rx(b3),Y3,b3,RED,b3.toFixed(2))}{mt(720,Y3-42,"reciprocals of 2 < 4:   ½ > 1/4,  order flips",{size:16,anchor:"end",color:ORANGE})}</g>:null}
</g>)}`,
};
