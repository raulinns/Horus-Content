const assert=require('assert');
const {parseSchedule,analyzeSchedule,BPlus,lockTrace}=require('../simulators.js');
let seed=17;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2**32;};
for(let n=3;n<=8;n++)for(let trial=0;trial<15;trial++){
 const tree=new BPlus(n),keys=Array.from({length:70},(_,i)=>i+1).sort(()=>rand()-.5),set=new Set();
 for(const k of keys){tree.insert(k);set.add(k);assert.deepEqual(tree.validate(),[...set].sort((a,b)=>a-b));}
 for(const k of [...keys].sort(()=>rand()-.5)){tree.delete(k);set.delete(k);assert.deepEqual(tree.validate(),[...set].sort((a,b)=>a-b));}
 assert(tree.root.leaf);assert.equal(tree.root.keys.length,0);
}
const samples=[
 ['R1(X);R3(Y);R3(X);W3(Y);R2(Y);R1(Y);W3(X);R2(X);C1;C2;C3',false,false,false],
 ['R1(X);R2(Z);R1(Z);R3(X);R3(Y);W1(X);C1;W3(Y);C3;R2(Y);W2(Z);W2(Y);C2',true,true,true],
 ['R1(X);R2(Z);R1(Z);R3(X);R3(Y);W1(X);W3(Y);R2(Y);W2(Z);W2(Y);C1;C2;C3',true,false,false]
];
for(const [s,cs,r,c]of samples){const a=analyzeSchedule(parseSchedule(s));assert.equal(!!a.order,cs);assert.equal(a.recoverable,r);assert.equal(a.cascadeless,c);}
let a=analyzeSchedule(parseSchedule('W1(X);W2(X);W1(X);C1;C2'));assert(!a.order);assert.deepEqual(a.viewOrder,['2','1']);
assert.throws(()=>parseSchedule('R1(X);C1;W1(X)'));
const schedule=parseSchedule('R1(A);R2(A);R3(B);W1(A);R2(C);R2(B);C3;W2(B);C2;W1(C);C1');
for(const mode of ['basic','die','wound']){const f=lockTrace(schedule,mode);assert.equal(f.at(-1).event,'Selesai');assert.deepEqual(f.at(-1).locks,{});if(mode==='wound')assert(f.some(x=>x.event==='ABORT T2'));if(mode==='die')assert(!f.some(x=>x.event.startsWith('ABORT')));}
const dl=lockTrace(parseSchedule('R1(A);R2(B);W1(B);W2(A);C1;C2'));assert.equal(dl.at(-1).event,'DEADLOCK');
for(const mode of ['die','wound'])assert.equal(lockTrace(parseSchedule('R1(A);R2(B);W1(B);W2(A);C1;C2'),mode).at(-1).event,'Selesai');
const look=lockTrace(parseSchedule('R1(X);W2(X);W2(Y);W3(Y);W1(X);C1;C2;C3'),'basic',true);assert(look[1].event.startsWith('XL1(X)'));assert.equal(look.at(-1).event,'Selesai');
const auto=lockTrace(schedule);const done=auto.filter(f=>/; [RW]\d/.test(f.event)).map(f=>f.event.split('; ')[1]);assert.deepEqual(done,['R1(A)','R2(A)','R3(B)','R2(C)','R2(B)','W2(B)','W1(A)','W1(C)']);
console.log('PASS: B+-tree invariants 12.600 mutations, 3 source schedules, blind-write view equivalence, parser errors, 2PL waits, look-ahead, deadlock, wait-die and wound-wait.');
