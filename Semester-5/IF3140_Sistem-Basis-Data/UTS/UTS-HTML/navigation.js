'use strict';
const studyMap=JSON.parse(document.getElementById('study-map').textContent);
const flatConcepts=studyMap.flatMap(g=>g.concepts.map(c=>({...c,material:g.id})));
const utilityTabs=[['sim-btree','B+-Tree'],['sim-hash','Hashing'],['sim-plan','Query Plan'],['sim-schedule','Schedule'],['sim-locks','Locking'],['sim-tree','Tree Protocol'],['sim-granularity','Intention Locks']];
const extraMaterialTabs={M2:[['M2-comparison','Tabel Perbandingan']],M3:[['M3-comparison','Tabel Perbandingan']],M4:[['M4-comparison','Tabel Join dan Optimasi']]};
let activeConcept=null;
let activeReadingPage=null,pendingReadingEnd=false;
function pagesForMaterial(g){return [...g.concepts.map(c=>({id:c.id,title:c.title})),...(extraMaterialTabs[g.id]||[]).map(([id,title])=>({id,title})),{id:'latihan-'+g.id,title:'Soal dan Pembahasan'}];}
function setTabBar(items,selected){const bar=$('concept-tabs'),wasFocused=bar.contains(document.activeElement);bar.replaceChildren();items.forEach(([id,title])=>{const b=document.createElement('button');b.type='button';b.role='tab';b.id='concept-tab-'+id;b.dataset.route=id;b.textContent=title;b.setAttribute('aria-selected',String(id===selected));b.setAttribute('aria-controls',id);b.tabIndex=id===selected?0:-1;b.onclick=()=>studyNavigate(id);bar.append(b);});bar.parentElement.hidden=!items.length;if(wasFocused)bar.querySelector('[aria-selected=true]')?.focus();}
function activatePrimary(id){document.querySelectorAll('.material-tabs [role=tab]').forEach(b=>{const active=b.dataset.route===id;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active)b.scrollIntoView({block:'nearest',inline:'nearest'});});}
function showRoute(raw,scroll=true){
 let id=decodeURIComponent((raw||'home').replace(/^#/,'')),el=document.getElementById(id);if(!el){id='home';el=$('home');}
 const group=studyMap.find(g=>g.id===id);if(group){id=group.concepts[0].id;el=$(id);}
 const main=$('main'),pager=$('concept-pager');[...main.children].forEach(c=>c.hidden=true);activeConcept=null;activeReadingPage=null;
 const material=el.closest('.material');document.documentElement.dataset.material=material?.id||'home';
 if(material){
  material.hidden=false;[...material.children].forEach(c=>c.hidden=true);const practice=el.closest('[id^="latihan-"]'),concept=el.closest('article.concept'),panel=practice||concept||el.closest('.comparison-panel');
  if(panel)panel.hidden=false;const g=studyMap.find(g=>g.id===material.id),selected=panel?.id||g.concepts[0].id;
  setTabBar([...g.concepts.map(c=>[c.id,c.title]),...(extraMaterialTabs[g.id]||[]),['latihan-'+g.id,'Soal dan Pembahasan']],selected);activatePrimary(g.id);
  if(concept)activeConcept=concept.id;
  if(panel){const pages=pagesForMaterial(g),index=pages.findIndex(c=>c.id===panel.id);activeReadingPage={material:g.id,id:panel.id,index,pages};pager.hidden=false;$('concept-position').textContent=`${g.title} · Halaman ${index+1} dari ${pages.length}`;$('concept-prev').disabled=index===0;$('concept-next').disabled=index===pages.length-1;}
 }else if(id.startsWith('sim-')||id==='simulators'){
  $('simulators').hidden=false;const selected=id==='simulators'?'sim-btree':id;document.querySelectorAll('#simulators>.sim').forEach(sim=>sim.hidden=sim.id!==selected);document.querySelector('#simulators>nav').hidden=true;setTabBar(utilityTabs,selected);activatePrimary('sim-btree');
 }else{
  const home=['home','outline','pendahuluan'].includes(id);if(home){['home','outline','pendahuluan'].forEach(x=>$(x).hidden=false);activatePrimary('home');}
  else{let root=el;while(root.parentElement!==main&&root.parentElement)root=root.parentElement;root.hidden=false;activatePrimary(root.id);}
  setTabBar([],null);
 }
 if(el.matches('details.source-question'))el.open=true;
 $('search-status').hidden=true;
 // Detail links resolve into the correct concept/answer pane before scrolling.
 const landAtEnd=pendingReadingEnd;pendingReadingEnd=false;
 if(scroll){requestAnimationFrame(()=>{if(landAtEnd)window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});else if(id.startsWith('q-')||id.startsWith('bundel-')||id.startsWith('docs-')||id.startsWith('bank-')||id.includes('-child-'))el.scrollIntoView({block:'start'});else window.scrollTo({top:0,behavior:'instant'});});}
 const selectedTab=document.querySelector('#concept-tabs [aria-selected=true]');if(selectedTab)selectedTab.scrollIntoView({block:'nearest',inline:'nearest'});
 document.title=(activeConcept?flatConcepts.find(c=>c.id===activeConcept).title+' · ':'')+'UTS IF3140';
 document.dispatchEvent(new CustomEvent('study-route',{detail:{id,material:material?.id||null,panel:activeReadingPage?.id||null}}));
}
function studyNavigate(id){if(location.hash==='#'+id)showRoute(id);else location.hash=id;}
window.studyNavigate=studyNavigate;
window.addEventListener('hashchange',()=>showRoute(location.hash));
document.querySelectorAll('.material-tabs [data-route]').forEach(b=>b.onclick=()=>studyNavigate(b.dataset.route));
function moveConcept(delta){const next=activeReadingPage?.pages[activeReadingPage.index+delta];if(next)studyNavigate(next.id);}
$('concept-prev').onclick=()=>moveConcept(-1);$('concept-next').onclick=()=>moveConcept(1);
document.querySelectorAll('[role=tablist]').forEach(bar=>bar.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const tabs=[...bar.querySelectorAll('[role=tab]')],i=tabs.indexOf(document.activeElement);if(i<0)return;const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();tabs[next].click();e.preventDefault();}));
const searchIndex=[...flatConcepts.map(c=>({...c,text:$(c.id).textContent.toLowerCase()})),...Object.entries(extraMaterialTabs).flatMap(([material,tabs])=>tabs.map(([id,title])=>({id,title,material,text:$(id).textContent.toLowerCase()}))),...[...document.querySelectorAll('details.source-question')].map(q=>({id:q.id,material:q.closest('.material').id,title:[...q.querySelectorAll('summary>span')].map(s=>s.textContent.trim()).join(' · '),text:q.textContent.toLowerCase()}))];
renderAllMath();
showRoute(location.hash,false);
