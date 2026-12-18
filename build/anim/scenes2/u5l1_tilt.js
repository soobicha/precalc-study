module.exports = {
  id: 'u5l1_tilt', body: 316,
  caps: [
    'From the side, the double cone looks like an X and the flat plane looks like a line. Start with a level plane: the cut is a circle.',
    'Tilt the plane a little, to 20°. The cut is a closed oval, an ellipse.',
    'Tilt it to 37°. The ellipse gets longer and thinner but still closes up.',
    'Tilt until the plane is exactly as steep as the side of the cone, 54°. The ellipse can’t close: one end runs off forever. That is a parabola.',
    'Tilt past the side, to 77°. Now the plane also cuts the upper half of the cone, so the curve has two pieces: a hyperbola.',
  ],
  scene: `const KK=1.4,SC=52,SS=58;
function cutPath(f,x0,y0){const s=Math.sin(f),c=Math.cos(f);let d="";let pen=false;
function vv(u){const a=(u*s-1)*(u*s-1)/(KK*KK)-u*u*c*c;return a}
for(let sg=-1;sg<=1;sg+=2){pen=false;let pu=-9;for(let i=0;i<=1800;i++){const u=-9+i*0.01;const a=vv(u);if(a>=0){let uu=u;if(!pen&&vv(pu)<0){let l=pu,h=u;for(let j=0;j<30;j++){const mm=(l+h)/2;if(vv(mm)<0){l=mm}else{h=mm}}uu=h}const v=Math.sqrt(Math.max(0,vv(uu)));const X=x0+uu*SS,Yv=y0-sg*v*SS;if(X>=398&&736>=X&&Yv>=Y0+44&&Y0+272>=Yv){d+=(pen?" L ":" M ")+X.toFixed(1)+" "+Yv.toFixed(1);pen=true}else{pen=false}}else{if(pen){let l=pu,h=u;for(let j=0;j<30;j++){const mm=(l+h)/2;if(vv(mm)>=0){l=mm}else{h=mm}}const X=x0+l*SS;if(X>=398&&736>=X){d+=" L "+X.toFixed(1)+" "+y0.toFixed(1)}}pen=false}pu=u}}return d}
function scene(p){const fs=[0,20,37,54.4623,77];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const fd=p<=0?0:lerp(fs.at(m-1),fs.at(m),seg(p,m));const f=fd*Math.PI/180;const s=Math.sin(f),c=Math.cos(f);
const col0=0;const VX=190,VY=Y0+140,ZM=2.1;const L1=[VX-ZM/KK*SC,VY+ZM*SC],L2=[VX+ZM/KK*SC,VY-ZM*SC],L3=[VX-ZM/KK*SC,VY-ZM*SC],L4=[VX+ZM/KK*SC,VY+ZM*SC];
const PX=VX,PY=VY+SC;const ca=Math.max(c,0.0001);const tx1=(22-PX)/ca,tx2=(358-PX)/ca;const ty1=s>0.0001?(PY-(Y0+276))/s:-1e9,ty2=s>0.0001?(PY-(Y0+8))/s:1e9;const t0=Math.max(tx1,ty1),t1=Math.min(tx2,ty2);const pa=[PX+t0*c,PY-t0*s],pb=[PX+t1*c,PY-t1*s];const hits=[1/(s-KK*c),1/(s+KK*c)].filter(u=>2.5>Math.abs(u));
const par=0.6>Math.abs(fd-54.4623);const st=0.5>fd?0:par?2:fd>54.4623?3:1;const nm=["circle","ellipse","parabola","hyperbola"].at(st);const col=[BLUE,BLUE,ORANGE,PURPLE].at(st);const oxs=[567,583,607,640,464];const X0=p<=0?567:lerp(oxs.at(m-1),oxs.at(m),seg(p,m));const YC=Y0+140;
return(<g>
<rect x="18"y={Y0+4}width="344"height="276"rx="6"fill="none"stroke="var(--cds-chart-grid)"/>
<rect x="392"y={Y0+4}width="350"height="276"rx="6"fill="none"stroke="var(--cds-chart-grid)"/>
{mt(28,Y0+24,"side view",{size:15,color:T2,anchor:"start"})}
{mt(404,Y0+28,"the cut, seen face on",{size:16,color:T2,anchor:"start"})}
{ln([VX,VY-ZM*SC-4],[VX,VY+ZM*SC+4],GRAY,1.5,1,"5 5")}
{ln(L1,L2,par?ORANGE:TX,par?3.5:2.2)}{ln(L3,L4,TX,2.2)}
{ln(pa,pb,BLUE,3.5)}
{mt(VX-14,VY+5,"vertex",{size:14,color:T2,anchor:"end"})}{hits.map((u,i)=><g key={i}>{dot([PX+u*c*SC,PY-u*s*SC],col,5.5)}</g>)}
{mt(22,Y0+304,"plane tilt "+Math.round(fd)+"°",{size:17,bold:true,color:BLUE,anchor:"start"})}
{mt(358,Y0+304,"side of cone 54°",{size:17,color:par?ORANGE:T2,bold:par,anchor:"end"})}
<path d={cutPath(f,X0,YC)}fill="none"stroke={col}strokeWidth="3.5"strokeLinejoin="round"/>
{mt(732,Y0+30,nm,{size:21,bold:true,color:col,anchor:"end"})}
</g>)}`,
};
