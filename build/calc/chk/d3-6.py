C=Symbol('C',positive=True); X=Symbol('X',positive=True)
T=lambda f,g:eq(simplify(diff(f,X)-g(f)),0)
T(sqrt(sin(X)+C),lambda y:cos(X)/(2*y)); T(sqrt(X**3+C),lambda y:3*X**2/(2*y)); T(-1/(3*X**2+C),lambda y:6*X*y**2); T(log(2*X**2+C),lambda y:4*X*exp(-y)); T(C*X**2,lambda y:2*y/X); T(-1/(exp(X)+C),lambda y:exp(X)*y**2); T(C*exp(X**2/2)-3,lambda y:X*(y+3)); T(1+C*exp(X**2),lambda y:2*X*(y-1))
T((X**2/2+C)**Rational(1,4),lambda y:X/(4*y**3)); T((exp(2*X)/2+C)**Rational(1,3),lambda y:exp(2*X)/(3*y**2)); T(-1/(2*X**4+C),lambda y:8*X**3*y**2); T(log(exp(X)+C),lambda y:exp(X-y)); T(4+C*exp(sin(X)),lambda y:cos(X)*(y-4)); T(exp(-X**2/20),lambda y:-X*y/10); T(sqrt(X**2+C),lambda y:X/y)
