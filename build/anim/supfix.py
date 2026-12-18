import re,sys
M=dict(zip('⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ','0123456789−n'))
for f in sys.argv[1:]:
    s=open(f).read()
    s2=re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]+',lambda m:'^'+''.join(M[c] for c in m.group())+'^',s)
    open(f,'w').write(s2); print(f,s.count('ⁿ'),len(re.findall('[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ]',s)))
