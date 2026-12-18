module.exports = {
  id: 'u10l4_cancel', body: 300,
  consts: `const BY=Y0+232,SY=36,SX=95;const PX=[40,290,540];
function px(k,x){return PX.at(k)+20+SX*(x+3)}function py(y){return BY-SY*y}
function fv(k,x,s){if(k===0){return s===0?1+0.6*(x+2):3+0.6*(x+2)}if(k===1){return s===0?3-0.4*(x+2):1-0.4*(x+2)}return 4+0.2*(x+2)}
function seg2(k,s){const a=s===0?-3:-2,b=s===0?-2:-1;return(<g>{ln([px(k,a),py(fv(k,a,s))],[px(k,b),py(fv(k,b,s))],AX,2.5)}</g>)}
function axes(k,name){return(<g>{ln([PX.at(k)+10,BY],[PX.at(k)+220,BY],AX,1.3)}{ln([PX.at(k)+10,BY+4],[PX.at(k)+10,py(5)],AX,1.3)}{[-3,-2,-1].map(v=><g key={"x"+v}>{ln([px(k,v),BY-4],[px(k,v),BY+4],AX,1.3)}{mt(px(k,v),BY+18,String(v).replace("-","−"),{size:12,color:v===-2?TX:T2})}</g>)}{[1,2,3,4].map(v=><g key={"y"+v}>{ln([PX.at(k)+6,py(v)],[PX.at(k)+14,py(v)],AX,1.3)}{mt(PX.at(k)+2,py(v)+4,String(v),{size:12,color:T2,anchor:"end"})}</g>)}{mt(PX.at(k)+115,BY+44,name,{size:17,bold:true})}</g>)}
function hole(k,y){return(<circle cx={px(k,-2)}cy={py(y)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const xl=-2-0.9*Math.pow(10,-2.5*u1),xr=-2+0.9*Math.pow(10,-2.5*u2);return(<g>
{axes(0,"*f*")}{seg2(0,0)}{seg2(0,1)}{hole(0,1)}{dot([px(0,-2),py(3)],AX,5.5)}
{axes(1,"*g*")}{seg2(1,0)}{seg2(1,1)}{hole(1,3)}{dot([px(1,-2),py(1)],AX,5.5)}
{axes(2,"*f* + *g*")}
{p>0?<g opacity={fade(p,1)}>{dot([px(0,xl),py(fv(0,xl,0))],BLUE,6)}{dot([px(1,xl),py(fv(1,xl,0))],BLUE,6)}{dot([px(2,xl),py(fv(2,xl,0))],BLUE,6)}{3.001>p?<g opacity={1-fade(p,4)}>{mt(40,Y0+14,"left: *f* near "+fv(0,xl,0).toFixed(3)+",  *g* near "+fv(1,xl,0).toFixed(3)+",  sum "+fv(2,xl,0).toFixed(3),{size:15,anchor:"start",color:BLUE})}</g>:null}</g>:null}
{p>1?<g opacity={fade(p,2)}><circle cx={px(0,xr)}cy={py(fv(0,xr,1))}r="8"fill="none"stroke={RED}strokeWidth="3"/><circle cx={px(1,xr)}cy={py(fv(1,xr,1))}r="8"fill="none"stroke={RED}strokeWidth="3"/><circle cx={px(2,xr)}cy={py(fv(2,xr,1))}r="8"fill="none"stroke={RED}strokeWidth="3"/>{3.001>p?<g opacity={1-fade(p,4)}>{mt(40,Y0+36,"right: *f* near "+fv(0,xr,1).toFixed(3)+",  *g* near "+fv(1,xr,1).toFixed(3)+",  sum "+fv(2,xr,1).toFixed(3),{size:15,anchor:"start",color:RED})}</g>:null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln([px(2,-3),py(fv(2,-3,0))],[px(2,-1),py(fv(2,-1,0))],GREEN,3)}{mt(px(2,-2),py(4.75),"both sides: 4",{size:15,color:GREEN,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(40,Y0+14,"product *f* · *g*:  left 1 · 3 = 3,  right 3 · 1 = 3,  so limit 3",{size:15,anchor:"start",color:GREEN})}{mt(40,Y0+36,"difference *f* − *g*:  left 1 − 3 = −2,  right 3 − 1 = 2,  so no limit",{size:15,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Both $f$ and $g$ jump at $x~=~−2$, so neither has a limit there. Does $f~+~g$ have one?',
    'From the left: $f$ heads for $1$ and $g$ heads for $3$, so the sum heads for $1~+~3~=~4$.',
    'From the right: $f$ heads for $3$ and $g$ heads for $1$, so the sum heads for $3~+~1~=~4$.',
    'Both sides give $4$, so $f~+~g$ has limit $4$. The jumps cancel: $f$ jumps up by $2$ while $g$ jumps down by $2$.',
    'Do the same check for other combinations. The product agrees on both sides; the difference does not.',
  ],
};
