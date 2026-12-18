module.exports = {
  id: 'u8l1_neither', body: 300,
  consts: `const L1=Y0+100,L2=Y0+192;
function fr(x,y,n,d,c,b){return<g>{mt(x,y-8,n,{size:19,color:c||TX,bold:b})}{ln([x-18,y],[x+18,y],c||TX,1.6)}{mt(x,y+20,d,{size:19,color:c||TX,bold:b})}</g>}
function hook(x0,x1,y){return<g><path d={"M "+x0+" "+(y-14)+" Q "+((x0+x1)/2)+" "+(y-84)+" "+x1+" "+(y-42)}fill="none"stroke={ORANGE}strokeWidth="2"strokeDasharray="4 4"/><polygon points={[x1-5,y-47,x1+5,y-45,x1+1,y-36].join(" ")}fill={ORANGE}/></g>}
const MX=560,MY=Y0+120;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(40,L1+7,"1",{size:22})}{mt(74,L1+7,"−",{size:24,bold:true,color:ORANGE})}{mt(102,L1+12,"[",{size:44})}
{fr(140,L1,"4","52")}{mt(180,L1+7,"+",{size:22})}{fr(220,L1,"13","52")}{mt(260,L1+7,"−",{size:22})}{fr(298,L1,"1","52")}{mt(332,L1+12,"]",{size:44})}
{mt(380,L1+7,"neither = 1 − P(J or ♥)",{size:15,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{hook(78,140,L1)}{hook(78,220,L1)}{hook(78,298,L1)}</g>:null}
{p>1?<g opacity={a2}>{mt(40,L2+7,"1",{size:22})}{mt(74,L2+7,"−",{size:22,color:ORANGE})}{fr(110,L2,"4","52")}{mt(150,L2+7,"−",{size:22,bold:true,color:ORANGE})}{fr(190,L2,"13","52")}{mt(230,L2+7,"+",{size:24,bold:true,color:GREEN})}{fr(268,L2,"1","52",GREEN,true)}
{mt(150,L2-44,"+ flips to −",{size:14,color:ORANGE})}{mt(250,L2-44,"− flips to +",{size:14,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(40,Y0+262,"= (52 − 4 − 13 + 1)/52 = 36/52 = 9/13",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+296,"no flip: 52 − 4 − 13 − 1 = 34, so 34/52 (wrong)",{size:15,anchor:"start",color:RED})}</g>:null}
<rect x="440"y={Y0+180}width="300"height="114"rx="6"fill={GREEN}fillOpacity={0.12*a3}stroke={AX}strokeWidth="1.5"/>
<circle cx={MX}cy={Y0+232}r="40"fill="var(--cds-chart-reference-tint)"stroke={BLUE}strokeWidth="2"/><circle cx={MX+50}cy={Y0+232}r="44"fill="var(--cds-chart-reference-tint)"stroke={RED}strokeWidth="2"/>
{mt(MX-14,Y0+238,"3",{size:16,color:BLUE})}{mt(MX+25,Y0+238,"1",{size:16})}{mt(MX+68,Y0+238,"12",{size:16,color:RED})}
{mt(700,Y0+282,"36",{size:20,bold:true,color:GREEN,op:0.3+0.7*a3})}{mt(470,Y0+200,"52",{size:13,color:T2})}
</g>)}`,
  caps: [
    'Neither a Jack nor a heart is everything outside both circles, so it is $1~−~P$(Jack~or~heart). Write the whole rule inside the bracket.',
    'The minus in front of the bracket reaches every term inside it, not just the first one.',
    'So every sign inside flips. The $+~13/52$ becomes $−~13/52$, and the overlap, $−~1/52$, becomes $+~1/52$.',
    'Count it: $(52~−~4~−~13~+~1)/52~=~36/52~=~9/13$. That is exactly the $36$ cards outside both circles.',
    'If you forget to flip the last sign you get $34/52$, two cards short. Same rule as $1~−~(x~−~y)~=~1~−~x~+~y$.',
  ],
};
