from pathlib import Path
import sys,json,base64,html,re,hashlib,datetime
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'sections'))
from content import M
from exercises import Q
from presentation import format_fragment,render_solution
from navigation import arrange
from question_sources import enrich
outline=json.loads((ROOT/'formal-outline.json').read_text());visuals=json.loads((ROOT/'figures/metadata.json').read_text())
E=html.escape
sources={p.name.split('-')[0]:p for p in (ROOT.parent.parent/'Materi').glob('*.pdf') if not p.name.startswith('Database-System')}
def source_links(spec):
 links=[]
 for item in spec.split(';'):
  item=item.strip();mat=re.match(r'(\d+[ab]?):([\d,–\-]+)',item)
  if mat and mat[1] in sources:
   deck=sources[mat[1]];page=re.split(r'[–,\-]',mat[2])[0];links.append(f'<a href="../../Materi/{E(deck.name)}#page={page}" target="_blank" rel="noopener">{E(mat[1])} slide {E(mat[2])}</a>')
  else:links.append(E(item))
 return '; '.join(links)
def image_embed(path):
 p=ROOT/path;mime='image/svg+xml' if p.suffix=='.svg' else 'image/jpeg' if p.suffix=='.jpg' else 'image/png'
 return f'data:{mime};base64,'+base64.b64encode(p.read_bytes()).decode()
def fig(id):
 v=next(v for v in visuals if v['id']==id)
 return f'<figure><div class="figure-scroll"><img src="{image_embed(v["path"])}" alt="{E(v["caption"])}" loading="lazy" class="redrawn-img"></div><figcaption>{E(v["caption"])} {source_links(v["source"])}</figcaption></figure>'
# Complex diagrams retain their original slide representation as an expandable atlas.
selection={'01':[4,6,16,17],'02':[33,34,35,36],'03':[8,14,24,37,51,52,53],'04':[17,19,22,23,24,25,27,29,34,36,37],'05':[11,13,17,18,19,20,23],'06':[23,33,36,48,50,52],'07':[12,17,18,19,20,21,31,40,58,72,73,74],'09':[10,15,16,21,22,24,26,28,30,31,35,36,37],'10a':[7,8,9,24],'10b':[3,5,8,10]}
import fitz
atlas=[]
for deck,nums in selection.items():
 d=fitz.open(sources[deck]);items=[]
 for n in nums:
  target=ROOT/'figures'/f'slide-{deck}-{n:03}.jpg'
  if not target.exists():d[n-1].get_pixmap(matrix=fitz.Matrix(1.35,1.35)).save(str(target),jpg_quality=85)
  t=d[n-1].get_text().splitlines();title=' '.join(t[:2])[:100]
  items.append(dict(deck=deck,page=n,title=title,path=str(target.relative_to(ROOT)),kind='reused',source=str(sources[deck].relative_to(ROOT.parent.parent))))
 atlas+=items
(ROOT/'figures/atlas.json').write_text(json.dumps(atlas,indent=2,ensure_ascii=False))
# Stable question IDs; material banks remain authoritative navigation.
for i,q in enumerate(Q):q['id']=f'q-{i+1}'
# Correct topic links by title so order of questions cannot silently drift.
def qids(mid,n):
 titles={
 'M1':['Kenali Tanggung Jawab Modul','DBA atau Programmer?'],
 'M2':['Secondary Harus Dense?','B+-Tree dari Pohon Kosong','Range Scan pada Gambar Latihan','Hash Bucket dan Overflow','Borrow atau Merge?'],
 'M3':['Jawaban Tuning Berbasis Workload','RAID 5 atau RAID 10?','Five-Minute Rule'],
 'M4':['Pilih Algoritme Join','Rewrite Tanpa Menghilangkan Key','Counterexample Equivalence','Audit SQL Andrea Hirata'],
 'M5':['ACID di Luar Perbankan','Schedule A: Tiga Uji Terpisah','Schedule B: Cari Urutan Serial','Schedule C: Serializable tetapi Tidak Recoverable','View Lebih Luas daripada Conflict'],
 'M6':['Beri Lock pada Exercise 1','Fixed Schedule: Periksa Asumsi Tersembunyi','Automatic Lock Acquisition','Wait-Die versus Wound-Wait','Tree Protocol dan Parent','SIX pada File','Look-Ahead Lock Berbeda dari Read-S']}
 idx={'M1':{1:[0],2:[0],3:[0],4:[0],5:[1],6:[1]},'M2':{10:[0],11:[0],13:[1,2],14:[1],15:[4],17:[3],18:[0],19:[0]},'M3':{3:[2],4:[1],5:[2]},'M4':{1:[1],2:[0],3:[0],4:[0],5:[0,1],6:[0],7:[0],8:[2],9:[1],10:[1],11:[2],12:[1],13:[1],14:[1],15:[3],16:[1],17:[3],18:[3],19:[3]},'M5':{1:[0],2:[0],3:[1],4:[1],5:[1,2],6:[4],7:[1,3],8:[1,2,3],9:[0],10:[0]},'M6':{1:[0],2:[1],3:[2],4:[2],5:[2,6],6:[0],7:[0],8:[3],9:[3],10:[3],11:[0],12:[2],13:[4],14:[5],15:[5],16:[5]}}
 choices=idx.get(mid,{}).get(n,[0]);return [next(q for q in Q if q['title']==titles[mid][i]) for i in choices]
pareto={
'M1':('Ikuti perjalanan satu query.','Untuk memahami DBMS, ikuti SQL dari query processor yang menyusun dan menjalankan plan menuju storage manager yang menyediakan akses ke data. Pembedaan tanggung jawab ini membantu Anda memahami mengapa keputusan performa melibatkan cara mencari data, sedangkan transaction management menjaga kebenaran saat pekerjaan berjalan bersamaan atau gagal.'),
'M2':('Pikirkan dalam page dan access path.','Kunci materi ini adalah bahwa data dipindahkan per page, sehingga lokasi record dan jalur pencariannya memengaruhi jumlah akses. Clustering mendekatkan record yang sering diambil bersama. B+-tree menjaga urutan untuk equality dan range, hash mengarahkan equality ke bucket, sedangkan bitmap menggabungkan kondisi melalui bit. Setelah alasan pemilihannya jelas, latih perubahan B+-tree melalui split, borrow, dan merge.'),
'M3':('Hubungkan setiap tuning dengan workload.','Mulailah dengan pekerjaan yang paling sering dilakukan dan bottleneck yang menghambatnya. Jika hanya sebagian baris sering diakses, pertimbangkan horizontal splitting; jika hanya sebagian kolom diperlukan, pertimbangkan vertical splitting. Indeks, denormalisasi, dan materialized view dapat mengurangi pencarian atau perhitungan berulang, tetapi usulan Anda harus menjelaskan tambahan ruang dan maintenance yang menyertainya.'),
'M4':('Kurangi input sebelum pekerjaan besar.','Selection mengurangi jumlah baris, projection mengurangi lebar record, dan urutan join mengendalikan ukuran hasil antara. Ketiga ide ini menjelaskan banyak keputusan optimasi tanpa perlu menghitung cost numerik. Setelah input diperkecil secara sah, pilih algoritme berdasarkan predicate, ordering, indeks, dan memory. Setiap rewrite tetap harus mempertahankan hasil, termasuk duplikat dan NULL.'),
'M5':('Uji urutan konflik dan ketergantungan pembaca secara terpisah.','Untuk conflict serializability, cari apakah graph konflik asiklik sehingga ada urutan serial yang memenuhi semua edge. Untuk recoverability, periksa apakah penulis commit sebelum pembacanya commit. Untuk cascadeless, syaratnya lebih kuat karena penulis harus commit sebelum nilainya dibaca. Perbedaan titik pemeriksaan ini menjelaskan mengapa satu schedule dapat lolos satu uji tetapi gagal pada uji lain.'),
'M6':('Telusuri siapa memegang lock dan siapa menunggu.','Pada setiap operasi, tentukan lock yang diminta, apakah request mendapat grant, dan kapan lock dilepas. 2PL menjaga conflict serializability, tetapi transaksi masih dapat mengalami deadlock. Wait-die mengizinkan peminta tua menunggu, sedangkan wound-wait membatalkan holder muda yang menghalangi peminta tua. Untuk intention locks, periksa compatibility pada node yang sama sebelum melanjutkan ke descendant.')}
material_related={
'M1':'Google Docs: Pengantar no. 1–6.',
'M2':'Bundel UTS 2019 no. 1b–d (PDF 7), UTS 2020 no. 2a–c (PDF 9); Google Docs: Indexing.',
'M3':'Bundel UTS 2017 no. 1 (PDF 3–4), UTS 2020 no. 2d (PDF 9); Google Docs: Pengantar no. 7–16 dan kasus SUPPLIER.',
'M4':'Bundel UTS 2017 no. 2 (PDF 4–5), UTS 2019 no. 2 (PDF 7–8), UTS 2020 no. 3 (PDF 10); Google Docs: Query Processing, Query Optimization, SQL Tuning. Subsoal cost tidak dikerjakan.',
'M5':'Bundel UTS 2017 no. 3 (PDF 5–6), UTS 2019 no. 3 (PDF 8), UTS 2020 no. 4 (PDF 11); Google Docs: Transactions dan Transactions 2.',
'M6':'Bundel UTS 2017 no. 4a–b (PDF 6), UTS 2019 no. 4a (PDF 8), UTS 2020 no. 5A–C (PDF 12–13); Google Docs: Concurrency Control 1–2.'}
body='''<a class="skip" href="#main">Lewati Navigasi</a><header class="topbar"><div class="brand">IF3140 <span> / Buku Belajar UTS</span></div><div class="top-actions"><button id="menu" aria-controls="sidebar" aria-expanded="false">Daftar Isi</button><button id="theme">Tema Gelap</button><button id="print">Cetak</button></div></header><div class="layout"><nav id="sidebar" aria-label="Navigasi Buku"><label for="search" class="small">Cari Konsep</label><input id="search" type="search" placeholder="Misal: cascadeless"><a href="#home">Mulai dan Jalur Pareto</a><a href="#outline">Outline Materi</a>'''
for g in outline:body+=f'<a href="#{g["id"]}">{g["id"][1:]}. {E(g["title"])}</a>'
body+='''<div class="navgroup">Latihan dan Simulasi</div><a href="#question-map">Pola dan Peta Soal</a><a href="#sim-btree">B+-Tree dan Range</a><a href="#sim-hash">Hashing</a><a href="#sim-plan">Transformasi Query</a><a href="#sim-schedule">Analisis Schedule</a><a href="#sim-locks">2PL dan Deadlock</a><a href="#sim-tree">Tree Protocol</a><a href="#sim-granularity">Intention Locks</a><a href="#source-atlas">Galeri Slide Asli</a><a href="#sources">Sumber dan Batasan</a><small>Materi dan simulasi dapat dipakai tanpa koneksi internet.</small></nav><main id="main"><p id="search-status" role="status"></p><section class="intro" id="home"><h1>Sistem Basis Data, dari Ide ke Jejak Eksekusi.</h1><p class="lead">Bekal UTS: pahami alasan di balik keputusan desain, lalu buktikan lewat query, pohon indeks, dan schedule transaksi.</p><p>Catatan ini mengikuti seluruh enam materi yang disetujui dari 11 deck kelas. Istilah “Inteligensia Artifisial” pada permintaan dianggap salah ketik. <b>Hitung cost query tidak menjadi latihan</b>; mekanisme algoritme dan estimasi banyak hasil tetap dijelaskan.</p><div class="pareto"><h3>Prinsip Pareto untuk Belajar</h3><p>Mulai dari sedikit ide yang menghubungkan banyak topik: <b>I/O dan locality → access path → workload → hasil antara → konflik → protokol lock</b>. Angka 20–80 adalah strategi prioritas, bukan klaim bahwa suatu persentase soal pasti tercakup.</p></div><h3>Jika Waktu Anda Terbatas</h3><ol class="study-route"><li><b>20 menit — Fondasi:</b> M1 dan perbedaan page, buffer, heap, sequential.</li><li><b>50 menit — Indeks:</b> pilih B+-tree/hash/bitmap, lalu telusuri insert/delete dan range di simulator.</li><li><b>35 menit — Tuning:</b> jawab kasus SUPPLIER dengan alasan workload, skema, indeks dan maintenance; bandingkan RAID.</li><li><b>35 menit — Query:</b> kuasai lima strategi join, pushdown, pipeline/blocking, serta audit SQL tanpa menghitung cost.</li><li><b>50 menit — Transaksi:</b> kerjakan tiga schedule, bangun edge dan reads-from, cek commit secara terpisah.</li><li><b>50 menit — Locking:</b> trace automatic locks, deadlock/prevention, lalu tree protocol dan SIX.</li></ol><p class="small">Alokasi 4 jam ini adalah rancangan belajar, bukan estimasi durasi membaca seluruh isi. Gunakan sisa waktu untuk topik yang gagal dijelaskan kembali. Uji pemahaman dengan menjelaskan contoh dan jebakannya tanpa melihat catatan.</p></section>'''
body+='<section id="outline" class="section"><h2>Outline Materi</h2><p>Urutan mengikuti enam materi Anda. Deck 02 dan 05 digabung untuk tuning; deck 06–08 digabung untuk query. Buka daftar untuk melompat ke konsep tertentu.</p>'
for g in outline:
 body+=f'<details><summary>{E(g["title"])} · {len(g["concepts"])} konsep</summary><p class="source">Sumber: '+', '.join(E(sources[d].name) for d in g['decks'])+'</p><ol class="toc-list">'
 for c in g['concepts']:body+=f'<li><a href="#{c["id"]}">{E(c["title"])}</a></li>'
 body+='</ol></details>'
body+='</section><section class="section" id="pendahuluan"><h2>Pendahuluan</h2><p>Satu query perlu <b>cepat</b>, tetapi juga <b>benar</b>. Empat materi pertama menjelaskan cara mengurangi pekerjaan dan akses data; transaksi dan concurrency menjelaskan cara mempertahankan kebenaran ketika pekerjaan bertumpang tindih atau gagal. Karena itu, pilihan indeks/MV harus selalu dipikirkan bersama biaya update dan konsistensinya.</p><p>Nomor halaman bundel selalu memakai <b>halaman fisik PDF</b>, bukan nomor cetak. Soal Google Docs dirujuk dengan heading dan nomor lokal karena penomorannya berulang. Semua pembahasan disusun ulang; jawaban di dokumen sumber tidak dianggap kunci resmi.</p></section>'
for value in M.values():
 value['text']=value['text'].replace('<table>', '<div class="table-wrap"><table>').replace('</table>', '</table></div>')
manifest=[]
for g in outline:
 mid=g['id'];phead,ptext=pareto[mid];body+=f'<section class="material" id="{mid}"><header><h2>{mid[1:]}. {E(g["title"])}</h2><p class="source">{E(material_related[mid])}</p><div class="pareto"><h3>{E(phead)}</h3><p>{E(ptext)}</p></div><a href="#latihan-{mid}">Langsung ke Latihan Materi Ini</a></header>'
 for n,c in enumerate(g['concepts'],1):
  v=M[c['id']];qs=qids(mid,n);child_counter=[0]
  def child_heading(match):
   child_counter[0]+=1
   return '<h4 id="'+c['id']+'-child-'+str(child_counter[0])+'">'+match.group(1)+'</h4>'
  v['text']=re.sub(r'<h4>(.*?)</h4>',child_heading,v['text'])
  body+=f'<article class="concept" id="{c["id"]}"><h3>{E(c["title"])}</h3>{format_fragment(v["text"])}'
  if v.get('visual'):body+=fig(v['visual'])
  body+=f'<div class="example"><h4>Contoh dan Maknanya</h4><div>{format_fragment(v["example"])}</div></div><p class="trap"><b>Jebakan:</b> {format_fragment(v["trap"])}</p><p class="source">Sumber: {source_links(v["src"])}. Soal terkait: '+', '.join(f'<a href="#{q["id"]}">{E(q["title"])}</a>' for q in qs)+f'.</p></article>'
  manifest.append(dict(concept=c['id'],title=c['title'],parent=mid,source=v['src'],outcome=c['scope'],prerequisites='Materi terdahulu dan konsep sebelumnya dalam urutan outline',definition='relevan, tercakup pada penjelasan',mechanism='relevan, tercakup pada penjelasan',example='relevan, tercakup pada contoh',misconception='relevan, tercakup pada jebakan',structure='narasi + contoh + jebakan; tabel/visual sesuai relasi',visual=v.get('visual'),status='draft_covered',evidence='index.html#'+c['id']))
 body+=f'<section id="latihan-{mid}" class="section"><h3>Latihan {E(g["title"])}</h3><p>Tulis jawaban sendiri dahulu. Gunakan Berikutnya untuk menelusuri satu langkah pada satu waktu. Bandingkan alasan dan asumsi dengan jawaban Anda.</p>'
 for q in Q:
  if q['mid']!=mid:continue
  solution=render_solution(q['answer'],q['id'])
  sim_inputs={
   'B+-Tree dari Pohon Kosong':('btree','17,3,2,11,19,7,29,23,31,5'),
   'Hash Bucket dan Overflow':('hash','17,3,2,11,19,7,29,23,31,5,27'),
   'Schedule A: Tiga Uji Terpisah':('schedule','R1(X);R3(Y);R3(X);W3(Y);R2(Y);R1(Y);W3(X);R2(X);C1;C2;C3'),
   'Schedule B: Cari Urutan Serial':('schedule','R1(X);R2(Z);R1(Z);R3(X);R3(Y);W1(X);C1;W3(Y);C3;R2(Y);W2(Z);W2(Y);C2'),
   'Schedule C: Serializable tetapi Tidak Recoverable':('schedule','R1(X);R2(Z);R1(Z);R3(X);R3(Y);W1(X);W3(Y);R2(Y);W2(Z);W2(Y);C1;C2;C3'),
   'View Lebih Luas daripada Conflict':('schedule','W1(X);W2(X);W1(X);C1;C2'),
   'Automatic Lock Acquisition':('locks','R1(A);R2(A);R3(B);W1(A);R2(C);R2(B);C3;W2(B);C2;W1(C);C1'),
   'Look-Ahead Lock Berbeda dari Read-S':('look','R1(X);W2(X);W2(Y);W3(Y);W1(X);C1;C2;C3')}
  if q['title'] in sim_inputs:
   kind,sim_input=sim_inputs[q['title']]
   solution+='<button type="button" class="try-simulator" data-sim="'+kind+'" data-input="'+E(sim_input,quote=True)+'">Telusuri Soal Ini di Simulator</button>'
  body+=f'<div class="exercise" id="{q["id"]}"><h4>{E(q["title"])}</h4><p class="source">{E(q["source"])}</p><div class="exercise-prompt">{format_fragment("<p>"+q["prompt"]+"</p>")}</div><details class="workspace"><summary>Kerjakan Dahulu</summary><label for="draft-{q["id"]}" class="small">Jawaban Anda</label><textarea id="draft-{q["id"]}" placeholder="Tulis alasan, langkah, atau notasi Anda di sini…"></textarea></details>{solution}</div>'
 body+='</section></section>'
# Additional educational diagrams are placed where their distinction matters.
body+= '<section class="section" id="bridge"><h2>Empat Pembedaan yang Sering Menjebak</h2>'+fig('phases')+fig('locktable')+fig('granularity')+'<p><b>Tree protocol:</b> boleh unlock lalu lock node lain jika aturan parent dipenuhi. <b>2PL:</b> tidak boleh acquire setelah unlock. <b>Multiple granularity:</b> memakai hierarki containment dan intention modes serta 2PL, bukan aturan tree protocol.</p></section>'
body+=(ROOT/'simulation-panels.html').read_text().replace('<div id="bt-tree"', '<p class="small">Pada layar sempit, geser diagram ke samping untuk melihat seluruh pohon.</p><div id="bt-tree"').replace('<div id="sched-graph"', '<p class="small">Graf dapat digeser ke samping pada layar sempit; semua edge juga tercantum pada tabel konflik.</p><div id="sched-graph"').replace('<div id="lock-graph"', '<p class="small">Geser graf jika perlu; daftar hubungan menunggu tersedia tepat di bawahnya.</p><div id="lock-graph"')
body+='''<section id="question-map" class="section"><h2>Pola dan Peta Soal</h2><p>Tiga UTS dalam bundel menjadi bukti historis, bukan sampel yang menjamin pola ujian besok. Kategori di bawah menunjukkan prioritas latihan, bukan peluang statistik.</p><div class="table-wrap"><table><thead><tr><th>Pola</th><th>Bukti dalam Bundel</th><th>Yang Harus Bisa Dikerjakan</th></tr></thead><tbody><tr><td>Pemilihan indeks</td><td>2017 no. 1c–d; 2019 no. 1b–c; 2020 no. 2a–b</td><td>Hubungkan equality/range/cardinality/write dengan jenis indeks; jelaskan trade-off</td></tr><tr><td>Perubahan B+-tree</td><td>2019 no. 1d; 2020 no. 2c</td><td>Insert, split, delete, redistribute/merge; root dan occupancy</td></tr><tr><td>ACID dan klasifikasi schedule</td><td>2017 no. 3; 2019 no. 3; 2020 no. 4</td><td>Contoh nyata, graph konflik, reads-from, commit</td></tr><tr><td>Eksekusi locking</td><td>2019 no. 4a; 2020 no. 5A</td><td>Request/grant/wait, antrean, upgrade, abort/restart</td></tr><tr><td>Query plan dan transformasi</td><td>2017 no. 2; 2019 no. 2; 2020 no. 3</td><td>Pilih algoritme dan equivalence rule; lewati subsoal cost numerik</td></tr><tr><td>Schema/hardware tuning</td><td>2017 no. 1a–b; 2020 no. 2d</td><td>Proposal berbasis workload, maintenance, buffer dan RAID</td></tr><tr><td>Multiple granularity/tree</td><td>2017 no. 4b; 2020 no. 5B–C</td><td>Ancestor mode, titik wait, parent/relock dan perbedaannya dari 2PL</td></tr></tbody></table></div><h3>Prioritas Persiapan</h3><p><b>Latih paling dahulu:</b> indeks/B+-tree, tiga uji schedule, automatic 2PL. Ketiganya menuntut langkah konkret dan berulang pada soal. <b>Sesudah itu:</b> schema tuning, query plan, RAID/buffering, intention locks dan tree protocol. Pengenalan DBMS tetap fondasi penting karena soal latihan memuat banyak pilihan pernyataan.</p><h3>Pola Jawaban yang Kuat</h3><ol><li><b>Definisi:</b> sebut konsep, bukan sinonimnya saja.</li><li><b>Bukti:</b> tulis pasangan konflik, state pohon, atau holder lock yang menyebabkan hasil.</li><li><b>Asumsi:</b> degree, separator, waktu lock/restart, price satuan, duplicate dan NULL.</li><li><b>Trade-off:</b> tulis maintenance atau kondisi ketika pilihan Anda justru mahal.</li></ol><h3>Catatan Koreksi Sumber Latihan</h3><ul><li>Fixed schedule Exercise 2 dapat legal pada basic 2PL dengan lock lebih awal. Ia tidak dapat dipertahankan persis pada automatic read-S dan lock sampai commit. Pembahasan lengkap ada pada latihan M6.</li><li>LIKE substring menjadi equality mengubah hasil kecuali kebutuhan memang nama persis. Explicit JOIN membantu kejelasan tetapi tidak otomatis mempercepat plan.</li><li>Jalur range B+-tree memakai next-leaf; jangan membaca ulang separator internal sebagai leaf. Jawaban 8 node pada gambar latihan dapat dijelaskan dengan 3 internal dan 5 leaf.</li><li>Cycle precedence graph menguji conflict serializability, bukan seluruh view serializability. Recoverable/cascadeless memakai reads-from dan commit.</li></ul></section>'''
body+='<section class="section source-gallery" id="source-atlas"><h2>Galeri Diagram Slide Asli</h2><p>Diagram utama direkonstruksi sebagai SVG atau simulator. Untuk topologi contoh pohon yang rinci, arsitektur fisik, dan rangkaian schedule yang lebih padat, slide asli dipertahankan agar label dan konteksnya tidak hilang. Buka gambar di tab baru untuk memperbesar. Galeri ini pelengkap; penjelasan inti tetap tersedia pada materi.</p>'
for g in outline:
 body+=f'<details><summary>{E(g["title"])} — Diagram dan Contoh Sumber</summary><div class="original-grid">'
 for v in atlas:
  if v['deck'] not in g['decks']:continue
  src=image_embed(v['path']);body+=f'<figure><a href="../../Materi/{E(sources[v["deck"]].name)}#page={v["page"]}" target="_blank" rel="noopener"><img loading="lazy" src="{src}" alt="Slide {v["deck"]} halaman {v["page"]}: {E(v["title"])}"></a><figcaption>{E(v["title"])} · {source_links(v["deck"]+":"+str(v["page"]))}. Gambar sumber dipertahankan untuk detail/topologi asli.</figcaption></figure>'
 body+='</div></details>'
body+='</section><section id="sources" class="section"><h2>Sumber dan Batasan</h2><p>Sumber utama adalah deck PDF hasil ekspor presentasi di folder Materi. Catatan lama dipakai sebagai bahan bantu, lalu diperiksa terhadap slide. Contoh baru dan simulator adalah rekonstruksi pedagogis, bukan klaim contoh persis dari dosen.</p><ul>'
for k,p in sources.items():body+=f'<li><a href="../../Materi/{E(p.name)}" target="_blank" rel="noopener">{E(p.name)}</a></li>'
body+='''</ul><p>Soal: <a href="../../Bundel Soal Sistem Basis Data.pdf" target="_blank" rel="noopener">Bundel Soal Sistem Basis Data</a> dan <a href="https://docs.google.com/document/d/1JZQjZVlJ5arUJYLzLTZU1ymFjZXKtfp1H28Tdt9acIk/edit?usp=sharing" target="_blank" rel="noopener">dokumen latihan Google Docs</a>. Ekspor PDF latihan diperiksa untuk diagram/skema yang tidak muncul pada ekstraksi teks. Bundel memiliki soal UAS dan protokol di luar scope; tidak semuanya menjadi materi UTS ini.</p><p>Detail algoritme B+-tree diperdalam dari textbook lokal <i>Database System Concepts</i>, edisi ke-7, Bab 14.3.3 (halaman fisik PDF 670–676 / cetak 641–647). Simulator memperbarui separator ke minimum subtree kanan dan mencoba borrow sebelum merge; textbook juga mengizinkan separator lama yang tetap menjadi batas valid. SQL ilustratif perlu disesuaikan dengan DBMS; pernyataan historis tentang TPC/hardware dibaca sebagai konteks slide.</p><p>Isi, diagram, gaya dan seluruh simulasi tertanam di file ini sehingga dapat dibaca tanpa internet. Tautan PDF sumber membutuhkan folder asal, dan tautan Google Docs membutuhkan akses jaringan. Jawaban yang Anda tulis pada latihan bertahan selama halaman ini terbuka.</p><p class="print-hint">Cetak memakai tampilan buku. Untuk ikut mencetak pembahasan, buka bagian jawaban yang diperlukan; seluruh langkah pada bagian terbuka akan ikut dicetak.</p></section><footer class="endnote">Disusun untuk persiapan UTS IF3140 · 15 Oktober 2026 · Bahasa Indonesia · HTML lokal. Fokus pada alasan dan bukti setiap jawaban.</footer></main></div>'''
body=enrich(body,outline,image_embed)
body=arrange(body,outline)
fontcss=''
for f in json.loads((ROOT/'fonts/sources.json').read_text()):
 raw=base64.b64encode((ROOT/'fonts'/f['path']).read_bytes()).decode()
 fontcss+='@font-face{font-family:"'+f['family']+'";font-style:normal;font-weight:'+f['weights'].replace('..',' ')+';font-display:swap;src:url(data:font/woff2;base64,'+raw+') format("woff2");}\n'
fontcss+='\n/* Font licenses\n'+''.join(f.read_text() for f in (ROOT/'fonts').glob('*-OFL.txt'))+'\n*/\n'
css=fontcss+'/* KaTeX License\n'+(ROOT/'vendor/katex/LICENSE').read_text()+'\n*/\n'+(ROOT/'vendor/katex/embedded.css').read_text()+(ROOT/'styles.css').read_text()+(ROOT/'tabs.css').read_text()+(ROOT/'question-sources.css').read_text()+(ROOT/'reading.css').read_text();js=(ROOT/'vendor/katex/katex.min.js').read_text()+'\n'+(ROOT/'latex.js').read_text()+'\n'+(ROOT/'simulators.js').read_text()+'\n'+(ROOT/'ui.js').read_text()+'\n'+(ROOT/'navigation.js').read_text()+'\n'+(ROOT/'reading.js').read_text()
output='<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><title>UTS IF3140 — Sistem Basis Data</title><style>'+css+'</style></head><body>'+body+'<script id="study-map" type="application/json">'+json.dumps(outline,ensure_ascii=False)+'</script><script>'+js.replace('</script','<\\/script')+'</script></body></html>'
(ROOT/'index.html').write_text(output)

old_manifest=json.loads((ROOT/'MANIFEST.json').read_text()) if (ROOT/'MANIFEST.json').exists() else []
old_by_id={r['concept']:r for r in old_manifest}
manifest=[old_by_id.get(r['concept'],r) for r in manifest]+[r for r in old_manifest if '-child-' in r['concept']]
(ROOT/'MANIFEST.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False));(ROOT/'questions.json').write_text(json.dumps(Q,indent=2,ensure_ascii=False))
print('Built index.html:',len(output.encode()),'bytes;',len(M),'concepts;',len(Q),'worked practice questions;','30 bundle originals; 47 Google Docs questions;',len(visuals),'SVG;',len(atlas),'source slides.')
