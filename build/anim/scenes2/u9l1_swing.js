module.exports = {
  id: 'u9l1_swing', body: 300,
  consts: `const X0=70,PXM=12,TY=Y0+70,TH=44,SEGS=[0,1,2,3,4,5,6,7,8,9],SL=["24","12","6","3"],TOT=["24","36","42","45","≈ 48"],MIS=["24","12","6","3","about 0.0000014"],NN=["1","2","3","4","25"];function sv(i,p){if(i===0){return 1}if(3>i){return seg(p,i)}return seg(p,3)}`,
  scene: `function scene(p){const k=Math.min(4,Math.round(p));return(<g>
<rect x={X0}y={TY}width={48*PXM}height={TH}fill="none"stroke={AX}strokeWidth="1.5"strokeDasharray="6 4"/>
{mt(X0+48*PXM,TY-10,"48 m",{size:15,anchor:"end",color:T2})}{mt(X0,TY-10,"0",{size:15,anchor:"start",color:T2})}
{SEGS.map(i=><g key={"s"+i}><rect x={X0+PXM*48*(1-Math.pow(0.5,i))}y={TY}width={PXM*24*Math.pow(0.5,i)*sv(i,p)}height={TH}fill={i%2?GREEN:BLUE}fillOpacity="0.35"stroke={i%2?GREEN:BLUE}strokeWidth="1"/>{4>i?<g opacity={sv(i,p)}>{mt(X0+PXM*48*(1-Math.pow(0.5,i))+PXM*12*Math.pow(0.5,i),TY+TH/2+6,SL.at(i),{size:16,bold:true,color:i%2?GREEN:BLUE})}</g>:null}</g>)}
{mt(X0,TY+TH+40,"after "+NN.at(k)+(k===0?" swing":" swings")+": total "+TOT.at(k)+" m",{size:18,anchor:"start",bold:true})}
{mt(X0,TY+TH+70,"still missing to 48: "+MIS.at(k)+" m",{size:17,anchor:"start",color:RED})}
{p>2?<g opacity={fade(p,3)}>{mt(X0,TY+TH+112,"each swing fills half of the gap:  Sₙ = 48(1 − (½)^*n*^)",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X0,TY+TH+142,"25 swings: 48 m to the nearest metre",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Swing $1$ covers $24$ m. That is exactly half of $48$, so $24$ m is still missing.',
    'Swing $2$ covers half of swing $1$, $12$ m, which is half of what is still missing. Total $36$.',
    'Swing $3$ adds $6$: half the gap again. Total $42$, gap $6$.',
    'Every swing fills half the gap, so the total creeps toward $48$ but never gets there: $Sₙ~=~48(1~−~(½)^n^)$.',
    'After $25$ swings the gap is $48~·~(½)^25^$, about $0.0000014$ m. To the nearest metre the total is $48$ m.',
  ],
};
