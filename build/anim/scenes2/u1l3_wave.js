module.exports = {
  id: 'u1l3_wave', body: 300,
  caps: [
    '$y~=~sin(x~+~π/4)$ turns at $x~=~−3π/4$, $π/4$ and $5π/4$. These are radians: $π/4~≈~0.79$ is $45°$, $5π/4~≈~3.93$ is $225°$, $−3π/4~≈~−2.36$ is $−135°$.',
    'Keep $[π/4,~5π/4]$, from the peak to the next valley. The piece only falls, from $1$ to $−1$, so any horizontal line meets it once.',
    'Keep $[−3π/4,~π/4]$, from a valley to the peak. The piece only rises. Also invertible.',
    'Try $(0,~π)$. It looks tidy, but the peak at $π/4$ is inside it: the graph rises then falls, and $y~=~0.85$ crosses twice. Not invertible.',
  ],
  consts: `const SX=60,SY=72,GX=255,GY=Y0+130;function g(a,b){return [GX+SX*a,GY-SY*b]}const Q=Math.PI/4;function f(x){return Math.sin(x+Q)}
function pc(a,b){let s="";for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;s=s+(i?"L":"M")+g(x,f(x)).at(0).toFixed(1)+" "+g(x,f(x)).at(1).toFixed(1)}return s}
function win(k){if(k===1){return [Q,5*Q]}if(k===2){return [-3*Q,Q]}if(k===3){return [0,Math.PI]}return [-Math.PI,2*Math.PI]}
function lv(k){return k===3?0.85:0.5}
function hits(a,b,c){const s=Math.asin(c);const r=[];[-1,0,1].map(n=>[s-Q+2*Math.PI*n,Math.PI-s-Q+2*Math.PI*n]).map(q=>q.map(x=>{if(x>=a-0.001&&x<=b+0.001){r.push(x)}return 0}));return r}`,
  scene: `function scene(p){const k=Math.min(3,Math.ceil(p-0.001));const u=seg(p,k);const A=win(Math.max(0,k-1)),B=win(k);const a=k===0?-Math.PI:lerp(A.at(0),B.at(0),u),b=k===0?2*Math.PI:lerp(A.at(1),B.at(1),u);const ok=k===1||k===2;const c=lv(k);const hs=k>0?hits(a,b,c):[];
const labs=["","keep [π/4, 5π/4]","keep [−3π/4, π/4]","try (0, π)"];return(<g>
{ln(g(-3.4,0),g(6.6,0),AX,1.2)}{ln(g(0,-1.35),g(0,1.35),AX,1.2)}
{k>0?<rect x={g(a,0).at(0)}y={GY-SY*1.3}width={g(b,0).at(0)-g(a,0).at(0)}height={SY*2.6}fill={ok?BLUE:RED}fillOpacity="0.08"/>:null}
<path d={pc(-Math.PI,2*Math.PI)}fill="none"stroke={RED}strokeWidth={k>0?2:3}strokeDasharray={k>0?"5 4":"none"}opacity={k>0?0.5:1}/>
{k>0?<path d={pc(a,b)}fill="none"stroke={RED}strokeWidth="4"/>:null}
{[-3,1,5].map(m=><g key={"t"+m}>{dot(g(m*Q,f(m*Q)),PURPLE,6)}{mt(g(m*Q,0).at(0),m>0&&m<3?GY+20:GY-10,(m===1?"":String(m).replace("-","−"))+"π/4",{size:14,color:PURPLE})}</g>)}
{k>0?<g>{ln(g(-3.3,c),g(6.5,c),ORANGE,2,1,"6 4")}{hs.map((x,i)=><g key={"h"+i}>{dot(g(x,c),ok?GREEN:RED,6)}</g>)}</g>:null}
{k>0?mt(40,Y0+262,labs.at(k),{size:19,anchor:"start",bold:true}):mt(40,Y0+262,"turning points:  −3π/4 (−135°),  π/4 (45°),  5π/4 (225°)",{size:17,anchor:"start",color:PURPLE})}
{k>0&&u>0.98?mt(330,Y0+262,(ok?"only "+(k===1?"falls":"rises")+":  invertible":"peak inside, 2 crossings:  not invertible"),{size:18,anchor:"start",bold:true,color:ok?GREEN:RED}):null}
</g>)}`,
};
