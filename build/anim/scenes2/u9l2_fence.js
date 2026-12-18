module.exports = {
  id: 'u9l2_fence', body: 300,
  consts: `const FX=70,FS=36,LY=Y0+140,P17=Array.from({length:17},(x,k)=>k),G16=Array.from({length:16},(x,k)=>k);`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{ln([FX,LY],[FX+16*FS,LY],AX,3)}
{p>0?<g opacity={a1}>{G16.map(k=><g key={"g"+k}><rect x={FX+FS*k+4}y={LY-14}width={FS-8}height="28"fill={ORANGE}fillOpacity="0.25"/>{mt(FX+FS*k+FS/2,LY-4,String(k+1),{size:12,color:ORANGE,bold:true})}</g>)}</g>:null}
{P17.map(k=><g key={"p"+k}><rect x={FX+FS*k-3}y={LY-26}width="6"height="52"fill={p>1?GREEN:AX}/>{mt(FX+FS*k,LY+46,String(k+4),{size:14})}{p>1?<g opacity={a2}>{mt(FX+FS*k,LY-36,String(k+1),{size:13,bold:true,color:GREEN})}</g>:null}</g>)}
{mt(FX,LY+70,"values 4 to 20",{size:14,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{mt(FX+8*FS,Y0+30,"20 − 4 = 16 counts the gaps",{size:18,bold:true,color:ORANGE})}</g>:null}
{p>1?<g opacity={a2}>{mt(FX+8*FS,Y0+58,"posts = gaps + 1 = 17 numbers",{size:18,bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(FX,LY+112,"from *m* to *n*: *n* − *m* + 1 whole numbers",{size:18,anchor:"start",bold:true})}{mt(FX,LY+140,"a counter from 0 to 99 gives 100 terms, not 99",{size:17,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'How many whole numbers are there from $4$ to $20$? Subtracting gives $20~−~4~=~16$. Is that right?',
    'The $16$ counts the gaps between the posts, not the posts.',
    'The numbers themselves are the posts, and there is always one more post than gaps: $16~+~1~=~17$.',
    'The rule: from $m$ to $n$ there are $n~−~m~+~1$ whole numbers. A counter from $0$ to $99$ makes $100$ terms.',
  ],
};
