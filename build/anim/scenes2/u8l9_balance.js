module.exports = {
  id: 'u8l9_balance', body: 300,
  consts: `const BX0=110,DX=110,BY=Y0+196,BW=50,SC=400,PR=[0.1,0.15,0.4,0.25,0.1],PRS=["0.1","0.15","0.4","0.25","0.1"],PRD=["0 · 0.1 = 0","1 · 0.15 = 0.15","2 · 0.4 = 0.8","3 · 0.25 = 0.75","4 · 0.1 = 0.4"],XS=[0,1,2,3,4];`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);const u=seg(p,4);const fv=2+0.1*u;const fx=BX0+DX*fv;const ang=p>2?2.5*(1-u)*a3:0;return(<g>
<g transform={"rotate("+ang+" "+fx+" "+BY+")"}>
{XS.map(k=><g key={"b"+k}><rect x={BX0+DX*k-BW/2}y={BY-SC*PR.at(k)}width={BW}height={SC*PR.at(k)}fill={BLUE}fillOpacity="0.3"stroke={BLUE}strokeWidth="1.5"/>{mt(BX0+DX*k,BY-SC*PR.at(k)-8,PRS.at(k),{size:15,color:T2})}{mt(BX0+DX*k,BY-10,String(k),{size:17,bold:true})}</g>)}
{p>2?<g opacity={a3}><rect x={BX0-40}y={BY}width={4*DX+80}height="5"fill={AX}/></g>:null}
</g>
{p>2?<g opacity={a3}><polygon points={(fx-10)+" "+(BY+20)+" "+(fx+10)+" "+(BY+20)+" "+fx+" "+(BY+5)}fill={RED}/>{mt(fx,BY+42,p>3.99?"pivot at 2.1: level":p>3?"pivot sliding":"pivot at 2: tips right",{size:14,color:RED})}</g>:null}
{p>0&&3>p?<g opacity={a1*(1-fade(p,3))}>{XS.map(k=><g key={"d"+k}>{mt(BX0+DX*k,BY+46,PRD.at(k),{size:14,color:GREEN})}</g>)}</g>:null}
{p>1?<g opacity={a2}>{mt(BX0+2*DX,BY+80,"E(X) = 0 + 0.15 + 0.8 + 0.75 + 0.4 = 2.1",{size:18,bold:true})}</g>:null}
</g>)}`,
  caps: [
    'Weekly workouts $X$: each bar’s height is the probability of that many workouts. The heights add to $1$.',
    'Multiply each value by its probability, $x~·~P(X~=~x)$. Big values with big probabilities count the most.',
    'Add the products: $E(X)~=~0~+~0.15~+~0.8~+~0.75~+~0.4~=~2.1$ workouts per week.',
    'Put a pivot under the most likely value, $2$. The beam tips right: the $3$s and $4$s outweigh the $0$s and $1$s.',
    'Slide the pivot to $2.1$ and the beam balances. The expected value is the balance point, not the tallest bar.',
  ],
};
