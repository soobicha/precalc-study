module.exports = {
  id: 'u8l6_valid', body: 300,
  consts: `const X0=70,S=380,RY=[Y0+44,Y0+108,Y0+172,Y0+236],PC=[BLUE,GREEN,PURPLE],VX=530;
const ROWS=[[0.2,0.5,0.1],[0.2,0.5,0.3],[0.3,0.4,0.4],[0.5,0.6]];
function strip(r,y,u){let s=0;return ROWS.at(r).map((v,j)=>{const a=s;s=s+v;return<g key={"p"+r+"_"+j}><rect x={X0+S*a}y={y-16}width={S*v*u}height="32"fill={PC.at(j)}fillOpacity="0.22"stroke={PC.at(j)}strokeWidth="2"/>{u>0.9?mt(X0+S*(a+v/2),y+6,String(v),{size:16,bold:true,color:PC.at(j)}):null}</g>})}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{ln([X0,Y0+20],[X0,Y0+270],AX,1.5,1)}{ln([X0+S,Y0+20],[X0+S,Y0+270],GREEN,2,1,"6 5")}
{mt(X0,Y0+14,"0",{size:15,color:T2})}{mt(X0+S,Y0+14,"1",{size:15,bold:true,color:GREEN})}
{strip(0,RY.at(0),1)}
{p>0?<g opacity={a1}><rect x={X0+S*0.8}y={RY.at(0)-16}width={S*0.2}height="32"fill="none"stroke={RED}strokeWidth="2"strokeDasharray="5 4"/>{mt(X0+S*0.9,RY.at(0)+6,"gap 0.2",{size:15,color:RED})}{mt(VX,RY.at(0)-2,"total 0.8",{size:16,anchor:"start"})}{mt(VX,RY.at(0)+20,"not valid",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
{p>1?<g opacity={a2}>{strip(1,RY.at(1),seg(p,2))}{mt(VX,RY.at(1)-2,"total 1",{size:16,anchor:"start"})}{mt(VX,RY.at(1)+20,"valid",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{strip(2,RY.at(2),seg(p,3))}{mt(VX,RY.at(2)-2,"total 1.1",{size:16,anchor:"start"})}{mt(VX,RY.at(2)+20,"not valid",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
{p>3?<g opacity={a4}>{strip(3,RY.at(3),seg(p,4))}<rect x={X0+S*(1.1-0.1*seg(p,4))}y={RY.at(3)+18}width={S*0.1*seg(p,4)}height="10"fill={RED}fillOpacity="0.5"stroke={RED}strokeWidth="1.5"/>{mt(X0+S-8,RY.at(3)+40,"−0.1 would run backwards",{size:14,anchor:"end",color:RED})}{mt(VX,RY.at(3)-2,"adds to 1, but",{size:16,anchor:"start"})}{mt(VX,RY.at(3)+20,"−0.1: not valid",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'A model for two free throws: miss both $0.2$, make one $0.5$, make both $0.1$. Lay the pieces on a strip of length $1$.',
    'The pieces add to $0.8$ and leave a gap of $0.2$. These three results cover every possibility, so the model is not valid.',
    'A valid model fills the strip exactly: for example $0.2$, $0.5$ and $0.3$, which add to $1$.',
    'Too much is just as wrong: $0.3~+~0.4~+~0.4~=~1.1$ runs past the end of the strip.',
    'Here $0.5~+~0.6~+~(−0.1)~=~1$, but a piece can’t have negative length. Both rules: nothing negative, total exactly $1$.',
  ],
};
