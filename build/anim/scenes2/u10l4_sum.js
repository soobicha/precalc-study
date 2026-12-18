module.exports = {
  id: 'u10l4_sum', body: 300,
  consts: `const BY=Y0+272,K=33;function bar(x,h0,h,c,lab){return(<g><rect x={x}y={BY-K*(h0+h)}width="44"height={K*h}fill={c}fillOpacity="0.85"/>{lab?mt(x+22,BY+18,lab,{size:15}):null}</g>)}
function fx(x){return x+1}function gx(x){return 4+x*x}`,
  scene: `function scene(p){const u1=seg(p,1);const x=1-0.5*Math.pow(10,-2.7*u1);const f=fx(x),g=gx(x);return(<g>
{ln([40,BY],[440,BY],AX,1.4)}
{bar(60,0,f,BLUE,"*f*")}{bar(130,0,g,ORANGE,"*g*")}
{ln([40,BY-K*2],[118,BY-K*2],BLUE,1.5,1,"5 4")}{mt(36,BY-K*2+5,"2",{size:13,color:BLUE,anchor:"end"})}{ln([40,BY-K*5],[188,BY-K*5],ORANGE,1.5,1,"5 4")}{mt(36,BY-K*5+5,"5",{size:13,color:ORANGE,anchor:"end"})}
{mt(470,Y0+30,"*x* = "+x.toFixed(4)+"  (closing in on 1)",{size:16,anchor:"start"})}
{mt(470,Y0+58,"*f*(*x*) = "+f.toFixed(4)+"  heading for 2",{size:16,anchor:"start",color:BLUE})}{mt(470,Y0+82,"*g*(*x*) = "+g.toFixed(4)+"  heading for 5",{size:16,anchor:"start",color:ORANGE})}
{p>1?<g opacity={fade(p,2)}>{bar(220,0,f,BLUE,"")}{bar(220,f,g,ORANGE,"")}{mt(242,BY+18,"*f* + *g*",{size:15})}<rect x="220"y={BY-K*(f+g)}width="44"height={K*(f+g)}fill="none"stroke={GREEN}strokeWidth="3"/>{ln([200,BY-K*7],[280,BY-K*7],GREEN,1.5,1,"5 4")}{mt(196,BY-K*7+5,"7",{size:13,color:GREEN,anchor:"end"})}{mt(470,Y0+116,"*f* + *g* = "+(f+g).toFixed(4)+"  heading for 2 + 5 = 7",{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}><rect x="310"y={BY-K*g}width={K*f}height={K*g}fill={PURPLE}fillOpacity="0.25"stroke={PURPLE}strokeWidth="2"/>{mt(310+K*f/2,BY+18,"width *f*",{size:13,color:PURPLE})}{mt(310+K*f+6,BY-K*g/2+20,"height *g*",{size:13,color:PURPLE,anchor:"start"})}{mt(310+K*f/2,BY-K*g/2,"area",{size:14,color:PURPLE})}{mt(470,Y0+150,"*f* · *g* = "+(f*g).toFixed(4)+"  heading for 2 · 5 = 10",{size:16,anchor:"start",color:PURPLE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(470,Y0+196,"but *f* / (*g* − 5):",{size:16,anchor:"start",bold:true,color:RED})}{mt(470,Y0+220,"bottom *g* − 5 = "+(g-5).toFixed(4).replace("-","−")+"  heading for 0",{size:16,anchor:"start",color:RED})}{mt(470,Y0+244,"quotient = "+(f/(g-5)).toFixed(1).replace("-","−")+"  blows up",{size:16,anchor:"start",color:RED})}{mt(470,Y0+268,"top heads for 2, bottom for 0: no limit",{size:16,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Near $x~=~1$, $f$ heads for $2$ and $g$ heads for $5$. Each bar is the height of one output.',
    'Slide $x$ in toward $1$ from the left: $0.9$, $0.99$, $0.999$. The blue bar closes in on $2$, the orange bar on $5$.',
    'Stack the bars. Each output of $f~+~g$ is an output of $f$ plus an output of $g$, so the sum heads for $2~+~5~=~7$.',
    'Use them as the sides of a rectangle. Its area is $f(x)·g(x)$, and it heads for $2~·~5~=~10$.',
    'The one trap: dividing by something that heads for $0$. Here $g~−~5$ heads for $0$ while the top heads for $2$, so there is no limit.',
  ],
};
