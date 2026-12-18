module.exports = {
  id: 'u8l4_collapse', body: 300,
  consts: `const PR=[["ABC", 0, 0], ["ABD", 1, 0], ["ACB", 0, 1], ["ACD", 2, 0], ["ADB", 1, 1], ["ADC", 2, 1], ["BAC", 0, 2], ["BAD", 1, 2], ["BCA", 0, 3], ["BCD", 3, 0], ["BDA", 1, 3], ["BDC", 3, 1], ["CAB", 0, 4], ["CAD", 2, 2], ["CBA", 0, 5], ["CBD", 3, 2], ["CDA", 2, 3], ["CDB", 3, 3], ["DAB", 1, 4], ["DAC", 2, 4], ["DBA", 1, 5], ["DBC", 3, 4], ["DCA", 2, 5], ["DCB", 3, 5]];const TC=[BLUE,RED,GREEN,PURPLE];const TN=["{A, B, C}","{A, B, D}","{A, C, D}","{B, C, D}"];const WX=520;
function p0(n){return[50+72*(n%6),Y0+50+40*Math.floor(n/6)]}
function p1(tj,tk){return[70+120*tj,Y0+50+28*tk]}`,
  scene: `function scene(p){const a1=fade(p,1),u=seg(p,2),c3=fade(p,3),a4=fade(p,4);return(<g>
{PR.map((r,n)=><g key={"q"+n}>{mt(lerp(p0(n).at(0),p1(r.at(1),r.at(2)).at(0),u),lerp(p0(n).at(1),p1(r.at(1),r.at(2)).at(1),u),r.at(0),{size:17,bold:p>0,color:p>0?TC.at(r.at(1)):TX,op:1-0.8*c3})}</g>)}
{p>2?<g opacity={c3}>{TN.map((t,j)=><g key={"t"+j}><rect x={70+120*j-52}y={Y0+214}width="104"height="40"rx="8"fill={TC.at(j)}fillOpacity="0.15"stroke={TC.at(j)}strokeWidth="2"/>{mt(70+120*j,Y0+240,t,{size:16,bold:true,color:TC.at(j)})}{mt(70+120*j,Y0+274,"6 orders, 1 team",{size:12,color:T2})}</g>)}</g>:null}
{mt(WX,Y0+40,"ordered lists:",{size:16,anchor:"start",color:T2})}{mt(WX,Y0+66,"4 · 3 · 2 = 24",{size:19,anchor:"start"})}
{p>1?<g opacity={fade(p,2)}>{mt(WX,Y0+110,"each team appears",{size:16,anchor:"start"})}{mt(WX,Y0+134,"3! = 6 times",{size:19,anchor:"start",bold:true})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+184,"teams = 24 ÷ 3!",{size:19,anchor:"start"})}{mt(WX,Y0+212,"= 24 ÷ 6 = 4",{size:21,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+246,"4 choose 3 = P(4, 3)/3!",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'Choose a team of $3$ from A, B, C and D. Filling three ordered slots gives $4~·~3~·~2~=~24$ lists.',
    'Colour each list by which three people it uses. ABC, BCA and CBA all use the same people.',
    'Sort the lists by colour. Every team shows up exactly $3!~=~6$ times, once for each order of its members.',
    'A team does not care about order, so each column of $6$ lists is really one team.',
    'So the number of teams is $24~÷~3!~=~24~÷~6~=~4$. Count in order, then divide by the ways to order each group.',
  ],
};
