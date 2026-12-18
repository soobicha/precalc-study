// Venn helper for two overlapping circles. consts string; needs Y0.
module.exports=`const VX1=200,VX2=320,VY=Y0+158,VR1=95,VR2=105;
const LA=(14400+VR1*VR1-VR2*VR2)/240,LH=Math.sqrt(VR1*VR1-LA*LA);
const LP1=[VX1+LA,VY-LH],LP2=[VX1+LA,VY+LH];
const LENS="M "+LP1.join(" ")+" A "+VR1+" "+VR1+" 0 0 1 "+LP2.join(" ")+" A "+VR2+" "+VR2+" 0 0 1 "+LP1.join(" ")+" Z";
function vbox(lbl){return<g><rect x="36"y={Y0+8}width="470"height="290"rx="6"fill="none"stroke={AX}strokeWidth="1.5"/>{mt(48,Y0+30,lbl,{size:15,anchor:"start",color:T2})}</g>}
function vcirc(c,r,col,op){return<circle cx={c}cy={VY}r={r}fill={col}fillOpacity={op}stroke={col}strokeWidth="2.5"/>}
function vlens(col,op){return<path d={LENS}fill={col}fillOpacity={op}stroke="none"/>}`;
