module.exports = {
  id: 'u7l5_simp', iv: true, body: 300,
  consts: `const Y1=Y0+70,Y2=Y0+140,Y3=Y0+205,Y4=Y0+270;
function arc(x1,x2,y,h,c,op){return <path d={"M "+x1+" "+y+" Q "+((x1+x2)/2)+" "+(y-h)+" "+x2+" "+y} fill="none" stroke={c} strokeWidth="2.5" opacity={op} strokeDasharray="5 4"/>}`,
  caps: [
    'Simplify $2(A − B) + 3B$ the way you would simplify $2(x − y) + 3y$.',
    'Distribute the 2. First it multiplies $A$, giving $2A$.',
    'The 2 also reaches $−B$: $2 · (−B) = −2B$, not $+2B$. The minus sign stays with~$B$.',
    'Collect the $B$ terms: $−2B + 3B = (−2 + 3)B = 1B$.',
    'And $1B = B$, so $2(A − B) + 3B = 2A + B$.',
  ],
  scene: `function scene(p){const s1=ease(p),s2=ease(p-1);return(<g>
{mt(250,Y1,"2",{size:32,bold:true,color:ORANGE})}
{mt(266,Y1,"(*A* − *B*) + 3*B*",{size:32,anchor:"start",color:TX})}
{p>0?arc(255,290,Y1-28,34*s1,ORANGE,fade(p,1)):null}
{p>1?arc(255,342,Y1-28,52*s2,RED,fade(p,2)):null}
{p>0?<g opacity={fade(p,1)}>{mt(200,Y2,"=",{size:30})}{mt(260,Y2,"2*A*",{size:30,color:ORANGE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(345,Y2,"− 2*B*",{size:30,color:RED,bold:true})}{mt(440,Y2,"+ 3*B*",{size:30})}</g>:null}
{p>1&&3.5>p?<g opacity={fade(p,2)}>{mt(530,Y2-4,"not + 2*B*",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}><rect x="305" y={Y2-32} width="180" height="44" rx="8" fill={BLUE} fillOpacity="0.1" stroke={BLUE} strokeWidth="1.5"/>
{mt(200,Y3,"=",{size:30})}{mt(260,Y3,"2*A*",{size:30})}{mt(300,Y3,"+ (−2 + 3)*B*",{size:30,anchor:"start",color:BLUE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(200,Y4,"=",{size:30})}{mt(260,Y4,"2*A*",{size:30,bold:true,color:GREEN})}{mt(300,Y4,"+ *B*",{size:30,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
