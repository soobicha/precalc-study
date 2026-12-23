"""python3 calc/mkdocx.py <out dir> c1-1 ...: guides as Word files (formulas as Word formulas, figures inside), to import into Claude Docs"""
import sys,re,os,subprocess
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out=sys.argv[1]; os.makedirs(out,exist_ok=True)
FIG='/home/user/calc/figs'
def md(key):
    u,l=key.split('-'); t=open(f'{B}/md/{key}.md',encoding='utf8').read()
    t=re.sub(r'```latex\n(.*?)\n```',lambda m:'$$'+m[1].replace('\n',' ')+'$$',t,flags=re.S)
    t=re.sub(r'^( *)```latex\n(.*?)\n *```',lambda m:m[1]+'$$'+re.sub(r'\s*\n\s*',' ',m[2]).strip()+'$$',t,flags=re.S|re.M)
    def fig(m):
        n=m[1]; import glob
        f=glob.glob(f'{FIG}/{u}/lesson{l}/fig{n}-*.png')[0]; return f'![]({f}){{width=6.2in}}'
    t=re.sub(r'^&#91;image: Figure (\d+)\. .*$',fig,t,flags=re.M)
    return re.sub(r'^\*Diagram: Step-by-step animation.*\*$',f'▶ This animation plays in the app: https://soobicha.github.io/precalc-study/#/lesson/{key}/guide',t,flags=re.M)
if __name__=='__main__':
    for k in sys.argv[2:]:
        open(f'{out}/{k}.md','w',encoding='utf8').write(md(k)); subprocess.run(['pandoc','-f','markdown-implicit_figures','-o',f'{out}/{k}.docx',f'{out}/{k}.md'],check=True); print(k,os.path.getsize(f'{out}/{k}.docx'))
