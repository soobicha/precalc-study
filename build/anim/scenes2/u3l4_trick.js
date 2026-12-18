module.exports = {
  id: 'u3l4_trick', body: 315,
  caps: [
    'Factor *x*²~$+ 36$. Compare the one you know: *x*²~$− 36 = ($*x*~$+ 6)($*x*~$− 6)$, because~$36~=~6²$. With a plus sign, real numbers can’t do it.',
    'The trick: square $6$*i*. $(6$*i*$)² = 6² ·$~*i*²~$= 36 · (−1) = −36$. So $+36$ is the same as $−(6$*i*$)²$.',
    'Rewrite: *x*²~$+ 36 =$~*x*²~$− (6$*i*$)²$. The plus became a minus of a square: a difference of squares.',
    'Factor it the usual way, with $6$*i* where $6$ was: $($*x*~$+ 6$*i*$)($*x*~$− 6$*i*$)$.',
    'Check by multiplying. The middle terms cancel, and $−36$*i*²~$= −36 · (−1) = +36$. Back to *x*²~$+ 36$.',
  ],
  consts: ``,
  scene: `function scene(p){const X=70;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);return(<g>
{mt(X,Y0+30,"known:  *x*² − 36 = (*x* + 6)(*x* − 6)",{size:20,color:BLUE,anchor:"start",op:1-0.5*f1})}
{mt(X,Y0+75,"new:  *x*² + 36 = ?",{size:21,bold:true,anchor:"start",op:1-0.6*f2})}
{p>0?<g opacity={f1}>{mt(X,Y0+120,"(6*i*)² = 6² · *i*² = 36 · (−1) = −36",{size:20,color:RED,anchor:"start"})}{mt(X,Y0+148,"so  +36 = −(6*i*)²",{size:20,color:RED,anchor:"start"})}</g>:null}
{p>1?mt(X,Y0+195,"*x*² + 36 = *x*² − (6*i*)²",{size:21,anchor:"start",op:f2}):null}
{p>2?mt(X+107,Y0+232,"= (*x* + 6*i*)(*x* − 6*i*)",{size:22,bold:true,color:PURPLE,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+270,"check:  *x*² − 6*i**x* + 6*i**x* − 36*i*²",{size:19,anchor:"start"})}{mt(X+64,Y0+298,"= *x*² + 0 − 36·(−1) = *x*² + 36",{size:19,anchor:"start"})}</g>:null}</g>)}`,
};
