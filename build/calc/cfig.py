"""Figures of the Calculus 1 guides. A figure script holds calls such as

  fig(2,'secant','Caption. Math goes in $...$.',[P((-1,5),(-2,8)).f(lambda x:x**2/2,B,lab=('$y=x^2/2$',3.2,7)).pt(2,2,'(2, 2)')])

P is one panel (a graph with axes unless axes=False). Every method returns the panel, so calls chain.
Style: STIX type, black lines, light gray fill; red and blue for the two things a figure compares, green for the result."""
import os,re,sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt, numpy as np
import matplotlib.mathtext as _mt
_par=_mt.MathTextParser.parse
def _tex(s):  # \frac34, \frac\pi2, \sqrt2 as TeX allows them
    a=r'(\{(?:[^{}]|\{[^{}]*\})*\}|\\[a-zA-Z]+|[^\\{}\s])'
    s=re.sub(r'\\[dt]frac','\\\\frac',s); s=re.sub(r'\\sqrt\s*([^\s{\[\\])',r'\\sqrt{\1}',s)
    return re.sub(r'\\frac\s*'+a+r'\s*'+a,lambda m:'\\frac'+''.join(x if x[0]=='{' else '{'+x+'}' for x in m.groups()),s)
_mt.MathTextParser.parse=lambda self,s,*a,**k:_par(self,_tex(s),*a,**k)
from matplotlib.patches import Polygon,Rectangle
plt.rcParams.update({'font.family':'STIXGeneral','mathtext.fontset':'stix','font.size':13,'axes.linewidth':1.0})
R='#c0392b';B='#1f5fa8';G='#2e7d32';O='#d9730d';V='#6a1b9a';K='#111111';D='#555555';L='#e6e6e6'
CTX={'key':None,'out':None,'png':None}
def num(v):
    s=('%.10g'%v).replace('-','−'); return s
class P:
    def __init__(s,x,y,title=None,axes=True,xt=None,yt=None,step=None,ystep=None,xl='x',yl='y',grid=False,w=None,h=None,eq=False,nox=False,noy=False):
        m=lambda q:'\\mathrm{'+q.replace(' ','\\ ')+'}' if len(q)>1 and re.fullmatch('[A-Za-z ]+',q) else q; s.x,s.y,s.title,s.axes,s.xt,s.yt,s.step,s.ystep,s.xl,s.yl,s.grid,s.eq=x,y,title,axes,xt,yt,step,ystep,m(xl),m(yl),grid,eq; s.ops=[]; s.w,s.h=w,h; s.nox,s.noy=nox,noy
    def op(s,f): s.ops.append(f); return s
    def f(s,fn,c=K,a=None,b=None,lw=2,ls='-',lab=None,n=600,fs=13):
        def go(ax):
            x=np.linspace(s.x[0] if a is None else a,s.x[1] if b is None else b,n)
            with np.errstate(all='ignore'): y=np.array([fn(t) if True else 0 for t in x],dtype=float)
            r=s.y[1]-s.y[0]; y[(y>s.y[1]+r*.6)|(y<s.y[0]-r*.6)|~np.isfinite(y)]=np.nan
            j=np.where(np.abs(np.diff(y))>r*.9)[0]; y=y.copy(); y[j]=np.nan
            ax.plot(x,y,color=c,lw=lw,ls=ls,zorder=3,clip_on=True)
            if lab: ax.text(lab[1],lab[2],lab[0],color=c,fontsize=fs,ha=lab[3] if len(lab)>3 else 'left',va='center',zorder=7)
        return s.op(go)
    def par(s,fx,fy,a,b,c=K,lw=2,ls='-'):
        t=np.linspace(a,b,600); return s.op(lambda ax:ax.plot([fx(i) for i in t],[fy(i) for i in t],color=c,lw=lw,ls=ls,zorder=3))
    def pol(s,r,a,b,c=K,lw=2.8,ls='-'): return s.par(lambda t:r(t)*np.cos(t),lambda t:r(t)*np.sin(t),a,b,c,lw,ls)  # polar curve
    def sec(s,r,a,b,c=B,al=.2,g=None):  # polar area between the angles a and b, from g (or the origin) out to r
        t=np.linspace(a,b,160); P1=[(r(u)*np.cos(u),r(u)*np.sin(u)) for u in t]; P2=[(g(u)*np.cos(u),g(u)*np.sin(u)) for u in t[::-1]] if g else [(0,0)]
        return s.op(lambda ax:ax.add_patch(Polygon(P1+P2,closed=True,fc=c,ec='none',alpha=al,zorder=1)))
    def pgrid(s,rs,n=12,lab=True,m=None):  # circles with the radii rs, n rays; labels on the x-axis
        m=m or max(rs)
        def go(ax):
            w=np.linspace(0,2*np.pi,181)
            for q in rs: ax.plot(q*np.cos(w),q*np.sin(w),color='#c9d2da',lw=.9,zorder=.5); lab and ax.text(q,0,f'{q:g}',fontsize=11,color=D,ha='left',va='top',zorder=.6)
            for i in range(n): u=2*np.pi*i/n; ax.plot([0,m*np.cos(u)],[0,m*np.sin(u)],color='#c9d2da',lw=.9,zorder=.5)
        return s.op(go)
    def pt(s,x,y,t=None,c=K,dx=8,dy=8,ha=None,ms=7,fs=12.5):
        def go(ax):
            ax.plot([x],[y],'o',color=c,ms=ms,zorder=6)
            if t: ax.annotate(t,(x,y),xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha=ha or ('left' if dx>=0 else 'right'),va='center',zorder=8)
        return s.op(go)
    def hole(s,x,y,t=None,c=K,dx=8,dy=8,ha=None,ms=7.5,fs=12.5):
        def go(ax):
            ax.plot([x],[y],'o',mfc='white',mec=c,mew=1.6,ms=ms,zorder=6)
            if t: ax.annotate(t,(x,y),xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha=ha or ('left' if dx>=0 else 'right'),va='center',zorder=8)
        return s.op(go)
    def seg(s,p,q,c=K,lw=2,ls='-',z=4): return s.op(lambda ax:ax.plot([p[0],q[0]],[p[1],q[1]],color=c,lw=lw,ls=ls,zorder=z))
    def dash(s,p,q,c=D,lw=1.2): return s.seg(p,q,c,lw,(0,(5,4)),2)
    def arr(s,p,q,c=K,lw=1.8,both=False,t=None,at=.5,dx=0,dy=9,fs=12.5,ms=14):
        def go(ax):
            ax.annotate('',xy=q,xytext=p,arrowprops=dict(arrowstyle='<|-|>' if both else '-|>',color=c,lw=lw,shrinkA=0,shrinkB=0,mutation_scale=ms),zorder=6)
            if t: ax.annotate(t,(p[0]+(q[0]-p[0])*at,p[1]+(q[1]-p[1])*at),xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha='center',va='center',zorder=8)
        return s.op(go)
    def txt(s,x,y,t,c=K,fs=13,ha='center',va='center',bg=False,rot=0,ls=1.35): return s.op(lambda ax:ax.text(x,y,t,color=c,fontsize=fs,ha=ha,va=va,zorder=8,rotation=rot,linespacing=ls,bbox=dict(fc='white',ec='none',pad=1.5) if bg else None))
    def tan(s,fn,a,c=R,half=1.2,lw=2,m=None,ls='-'):
        d=m if m is not None else (fn(a+1e-5)-fn(a-1e-5))/2e-5; return s.seg((a-half,fn(a)-d*half),(a+half,fn(a)+d*half),c,lw,ls,5)
    def area(s,fn,a,b,c=B,al=.18,g=None,hatch=None):
        def go(ax):
            x=np.linspace(a,b,400); y=[fn(t) for t in x]; ax.fill_between(x,y,[g(t) for t in x] if g else 0,color=c,alpha=al,lw=0,zorder=1,hatch=hatch)
        return s.op(go)
    def bars(s,fn,a,b,n,rule='left',c=B,al=.25,g=None):
        def go(ax):
            w=(b-a)/n
            for i in range(n):
                x0=a+i*w; q={'left':x0,'right':x0+w,'mid':x0+w/2}.get(rule)
                if rule=='trap': ax.add_patch(Polygon([(x0,0),(x0,fn(x0)),(x0+w,fn(x0+w)),(x0+w,0)],fc=c,alpha=al,zorder=1)); ax.add_patch(Polygon([(x0,0),(x0,fn(x0)),(x0+w,fn(x0+w)),(x0+w,0)],fc='none',ec=c,lw=1.2,zorder=2))
                else:
                    h=fn(q); ax.add_patch(Rectangle((x0,min(0,h)),w,abs(h),fc=c,alpha=al,zorder=1)); ax.add_patch(Rectangle((x0,min(0,h)),w,abs(h),fc='none',ec=c,lw=1.2,zorder=2))
        return s.op(go)
    def rect(s,x,y,w,h,fc=L,ec=K,lw=1.4,al=1,z=1):
        return s.op(lambda ax:ax.add_patch(Rectangle((x,y),w,h,fc=fc or "none",ec=ec,lw=lw,alpha=al,zorder=z)))
    def poly(s,ps,fc=L,ec=K,lw=1.5,al=1,z=1): return s.op(lambda ax:ax.add_patch(Polygon(ps,closed=True,fc=fc or "none",ec=ec or 'none',lw=lw,alpha=al,zorder=z)))
    def band(s,a,b,c='#e9e9e9',al=1): return s.op(lambda ax:ax.axvspan(a,b,color=c,alpha=al,zorder=0,lw=0))
    def hband(s,a,b,c='#e9e9e9',al=1): return s.op(lambda ax:ax.axhspan(a,b,color=c,alpha=al,zorder=0,lw=0))
    def ell(s,x,y,rx,ry,fc=None,ec=K,lw=1.6,al=1,z=3,ls='-',a=0,b=360):  # ellipse or arc (degrees): the round edge of a solid seen from the side
        t=np.radians(np.linspace(a,b,181)); X,Y=x+rx*np.cos(t),y+ry*np.sin(t)
        def go(ax):
            if fc: ax.fill(X,Y,fc=fc,ec='none',alpha=al,zorder=z)
            if ec: ax.plot(X,Y,color=ec,lw=lw,ls=ls,zorder=z+.1)
        return s.op(go)
    def sol(s,r,a,b,axis=0,k=.2,fc='#cfe2f5',ec=B,horiz=True,n=0,lw=2.2,hole=None,al=1):
        """A solid of revolution from the side: radius r(t) for t from a to b around the horizontal line y=axis (or the vertical line x=axis). hole: inner radius. n: thin rings in between."""
        t=np.linspace(a,b,160); q=np.array([r(u) for u in t],dtype=float); XY=(lambda u,v:(u,v)) if horiz else (lambda u,v:(v,u))
        def el(u,rad): w=np.linspace(0,2*np.pi,121); return XY(u+k*rad*np.cos(w),axis+rad*np.sin(w))
        def go(ax):
            X,Y=XY(np.r_[t,t[::-1]],np.r_[axis+q,(axis-q)[::-1]]); ax.fill(X,Y,fc=fc,ec='none',zorder=1,alpha=al)
            for u,v in((a,q[0]),(b,q[-1])):
                if v>1e-6: ax.fill(*el(u,v),fc=fc,ec='none',zorder=1,alpha=al)
            for sg in(1,-1): ax.plot(*XY(t,axis+sg*q),color=ec,lw=lw,zorder=3)
            for u in np.linspace(a,b,n+2)[1:-1]:  # thin rings: only the front half
                w=np.linspace(-np.pi/2,np.pi/2,60); v=r(u); ax.plot(*XY(u+k*v*np.cos(w),axis+v*np.sin(w)),color=ec,lw=.8,alpha=.6,zorder=2)
            if q[-1]>1e-6: ax.fill(*el(b,q[-1]),fc='white',ec='none',zorder=2.5,alpha=.35); ax.plot(*el(b,q[-1]),color=ec,lw=lw*.8,zorder=3)
            if q[0]>1e-6: w=np.linspace(np.pi/2,3*np.pi/2,60) if horiz else np.linspace(np.pi/2,3*np.pi/2,60); ax.plot(*XY(a+k*q[0]*np.cos(w),axis+q[0]*np.sin(w)),color=ec,lw=lw*.8,zorder=3)
            if hole is not None:
                hh=np.array([hole(u) for u in t],dtype=float); ax.fill(*el(b,hh[-1]),fc='white',ec=ec,lw=lw*.7,zorder=3.2)
                for sg in(1,-1): ax.plot(*XY(t,axis+sg*hh),color=ec,lw=1.2,ls=(0,(4,3)),zorder=2.8)
        return s.op(go)
    def disc(s,u,r,axis=0,d=.14,k=.2,fc='#fbe3cd',ec=O,horiz=True,inner=0,lw=1.9,z=5):  # one slice of it
        XY=(lambda p,v:(p,v)) if horiz else (lambda p,v:(v,p)); w=np.linspace(0,2*np.pi,121)
        def go(ax):
            e=lambda c,rad:XY(c+k*rad*np.cos(w),axis+rad*np.sin(w)); L0,R0=u-d/2,u+d/2
            ax.fill(*e(L0,r),fc=fc,ec=ec,lw=lw,zorder=z); ax.fill(*XY(np.array([L0,R0,R0,L0]),axis+np.array([r,r,-r,-r])),fc=fc,ec='none',zorder=z)
            for sg in(1,-1): ax.plot(*XY(np.array([L0,R0]),axis+sg*np.array([r,r])),color=ec,lw=lw,zorder=z)
            ax.fill(*e(R0,r),fc=fc,ec=ec,lw=lw,zorder=z)
            if inner: ax.fill(*e(R0,inner),fc='white',ec=ec,lw=lw,zorder=z)
        return s.op(go)
    def field(s,m,xs,ys,c=D,k=.38,lw=1.5):
        def go(ax):
            w,h=ax.get_window_extent().width,ax.get_window_extent().height; ux=w/(s.x[1]-s.x[0]); uy=h/(s.y[1]-s.y[0]); un=min((xs[1]-xs[0])*ux,(ys[1]-ys[0])*uy)
            for a in xs:
                for b in ys:
                    try: q=m(a,b)
                    except ZeroDivisionError: q=1e9
                    t=np.arctan2(q*uy,ux); dx=k*un*np.cos(t)/ux; dy=k*un*np.sin(t)/uy; ax.plot([a-dx,a+dx],[b-dy,b+dy],color=c,lw=lw,zorder=2,solid_capstyle='round')
        return s.op(go)
    def draw(s,ax):
        ax.set_xlim(*s.x); ax.set_ylim(*s.y)
        if s.eq: ax.set_aspect('equal')
        if not s.axes: ax.set_axis_off()
        else:
            for q in('top','right'): ax.spines[q].set_visible(False)
            y0=0 if s.y[0]<=0<=s.y[1] else s.y[0]; x0=0 if s.x[0]<=0<=s.x[1] else s.x[0]
            ax.spines['left'].set_position(('data',x0)); ax.spines['bottom'].set_position(('data',y0))
            ax.plot(1,y0,'>k',transform=ax.get_yaxis_transform(),clip_on=False,ms=5.5); ax.plot(x0,1,'^k',transform=ax.get_xaxis_transform(),clip_on=False,ms=5.5)
            ax.annotate('$'+s.xl+'$',(1,y0),xycoords=('axes fraction','data'),xytext=(9,0),textcoords='offset points',ha='left',va='center',fontsize=14); ax.annotate('$'+s.yl+'$',(x0,1),xycoords=('data','axes fraction'),xytext=(0,9),textcoords='offset points',ha='center',va='bottom',fontsize=14)
            def ticks(rng,given,step,o,other):
                if given is not None: return list(given)
                st=step or next(k for k in(.1,.2,.25,.5,1,2,5,10,20,25,50,100,200,500,1000,2000,5000,1e4) if (rng[1]-rng[0])/k<=9); a=np.ceil(rng[0]/st-1e-9)*st; v=[a+i*st for i in range(400) if a+i*st<rng[1]-1e-9*st]
                return [t for t in v if abs(t-o)>1e-9 and t>rng[0]+(rng[1]-rng[0])*.02 and t<rng[1]-(rng[1]-rng[0])*.02]
            for axis,rng,given,st,o,no in((ax.xaxis,s.x,s.xt,s.step,x0,s.nox),(ax.yaxis,s.y,s.yt,s.ystep,y0,s.noy)):
                v=[] if no else ticks(rng,given,st,o,0); pos=[t[0] if isinstance(t,tuple) else t for t in v]; axis.set_ticks(pos); axis.set_ticklabels([t[1] if isinstance(t,tuple) else num(round(t,8)) for t in v],fontsize=11.5)
            for lab in ax.get_xticklabels()+ax.get_yticklabels(): lab.set_bbox(dict(fc='white',ec='none',pad=.6,alpha=.85)); lab.set_zorder(5)
            if s.grid:
                for v in ax.get_xticks(): ax.axvline(v,color='#dddddd',lw=.8,zorder=.5)
                for v in ax.get_yticks(): ax.axhline(v,color='#dddddd',lw=.8,zorder=.5)
            ax.set_axisbelow(False); ax.xaxis.set_zorder(5); ax.yaxis.set_zorder(5)  # numbers on the axes stay readable where a curve crosses them
        for o in s.ops: o(ax)
        if s.title:
            fr=(max(s.x[0],min(0,s.x[1]))-s.x[0])/(s.x[1]-s.x[0]) if s.x[0]<=0<=s.x[1] else 0
            ax.set_title(s.title,fontsize=13.5,pad=6 if not s.axes else 30 if .12<fr<.88 else 16)  # above the name of the y-axis when that stands in the middle
def outline(shape,w,h=0):  # a slice seen from the front, on a base from 0 to w: points (along the base, up)
    if shape=='sq': h=w
    if shape in('sq','rect'): return [(0,0),(w,0),(w,h),(0,h)]
    if shape=='semi': return [(w/2-w/2*np.cos(t),w/2*np.sin(t)) for t in np.linspace(0,np.pi,41)]
    return {'eq':[(0,0),(w,0),(w/2,w*3**.5/2)],'hyp':[(0,0),(w,0),(w/2,w/2)],'leg':[(0,0),(w,0),(0,w)]}[shape]
class P3(P):
    """A panel with a solid in parallel projection: x to the right and a little forward, y to the back, z up. Later calls are drawn in front."""
    def __init__(s,x,y,title=None,ex=(.95,-.18),ey=(.62,.40),ez=(0,1)):
        P.__init__(s,x,y,title,axes=False,eq=True); s.e=(ex,ey,ez); s.k=2
    def q(s,x,y,z=0): return tuple(x*s.e[0][i]+y*s.e[1][i]+z*s.e[2][i] for i in(0,1))
    def face(s,ps,fc,ec=K,lw=1.4,al=1): s.k+=.01; k=s.k; Q=[s.q(*p) for p in ps]; return s.op(lambda ax:ax.add_patch(Polygon(Q,closed=True,fc=fc,ec=ec or 'none',lw=lw,alpha=al,zorder=k,joinstyle='round')))
    def ln(s,ps,c=K,lw=2,ls='-'): s.k+=.01; k=s.k; Q=[s.q(*p) for p in ps]; return s.op(lambda ax:ax.plot([p[0] for p in Q],[p[1] for p in Q],color=c,lw=lw,ls=ls,zorder=k,solid_capstyle='round'))
    def cur(s,fn,a,b,c=K,lw=2.4,ls='-'): return s.ln([fn(t) for t in np.linspace(a,b,80)],c,lw,ls)
    def base(s,fn,gn,a,b,fc='#dfe5ea'): t=np.linspace(a,b,60); return s.face([(u,fn(u),0) for u in t]+[(u,gn(u),0) for u in t[::-1]],fc,None)
    def ax3(s,xm,ym,zm=None,x0=0,y0=0,fs=14):
        for p,q,l in(((x0,0,0),(xm,0,0),'$x$'),((0,y0,0),(0,ym,0),'$y$'))+((((0,0,0),(0,0,zm),'$z$'),) if zm else ()):
            a,b=s.q(*p),s.q(*q); s.op(lambda ax,a=a,b=b:ax.annotate('',xy=b,xytext=a,arrowprops=dict(arrowstyle='-|>',color=K,lw=1.2,mutation_scale=11,shrinkA=0,shrinkB=0),zorder=1.9)); d=((b[0]-a[0])**2+(b[1]-a[1])**2)**.5 or 1; s.op(lambda ax,u=b[0]+(b[0]-a[0])/d*.3,v=b[1]+(b[1]-a[1])/d*.3,l=l:ax.text(u,v,l,fontsize=fs,ha='center',va='center',zorder=1.95))
        return s
    def t3(s,x,y,z,t,c=K,fs=14,**k): a=s.q(x,y,z); return s.txt(a[0],a[1],t,c=c,fs=fs,**k)
    def slx(s,x,lo,hi,shape='sq',h=0,d=.14,fc='#cfe2f5',ec=B,lw=1.3):  # a slab across the x-axis, thickness d, base from y=lo to y=hi
        O_=outline(shape,hi-lo,h); A=[(x-d/2,lo+u,z) for u,z in O_]; C=[(x+d/2,lo+u,z) for u,z in O_]; s.face(A,fc,ec,lw)
        for i in range(len(O_)):
            j=(i+1)%len(O_); s.face([A[i],A[j],C[j],C[i]],fc,ec if len(O_)<9 else fc,lw)
        return s.face(C,fc,ec,lw)
    def sly(s,y,lo,hi,shape='sq',h=0,d=.14,fc='#cfe2f5',ec=B,lw=1.3):  # across the y-axis, base from x=lo to x=hi
        O_=outline(shape,hi-lo,h); A=[(lo+u,y+d/2,z) for u,z in O_]; C=[(lo+u,y-d/2,z) for u,z in O_]; s.face(A,fc,ec,lw)
        for i in range(len(O_)):
            j=(i+1)%len(O_); s.face([A[i],A[j],C[j],C[i]],fc,ec if len(O_)<9 else fc,lw)
        return s.face(C,fc,ec,lw)
def fig(n,name,cap,panels,w=None,h=None,cols=None,wr=None,ws=.28,hs=.42):
    """n: figure number, name: file name, cap: caption, panels: list of P (one row unless cols says less)"""
    n=CTX.get('num',{}).get(name,n)  # the number comes from the order of the @fig lines in the text
    k=len(panels); cols=cols or k; rows=-(-k//cols); w=w or {1:6.6,2:10.6,3:13}.get(cols,13); h=h or 4.1*rows
    f,axs=plt.subplots(rows,cols,figsize=(w,h),squeeze=False,gridspec_kw=dict(wspace=ws,hspace=hs,**({'width_ratios':wr} if wr else {}))); axs=[a for r in axs for a in r]
    for a,p in zip(axs,panels): p.draw(a)
    for a in axs[k:]: a.set_axis_off()
    toks=re.findall(r'\$[^$]*\$\S*|\S+',cap); lines=[];cur=[];m=0; width=int(w*13.2)
    vis=lambda t:max(1,int(len(re.sub(r'[{}$^_\\ ]','',re.sub(r'\\[a-zA-Z]+','x',re.sub(r'\\d?frac','',t))))*.75)) if '$' in t else len(t)
    for t in toks:
        if cur and m+vis(t)+1>width: lines.append(' '.join(cur)); cur=[];m=0
        cur.append(t); m+=vis(t)+1
    if cur: lines.append(' '.join(cur))
    f.canvas.draw(); bb=f.get_tightbbox(f.canvas.get_renderer()); 
    f.text((bb.x0+bb.x1)/2/w,bb.y0/h-.16/h,r'$\mathbf{Figure\ '+str(n)+r'.}$  '+'\n'.join(lines),ha='center',va='top',fontsize=12.5,linespacing=1.5)
    os.makedirs(CTX['png'],exist_ok=True); path=f"{CTX['png']}/fig{n}-{name}.png"; f.savefig(path,dpi=150,bbox_inches='tight',pad_inches=.22,facecolor='white'); plt.close(f)
    from PIL import Image
    im=Image.open(path).convert('RGB'); w2=min(1600,im.width); im.resize((w2,round(im.height*w2/im.width)),Image.LANCZOS).save(f"{CTX['out']}/u{CTX['key'].replace('-','l')}-f{n}.webp",'WEBP',quality=90,method=4)
def table(rows,w=6.6,h=2.6,hl=(),colw=None,fs=14):
    """a panel with a table: rows of strings, first row = header; hl: {(row,col): color}"""
    r,c=len(rows),len(rows[0]); p=P((0,c),(0,r),axes=False); hl=dict(hl)
    for i,row in enumerate(rows):
        for j,t in enumerate(row): p.rect(j,r-1-i,1,1,fc='#f0f0f0' if i==0 else 'white',lw=1).txt(j+.5,r-.5-i,t,c=hl.get((i,j),K),fs=fs)
    return p
def signs(pts,rows,arrows=None,name=2.0,shape=False):
    """a panel with a sign chart. pts: labels of the boundary points; rows: [(name, '-++', marks)], marks: one letter per point, '0' zero, 'x' undefined, '.' nothing;
    arrows: '/\\\\-' one per interval for the last row (up, down, level); shape=True draws bowls ('u') and caps ('n') instead"""
    n=len(pts)+1; k=len(rows)+(1 if arrows else 0); W=name+n*2.2; p=P((0,W),(0,k+1.1),axes=False); X=lambda i:name+2.2*i
    p.arr((name,k+.35),(W,k+.35),K,1.6)
    for i,t in enumerate(pts): p.txt(X(i+1),k+.82,t,fs=14).seg((X(i+1),k+.25),(X(i+1),k+.45),K,1.8).seg((X(i+1),0),(X(i+1),k+.2),D,1,(0,(4,3)))
    for r,row in enumerate(rows):
        y=k-r-.5; last=r==len(rows)-1; p.txt(name-.25,y,row[0],ha='right',fs=15)
        if last and len(rows)>1: p.seg((0,y+.5),(W,y+.5),K,1.2)
        for i,c in enumerate(row[1]): p.rect(X(i)+.06,y-.42,2.08,.84,fc='#e4f2e4' if c=='+' else '#fbe6e2',ec='none').txt(X(i)+1.1,y,'+' if c=='+' else '−',c=G if c=='+' else R,fs=20)
        for i,c in enumerate(row[2] if len(row)>2 else ''):
            if c!='.': p.txt(X(i+1),y,'0' if c=='0' else '×',fs=14,bg=True,c=K if c=='0' else O)
    if arrows:
        y=.5; p.txt(name-.25,y,'$f$',ha='right',fs=15)
        for i,c in enumerate(arrows):
            x=X(i)+1.1
            if shape: p.op(lambda ax,x=x,s=1 if c=='u' else -1: ax.plot([x+.6*t/20 for t in range(-20,21)],[y+s*(.62*(t/20)**2-.3) for t in range(-20,21)],color=B,lw=3,solid_capstyle='round'))
            elif c=='-': p.arr((x-.6,y),(x+.6,y),B,2.6)
            else: s=1 if c=='/' else -1; p.arr((x-.6,y-.33*s),(x+.6,y+.33*s),B,2.6)
    return p
