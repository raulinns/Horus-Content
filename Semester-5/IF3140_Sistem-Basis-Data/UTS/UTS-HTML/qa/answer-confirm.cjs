const {chromium}=require('/home/raulin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {BPlus,analyzeSchedule,parseSchedule}=require('../simulators.js');
const assert=require('assert'),path=require('path'),fs=require('fs');
// Academic examples: preserve transaction order, distinguish conflict/view and recovery.
for(const [s,want]of [
 ['R1(Z);W1(Y);R2(Y);W2(X);W1(X);W2(X);C1;C2',[false,true,true,false]],
 ['R1(X);W1(X);R1(Y);W1(Y);C1;R2(X);R2(Y);W2(X);R3(X);C2;W3(X);C3',[true,true,true,false]],
 ['R1(X);W1(X);R1(Y);W1(Y);R2(X);R2(Y);W2(X);C2;C1;R3(X);W3(X);C3',[true,true,false,false]],
 ['R1(X);R2(X);W1(X);R1(Y);W1(Y);R2(Y);W2(X);C1;C2;R3(X);W3(X);C3',[false,false,true,false]],
 ['R1(X);R2(Z);R1(Z);R3(X);R3(Y);W1(X);W3(Y);R2(Y);W2(Z);W2(Y);C1;C3;C2',[true,true,true,false]]
 ]){const a=analyzeSchedule(parseSchedule(s));assert.deepEqual([!!a.order,!!a.viewOrder,a.recoverable,a.cascadeless],want);}
const t=new BPlus(3),code=c=>c.charCodeAt(0),shape=n=>n.leaf?'['+n.keys.map(x=>String.fromCharCode(x)).join(',')+']':'['+n.keys.map(x=>String.fromCharCode(x)).join(',')+']('+n.children.map(shape).join('|')+')';
for(const c of 'afjmrtvxz')t.insert(code(c));
assert.equal(shape(t.root),'[r]([j]([a,f]|[j,m])|[v,z]([r,t]|[v,x]|[z]))');
for(const c of 'gnwy')t.insert(code(c));
assert.equal(shape(t.root),'[r]([j]([g]([a,f]|[g])|[n]([j,m]|[n]))|[x]([v]([r,t]|[v,w])|[z]([x,y]|[z])))');
t.delete(code('x'));assert.equal(shape(t.root),'[r]([j]([g]([a,f]|[g])|[n]([j,m]|[n]))|[y]([v]([r,t]|[v,w])|[z]([y]|[z])))');
(async()=>{
 const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:1440,height:1000}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof studyNavigate==='function');await p.evaluate(()=>document.fonts.ready);await p.addStyleTag({content:'html{scroll-behavior:auto!important}'});
 await p.evaluate(()=>studyNavigate('docs-M1-3'));
 await p.locator('#docs-M1-3 .source-options input').nth(0).check();await p.locator('#docs-M1-3 .source-options input').nth(1).check();await p.locator('#docs-M1-3 .source-options input').nth(2).check();
 await p.locator('#docs-M1-3 .check-source-answer').click();assert((await p.locator('#docs-M1-3 .source-answer-feedback').textContent()).includes('Jawaban tepat'));
 await p.locator('#docs-M1-3 .source-answer-widget').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'answers-pg-desktop.png')});
 await p.locator('#reading-settings summary').click();await p.locator('#reading-width-number').fill('1173');await p.locator('#reading-width-number').press('Enter');await p.reload();await p.waitForFunction(()=>typeof studyNavigate==='function');assert.equal(await p.locator('#reading-width-number').inputValue(),'1173');
 await p.setViewportSize({width:390,height:844});await p.evaluate(()=>studyNavigate('docs-M5-9'));await p.locator('#draft-docs-M5-9').fill('Graph berputar tetapi urutan view T1,T2 tetap sah.');await p.locator('#docs-M5-9 .check-source-answer').click();
 assert(await p.locator('#answer-docs-M5-9').isVisible());await p.locator('#docs-M5-9 .check-source-answer').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'answers-essay-mobile.png')});
 await p.evaluate(()=>studyNavigate('docs-M2-4'));assert.equal(await p.locator('#docs-M2-4 .source-options input:disabled').count(),1);
 await p.locator('#theme').click();await p.locator('#docs-M2-4 .source-options').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'answers-pg-mobile-dark.png')});
 assert(!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));assert.equal(await p.locator('[data-math-error]').count(),0);assert.deepEqual(errors,[]);
 const result={status:'pass',academic_schedule_fixtures:5,latest_btree_states:3,physical_pg_click:true,physical_essay_click:true,numeric_width_persists:true,damaged_option_excluded:true,mobile_overflow:false,errors};
 fs.writeFileSync(path.join(__dirname,'answer-confirm-results.json'),JSON.stringify(result,null,2));console.log(result);
 }finally{await b.close();}
})();
