const R=require('../recipe.js')({old:["7","3","4","2"],neg:["−3","−4"],fin:["1","−3/2","−2","7/2"],pre:"1/2 ×",
lbl:["*M*","*M*","after the swap","adjugate","*M*⁻¹"],
notes:[[1,"det *M* = (7)(2) − (3)(4)"],[1,"= 14 − 12 = 2"],[1,"not 0, so *M*⁻¹ exists","s"],[2,"1. swap 7 and 2"],[3,"2. negate 3 and 4, in place"],[3,"(they are not swapped)","r"],[4,"3. divide every entry by 2"],[4,"check: 7 · 1 + 3 · (−2) = 1","g"]]});
module.exports = {
  id: 'u7l14_recipe', iv: true, body: 300, consts: R.consts,
  caps: [
    'Invert $M$ with rows 7,~3 and 4,~2. The main diagonal, shaded blue, runs from top left to bottom right.',
    'First the determinant: $(7)(2)~−~(3)(4)~=~14~−~12~=~2$. It is not~0, so $M⁻¹$ exists.',
    'Move 1: swap the two diagonal entries. The 7 and the 2 trade places and keep their signs.',
    'Move 2: change the signs of 3 and 4. They stay in their own places; they are not swapped.',
    'Move 3: divide every entry by the determinant~2. Check row~1 times column~1: $7~·~1~+~3~·~(−2)~=~1$.',
  ],
  scene: R.scene,
};
