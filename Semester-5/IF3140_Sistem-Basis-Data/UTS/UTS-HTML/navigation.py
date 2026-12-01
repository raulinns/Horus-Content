"""Top concept tabs and typeset display blocks, without removing source content."""
from lxml import html,etree
from pathlib import Path
import re

def arrange(body,outline):
 root=html.fragment_fromstring(body,create_parent='div');main=root.get_element_by_id('main');old=root.get_element_by_id('sidebar');old.getparent().remove(old)
 bar=root.xpath('.//header[contains(@class,"topbar")]')[0];menu=root.get_element_by_id('menu');menu.getparent().remove(menu)
 search=html.fragment_fromstring('<div class="top-search"><label class="visually-hidden" for="search">Chercher un concept</label><input id="search" type="search" placeholder="Cari konsep…" autocomplete="off" aria-controls="search-results"><div id="search-results" class="search-results" hidden></div></div>');search.xpath('.//label')[0].text='Cari Konsep';bar.insert(1,search)
 search_input=search.xpath('.//input')[0];search_input.set('role','combobox');search_input.set('aria-autocomplete','list');search_input.set('aria-expanded','false');search_input.set('aria-keyshortcuts','/');search_input.set('placeholder','Cari konsep atau soal…')
 search.find('div').set('role','listbox');search.find('div').set('aria-label','Hasil Pencarian')
 key=html.Element('kbd',{'class':'search-shortcut','aria-hidden':'true'});key.text='/';search.append(key)
 toc_button=html.fragment_fromstring('<button type="button" id="toc-toggle" class="toc-toggle" aria-controls="reading-toc" aria-expanded="true" title="Tampilkan atau sembunyikan daftar isi"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="3" width="15" height="14" rx="2"/><path d="M7 3v14M10 7h5M10 10h5M10 13h3"/></svg><span class="tool-label">Daftar Isi</span></button>');bar.insert(1,toc_button)
 bar.xpath('.//div[contains(@class,"top-actions")]')[0].insert(0,html.fragment_fromstring((Path(__file__).parent/'reading-controls.html').read_text()))
 main.set('tabindex','-1')
 toc=html.fragment_fromstring('<aside id="reading-toc" class="reading-toc" aria-label="Daftar Isi Materi"><div class="toc-heading"><h2>Daftar Isi</h2><button type="button" id="toc-close" aria-label="Tutup daftar isi"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button></div><nav id="reading-toc-links" aria-label="Halaman Pembelajaran"></nav></aside>');main.addprevious(toc)
 toc.addnext(html.fragment_fromstring('<button type="button" id="toc-backdrop" aria-label="Tutup daftar isi" hidden></button>'))
 shell=html.Element('div',{'class':'nav-shell'});bar.getparent().replace(bar,shell);shell.append(bar)
 labels={'M1':'Pengantar','M2':'Storage dan Indeks','M3':'Performance Tuning','M4':'Query dan SQL','M5':'Transaksi','M6':'Concurrency'}
 nav=html.Element('nav',{'id':'material-navigation','class':'material-tabs','aria-label':'Materi dan Ruang Belajar'});wrap=html.Element('div',{'class':'tab-scroll','role':'tablist','aria-label':'Pilih Materi'})
 for id,title in [('home','Panduan')]+[(g['id'],labels[g['id']]) for g in outline]+[('sim-btree','Simulator'),('question-map','Peta Soal'),('source-atlas','Slide'),('sources','Sumber')]:
  b=html.Element('button',{'type':'button','role':'tab','id':'material-tab-'+id,'data-route':id,'aria-selected':'false','tabindex':'-1'});b.text=title;wrap.append(b)
 nav.append(wrap)
 nav.append(html.fragment_fromstring('<button type="button" id="nav-fold" aria-expanded="true" aria-controls="concept-navigation" aria-label="Lipat tab konsep" title="Lipat tab konsep"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7h10l-5 6z" fill="currentColor"/></svg></button>'))
 shell.append(nav)
 sub=html.Element('nav',{'id':'concept-navigation','class':'concept-tabs','aria-label':'Tab Konsep'});sub.append(html.Element('div',{'id':'concept-tabs','class':'tab-scroll','role':'tablist','aria-label':'Pilih Konsep'}));shell.append(sub)
 for g in outline:
  mat=root.get_element_by_id(g['id']);mat.set('data-material',g['id'])
  for c in g['concepts']:
   el=root.get_element_by_id(c['id']);el.set('role','tabpanel');el.set('aria-label',c['title']);el.set('tabindex','0')
  practice=root.get_element_by_id('latihan-'+g['id']);practice.set('role','tabpanel');practice.set('aria-label','Latihan '+g['title'])
  comparison_file={'M2':'storage-comparison.html','M3':'tuning-comparison.html','M4':'query-comparison.html'}.get(g['id'])
  if comparison_file:
   comparison=html.fragment_fromstring((Path(__file__).parent/'sections'/comparison_file).read_text())
   mat.insert(mat.index(practice),comparison)
 pager=html.fragment_fromstring('<nav class="concept-pager" id="concept-pager" aria-label="Konsep Sebelumnya dan Berikutnya" hidden><button id="concept-prev" type="button">Konsep Sebelumnya</button><span id="concept-position"></span><button id="concept-next" class="primary" type="button">Konsep Berikutnya</button></nav>');main.append(pager)
 pager.set('aria-label','Halaman Sebelumnya dan Berikutnya');pager.xpath('.//button')[0].text='Halaman Sebelumnya';pager.xpath('.//button')[1].text='Halaman Berikutnya'
 edge=html.Element('p',{'id':'reading-edge-status','class':'reading-edge-status','role':'status','aria-live':'polite'});pager.append(edge)
 # Code and schema are rendered as genuine TeX text arrays; source stays copyable separately.
 for pre in list(root.xpath('.//pre')):
  raw=pre.text_content();sql=bool(re.search(r'\b(SELECT|CREATE|UPDATE|INSERT|WHERE|BEGIN|COMMIT|DELETE)\b',raw));panel=html.Element('div',{'class':'math-panel '+('sql-panel' if sql else 'notation-panel'),'data-kind':'sql' if sql else 'notation'})
  if pre.get('id'):panel.set('id',pre.get('id'))
  header=html.Element('div',{'class':'math-panel-header'});label=html.Element('span');label.text='SQL' if sql else 'Notasi';header.append(label)
  copy=html.Element('button',{'type':'button','class':'copy-notation'});copy.text='Salin SQL' if sql else 'Salin Teks';header.append(copy);panel.append(header)
  render=html.Element('div',{'class':'tex-render','data-raw':raw,'role':'math','aria-label':raw});render.text=raw;panel.append(render)
  detail=html.Element('details',{'class':'notation-source'});summary=html.Element('summary');summary.text='Lihat Teks dan LaTeX';detail.append(summary);source=html.Element('pre',{'class':'raw-source'});source.text=raw;detail.append(source);tex=html.Element('pre',{'class':'tex-source'});detail.append(tex);panel.append(detail)
  panel.tail=pre.tail;pre.getparent().replace(pre,panel)
 return (root.text or '')+''.join(etree.tostring(c,encoding='unicode',method='html') for c in root)
