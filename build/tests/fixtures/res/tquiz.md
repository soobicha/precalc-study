---
id: tquiz
kind: quiz
title: Test quiz
subtitle: Made up for the tests
attach: 2-3
covers: 2-1 2-3
origin: Test fixture.
---

> A short quiz used only by tests/media.test.js.

:::q Q1. Pick one
Which number is $\frac{\pi}{2}$ rounded to two places?
::choices single
- [ ] A. $3.14$
- [x] B. $1.57$
- [ ] C. $6.28$
::answer
B
::solution
$\pi \approx 3.14$, so half of it is about $1.57$.
:::

:::q Q2. Pick all
Select all angles whose sine is $\frac12$.
::choices multi
- [x] A. $\frac{\pi}{6}$
- [x] B. $\frac{5\pi}{6}$
- [ ] C. $\frac{\pi}{3}$
::hint
Two angles on the unit circle have height one half.
::answer
A and B
:::

:::q Q3. On paper
In $\triangle ABC$, $\angle A = 40^\circ$, $\angle B = 60^\circ$ and $a = 10$. Find $b$.
::fig tri {"names":["A","B","C"],"ang":[40,60,null],"side":[10,null,null],"la":["40°","60°",""],"ls":["a = 10","b = ?",""]}
::answer
$b \approx 13.5$
::solution
$$b = \frac{10\sin(60^\circ)}{\sin(40^\circ)} \approx 13.47$$
:::
