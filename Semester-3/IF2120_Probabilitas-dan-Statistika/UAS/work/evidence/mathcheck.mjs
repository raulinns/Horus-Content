import fs from 'fs';
import {mathjax} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/mathjax.js';
import {TeX} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/input/tex.js';
import {SVG} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/output/svg.js';
import {liteAdaptor} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/adaptors/liteAdaptor.js';
import {RegisterHTMLHandler} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/handlers/html.js';
import {AllPackages} from '/home/raulin/Documents/Endra/02_Areas/A003_Learning/Semester-5/IF2120_Probabilitas-dan-Statistika/Catatan/UAS/work/diagram-build/node_modules/mathjax-full/js/input/tex/AllPackages.js';
const adaptor=liteAdaptor(); RegisterHTMLHandler(adaptor);
const doc=mathjax.document('',{InputJax:new TeX({packages:AllPackages}),OutputJax:new SVG({fontCache:'none'})});
const dir=process.argv[2];
let bad=0,count=0;
for (const f of process.argv.slice(3)){
  const raw=fs.readFileSync(f,'utf8').split('\n').map(l=>l.replace(/^>\s?/,'')).join('\n');
  const items=[];
  const re=/\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g; let m;
  while((m=re.exec(raw))){ items.push([m[1]??m[2], m[1]!==undefined]); }
  for(const [t,disp] of items){
    count++;
    try{ const node=doc.convert(t,{display:disp}); const html=adaptor.outerHTML(node); if(/data-mjx-error|merror/.test(html)){bad++; console.log(f.split('/').pop(),'ERR',t.slice(0,120).replace(/\n/g,' '));} }
    catch(e){bad++; console.log(f.split('/').pop(),'EXC',e.message,t.slice(0,100));}
  }
}
console.log('math items',count,'bad',bad);
