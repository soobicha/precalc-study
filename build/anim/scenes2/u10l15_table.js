module.exports = {
  id: 'u10l15_table', body: 300,
  caps: [
    '$f$ is continuous, and a table gives four of its values. Where must $f(x)~=~0$ have a solution? Check neighboring columns.',
    'From $x~=~0$ to $x~=~1$ the values go from $4$ to $−1$. That bar crosses $0$, so there is a solution in $[0,~1]$.',
    'From $1$ to $3$ the values go from $−1$ to $2$. This bar crosses $0$ too: another solution in $[1,~3]$.',
    'From $3$ to $5$ the values go from $2$ to $6$. The bar stays above $0$, so the theorem says nothing about $[3,~5]$.',
    'Trap: over the whole $[0,~5]$ the end values are $4$ and $6$, and $0$ is not between them. The smaller intervals give at least two solutions.',
  ],
  consts: `const ZY=Y0+222,SC=20;function vy(v){return ZY-SC*v}
const XS=[150,250,350,450];
function bar(x,a,b,ok,op,lab){const c=ok?GREEN:GRAY;return <g opacity={op}>{ln([x,vy(a)],[x,vy(b)],c,7)}{dot([x,vy(a)],c,6)}{dot([x,vy(b)],c,6)}{mt(x,vy(Math.max(a,b))-14,lab,{size:14,color:c,bold:true})}</g>}`,
  scene: `function scene(p){const vals=[4,-1,2,6];return(<g>
{mt(40,Y0+26,"*x*",{size:16,anchor:"start",color:T2})}{mt(40,Y0+56,"*f*(*x*)",{size:16,anchor:"start",color:T2})}
{[0,1,2,3].map(i=><g key={"c"+i}>{mt(XS.at(i),Y0+26,String([0,1,3,5].at(i)),{size:17,bold:true})}{mt(XS.at(i),Y0+56,String(vals.at(i)).replace("-","−"),{size:17,bold:true,color:BLUE})}</g>)}
{ln([20,Y0+68],[700,Y0+68],AX,1)}
{ln([34,ZY],[700,ZY],PURPLE,1.5,1,"6 4")}{mt(16,ZY+5,"0",{size:13,color:PURPLE,anchor:"start"})}
{p>0?bar(200,4,-1,true,fade(p,1),"[0, 1]  yes"):null}
{p>1?bar(300,-1,2,true,fade(p,2),"[1, 3]  yes"):null}
{p>2?bar(400,2,6,false,fade(p,3),"[3, 5]  no"):null}
{p>3?<g opacity={fade(p,4)}>{ln([620,vy(4)],[620,vy(6)],RED,7)}{dot([620,vy(4)],RED,6)}{dot([620,vy(6)],RED,6)}{mt(620,vy(6)-14,"whole [0, 5]",{size:14,color:RED,bold:true})}{mt(620,ZY+24,"4 to 6 misses 0",{size:14,color:RED})}</g>:null}
{p>3.99?mt(150,ZY+56,"at least two solutions:  one in [0, 1],  one in [1, 3]",{size:17,anchor:"start",bold:true,color:GREEN}):null}
</g>)}`,
};
