'use strict';
function texText(s){return String(s).split('').map(c=>({'\\':'\\textbackslash{}','{':'\\{','}':'\\}','_':'\\_','%':'\\%','#':'\\#','&':'\\&','$':'\\$','^':'\\textasciicircum{}','~':'\\textasciitilde{}',' ':'\\ ',"'":'\\char39{}','"':'\\char34{}','>':'\\char62{}','<':'\\char60{}','-':'\\char45{}'}[c]??c)).join('');}
function txTex(raw){
 const symbols={'→':'\\to ','↔':'\\leftrightarrow ','⇒':'\\Rightarrow ','≥':'\\ge ','≤':'\\le ','≠':'\\ne ','∧':'\\land ','∨':'\\lor ','⋈':'\\bowtie ','∅':'\\varnothing ','−':'-','π':'\\pi ','σ':'\\sigma '};
 let s=String(raw),out='',i=0;
 while(i<s.length){
  const tail=s.slice(i);let m;
  if((s[i]==='π'||s[i]==='σ')&&(m=tail.match(/^([πσ])\s*([^()πσ]+)\(/))){out+=(s[i]==='π'?'\\pi':'\\sigma')+'_{'+txTex(m[2].trim())+'}(';i+=m[0].length;continue;}
  if((m=tail.match(/^(SL|XL|UL|UP|SIX|IX|IS|R|W|X|S)(\d*)\(([A-Za-z][\w, ]*)\)/))){out+='\\mathtt{'+m[1]+'}'+(m[2]?'_{'+m[2]+'}':'')+'('+m[3].split(',').map(x=>'\\mathtt{'+texText(x.trim())+'}').join(',\\,')+')';i+=m[0].length;continue;}
  if((m=tail.match(/^([TC])(\d+)/))){out+='\\mathtt{'+m[1]+'}_{'+m[2]+'}';i+=m[0].length;continue;}
  if((m=tail.match(/^[A-Za-z_][\w]*/))){out+='\\mathtt{'+texText(m[0])+'}';i+=m[0].length;continue;}
  if(symbols[s[i]])out+=symbols[s[i]];
  else if(s[i]===' ')out+='\\;';else if(s[i]===';')out+=';\\quad ';else if('{}%#&$^~\\'.includes(s[i]))out+='\\texttt{'+texText(s[i])+'}';else out+=s[i];i++;
 }return out;
}
function blockTex(raw,kind='notation'){
 const text=String(raw);let lines=text.split('\n');
 if(kind!=='sql')lines=lines.flatMap(line=>{if(line.length<85||!line.includes(';'))return[line];const ops=line.split(';').map(s=>s.trim()).filter(Boolean),rows=[];for(let i=0;i<ops.length;i+=4)rows.push(ops.slice(i,i+4).join('; ')+(i+4<ops.length?';':''));return rows;});
 const cells=lines.map(line=>kind==='sql'?'\\texttt{'+texText(line||' ')+'}':txTex(line||' '));
 return '\\begin{array}{l}'+cells.join('\\\\[5pt]')+'\\end{array}';
}
function typeset(el,tex,display){try{katex.render(tex,el,{displayMode:display,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'});el.dataset.rendered='true';el.dataset.tex=tex;}catch(err){el.dataset.mathError=err.message;el.textContent=el.dataset.raw||el.getAttribute('aria-label')||tex;}}
function setDynamicMath(panel,raw){const target=panel.querySelector('.tex-render');if(!target){panel.textContent=raw;return;}target.dataset.raw=raw;target.setAttribute('aria-label',raw);const tex=blockTex(raw,panel.dataset.kind);typeset(target,tex,true);panel.querySelector('.raw-source').textContent=raw;panel.querySelector('.tex-source').textContent=tex;}
function renderAllMath(root=document){
 root.querySelectorAll('.math-block:not([data-rendered]),.math-inline:not([data-rendered])').forEach(el=>{const raw=el.getAttribute('aria-label')||el.textContent;el.dataset.raw=raw;typeset(el,el.classList.contains('math-block')?blockTex(raw):txTex(raw),el.classList.contains('math-block'));});
 root.querySelectorAll('.math-panel .tex-render:not([data-rendered])').forEach(el=>setDynamicMath(el.closest('.math-panel'),el.dataset.raw));
}
document.addEventListener('click',async e=>{const button=e.target.closest('.copy-notation');if(!button)return;const raw=button.closest('.math-panel').querySelector('.tex-render').dataset.raw;try{await navigator.clipboard.writeText(raw);button.textContent='Tersalin';setTimeout(()=>button.textContent=button.closest('.sql-panel')?'Salin SQL':'Salin Teks',1400);}catch{button.closest('.math-panel').querySelector('details').open=true;button.textContent='Salin dari Teks di Bawah';}});
