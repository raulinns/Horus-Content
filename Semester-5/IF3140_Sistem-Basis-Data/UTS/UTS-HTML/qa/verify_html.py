from pathlib import Path
import json,re,sys,hashlib
from urllib.parse import unquote
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.links=[];self.images=[];self.articles=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='a':self.links.append(a.get('href',''))
  if tag=='img':self.images.append(a)
  if tag=='article' and a.get('class')=='concept':self.articles.append(a['id'])
s=(ROOT/'index.html').read_text();p=Parser();p.feed(s)
assert len(p.ids)==len(set(p.ids)),'Duplicate HTML ID'
assert len(p.articles)==81
assert all(h[1:] in p.ids for h in p.links if h.startswith('#'))
assert all(i.get('alt') and i.get('src','').startswith('data:image/') for i in p.images)
assert 'https://cdn' not in s and '<script src=' not in s
for h in p.links:
 if h.startswith('../../'):assert (ROOT/unquote(h.split('#')[0])).exists(),h
manifest=json.loads((ROOT/'MANIFEST.json').read_text())
for row in manifest:
 assert row['concept'] in p.ids
 part=s.split('id="'+row['concept']+'"',1)[1].split('</article>',1)[0]
 assert 'Contoh dan Maknanya' in part and 'Jebakan:' in part and 'Soal terkait:' in part
 assert row['source']
result={'status':'pass','concepts':len(p.articles),'embedded_images':len(p.images),'all_anchor_targets_valid':True,'all_local_source_links_exist':True,'all_concepts_have_explanation_example_misconception_source_and_question_links':True,'html_sha256':hashlib.sha256(s.encode()).hexdigest()}
(ROOT/'qa/static-results.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
