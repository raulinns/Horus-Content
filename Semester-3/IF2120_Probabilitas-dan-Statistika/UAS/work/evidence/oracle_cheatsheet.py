from scipy import stats as st
import numpy as np
print("Soal1 t",(52-50)/(8/4), st.t.ppf(.975,15), 52-2.131*2,52+2.131*2)
print("S2", .05/np.sqrt(.24/200), st.norm.sf(1.44))
print("S3", 24*2.03/1.15, st.chi2.ppf(.95,24), st.chi2.sf(24*2.03/1.15,24), st.chi2.ppf(.99,24), st.chi2.ppf(.975,24))
t=2.4/(3.1/np.sqrt(10)); print("S4",t, st.t.ppf(.975,9), 2*st.t.sf(t,9), st.t.ppf(.98,9), st.t.ppf(.985,9))
print("S5", 9/11.56, st.f.ppf(.95,11,14), 1/st.f.ppf(.95,14,11), st.f.ppf(.95,14,11))
print("S6",1.96**2/(4*.03**2))
print("S7",st.chi2.ppf(.95,6))
print("S8", .5*4/3,(.5*4/3)**2)
