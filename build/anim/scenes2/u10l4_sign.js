module.exports = {
  id: 'u10l4_sign', body: 300,
  consts: `const LY=Y0+190;function nx(v){return 100+38*v}
function harr(a,b,yy,c,w,d){const dir=b>a?1:-1;const E=nx(b)-dir*12;return(<g>{ln([nx(a),yy],[E,yy],c,w,1,d)}<polygon points={[nx(b),yy,E,yy-7,E,yy+7].join(" ")}fill={c}/></g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u3=seg(p,3);return(<g>
{mt(380,Y0+30,"as *x* approaches 3:  *f*(*x*) heads for 4,  *g*(*x*) heads for −2",{size:17})}
{mt(380,Y0+64,"find the limit of  2*f*(*x*) − 3*g*(*x*)",{size:19,bold:true})}
{ln([nx(-2),LY],[nx(16),LY],AX,1.5)}{[-2,0,2,4,6,8,10,12,14,16].map(v=><g key={"t"+v}>{ln([nx(v),LY-5],[nx(v),LY+5],AX,1.3)}{mt(nx(v),LY+22,String(v).replace("-","−"),{size:13,color:v===14&&p>3?GREEN:T2,bold:v===14&&p>3})}</g>)}
{p>0?<g opacity={fade(p,1)}>{harr(0,lerp(0.3,8,u1),LY-24,BLUE,5)}{mt(nx(4),LY-38,"2 · 4 = 8",{size:16,color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(380,Y0+100,"−3 · (−2):  a negative times a negative is positive,  so +6",{size:17,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{harr(8,lerp(8.3,14,u3),LY-24,GREEN,5)}{mt(nx(11),LY-38,"+6",{size:16,color:GREEN})}{harr(8,2,LY+48,ORANGE,2.5,"6 5")}{mt(nx(8.5),LY+53,"the slip: 8 − 6 = 2",{size:15,color:ORANGE,anchor:"start"})}{ln([nx(4.6),LY+38],[nx(5.4),LY+58],ORANGE,2.5)}{ln([nx(4.6),LY+58],[nx(5.4),LY+38],ORANGE,2.5)}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(380,Y0+290,"limit = 2(4) − 3(−2) = 8 + 6 = 14",{size:19,bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'The rules say: replace each function by its limit, then do the arithmetic. The danger is the signs.',
    'First piece: $2f(x)$ heads for $2~·~4~=~8$.',
    'Second piece: $−3g(x)$ heads for $−3~·~(−2)$. Two negatives multiply to a positive: $+6$.',
    'So you move $6$ more to the right, to $14$. Writing $8~−~6~=~2$ drops one of the minus signs.',
    'The limit is $2(4)~−~3(−2)~=~8~+~6~=~14$.',
  ],
};
