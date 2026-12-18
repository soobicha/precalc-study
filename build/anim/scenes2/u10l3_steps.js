module.exports = {
  id: 'u10l3_steps', body: 300,
  consts: `const RA=Y0+50,RB=Y0+148,RC=Y0+246;function xa(v){return 50+125*(v-0.5)}function xb(v){return 50+1700*(v-2.85)}
function line(yy,m){const t=m===0?[1,2,3,4]:[2.9,3,3.1];return(<g>{ln([40,yy],[570,yy],AX,1.5)}{t.map((v,i)=><g key={"k"+i}>{ln([m===0?xa(v):xb(v),yy-5],[m===0?xa(v):xb(v),yy+5],AX,1.4)}{mt(m===0?xa(v):xb(v),yy+22,String(v),{size:13,color:v===3?TX:T2,bold:v===3})}</g>)}</g>)}
function dots(yy,m,vs,col,u){return vs.map((v,k)=><g key={"d"+k}opacity={Math.min(1,Math.max(0,(u*vs.length-k)*2))}>{dot([m===0?xa(v):xb(v),yy],col,6)}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3),u4=seg(p,4);return(<g>
{p>0?<g opacity={fade(p,1)}>{mt(50,RA-26,"even steps: 1, 2, 3, 4",{size:16,anchor:"start",bold:true})}{line(RA,0)}{dots(RA,0,[1,2],BLUE,u1)}{dot([xa(4),RA],RED,6,u1)}<circle cx={xa(3)}cy={RA}r="9"fill="none"stroke={ORANGE}strokeWidth="2.5"/>{mt(xa(3),RA-14,"0/0",{size:13,color:ORANGE})}{mt(588,RA-4,"jumps over the region",{size:15,anchor:"start",color:ORANGE})}{mt(588,RA+16,"near 3",{size:15,anchor:"start",color:ORANGE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(50,RB-26,"creeping steps: 2.91, 2.92, 2.93",{size:16,anchor:"start",bold:true})}{line(RB,1)}{dots(RB,1,[2.91,2.92,2.93],BLUE,u2)}{mt(588,RB-4,"gaps 0.09, 0.08,",{size:15,anchor:"start",color:ORANGE})}{mt(588,RB+16,"0.07, then stuck",{size:15,anchor:"start",color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(50,RC-26,"ten times closer each time: 2.9, 2.99, 2.999",{size:16,anchor:"start",bold:true})}{line(RC,1)}{dots(RC,1,[2.9,2.99,2.999],BLUE,u3)}{mt(588,RC-4,"gaps 0.1, 0.01,",{size:15,anchor:"start",color:GREEN})}{mt(588,RC+16,"0.001 ...",{size:15,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{dots(RC,1,[3.1,3.01,3.001],RED,u4)}{mt(400,RC-26,"and the right: 3.1, 3.01, 3.001",{size:16,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Which inputs make a good table for a limit as $x$ approaches $3$? Try three choices.',
    'Even steps $1,~2,~3,~4$ leap over everything near $3$, and $3$ itself just gives $0/0$.',
    'Creeping steps $2.91,~2.92,~2.93$ inch along, but the gap to $3$ only shrinks from $0.09$ to $0.07$.',
    'Cutting the gap by ten each time works: $2.9,~2.99,~2.999$ squeeze right up against $3$.',
    'Do the same from the right, $3.1,~3.01,~3.001$, because a limit needs both sides to agree.',
  ],
};
