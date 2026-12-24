q=P((0,10),(0,6),axes=False).txt(3.6,4.1,r'$\sum$',fs=46).txt(3.6,5.15,'$5$',c=R,fs=18).txt(3.6,3.05,'$n=1$',c=B,fs=18).txt(5.5,4.1,'$(4n-1)$',c=G,fs=24)
q.arr((1.7,5.3),(3.3,5.18),R,1.6).txt(1.55,5.3,'last value',c=R,ha='right').arr((1.7,2.75),(2.9,3),B,1.6).txt(1.55,2.7,'counter and\nfirst value',c=B,ha='right').arr((7.7,5.1),(6.5,4.5),G,1.6).txt(7.8,5.25,'the rule for\neach term',c=G,ha='left')
q.txt(5,1.2,'$3\\;+\\;7\\;+\\;11\\;+\\;15\\;+\\;19\\;=\\;55$',fs=21)
fig(1,'parts','How to read the sigma sign.',[q],w=7.2,h=3.6)
q=P((0,12),(0,5),axes=False).txt(1.1,4.2,'$4n-1$',c=B,fs=17).txt(1.1,2.5,'terms',fs=15).txt(1.1,.8,'$4n+3$',c=O,fs=17)
for i in range(5):
    x=3.2+1.9*i; q.txt(x,4.2,f'$n={i+1}$',c=B,fs=16).rect(x-.6,2.05,1.2,.9,'#f0f0f0').txt(x,2.5,str(4*i+3),fs=17).txt(x,.8,f'$n={i}$',c=O,fs=16).arr((x,3.8),(x,3.05),B,1.5).arr((x,1.2),(x,1.95),O,1.5)
fig(2,'shift','Two counters, two rules, the same terms.',[q],w=8,h=3.1)
q=P((-.2,5.3),(-.3,6.3),axes=False,eq=True)
for i in range(5):
    for j in range(6): q.rect(i,j,1,1,'#cfe2f5' if j<=i else '#fbe3cd',K,1.1)
fig(3,'stairs','Two staircases fill $5\\cdot6$ squares. One staircase is half of that: 15.',[q],w=5.4,h=3.9)
