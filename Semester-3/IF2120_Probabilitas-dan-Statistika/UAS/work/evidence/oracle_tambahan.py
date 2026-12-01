import numpy as np
from scipy import stats as st
N=st.norm; C=st.chi2
# UAS16/17 no7: classes 0-0.9,...,6-6.9 freq
o=np.array([8,6,3,2,3,4,4]); print(o.sum())
edges=np.array([-np.inf,0.95,1.95,2.95,3.95,4.95,5.95,np.inf]) # continuity? classes 0.0-0.9 => boundaries -0.05? use .95 etc? 
for mu,sd in [(1.8,.4)]:
    cdf=N.cdf((np.array([-np.inf,0.95,1.95,2.95,3.95,4.95,5.95,np.inf])-mu)/sd); pr=np.diff(cdf); e=30*pr
    print("e",e.round(3))
# alt: classes with boundaries -0.05, 0.95 ... 
cdf=N.cdf((np.array([-np.inf,0.95,1.95,2.95,3.95,4.95,5.95,np.inf])-1.8)/0.4)
# pooled: first class, second class, rest
e=30*np.diff(cdf); print("e pooled last5",e[2:].sum(), e[:2])
# sample mean sd of grouped data (midpoints 0.45,...)
mid=np.array([.45,1.45,2.45,3.45,4.45,5.45,6.45]); m=(o*mid).sum()/30; v=((o*mid**2).sum()-30*m**2)/29; print("grouped mean",m,"sd",np.sqrt(v))
# t crit table check
for v in (5,9,11,14,19,24,29): print(v, round(st.t.ppf(.95,v),3), round(st.t.ppf(.975,v),3))
for a in (.04,.02,.005): print(a, round(N.ppf(1-a),3), round(N.ppf(1-a/2),3))
print("chi2 crit df19 .05",C.ppf(.95,19), C.ppf(.05,19),C.ppf(.10,19), C.ppf(.95,4))
print("t crit 7 .05",st.t.ppf(.95,7), st.t.ppf(.90,7), "df11 .01",st.t.ppf(.99,11),st.t.ppf(.975,11), "t .005 9",st.t.ppf(.995,9))
print("binom", st.binom.cdf(3,10,[.6,.3,.4,.5]), st.binom.cdf(8,15,.7))
print("f.05(10,13)",st.f.ppf(.95,10,13),"f.05(9,14)",st.f.ppf(.95,9,14))
print("UAS 2016/17 no2 chi:",19*20/8, C.ppf(.95,19), C.sf(19*20/8,19))
print("UAS 24/25 no1 DS skip")
