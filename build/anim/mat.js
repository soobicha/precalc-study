// matrix helpers: brk(x,y,w,h,c) square brackets; cells(x,y,V,cw,ch,sz) entries; band(x,y,w,h,c,op)
module.exports=`function brk(x,y,w,h,c){const s=c||TX;return <g><path d={"M "+(x+10)+" "+y+" L "+x+" "+y+" L "+x+" "+(y+h)+" L "+(x+10)+" "+(y+h)} fill="none" stroke={s} strokeWidth="2.5"/><path d={"M "+(x+w-10)+" "+y+" L "+(x+w)+" "+y+" L "+(x+w)+" "+(y+h)+" L "+(x+w-10)+" "+(y+h)} fill="none" stroke={s} strokeWidth="2.5"/></g>}
function cells(x,y,V,cw,ch,sz){return <g>{V.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(x+cw*j+cw/2,y+ch*i+ch/2+7,String(v).replace("-","−"),{size:sz||22})}</g>)}</g>)}</g>}
function band(x,y,w,h,c,op){return <rect x={x} y={y} width={w} height={h} rx="6" fill={c} fillOpacity={op}/>}
`;
