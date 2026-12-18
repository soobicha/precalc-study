module.exports = {
  id: 'u10l3_neg', body: 300,
  consts: `const IY=Y0+78;function ix(v){return 380+(v+2)*1500}const OY=Y0+215;function ox(v){return 440+(v+4.05)*1500}
function op3(u,k){return Math.min(1,Math.max(0,(u*3-k)*2))}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);return(<g>
{mt(30,Y0+22,"−2^−^",{size:22,anchor:"start"})}{mt(110,Y0+16,"first minus: part of the number −2",{size:14,anchor:"start",color:T2})}{mt(110,Y0+34,"raised minus: from the left (smaller, so more negative)",{size:14,anchor:"start",color:T2})}
{ln([170,IY],[590,IY],AX,1.5)}{[-2.1,-2,-1.9].map(v=><g key={"i"+v}>{ln([ix(v),IY-5],[ix(v),IY+5],AX,1.4)}{mt(ix(v),IY+20,String(v).replace("-","−"),{size:13,color:v===-2?TX:T2,bold:v===-2})}</g>)}{mt(600,IY+5,"inputs",{size:14,anchor:"start",color:T2})}
{p>0?<g opacity={fade(p,1)}>{[-2.1,-2.01,-2.001].map((v,k)=><g key={"l"+k}opacity={op3(u1,k)}>{dot([ix(v),IY],BLUE,6)}</g>)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{[[-10,40],[-100,80],[-1000,120]].map((b,k)=><g key={"b"+k}opacity={op3(u2,k)}><rect x={60+80*k}y={Y0+130}width="34"height={b.at(1)}fill={BLUE}fillOpacity="0.8"/>{mt(77+80*k,Y0+148+b.at(1),String(b.at(0)).replace("-","−"),{size:15,color:BLUE})}</g>)}{mt(30,Y0+120,"outputs, each one ten times more negative",{size:14,anchor:"start",color:BLUE})}{mt(300,Y0+200,"(bars grow one",{size:13,anchor:"start",color:T2})}{mt(300,Y0+216,"power of ten each)",{size:13,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{[-1.9,-1.99,-1.999].map((v,k)=><g key={"r"+k}opacity={op3(u3,k)}><circle cx={ix(v)}cy={IY}r="7"fill="none"stroke={RED}strokeWidth="2.5"/></g>)}{ln([430,OY],[740,OY],AX,1.5)}{[-4,-3.9].map(v=><g key={"o"+v}>{ln([ox(v),OY-5],[ox(v),OY+5],AX,1.4)}{mt(ox(v),OY+20,String(v).replace("-","−"),{size:13,color:v===-4?TX:T2,bold:v===-4})}</g>)}{[-3.9,-3.99,-3.999].map((v,k)=><g key={"q"+k}opacity={op3(u3,k)}>{dot([ox(v),OY],RED,6)}</g>)}{mt(430,OY-46,"outputs from the right:",{size:15,anchor:"start",color:RED})}{mt(430,OY-26,"−3.9, −3.99, −3.999",{size:15,anchor:"start",color:RED})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(30,Y0+292,"left: unbounded, so no left-hand limit",{size:16,anchor:"start",bold:true,color:BLUE})}{mt(430,Y0+292,"right-hand limit ≈ −4",{size:16,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'A table for $h$ near $−2$. In $−2^−^$, read as “$−2$ from the left”, the two minus signs do different jobs.',
    'Left of $−2$ means more negative: $−2.1,~−2.01,~−2.001$ (blue). Not $−1.9$.',
    'The outputs go $−10,~−100,~−1000$: ten times more negative each step, never settling. That side is unbounded.',
    'From the right, $−1.9,~−1.99,~−1.999$ give $−3.9,~−3.99,~−3.999$, closing in on $−4$.',
    'At $−2$ there is no left-hand limit, and the right-hand limit is about $−4$.',
  ],
};
