---
id: tgraph
kind: quiz
title: Test graphs
subtitle: Made up for the tests
attach: 2-6
covers: 2-6
origin: Test fixture.
---

A line to slide up and down:

::hline {"graph": {"x": [-6, 6], "y": [-10, 10], "w": 360, "h2": 360, "curves": [{"f": "x*x*x"}], "alt": "The graph of y = x³ for x from -6 to 6."}, "at": 4, "lo": -10, "hi": 10, "step": 0.5}

::hline {"graph": {"x": [-6, 6], "y": [-2, 10], "w": 360, "h2": 360, "curves": [{"f": "x*x"}], "alt": "The graph of y = x² for x from -6 to 6."}, "at": 4, "lo": -1, "hi": 9, "step": 0.5}

:::q Q1. Pick a graph
Which graph is $y = x + 1$?
::choices single
- [ ] ::graph {"x": [-5, 5], "y": [-5, 5], "w": 200, "h2": 200, "curves": [{"f": "x-1"}], "alt": "A rising line through (0, -1)."}
- [x] ::graph {"x": [-5, 5], "y": [-5, 5], "w": 200, "h2": 200, "curves": [{"f": "x+1"}], "alt": "A rising line through (0, 1)."}
::answer
Graph B
:::

:::q Q2. Tap two points
Tap the two points where the line meets the axes.
::plot {"pts": [[2, 0], [0, 4]], "tip": "Set one of the two numbers to zero.", "graph": {"x": [-6.5, 6.5], "y": [-6.5, 6.5], "w": 390, "h2": 390, "curves": [{"f": "4-2*x"}], "alt": "A falling line."}}
::answer
$(2, 0)$ and $(0, 4)$
:::
