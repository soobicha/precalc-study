module.exports = {
  id: 'u9l3_pascal', body: 300,
  consts: `const PCX=330,PDX=60,PDY=40,PY=Y0+30,R6=[0,1,2,3,4,5];
function cb(n,k){let v=1;for(let i=0;k>i;i++){v=v*(n-i)/(i+1)}return v}
function vis(r,p){if(1>=r){return 1}if(r===2){return fade(p,1)}if(4>=r){return fade(p,2)}return fade(p,3)}
function px(r,k){return PCX+(k-r/2)*PDX}`,
  scene: `function scene(p){const a3=fade(p,3),a4=fade(p,4);return(<g>
{R6.map(r=><g key={"r"+r}opacity={vis(r,p)}>{mt(50,PY+PDY*r+6,"row "+r,{size:14,anchor:"start",color:T2})}
{R6.filter(k=>r>=k).map(k=><g key={"k"+k}>{k>0&&r>k?ln([px(r-1,k-1),PY+PDY*(r-1)+10],[px(r,k),PY+PDY*r-14],(r===5&&k===2&&p>3-0.01)?ORANGE:GRAY,(r===5&&k===2&&p>3-0.01)?3:1.2,1,"3 4"):null}
{k>0&&r>k?ln([px(r-1,k),PY+PDY*(r-1)+10],[px(r,k),PY+PDY*r-14],(r===5&&k===2&&p>3-0.01)?ORANGE:GRAY,(r===5&&k===2&&p>3-0.01)?3:1.2,1,"3 4"):null}
{mt(px(r,k),PY+PDY*r+7,String(cb(r,k)),{size:19,bold:k===0||k===r?false:true,color:(r===5&&k===2&&p>3-0.01)?ORANGE:TX})}</g>)}</g>)}
{p>2?<g opacity={a3}>{mt(560,PY+PDY*4+6,"4 + 6 = 10",{size:19,bold:true,color:ORANGE,anchor:"start"})}{mt(560,PY+PDY*5+6,"row 5: 1, 5, 10, 10, 5, 1",{size:16,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}><rect x={px(4,0)-22}y={PY+PDY*4-16}width={PDX*4+44}height="30"rx="8"fill="none"stroke={GREEN}strokeWidth="2.5"/>{mt(40,Y0+282,"row 4 gives (*a* + *b*)^4^ = *a*^4^ + 4*a*^3^*b* + 6*a*^2^*b*^2^ + 4*ab*^3^ + *b*^4^",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Pascal’s triangle: write $1$ at the top. Every row starts and ends with $1$.',
    'Each inside number is the sum of the two numbers just above it: $1~+~1~=~2$.',
    'Keep adding neighbours: row $3$ is $1,~3,~3,~1$ and row $4$ is $1,~4,~6,~4,~1$.',
    'Row $5$: for example the $10$ comes from $4~+~6$ in the row above.',
    'Row $n$ lists the coefficients of $(a~+~b)^n^$. Rows start at row $0$, so row $4$ is the fifth row down.',
  ],
};
