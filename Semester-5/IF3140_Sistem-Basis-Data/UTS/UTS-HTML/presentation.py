"""Presentation-only formatting: retains content and source references."""
import re,html as stdhtml
from lxml import html,etree
TOKEN=r'(?:SL|XL|UL|UP|SIX|IX|IS|R|W|X|S)\d*\([A-Za-z][\w, ]*\)|C\d+'
PATTERN=re.compile(r'(?<![\w])(?:(?:'+TOKEN+r')(?:\s*[;,]\s*(?:'+TOKEN+r'))+)|(?<![\w])(?:'+TOKEN+r')|\bT\d+(?:\s*[→↔]\s*T\d+)+|\bT\d+\b|[πσ][^.!?;\n]+')
def format_fragment(source):
 root=html.fragment_fromstring(source,create_parent='div')
 # Format text nodes only, never markup, SQL/code, form inputs or existing math.
 for text in list(root.xpath('.//text()')):
  parent=text.getparent(); owner=parent.getparent() if text.is_tail else parent
  if owner is None or owner.tag in ['pre','code','textarea','script','style'] or any(a.tag in ['pre','code','textarea','script','style'] for a in owner.iterancestors()):continue
  value=str(text);matches=list(PATTERN.finditer(value))
  if not matches:continue
  parts=[];pos=0
  for m in matches:
   parts.append(stdhtml.escape(value[pos:m.start()]));token=m.group();block=(';' in token or token.startswith(('π','σ')))
   if block:token=re.sub(r';\s*','; ',token)
   parts.append('<span class="'+('math-block' if block else 'math-inline')+'" role="math" aria-label="'+stdhtml.escape(token,quote=True)+'">'+stdhtml.escape(token)+'</span>');pos=m.end()
  parts.append(stdhtml.escape(value[pos:]));temp=html.fragment_fromstring('<span>'+''.join(parts)+'</span>')
  if text.is_tail:
   parent.tail=temp.text;idx=owner.index(parent)+1
   for c in list(temp):owner.insert(idx,c);idx+=1
  else:
   parent.text=temp.text
   for i,c in enumerate(list(temp)):parent.insert(i,c)
 for pre in root.iter('pre'):
  pre.set('class','code-block');pre.set('tabindex','0')
 result=stdhtml.escape(root.text or '')+''.join(etree.tostring(c,encoding='unicode',method='html') for c in root)
 return re.sub(r'(<span class="math-block"[^>]*>.*?</span>)\.\s*',r'\1',result,flags=re.S)
def answer_steps(answer):
 # Semantic blocks keep SQL and ordered procedures intact; prose is revealed in its original order.
 if '<' not in answer:answer='<p>'+answer+'</p>'
 root=html.fragment_fromstring(answer,create_parent='div');steps=[];pending=''
 for node in root:
  if node.tag.startswith('h') and node.tag[1:].isdigit():pending=''.join(node.itertext());continue
  if node.tag in ['ol','ul']:
   for i,li in enumerate(node,1):steps.append((pending or 'Usulan '+str(i),'<p>'+''.join(li.itertext())+'</p>'))
   pending='';continue
  if node.tag=='p' and not len(node):
   sentences=re.split(r'(?<=[.!?])\s+(?=[A-Z0-9“])',node.text or '')
   for i in range(0,len(sentences),2):
    piece=' '.join(sentences[i:i+2]);steps.append((pending or 'Penalaran','<p>'+stdhtml.escape(piece)+'</p>'));pending=''
  else:
   steps.append((pending or ('Notasi dan Hasil' if node.tag=='pre' else 'Penalaran'),etree.tostring(node,encoding='unicode',method='html')));pending=''
 if root.text and root.text.strip():steps.insert(0,('Penalaran','<p>'+stdhtml.escape(root.text)+'</p>'))
 if not steps:steps=[('Pembahasan',answer)]
 # At least two deliberate stages for short conceptual questions: existing explanation + an explicit self-check.
 if len(steps)==1:steps.append(('Periksa Pemahaman','<p>Jelaskan kembali alasan pada langkah sebelumnya tanpa melihat pembahasan. Tunjukkan bagian definisi atau asumsi soal yang menentukan jawaban.</p>'))
 return [(title,format_fragment(piece)) for title,piece in steps]
def render_solution(answer,ident):
 steps=answer_steps(answer);result='<details class="solution"><summary>Cek Jawaban</summary><div class="answer"><div class="solution-content" aria-live="polite" aria-atomic="false">'
 for i,(title,body) in enumerate(steps):result+=f'<section class="solution-stage" aria-labelledby="{ident}-stage-{i}"><h5 id="{ident}-stage-{i}">{stdhtml.escape(title)}</h5>{body}</section>'
 result+='</div><div class="solution-controls"><button type="button" class="solution-prev">Sebelumnya</button><span class="solution-count" role="status"></span><button type="button" class="solution-next primary">Berikutnya</button></div><button type="button" class="solution-all text-button" aria-pressed="false">Tampilkan Semua Langkah</button></div></details>'
 return result
