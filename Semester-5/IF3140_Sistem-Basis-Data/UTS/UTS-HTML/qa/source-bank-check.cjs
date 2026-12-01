const {chromium}=require('/home/raulin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('assert'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 const p=await b.newPage({viewport:{width:1440,height:1000}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>typeof window.studyNavigate==='function');
 assert.equal(await p.locator('#final-drill,.quiz,[data-route="final-drill"],a[href="#final-drill"]').count(),0);
 assert.equal(await p.locator('.bundle-question').count(),30);assert.equal(await p.locator('.docs-question').count(),47);
 for(const mid of ['M1','M2','M3','M4','M5','M6'])assert.equal(await p.locator('#bank-'+mid+' .bundle-question').count(),5);
 assert.equal(await p.locator('.check-source-answer').count(),77);
 const ids=await p.locator('.source-question').evaluateAll(es=>es.map(e=>e.id));
 for(const mid of ['M1','M2','M3','M4','M5','M6']){
  const years=await p.locator('#bank-'+mid+' .bundle-question .question-ref').allTextContents();
  const nums=years.map(x=>+x.match(/20\d{2}/)[0]);assert.deepEqual(nums,[...nums].sort((a,b)=>b-a));
 }

 for(const id of ids){await p.evaluate(id=>studyNavigate(id),id);await p.waitForFunction(id=>{const q=document.getElementById(id);return q.open&&!q.closest('[id^="latihan-"]').hidden},id);assert.equal(await p.locator('.material:visible').count(),1);
 const card=p.locator('#'+id),answers=card.locator('.source-answer');
 assert.equal(await answers.isVisible(),false);await card.locator('.check-source-answer').evaluate(e=>e.click());assert.equal(await answers.isVisible(),true);assert((await answers.textContent()).length>200);
 const choices=card.locator('.source-options input:not(:disabled)');if(await choices.count()){
  assert((await card.locator('.source-answer-feedback').textContent()).includes('belum tepat'));
  await choices.evaluateAll(es=>es.forEach(e=>e.checked=e.dataset.correct==='true'));await card.locator('.check-source-answer').evaluate(e=>e.click());
  assert((await card.locator('.source-answer-feedback').textContent()).includes('Jawaban tepat'));
 }
 }
 await p.locator('details.source-question').evaluateAll(es=>es.forEach(e=>e.open=false));await p.evaluate(()=>studyNavigate('bundel-M2-4'));await p.locator('#bundel-M2-4').waitFor({state:'visible'});await p.locator('#bundel-M2-4 .source-answer').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'source-bank-btree-desktop.png')});
 await p.evaluate(()=>studyNavigate('docs-M5-6'));await p.locator('#docs-M5-6').waitFor({state:'visible'});assert(await p.locator('#docs-M5-6 .katex').count()>0);await p.locator('#docs-M5-6 .source-answer').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'source-bank-docs-desktop.png')});
 await p.evaluate(()=>studyNavigate('docs-M4-4'));await p.locator('#docs-M4-4').waitFor({state:'visible'});assert(await p.locator('#docs-M4-4 .sql-panel .katex').count()>0);
 await p.evaluate(()=>studyNavigate('question-map'));await p.locator('#question-map').waitFor({state:'visible'});assert.equal(await p.locator('.exam-audit').count(),10);await p.screenshot({path:path.join(__dirname,'source-bank-analysis-desktop.png')});
 await p.fill('#search','Tree Protocol Mencegah Deadlock');await p.locator('#search-results button').filter({hasText:'UAS 2025/2026'}).first().click();await p.locator('#bundel-M6-2').waitFor({state:'visible'});
 await p.setViewportSize({width:390,height:844});await p.evaluate(()=>studyNavigate('bundel-M6-3'));await p.locator('#bundel-M6-3').waitFor({state:'visible'});await p.waitForFunction(()=>document.getElementById('bundel-M6-3').open);await p.locator('#bundel-M6-3').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(__dirname,'source-bank-mobile.png')});assert(!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)));
 const broken=await p.locator('.source-question img').evaluateAll(es=>es.filter(e=>e.complete&&e.naturalWidth===0).map(e=>e.alt));assert.deepEqual(broken,[]);assert.equal(await p.locator('[data-math-error]').count(),0);assert.deepEqual(errors,[]);
 const result={status:'pass',answers_checked:77,latest_first:true,bundle_questions:30,google_docs_questions:47,bundle_per_material:5,exam_audits:10,quiz_page_removed:true,all_77_question_routes_open:true,math_errors:0,errors};fs.writeFileSync(path.join(__dirname,'source-bank-results.json'),JSON.stringify(result,null,2));console.log(result);
 }finally{await b.close()}})();
