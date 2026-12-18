module.exports = {
  id: 'u8l9_plan', body: 300,
  consts: `const ZY=Y0+125,K=0.08,BW=50,SA=120,SB=240,CA=470,CB=590;`,
  scene: `function scene(p){const a2=fade(p,2),a3=fade(p,3);const u=seg(p,1);const v=seg(p,3);return(<g>
{mt(180,Y0+14,"store",{size:17,bold:true})}{ln([70,ZY],[290,ZY],AX,1.5)}
{ln([360,Y0],[360,Y0+290],"var(--cds-chart-grid)",1.5,1,"4 4")}
<rect x={SA-BW/2}y={ZY}width={BW}height={1120*K*u}fill={RED}fillOpacity="0.35"stroke={RED}strokeWidth="1.5"/>
<rect x={SB-BW/2}y={ZY-80*K*u}width={BW}height={80*K*u}fill={GREEN}fillOpacity="0.35"stroke={GREEN}strokeWidth="1.5"/>
{p>0?<g opacity={fade(p,1)}>{mt(SA,ZY+1120*K+18,"−1,120",{size:16,bold:true,color:RED})}{mt(SB,ZY-80*K-8,"+80",{size:16,bold:true,color:GREEN})}</g>:null}
{mt(SA,Y0+256,"replace: 0.02",{size:14,color:T2})}{mt(SB,Y0+256,"no replace: 0.98",{size:14,color:T2})}
{p>1?<g opacity={a2}>{mt(180,Y0+284,"E = −22.4 + 78.4 = 56",{size:17,bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(690,Y0+14,"customer",{size:17,bold:true})}{ln([420,ZY],[640,ZY],AX,1.5)}
<rect x={CA-BW/2}y={ZY-1120*K*v}width={BW}height={1120*K*v}fill={GREEN}fillOpacity="0.35"stroke={GREEN}strokeWidth="1.5"/>
<rect x={CB-BW/2}y={ZY}width={BW}height={80*K*v}fill={RED}fillOpacity="0.35"stroke={RED}strokeWidth="1.5"/>
{mt(CA+BW/2+8,ZY-1120*K+14,"+1,120",{size:16,anchor:"start",bold:true,color:GREEN})}{mt(CB,ZY+80*K+20,"−80",{size:16,bold:true,color:RED})}
{mt(CA,Y0+256,"replace: 0.02",{size:14,color:T2})}{mt(CB,Y0+256,"no replace: 0.98",{size:14,color:T2})}
{mt(530,Y0+284,"E = 22.4 − 78.4 = −56",{size:17,bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'A store sells a TV protection plan for $80$ dollars. With chance $0.02$ it must replace a $1,200$ dollar TV.',
    'The store’s net gains: replacement $80~−~1,200~=~−1,120$ dollars; no replacement $+80$ dollars.',
    'Multiply and add: $0.02~·~(−1,120)~+~0.98~·~80~=~−22.4~+~78.4~=~56$ dollars per plan for the store.',
    'Flip to the customer: every net gain changes sign, $+1,120$ and $−80$, so the customer’s expected net gain is $−56$.',
  ],
};
