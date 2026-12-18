module.exports = {
  id: 'u10l1_band', body: 300,
  consts: `const WX=290,WY=Y0+140,HW=240,HH=120;
function zpath(k){const W=0.12/Math.pow(10,k),V=0.5/Math.pow(10,k);let s="";for(let i=0;i<=40;i++){const d=-W+2*W*i/40;const y=(2+d)*(2+d)-4;s=s+(i?"L":"M")+(WX+d/W*HW).toFixed(1)+" "+(WY-y/V*HH).toFixed(1)}return s}
function del(e){return Math.min(Math.sqrt(4+e)-2,2-Math.sqrt(4-e))}
function mk(x,k,c,lab,op){const W=0.12/Math.pow(10,k),V=0.5/Math.pow(10,k);const px=WX+(x-2)/W*HW,py=WY-(x*x-4)/V*HH;if(px>WX+HW||py<WY-HH){return null}return <g opacity={op}><rect x={px-6}y={py-6}width="12"height="12"fill={c}/>{mt(px+(x>2.0005?-12:10),py+(x>2.0005?5:58),lab,{size:14,anchor:x>2.0005?"end":"start",color:c,bold:true})}</g>}`,
  scene: `function scene(p){const k=seg(p,2)+seg(p,3);const e=0.1/Math.pow(10,k),W=0.12/Math.pow(10,k),V=0.5/Math.pow(10,k);const bh=e/V*HH,sw=del(e)/W*HW;const a1=fade(p,1),a3=fade(p,3),a4=fade(p,4);const es=p>2.5?"0.001":p>1.5?"0.01":"0.1";return(<g>
<rect x={WX-HW}y={WY-HH}width={2*HW}height={2*HH}fill="none"stroke="var(--cds-chart-grid)"/>
{p>0?<g opacity={a1}><rect x={WX-HW}y={WY-bh}width={2*HW}height={2*bh}fill={RED}fillOpacity="0.15"/>{ln([WX-HW,WY-bh],[WX+HW,WY-bh],RED,1.2)}{ln([WX-HW,WY+bh],[WX+HW,WY+bh],RED,1.2)}
<rect x={WX-sw}y={WY-HH}width={2*sw}height={2*HH}fill={BLUE}fillOpacity="0.15"/></g>:null}
<path d={zpath(k)}fill="none"stroke={AX}strokeWidth="2.5"/><circle cx={WX}cy={WY}r="6"fill="none"stroke={AX}strokeWidth="2"/>
{mt(WX,WY+HH+18,"*x* = 2",{size:14,color:T2})}{mt(WX-HW-6,WY+5,"4",{size:14,color:T2,anchor:"end"})}
{p>2?<g>{mk(2.001,k,TX,"2.001: 4.004001, outside",a3)}{mk(2.0001,k,BLUE,"2.0001: 4.00040001, inside",a3)}</g>:null}
{mt(550,Y0+30,"zoom: *x* within "+String(Number(W.toPrecision(2)))+" of 2",{size:15,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{mt(550,Y0+70,"target: within "+es+" of 4",{size:16,anchor:"start",color:RED,bold:true})}{mt(550,Y0+100,"inputs that work:",{size:16,anchor:"start",color:BLUE})}{mt(550,Y0+124,"within "+String(Number(del(e).toPrecision(2)))+" of 2",{size:16,anchor:"start",color:BLUE,bold:true})}</g>:null}
{p>3?<g opacity={a4}>{mt(550,Y0+200,"smaller target,",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(550,Y0+226,"narrower strip:",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(550,Y0+252,"it never runs out",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'A close-up of $y~=~x^2^$ near $x~=~2$. The open circle at $(2,~4)$ is the point the limit never uses.',
    'The challenge: land within $0.1$ of $4$ (red band). The response: inputs within about $0.025$ of $2$ (blue strip) all land inside.',
    'Shrink the target to within $0.01$ and zoom in by $10$. A strip about $0.0025$ wide still works.',
    'Within $0.001$: $x~=~2.001$ gives $4.004001$, outside the band, but $x~=~2.0001$ gives $4.00040001$, inside.',
    'However small the target, a narrow enough strip of inputs always works. That is what the limit of $x^2^$ as $x$ approaches $2$ being $4$ means.',
  ],
};
