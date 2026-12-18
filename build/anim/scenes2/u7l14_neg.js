const R=require('../recipe.js')({old:["−4","6","2","−2"],neg:["−6","−2"],fin:["1/2","3/2","1/2","1"],pre:"÷ (−4)",
lbl:["*A*","*A*","after the swap","adjugate","*A*⁻¹"],
notes:[[1,"det = (−4)(−2) − (6)(2)"],[1,"= 8 − 12 = −4"],[1,"(−4)(−2) is +8","r"],[2,"1. swap −4 and −2"],[3,"2. negate 6 and 2, in place"],[4,"3. divide every entry by −4"],[4,"negative ÷ negative = positive","r"],[4,"check: (−4)(1/2) + 6(1/2) = 1","g"]]});
module.exports = {
  id: 'u7l14_neg', iv: true, body: 300, consts: R.consts,
  caps: [
    'The worked example: $A$ with rows $−4,~6$ and $2,~−2$. Negative entries make sign slips easy.',
    'Determinant, each product in parentheses: $(−4)(−2)~−~(6)(2)~=~8~−~12~=~−4$.',
    'Swap the diagonal entries $−4$ and $−2$. They keep their minus signs.',
    'Negate 6 and 2 in place: they become $−6$ and $−2$. Now every entry is negative.',
    'Divide every entry by $−4$. A negative divided by a negative is positive, so every entry turns positive.',
  ],
  scene: R.scene,
};
