module.exports = {
  id: 'u9l3_oneterm', body: 300,
  consts: `const K6=[0,1,2,3,4,5],OX=270,ODX=80;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(380,Y0+36,"general term:  (5 choose *k*) · (3*y*^2^)^5 − *k*^ · (6*x*^3^)^*k*^",{size:20,bold:true})}
{p>0?<g opacity={a1}>{mt(OX-60,Y0+90,"*k*",{size:17,anchor:"end",color:T2})}{mt(OX-60,Y0+122,"power of *y*: 2(5 − *k*)",{size:15,anchor:"end",color:T2})}{mt(OX-60,Y0+154,"power of *x*: 3*k*",{size:15,anchor:"end",color:T2})}
{K6.map(k=><g key={"k"+k}>{mt(OX+ODX*k,Y0+90,String(k),{size:18,bold:true})}{mt(OX+ODX*k,Y0+122,String(10-2*k),{size:18,color:BLUE})}{mt(OX+ODX*k,Y0+154,String(3*k),{size:18,color:ORANGE})}</g>)}</g>:null}
{p>1?<g opacity={a2}><rect x={OX+ODX*2-30}y={Y0+68}width="60"height="98"rx="8"fill="none"stroke={GREEN}strokeWidth="3"/>{mt(OX+ODX*2,Y0+188,"*x*^6^*y*^6^ only here",{size:16,bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(40,Y0+228,"(5 choose 2) · 3^3^ · 6^2^ = 10 · 27 · 36 = 9720",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+260,"not 10: the 3^3^ and 6^2^ ride along with each pick",{size:17,anchor:"start",color:RED})}{mt(40,Y0+288,"*k* = 2 is the third term, because *k* starts at 0",{size:17,anchor:"start"})}</g>:null}
</g>)}`,
  caps: [
    'Which term of $(3y^2^~+~6x^3^)^5^$ contains $x^6^y^6^$? Write the general term first.',
    'Each term already carries powers, so the power of $y$ is $2(5~−~k)$ and the power of $x$ is $3k$.',
    'Only $k~=~2$ gives $y^6^$ and $x^6^$ together.',
    'Its coefficient: $(5$ choose $2)~·~3^3^~·~6^2^~=~10~·~27~·~36~=~9720$.',
    'Answer: $9720$, not $10$. And $k~=~2$ is the third term, since $k$ starts at $0$.',
  ],
};
