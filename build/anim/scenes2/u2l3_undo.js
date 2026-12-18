module.exports = {
  id: 'u2l3_undo', body: 340, circle: true,
  caps: [
    'Find arccos(cos~$3π$). Work from the inside out: first find cos~$3π$.',
    'Each $π$ is a half turn, so $3π$ is three half turns: one and a half laps. You stop at the far left point $(−1,~0)$.',
    'So cos~$3π~=~−1$: the point is $1$ to the left. Now arccos asks: which angle in the top half has cosine $−1$?',
    'Arccosine answers only from $0$ to $π$. One half turn reaches the same far left point: $π$.',
    'So arccos(cos~$3π$)~$=~π$, not $3π$. Both name the same spot; arccosine always gives the name inside its range.',
  ],
  consts: `const CX=230,CY=Y0+170,R=130;const sp=(a)=>{const n=Math.max(2,Math.ceil(a/0.05));let d="";for(let i=0;i<=n;i++){const t=a*i/n;const r=22+t*6;d+=(i?" L ":"M ")+px(t,r)+" "+py(t,r)}return d};`,
  scene: `function scene(p){const X=450;const a=3*Math.PI*seg(p,1);const b=Math.PI*seg(p,3);const dim=on(p,3)?0.3:1;return(<g>{on(p,3)?wedge(R,0,Math.PI,GREEN,0.12*fade(p,3)):null}{axes(R*1.25)}
{on(p,1)?<path d={sp(a)}fill="none"stroke={PURPLE}strokeWidth="2.5"opacity={dim}/>:null}
{on(p,2)?ln([CX,CY],[CX-R,CY],BLUE,7,fade(p,2)):null}
{on(p,2)?mt(CX-R*0.55,CY+R*0.75,"cos 3*π* = −1",{size:17,color:BLUE,op:fade(p,2)}):null}
{on(p,3)?turn(R*0.7,0,b,ORANGE):null}
{on(p,3)?mt(CX+10,CY-R*0.7-8,"*π*",{size:18,color:ORANGE,anchor:"start",op:fade(p,3)}):null}
{ray(on(p,3)?b:a,TX,3,1,R)}
{mt(X,Y0+40,"3*π* = 3 half turns",{anchor:"start",color:PURPLE,op:fade(p,1)})}
{mt(X,Y0+72,"= 1½ laps",{anchor:"start",color:PURPLE,op:fade(p,1)})}
{mt(X,Y0+115,"cos 3*π* = −1",{anchor:"start",color:BLUE,op:fade(p,2)})}
{mt(X,Y0+155,"arccos(−1) = *π*",{anchor:"start",color:ORANGE,op:fade(p,3)})}
{mt(X,Y0+210,"arccos(cos 3*π*) = *π*",{anchor:"start",size:22,bold:true,op:fade(p,4)})}</g>)}`,
};
