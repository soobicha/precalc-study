module.exports = {
  id: 'u9l1_deposits', body: 300,
  consts: `const CX=[130,290,450,610],CW=84,BY=Y0+262,SCL=0.04,DC=[BLUE,GREEN,ORANGE,PURPLE],VAL=["1,000.00","1,050.00","1,102.50","1,157.63"],TOT=["1,000.00","2,050.00","3,152.50","4,310.13"],KS=[1,2,3,4];function bh(k,j){return 1000*SCL*Math.pow(1.05,k-j)}function off(k,j){let s=0;for(let i=1;j>i;i++){s=s+bh(k,i)}return s}`,
  scene: `function scene(p){return(<g>
{KS.filter(k=>p>k-2).map(k=><g key={"c"+k}opacity={k===1?1:fade(p,k-1)}>
{KS.filter(j=>k+1>j).map(j=><g key={"b"+j}><rect x={CX.at(k-1)-CW/2}y={BY-off(k,j)-bh(k,j)}width={CW}height={bh(k,j)}fill={DC.at(j-1)}fillOpacity="0.3"stroke={DC.at(j-1)}strokeWidth="1.5"/>{mt(CX.at(k-1),BY-off(k,j)-bh(k,j)/2+5,VAL.at(k-j),{size:13,color:DC.at(j-1)})}</g>)}
{mt(CX.at(k-1),BY+20,"start of year "+k,{size:14,color:T2})}
{mt(CX.at(k-1),BY-off(k,k+1)-10,TOT.at(k-1),{size:15,bold:true})}
</g>)}
{[2,3,4].filter(k=>p>k-2).map(k=><g key={"m"+k}opacity={fade(p,k-1)}>{mt((CX.at(k-2)+CX.at(k-1))/2,BY-30,"× 1.05",{size:13,color:T2})}{mt((CX.at(k-2)+CX.at(k-1))/2,BY-14,"+ 1,000",{size:13,color:T2})}</g>)}
{mt(700,Y0+20,"oldest deposit at the bottom",{size:13,anchor:"end",color:T2})}
</g>)}`,
  caps: [
    'Start of year 1: one deposit of $1,000$ dollars.',
    'Start of year 2: the first deposit has grown once, $1000(1.05)~=~1050$, and a new $1,000$ goes on top.',
    'Start of year 3: every old deposit grows by another factor of $1.05$, and a new $1,000$ is added on top.',
    'Start of year 4: $1000~+~1000(1.05)~+~1000(1.05)^2^~+~1000(1.05)^3^~≈~4,310.13$. A geometric series with $r~=~1.05$.',
  ],
};
