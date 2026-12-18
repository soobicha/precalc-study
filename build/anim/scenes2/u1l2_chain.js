module.exports = {
  id: 'u1l2_chain', body: 300,
  caps: [
    'Three models in a chain: $S$ turns cloud cover into sunny hours, $T$ turns sunny hours into temperature, and $I$ turns temperature into ice creams sold.',
    'Start with $40$ percent cloud cover: $S(40)~=~12~−~0.1(40)~=~12~−~4~=~8$ sunny hours.',
    'That $8$ goes into $T$: $T(8)~=~2(8)~+~8~=~24$ °C.',
    'That $24$ goes into $I$: $I(24)~=~15(24)~−~240~=~360~−~240~=~120$ ice creams.',
    '$T(S(c))$ starts at cloud cover and ends at temperature: the temperature as a function of the cloud cover. $T(S(40))~=~24$.',
    '$I(T(s))$ starts one box later, at sunny hours: ice creams as a function of sunny hours, not of temperature. $I(T(8))~=~120$.',
  ],
  consts: `const BX=[30,210,390,570],BW=140,BY=Y0+30,BH=60;
function bx(i,a,b,c){const x=BX.at(i);return <g><rect x={x}y={BY}width={BW}height={BH}rx="8"fill={c}fillOpacity="0.1"stroke={c}strokeWidth="2"/>{mt(x+BW/2,BY+25,a,{size:15,bold:true,color:c})}{mt(x+BW/2,BY+46,b,{size:13,color:T2})}</g>}
function brk(i,j,y,lab,c,op){const a=BX.at(i)+10,b=BX.at(j)+BW-10;return <g opacity={op}>{ln([a,y-12],[a,y],c,2)}{ln([a,y],[b,y],c,2)}{ln([b,y-12],[b,y],c,2)}{mt((a+b)/2,y+22,lab,{size:15,color:c,bold:true})}</g>}`,
  scene: `function scene(p){const ar=[["*S*",0],["*T*",1],["*I*",2]];const vals=["40","8","24","120"];const sub=["cloud cover","12 − 4 = 8","16 + 8 = 24","360 − 240 = 120"];return(<g>
{bx(0,"cloud cover *c*","percent",AX)}{bx(1,"sunny hours *s*","hours",AX)}{bx(2,"temperature *t*","°C",AX)}{bx(3,"ice creams","number sold",AX)}
{ar.map(q=><g key={"a"+q.at(1)}>{ln([BX.at(q.at(1))+BW+2,BY+BH/2],[BX.at(q.at(1)+1)-8,BY+BH/2],AX,2)}<polygon points={[BX.at(q.at(1)+1)-2,BY+BH/2,BX.at(q.at(1)+1)-10,BY+BH/2-5,BX.at(q.at(1)+1)-10,BY+BH/2+5].join(" ")}fill={AX}/>{mt(BX.at(q.at(1))+BW+20,BY+BH/2-10,q.at(0),{size:16,bold:true,color:PURPLE})}</g>)}
{[0,1,2,3].map(i=><g key={"v"+i}opacity={i===0?1:fade(p,i)}>{p>i-1||i===0?<g>{mt(BX.at(i)+BW/2,BY+BH+40,vals.at(i),{size:26,bold:true,color:ORANGE})}{mt(BX.at(i)+BW/2,BY+BH+62,i===0?"start here":sub.at(i),{size:13,color:T2})}</g>:null}</g>)}
{p>0&&3.001>p&&0.999>seg(p,Math.ceil(p-0.001))?<circle cx={lerp(BX.at(Math.max(0,Math.ceil(p-0.001)-1))+BW/2,BX.at(Math.min(3,Math.ceil(p-0.001)))+BW/2,seg(p,Math.ceil(p-0.001)))}cy={BY+BH+12}r="6"fill={ORANGE}/>:null}
{p>3?brk(0,2,BY+BH+100,"*T*(*S*(*c*)):  temperature as a function of cloud cover",BLUE,fade(p,4)):null}
{p>4?brk(1,3,BY+BH+160,"*I*(*T*(*s*)):  ice creams as a function of sunny hours",RED,fade(p,5)):null}
</g>)}`,
};
