module.exports = {
  id: 'u10l7_tiny', body: 300,
  caps: [
    'In a limit, a $0$ really means a number getting very close to $0$. Call it tiny. Watch what three fractions do as tiny shrinks.',
    'tiny/7: the top shrinks and the bottom stays $7$, so the fraction shrinks too. It heads for $0$. A $0$ on top alone is harmless.',
    '7/tiny: the bottom shrinks, so the fraction grows without bound. $7/0.001~=~7000$. Huge, so there is no limit.',
    'tiny/tiny: it depends on how fast each part shrinks. $2t/t$ stays $2$, $t^2^/t$ heads for $0$, $t/t^2^$ blows up. That is why $0/0$ settles nothing.',
  ],
  consts: `const CX=[110,330,560];function bh(k,v){return k===0?Math.min(160,v*7000):Math.min(160,40*Math.log10(1+v))}
function col(k,t){return k===0?t/7:k===1?7/t:0}
function fmt(v){return v>=100?v.toFixed(0):v>=1?v.toFixed(2):v.toFixed(5)}`,
  scene: `function scene(p){const u=p>2?seg(p,3):p>1?seg(p,2):seg(p,1);const t=0.1*Math.pow(10,-2*u);const BY=Y0+250;return(<g>
{mt(300,Y0+26,"tiny  *t* = "+t.toFixed(5),{size:18,bold:true})}
{[0,1].map(k=><g key={"c"+k}>{p>k?<g opacity={fade(p,k+1)}>{mt(CX.at(k),Y0+64,k===0?"*t* / 7":"7 / *t*",{size:19,bold:true,color:k===0?GREEN:ORANGE})}
<rect x={CX.at(k)-24}y={BY-bh(k,col(k,t))}width="48"height={bh(k,col(k,t))}fill={k===0?GREEN:ORANGE}fillOpacity="0.75"/>{ln([CX.at(k)-50,BY],[CX.at(k)+50,BY],AX,1.4)}
{mt(CX.at(k),BY+24,fmt(col(k,t)),{size:17,color:k===0?GREEN:ORANGE})}{mt(CX.at(k),BY+48,k===0?"heads for 0":"huge: no limit",{size:15,color:T2})}</g>:null}</g>)}
{p>2?<g opacity={fade(p,3)}>{mt(CX.at(2),Y0+64,"tiny / tiny",{size:19,bold:true,color:BLUE})}
{mt(CX.at(2)-80,Y0+110,"2*t* / *t* = "+fmt(2),{size:16,anchor:"start",color:BLUE})}{mt(CX.at(2)-80,Y0+150,"*t*^2^ / *t* = "+fmt(t),{size:16,anchor:"start",color:BLUE})}{mt(CX.at(2)-80,Y0+190,"*t* / *t*^2^ = "+fmt(1/t),{size:16,anchor:"start",color:BLUE})}
{mt(CX.at(2),BY+24,"could be anything",{size:16,bold:true,color:BLUE})}{mt(CX.at(2),BY+48,"look closer: rewrite",{size:15,color:T2})}</g>:null}
</g>)}`,
};
