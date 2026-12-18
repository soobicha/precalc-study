module.exports = {
  id: 'u9l2_recipe', body: 300,
  consts: `const KX=[330,410,490,570,650],KV=[2,3,4,5,6],TV=["20","40","80","160","320"];`,
  scene: `function scene(p){const u=seg(p,1);const a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const cur=p>0&&2>p?Math.min(4,Math.floor(u*5)):-1;return(<g>
{mt(100,Y0+40,"6",{size:17})}{mt(100,Y0+104,"Σ",{size:64})}{mt(100,Y0+132,"*k* = 2",{size:17})}{mt(138,Y0+90,"5 · 2^*k*^",{size:26,anchor:"start"})}
{mt(KX.at(0)-44,Y0+44,"*k*",{size:17,anchor:"end",color:T2})}{mt(KX.at(0)-44,Y0+76,"rule",{size:15,anchor:"end",color:T2})}{mt(KX.at(0)-44,Y0+108,"term",{size:15,anchor:"end",color:T2})}
{KV.map((k,i)=><g key={"k"+i}>{mt(KX.at(i),Y0+44,String(k),{size:18,color:BLUE,bold:true})}
{p>0?<g opacity={u*5>i?1:0}>{cur===i?<rect x={KX.at(i)-36}y={Y0+24}width="72"height="96"rx="8"fill="none"stroke={ORANGE}strokeWidth="2.5"/>:null}{mt(KX.at(i),Y0+76,"5 · 2^"+k+"^",{size:16})}{mt(KX.at(i),Y0+108,TV.at(i),{size:19,bold:true,color:GREEN})}</g>:null}</g>)}
{p>1?<g opacity={a2}>{mt(490,Y0+160,"20 + 40 + 80 + 160 + 320 = 620",{size:20,bold:true})}</g>:null}
{p>2?<g opacity={a3}>{mt(40,Y0+204,"first term: 5 · 2^2^ = 20  (not the 5 in front)",{size:17,anchor:"start",color:RED})}{mt(40,Y0+232,"ratio: 2, the number raised to *k*",{size:17,anchor:"start"})}{mt(40,Y0+260,"number of terms: 6 − 2 + 1 = 5",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}>{mt(470,Y0+218,"20(2^5^ − 1) ÷ (2 − 1)",{size:19,anchor:"start"})}{mt(470,Y0+250,"= 20 · 31 = 620",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'A sigma is a recipe: the counter $k$ starts at $2$, stops at $6$, and each value goes into the rule $5~·~2^k^$.',
    'Put $k~=~2,~3,~4,~5,~6$ into the rule one at a time: $20,~40,~80,~160,~320$.',
    'Add the terms: $20~+~40~+~80~+~160~+~320~=~620$.',
    'Three numbers come straight off the recipe: first term $5~·~2^2^~=~20$ (not the $5$ in front), ratio $2$, and $6~−~2~+~1~=~5$ terms.',
    'The lesson 1 formula agrees: $20(2^5^~−~1)/(2~−~1)~=~20~·~31~=~620$.',
  ],
};
