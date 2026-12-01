import numpy as np
from scipy import stats as st
def r(x,n=4): return round(float(x),n)
def fit(x,y,name,xp=None):
    x=np.array(x,float); y=np.array(y,float); n=len(x)
    sx,sy,sxy,sxx,syy=x.sum(),y.sum(),(x*y).sum(),(x*x).sum(),(y*y).sum()
    Sxx=sxx-sx**2/n; Sxy=sxy-sx*sy/n; Syy=syy-sy**2/n
    b1=Sxy/Sxx; b0=y.mean()-b1*x.mean()
    sst=Syy; ssr=b1*Sxy; sse=sst-ssr; R2=1-sse/sst; rr=Sxy/np.sqrt(Sxx*Syy)
    s2=sse/(n-2)
    print("==",name,"n",n,"sumx",sx,"sumy",sy,"sumxy",sxy,"sumx2",sxx,"sumy2",syy)
    print(" xbar",r(x.mean(),5),"ybar",r(y.mean(),5),"Sxx",r(Sxx,5),"Sxy",r(Sxy,5),"Syy",r(Syy,5))
    print(" b1",r(b1,5),"b0",r(b0,5),"SST",r(sst,4),"SSR",r(ssr,4),"SSE",r(sse,4),"R2",r(R2,5),"r",r(rr,5),"s2",r(s2,5),"s",r(np.sqrt(s2),5))
    se_b1=np.sqrt(s2/Sxx); t1=b1/se_b1; se_b0=np.sqrt(s2*sxx/(n*Sxx)); t0=b0/se_b0
    tc=st.t.ppf(.975,n-2)
    print(" se_b1",r(se_b1,5),"t1",r(t1,4),"P2",r(2*st.t.sf(abs(t1),n-2),5),"tcrit",r(tc,4),"CI b1",r(b1-tc*se_b1,4),r(b1+tc*se_b1,4))
    print(" se_b0",r(se_b0,5),"t0",r(t0,4),"CI b0",r(b0-tc*se_b0,4),r(b0+tc*se_b0,4))
    F=ssr/s2; print(" F",r(F,4),"=t1^2",r(t1**2,4))
    if xp is not None:
        for x0 in xp:
            yh=b0+b1*x0; d=(x0-x.mean())**2/Sxx
            print(" x0",x0,"yhat",r(yh,4),"CI mean +-",r(tc*np.sqrt(s2)*np.sqrt(1/n+d),4),"->",r(yh-tc*np.sqrt(s2)*np.sqrt(1/n+d),3),r(yh+tc*np.sqrt(s2)*np.sqrt(1/n+d),3),"PI +-",r(tc*np.sqrt(s2)*np.sqrt(1+1/n+d),4),"->",r(yh-tc*np.sqrt(s2)*np.sqrt(1+1/n+d),3),r(yh+tc*np.sqrt(s2)*np.sqrt(1+1/n+d),3))
    return b0,b1
fit([5,3,10,4,4,6],[22,11,50,25,30,35],"UAS20/21 no12",[12])
fit([5,3,10,4,6],[12,11,30,15,24],"UAS21/22 R2",[14,2,7])
fit([0,10,20,30,40,50],[31,32,47,79,89,85],"UAS18/19",[45])
fit([10,15,8,12,20,5,18],[200,240,180,220,270,160,260],"UAS24/25 no5",[14])
fit([4.3,4.5,5.9,5.6,6.1,5.2,3.8,2.1,7.5],[126,121,116,118,114,118,132,141,108],"11.13 / UAS24/25 no6",[4.8])
fit([77,50,71,72,81,94,96,99,67],[82,66,78,34,47,85,99,99,68],"11.2",[85])
x9=[40,20,25,20,30,50,40,20,50,40,25,50]; y9=[385,400,395,365,475,440,490,420,560,525,480,510]
fit(x9,y9,"11.9",[35])
# 11.14 summary
n,xb,yb,sxx,sxy=12,4,12,232,318
b1=(sxy-n*xb*yb)/(sxx-n*xb**2); b0=yb-b1*xb; print("== 11.14 b1",b1,"b0",b0)
n,xb,yb,sxx,sxy=12,34.9,55.9,15917,23537
b1=(sxy-n*xb*yb)/(sxx-n*xb**2); b0=yb-b1*xb; print("== UAS21/22 R3 Sxx",sxx-n*xb**2,"Sxy",sxy-n*xb*yb,"b1",r(b1,5),"b0",r(b0,4))
# correlation tests 11.13
x=np.array([4.3,4.5,5.9,5.6,6.1,5.2,3.8,2.1,7.5]); y=np.array([126,121,116,118,114,118,132,141,108])
rr=np.corrcoef(x,y)[0,1]; t=rr*np.sqrt(7)/np.sqrt(1-rr**2); print("11.13 r",r(rr,5),"r^2",r(rr**2,5),"t",r(t,3))
# Fisher z
z=np.arctanh(rr); print("fisher z",r(z,4))
# transformation: author example exponential y=a e^{bx}: choose x=1..6, y=
xs=np.array([1,2,3,4,5,6.]); ys=np.array([2.7,4.1,6.8,10.9,18.0,29.5])
lx=np.log(ys); n=6; b1=((xs*lx).sum()-xs.sum()*lx.sum()/n)/((xs**2).sum()-xs.sum()**2/n); b0=lx.mean()-b1*xs.mean()
print("exp model: b1",r(b1,5),"b0",r(b0,5),"a",r(np.exp(b0),4),"yhat(7)",r(np.exp(b0+b1*7),3), "yhat(3.5)",r(np.exp(b0+b1*3.5),3))
fit(xs,lx,"ln y vs x",[3.5])
# power example
