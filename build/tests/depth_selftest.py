#!/usr/bin/env python3
"""python3 tests/depth_selftest.py: does tests/depth.py really notice what it promises to notice?  (made-up lesson, no files needed)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import depth as D
G = '''# A lesson\n\nWarm-up about slopes.\n\n## Step 1. Slices\n\nHold $y$ still and cut the surface with a plane. The slope of the slice is $\\frac{\\partial f}{\\partial x}$.\n
**Quick check.** Which letter is held still?\n\n- Answer\n\n  $y$\n\n&#91;image: Figure 1. A cut through a surface\\]\n\n*Diagram: Step-by-step animation (a plane cuts)*\n
## Step 2. Signs\n\nA negative partial derivative means downhill.\n\n## Summary\n\nSlices.\n\n## Check yourself\n\n1. Find the slope at $(1,2)$.\n\n- Answer\n\n  It is 4.\n\n2. Uphill or downhill?\n\n- Answer\n\n  Downhill.\n'''
s = D.sections(G); L = dict(key='x1-1', items=[1, 2]); D.SRC['x1-1'] = [['video', 'Slices, intro', 900], ['exercise', 'Signs of partials', 2]]
def rec(v, p, read='every word, today'): return {'x1-1': dict(read=read, items={**({'V1': v} if v else {}), **({'P1': p} if p else {})})}
V = ('Slices, intro', ['S1 slope of the slice', 'S1 hold still']); P = ('Signs of partials', ['S2 negative downhill', 'Q2 uphill'])
def look(r): return D.coverage(L, s, r)[0]
CASES = [('all right', rec(V, P), 0), ('no record', {}, 1), ('a video left out', rec(None, P), 1), ('wrong title', rec(('Slices', V[1]), P), 1), ('a place that is not there', rec((V[0], ['S1 slope', 'S9 slope']), P), 1),
         ('an idea that is not in its place', rec((V[0], ['S1 slope', 'S2 hyperbola']), P), 1), ('too few ideas for 900 words', rec((V[0], ['S1 slope']), P), 1), ('one of two question types', rec(V, (P[0], ['S2 negative'])), 1), ('not read in full', rec(V, P, 'half of it'), 1)]
bad = 0
for name, r, want in CASES:
    got = look(r); ok = (len(got) > 0) == (want > 0); bad += not ok; print('ok  ' if ok else 'FAIL', name, got if got else '')
got = [sorted(s), D.count('$\\frac{\\partial f}{\\partial x}=2x^{2}$ is 4')]; ok = got == [['M', 'Q1', 'Q2', 'S1', 'S2', 'W'], 5 + 1]; print('ok  ' if ok else 'FAIL', 'sections and fair word count', got); bad += not ok
print('0 failed' if not bad else f'{bad} FAILED'); sys.exit(bad > 0)
