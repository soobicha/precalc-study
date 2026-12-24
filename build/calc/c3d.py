"""3D panels and maps for the Calculus 3 figures; used like P and P3 of cfig.py, inside fig(n, name, caption, [panels]).

  S3((-2,2),(-2,2),(0,8)).surf(lambda x,y:x*x+y*y).pt(1,1,2,'(1, 1, 2)')     a surface in a box with axes
  cmap(P((-3,3),(-3,3)),lambda x,y:x*x+y*y,[1,2,4])                          level curves on a flat panel
  vfield(P((-3,3),(-3,3)),lambda x,y:(-y,x))                                 arrows of a vector field

S3 draws far things first (every patch, curve piece and point has a depth), so a curve on a surface is hidden where the surface covers it.
view=(turn, tilt) in degrees: turn 0 looks along the y-axis, tilt 0 looks from the side, tilt 90 from straight above."""
import numpy as np
from matplotlib.patches import Polygon,FancyArrowPatch
from cfig import P,K,B,R,G,O,D,num
_STOPS=np.array([(0x1f,0x5f,0xa8),(0x6f,0xb1,0xdb),(0xcf,0xe6,0xd8),(0xf6,0xd5,0x8a),(0xd9,0x73,0x0d)])/255
def heat(t):  # low = blue, high = orange
    t=min(1,max(0,t))*4; i=min(3,int(t)); return _STOPS[i]*(1-t+i)+_STOPS[i+1]*(t-i)
def _hex(c): c=c.lstrip('#'); return np.array([int(c[i:i+2],16) for i in(0,2,4)])/255
class S3(P):
    def __init__(s,x,y,z,title=None,view=(-55,24),scale=(1,1,.8),box=True,pad=.2,ticks=True,step=(None,None,None),names=('x','y','z')):
        """x, y, z: ranges shown. scale: how long each axis is drawn. box: 'axes' for three arrows through the origin, True for a floor grid with axes at the edges, False for nothing"""
        s.r=(x,y,z); s.sc=scale; a,b=np.radians(view[0]),np.radians(view[1]); s.ct,s.st,s.cb,s.sb=np.cos(a),np.sin(a),np.cos(b),np.sin(b); s.items=[]; s.names=names; s.ticks=ticks; s.stp=step
        c=np.array([s.pr(u,v,w)[:2] for u in x for v in y for w in z]); lo,hi=c.min(0),c.max(0); P.__init__(s,(lo[0]-pad,hi[0]+pad),(lo[1]-pad,hi[1]+pad),title,axes=False,eq=True); s.floor=z[0]
        if box is True: s._box()
        elif box=='axes': s._axes()
    def pr(s,x,y,z):  # point -> across, up, distance from the eye (larger = nearer)
        u=[(q-(r[0]+r[1])/2)/(r[1]-r[0])*2*k for q,r,k in zip((x,y,z),s.r,s.sc)]; a=u[0]*s.ct-u[1]*s.st; d=u[0]*s.st+u[1]*s.ct  # d: away from the eye
        return a,u[2]*s.cb+d*s.sb,-d*s.cb+u[2]*s.sb
    def _put(s,dep,f): s.items.append((dep,len(s.items),f)); return s
    def face3(s,ps,fc,ec=None,lw=.5,al=1,lift=0):
        Q=[s.pr(*p) for p in ps]; return s._put(np.mean([q[2] for q in Q])+lift,lambda ax,z:ax.add_patch(Polygon([q[:2] for q in Q],closed=True,fc=fc,ec=ec or fc,lw=lw,alpha=al,zorder=z,joinstyle='round')))
    def surf(s,f,c=None,x=None,y=None,n=34,al=1,mesh=4,where=None,lift=0,line=.7):
        """z = f(x, y). c: one color, or None for colors by height. mesh: a dark line on every so many patches (0: none). where(x, y): only this part of the plane"""
        x,y=x or s.r[0],y or s.r[1]; return s.psurf(lambda u,v:(u,v,f(u,v)),x,y,c,n,al,mesh,where,lift,line)
    def psurf(s,r,u,v,c=None,n=34,al=1,mesh=4,where=None,lift=0,line=.7):
        """r(u, v) = (x, y, z)"""
        nu,nv=(n,n) if np.isscalar(n) else n; U,V=np.linspace(*u,nu+1),np.linspace(*v,nv+1); T=[[np.array(r(a,b),dtype=float) for b in V] for a in U]; z0,z1=s.r[2]
        def on(q): return np.all(np.isfinite(q)) and z0-1e-6<=q[2]<=z1+1e-6
        for i in range(nu):
            for j in range(nv):
                q=[T[i][j],T[i+1][j],T[i+1][j+1],T[i][j+1]]
                if where and not where((U[i]+U[i+1])/2,(V[j]+V[j+1])/2): continue
                if not all(on(p) for p in q):
                    if not any(on(p) for p in q) or not all(np.all(np.isfinite(p)) for p in q): continue
                    q=_clip(_clip(q,z1,1),z0,-1)
                    if len(q)<3: continue
                w=[(p-[a[0] for a in s.r])/[a[1]-a[0] for a in s.r]*s.sc for p in q]; N=np.cross(w[1]-w[0],w[2]-w[0]); L=np.linalg.norm(N); N=N/L if L>1e-12 else np.array([0,0,1.]); sh=.80+.20*abs(N@np.array([.35,-.45,.82]))
                col=(_hex(c) if c else heat((np.mean([p[2] for p in q])-z0)/(z1-z0)))*sh; s.face3(q,tuple(col),None,.6 if al==1 else 0,al,lift)
        if mesh:
            for i in range(0,nu+1,mesh): s.cur(lambda t,a=U[i]:r(a,t),*v,c='#333333',lw=line,n=nv,lift=.012+lift,where=(lambda t,a=U[i]:where(a,t)) if where else None,al=.55)
            for j in range(0,nv+1,mesh): s.cur(lambda t,b=V[j]:r(t,b),*u,c='#333333',lw=line,n=nu,lift=.012+lift,where=(lambda t,b=V[j]:where(t,b)) if where else None,al=.55)
        return s
    def cur(s,r,a,b,c=R,lw=2.6,ls='-',n=140,lift=.05,where=None,al=1,arrow=False):
        """the curve r(t) = (x, y, z). lift: how much it is moved toward the eye so that the surface under it doesn't cover it; 9 = always in front"""
        t=np.linspace(a,b,n+1); Q=[np.array(r(q),dtype=float) for q in t]; ok=lambda p:np.all(np.isfinite(p)) and s.r[2][0]-1e-6<=p[2]<=s.r[2][1]+1e-6
        for i in range(n):
            if not(ok(Q[i]) and ok(Q[i+1])) or where and not(where(t[i]) and where(t[i+1])): continue
            p,q=s.pr(*Q[i]),s.pr(*Q[i+1]); s._put((p[2]+q[2])/2+lift,lambda ax,z,p=p,q=q:ax.plot([p[0],q[0]],[p[1],q[1]],color=c,lw=lw,ls='-',alpha=al,zorder=z,solid_capstyle='round')) if ls=='-' or i%4<2 else None
        if arrow: s.arr3(Q[-3],Q[-1],c,lw,lift=lift)
        return s
    def seg3(s,p,q,c=K,lw=2,ls='-',lift=.03,n=24): p,q=np.array(p,float),np.array(q,float); return s.cur(lambda t:p+(q-p)*t,0,1,c,lw,ls,n if ls=='-' else 40,lift)
    def arr3(s,p,q,c=K,lw=2.4,t=None,dx=8,dy=6,fs=13.5,lift=.12,ms=15):
        a,b=s.pr(*p),s.pr(*q)
        def go(ax,z):
            ax.add_patch(FancyArrowPatch(a[:2],b[:2],arrowstyle='-|>',color=c,lw=lw,mutation_scale=ms,shrinkA=0,shrinkB=0,zorder=z))
            if t: ax.annotate(t,b[:2],xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha='left' if dx>=0 else 'right',va='center',zorder=900,bbox=dict(fc='white',ec='none',pad=.8,alpha=.7))
        return s._put((a[2]+b[2])/2+lift,go)
    def pt(s,x,y,z,t=None,c=K,dx=8,dy=8,ms=7,fs=13,lift=.15):
        a=s.pr(x,y,z)
        def go(ax,k):
            ax.plot([a[0]],[a[1]],'o',color=c,ms=ms,zorder=k)
            if t: ax.annotate(t,a[:2],xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha='left' if dx>=0 else 'right',va='center',zorder=900,bbox=dict(fc='white',ec='none',pad=.8,alpha=.7))
        return s._put(a[2]+lift,go)
    def t3(s,x,y,z,t,c=K,fs=13.5,dx=0,dy=0,ha='center',bg=True):
        a=s.pr(x,y,z); return s._put(99,lambda ax,k:ax.annotate(t,a[:2],xytext=(dx,dy),textcoords='offset points',color=c,fontsize=fs,ha=ha,va='center',zorder=900,bbox=dict(fc='white',ec='none',pad=.8,alpha=.75) if bg else None))
    def plane(s,p,u,v,c=O,al=.35,ec=None):  # the parallelogram p + a u + b v with a, b from -1 to 1
        p,u,v=(np.array(q,float) for q in(p,u,v)); return s.face3([p+u+v,p+u-v,p-u-v,p-u+v],c,ec or c,1.2,al,.03)
    def _tk(s,i):
        a,b=s.r[i]; st=s.stp[i] or next(k for k in(.1,.2,.25,.5,1,2,5,10,20,25,50,100,200,500,1000) if (b-a)/k<=5); f=np.ceil(a/st-1e-9)*st; return [f+k*st for k in range(60) if f+k*st<=b+1e-9]
    def _box(s):
        (x0,x1),(y0,y1),(z0,z1)=s.r; ln=lambda p,q,c,lw,dep=-99:s._put(dep,lambda ax,z,a=s.pr(*p),b=s.pr(*q):ax.plot([a[0],b[0]],[a[1],b[1]],color=c,lw=lw,zorder=z))
        for v in s._tk(0): ln((v,y0,z0),(v,y1,z0),'#dddddd',.8)
        for v in s._tk(1): ln((x0,v,z0),(x1,v,z0),'#dddddd',.8)
        yf=y0 if s.pr(x0,y0,z0)[2]>s.pr(x0,y1,z0)[2] else y1; xf=x0 if s.pr(x0,y0,z0)[2]>s.pr(x1,y0,z0)[2] else x1; L=[(xf,yf),(x0+x1-xf,yf),(xf,y0+y1-yf),(x0+x1-xf,y0+y1-yf)]; xz,yz=min(L,key=lambda q:s.pr(*q,z0)[0])
        for p,q in(((x0,yf,z0),(x1,yf,z0)),((xf,y0,z0),(xf,y1,z0)),((xz,yz,z0),(xz,yz,z1))): ln(p,q,'#444444',1.1)
        cen=s.pr((x0+x1)/2,(y0+y1)/2,z0)
        def lab(p,t,fs,k):
            a=s.pr(*p); d=np.array([a[0]-cen[0],a[1]-cen[1]]); return a,d
        def put(p,t,off,fs,it=False): a=s.pr(*p); s._put(-98,lambda ax,z:ax.annotate(t,a[:2],xytext=off,textcoords='offset points',fontsize=fs,color='#333333',ha='center',va='center',zorder=z))
        a,b,c=(np.array(s.pr(*q)[:2]) for q in((x0,yf,z0),(x1,yf,z0),((x0+x1)/2,y0+y1-yf,z0))); ox=np.array([0,-1.]) if True else 0
        dirx=np.array(s.pr((x0+x1)/2,yf,z0)[:2])-np.array(cen[:2]); diry=np.array(s.pr(xf,(y0+y1)/2,z0)[:2])-np.array(cen[:2]); dirx,diry=(q/(np.linalg.norm(q) or 1) for q in(dirx,diry))
        if s.ticks:
            for v in s._tk(0): put((v,yf,z0),num(round(v,6)),tuple(dirx*12),10.5)
            for v in s._tk(1): put((xf,v,z0),num(round(v,6)),tuple(diry*12),10.5)
            for v in s._tk(2):
                if v>z0+1e-9: put((xz,yz,v),num(round(v,6)),(-12,0),10.5)
        k=27 if s.ticks else 13; put(((x0+x1)/2,yf,z0),f'${s.names[0]}$',tuple(dirx*k),14); put((xf,(y0+y1)/2,z0),f'${s.names[1]}$',tuple(diry*k),14); put((xz,yz,z1),f'${s.names[2]}$',(0,11),14)
    def _axes(s):  # three arrows through the origin, on the negative side a thin line
        for i,nm in enumerate(s.names):
            lo,hi=s.r[i]; e=lambda v:tuple(v if j==i else 0 for j in range(3))
            if lo<0: s.seg3(e(lo),(0,0,0),'#999999',1,lift=0)
            s.seg3((0,0,0),e(hi*.97),'#444444',1.3,lift=0); s.arr3(e(hi*.93),e(hi*1.03),'#444444',1.3,f'${nm}$',dx=5,dy=4,fs=14,lift=.02,ms=11)
            if s.ticks:
                for v in s._tk(i):
                    if abs(v)>1e-9 and v<hi*.95: a=s.pr(*e(v)); s._put(a[2]+.02,lambda ax,z,a=a,v=v,i=i:(ax.plot([a[0]],[a[1]],'o',color='#444444',ms=2.6,zorder=z),ax.annotate(num(round(v,6)),a[:2],xytext=((-9,0) if i==2 else (0,-9)),textcoords='offset points',fontsize=10,color='#444444',ha='center',va='center',zorder=z)))
    def draw(s,ax):
        P.draw(s,ax); it=sorted(s.items,key=lambda q:(q[0],q[1]))
        for k,(_,_,f) in enumerate(it): f(ax,1+k*8/len(it))
def _clip(q,z,sg):  # cut a polygon at the height z (sg 1: keep what is below)
    o=[]
    for a,b in zip(q,[*q[1:],q[0]]) if len(q) else ():
        ia,ib=sg*(z-a[2])>=-1e-9,sg*(z-b[2])>=-1e-9
        if ia: o.append(a)
        if ia!=ib: o.append(a+(b-a)*(z-a[2])/(b[2]-a[2]))
    return o
def cmap(p,f,levels,c=None,lw=2,lab=True,fill=False,n=260,fs=11.5,colors=None,fmt=None,x=None,y=None):
    """level curves f(x, y) = k on a flat panel p. Colors go from blue (low) to orange (high) unless c is given; fill: also color the ground"""
    levels=sorted(levels); lo,hi=levels[0],levels[-1]; col=colors or [c or tuple(heat((k-lo)/((hi-lo) or 1))*.82) for k in levels]
    def go(ax):
        X,Y=np.meshgrid(np.linspace(*(x or p.x),n),np.linspace(*(y or p.y),n))
        with np.errstate(all='ignore'): Z=np.array(np.vectorize(f,otypes=[float])(X,Y)); Z[~np.isfinite(Z)]=np.nan
        if fill:
            from matplotlib.colors import LinearSegmentedColormap
            ax.contourf(X,Y,Z,levels=60,cmap=LinearSegmentedColormap.from_list('h',[tuple(q) for q in _STOPS]),alpha=.35,zorder=.4)
        cs=ax.contour(X,Y,Z,levels=levels,colors=col,linewidths=lw,linestyles='solid',zorder=2)
        if lab: ax.clabel(cs,fmt=fmt or (lambda v:num(round(v,4))),fontsize=fs,inline=True,inline_spacing=3)
    return p.op(go)
def vfield(p,F,n=9,c=B,k=.85,lw=1.5,same=False,xs=None,ys=None,ms=9,color=False,al=1):
    """arrows of the vector field F(x, y) = (P, Q); each starts at its point. The longest is k grid steps long; same: all equally long (then color=True shows the length); xs, ys: the points instead of n by n"""
    g=lambda r:list(np.linspace(r[0]+(r[1]-r[0])/(2*n),r[1]-(r[1]-r[0])/(2*n),n)); xs,ys=xs or g(p.x),ys or g(p.y)
    def go(ax):
        V=[(a,b,*map(float,F(a,b))) for a in xs for b in ys]; M=[np.hypot(q[2],q[3]) for q in V]; m=max([v for v in M if np.isfinite(v)] or [1]) or 1; st=min(np.diff(sorted(xs)).min(),np.diff(sorted(ys)).min())
        for (a,b,u,v),r in zip(V,M):
            if not np.isfinite(r): continue
            if r<1e-9*m: ax.plot([a],[b],'o',color=D,ms=2.5,zorder=3); continue
            q=k*st/(r if same else m); ax.add_patch(FancyArrowPatch((a,b),(a+u*q,b+v*q),arrowstyle='-|>',color=tuple(heat(r/m)*.85) if color else c,lw=lw,mutation_scale=ms*min(1,.45+.55*(1 if same else r/m)),shrinkA=0,shrinkB=0,alpha=al,zorder=3,clip_on=False))
    return p.op(go)
def gmap(p,f=lambda x,y:(x,y),x=(-2,2),y=(-2,2),n=8,c=B,c2=None,lw=1.2,al=.8,cell=None):
    """a square grid after the map f(x, y) = (u, v): images of the vertical lines in c, of the horizontal lines in c2. cell=(x0, y0, side): also fill the image of this square"""
    t=np.linspace(0,1,81)
    def go(ax):
        for i in range(n+1):
            a=x[0]+(x[1]-x[0])*i/n; b=y[0]+(y[1]-y[0])*i/n
            for q,k in(([f(a,y[0]+(y[1]-y[0])*s) for s in t],c),([f(x[0]+(x[1]-x[0])*s,b) for s in t],c2 or c)): ax.plot([w[0] for w in q],[w[1] for w in q],color=k,lw=lw,alpha=al,zorder=2)
        if cell:
            a,b,d=cell; q=[f(a+d*s,b) for s in t]+[f(a+d,b+d*s) for s in t]+[f(a+d-d*s,b+d) for s in t]+[f(a,b+d-d*s) for s in t]; ax.add_patch(Polygon(q,closed=True,fc=O,ec=O,lw=1.6,alpha=.4,zorder=1.8))
    return p.op(go)
