module.exports = {
  id: 'u10l2_sides', body: 300,
  consts: `const L1=Y0+78,L2=Y0+212;
function nl(c,yy){const r=[0,1,2,3,4,5,6,7,8,9,10].map(i=><g key={"t"+i}>{ln([80+60*i,yy-6],[80+60*i,yy+6],AX,1.4)}</g>);return(<g>{ln([60,yy],[700,yy],AX,1.6)}{r}<circle cx="380"cy={yy}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>{mt(80,yy+26,(c-0.5).toFixed(1).replace("-","−"),{size:14,color:T2})}{mt(380,yy+26,String(c).replace("-","−"),{size:15,bold:true})}{mt(680,yy+26,(c+0.5).toFixed(1).replace("-","−"),{size:14,color:T2})}</g>)}
function hops(c,sg,col,u){return [0,1,2].map(k=><g key={"h"+k}opacity={Math.min(1,Math.max(0,(u*3-k)*2))}>{dot([380+600*sg*0.1/Math.pow(10,k),c],col,k===2?5:6)}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3),u4=seg(p,4);return(<g>
{mt(60,L1-30,"approaching 2",{size:16,anchor:"start",color:T2})}{nl(2,L1)}
{p>2?<g opacity={fade(p,3)}>{mt(60,L2-30,"approaching −2",{size:16,anchor:"start",color:T2})}{nl(-2,L2)}</g>:null}
{p>0?<g opacity={fade(p,1)}>{hops(L1,-1,BLUE,u1)}{mt(370,L1-22,"2^−^ means from the left",{size:17,anchor:"end",color:BLUE})}{mt(80,L1+54,"1.9,  1.99,  1.999 …",{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{hops(L1,1,RED,u2)}{mt(390,L1-22,"2^+^ means from the right",{size:17,anchor:"start",color:RED})}{mt(680,L1+54,"2.1,  2.01,  2.001 …",{size:16,anchor:"end",color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{hops(L2,-1,BLUE,u3)}{mt(370,L2-22,"−2^−^ means from the left",{size:17,anchor:"end",color:BLUE})}{mt(80,L2+54,"−2.1,  −2.01,  −2.001 …",{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>2?(p>3.001?null:<g opacity={fade(p,3)}>{mt(680,L2+54,"not −1.9: that is right of −2",{size:16,anchor:"end",color:ORANGE})}</g>):null}
{p>3?<g opacity={fade(p,4)}>{hops(L2,1,RED,u4)}{mt(390,L2-22,"−2^+^ means from the right",{size:17,anchor:"start",color:RED})}{mt(680,L2+54,"−1.9,  −1.99,  −1.999 …",{size:16,anchor:"end",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'A limit at $2$ never uses $2$ itself (the open circle). We get close from one side or the other.',
    'From the left means smaller than $2$: $1.9,~1.99,~1.999$. The raised minus in $2^−^$ just says which side.',
    'From the right means bigger than $2$: $2.1,~2.01,~2.001$. The number approached is still plain positive $2$.',
    'Now approach $−2$ from the left. Left means more negative: $−2.1,~−2.01,~−2.001$. Not $−1.9$, which is to the right.',
    'From the right of $−2$ the numbers are less negative: $−1.9,~−1.99,~−1.999$. Same rule, signs and all.',
  ],
};
