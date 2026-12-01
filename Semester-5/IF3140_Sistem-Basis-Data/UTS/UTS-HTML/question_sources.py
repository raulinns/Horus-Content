"""Source-faithful question banks and an audit of every exam in the supplied bundle."""
from pathlib import Path
import json,html,re,struct
from lxml import html as dom,etree
from presentation import format_fragment
from question_answers import answer_widget,ANSWERS

ROOT=Path(__file__).resolve().parent
BUNDLE=json.loads((ROOT/'bundel-bank.json').read_text())
DOCS=json.loads((ROOT/'docs-bank.json').read_text())
INVENTORY=json.loads((ROOT/'bundel-inventory.json').read_text())
assert set(ANSWERS)=={q['id'] for q in BUNDLE['items']+DOCS['items']}, 'Setiap soal sumber wajib mempunyai jawaban'
E=html.escape
TOPICS={'schema':'strategi/kasus schema tuning','index':'pemilihan dan desain indeks','btree':'insert/delete B+-tree','tuning':'level performance tuning','buffer':'buffering dan penambahan memori','raid':'perbandingan RAID','join':'mekanisme dan perbandingan join','queryplan':'query evaluation plan','algebra':'transformasi/equivalence aljabar','sort':'external sort-merge','acid':'properti ACID dan tanggung jawab consistency','schedule':'schedule atau fenomena isolasi','locks':'locking dan 2PL','granularity':'multiple granularity atau escalation','tree':'tree protocol','architecture':'perbandingan/pemilihan arsitektur','recovery':'log, checkpoint, recovery, atau WAL','security':'otorisasi atau ancaman keamanan','integrity':'penegakan integrity constraints','timestamp':'timestamp ordering','multiversion':'protokol multiversion','validation':'validation-based protocol','snapshot':'snapshot isolation','warehouse':'desain atau karakteristik data warehouse','mining':'task/metode data mining','integration':'integrasi data, ETL/ELT','governance':'data management/governance/quality','bigdata':'big data dan HDFS–MapReduce','open':'open data atau semantic web','nosql':'karakteristik/struktur NoSQL','unavailable':'isi soal tidak tersedia'}
MATERIAL_NOTES={
'M1':'Utamakan UAS 2025/2026 no. 3a–b dan UAS 2024/2025 no. I.4a–b untuk perbandingan arsitektur terbaru. Keduanya berasal dari catatan soal ringkas dan ditandai sesuai sumber. Soal UAS 2021/2022 melengkapi latihan speed-up/scale-up dan pemilihan arsitektur pada kasus bank serta komputasi saintifik. Tidak ada soal pengantar DBMS langsung pada tiga UTS bundel; enam soal Google Docs melatih komponen, transaksi, arsitektur, dan DBA.',
'M2':'Pemilihan indeks muncul pada ketiga UTS, sedangkan perubahan B+-tree muncul pada dua UTS. Mulailah dari alasan pemilihan ordered index, hash, dan bitmap, lalu latih insert/delete dengan kapasitas node yang dinyatakan. Lima soal pilihan mencakup pertimbangan penggunaan, desain indeks dari workload, dense/secondary, dan perubahan pohon.',
'M3':'Tuning muncul pada ketiga UTS, tetapi jenis tugasnya berbeda. UTS 2017/2018 menekankan strategi dan kasus schema tuning, UTS 2019/2020 meminta tiga level tuning, dan UTS 2020/2021 menanyakan buffering serta RAID. Kuasai satu pola alasan: jelaskan workload, perubahan yang diusulkan, manfaat, dan biaya maintenance. Kasus SUPPLIER dari Google Docs menggabungkan semua keputusan desain tersebut.',
'M4':'Query processing dan optimization muncul pada ketiga UTS. Perubahan plan, pemilihan join, external sorting, serta counterexample menjadi pola latihan yang didukung sumber. Permintaan hitung cost tetap terlihat pada soal asli, tetapi bagian numeriknya dilewati sesuai cakupan Anda. SQL tuning eksplisit tersedia pada Google Docs; tidak ditemukan soal dengan tugas SQL tuning eksplisit di tiga UTS bundel.',
'M5':'Soal phantom phenomenon UAS 2025/2026 no. 5c(iii) ditempatkan pertama sebagai soal terbaru yang relevan. ACID dan klasifikasi schedule muncul pada ketiga UTS. Bentuk soal bergeser dari menjelaskan definisi dan membuat contoh menuju membangun atau mengklasifikasikan schedule dengan sifat tertentu. Latih graph konflik, asal nilai yang dibaca, dan posisi commit sebagai pemeriksaan terpisah; satu jawaban serializable tidak otomatis menentukan recoverable atau cascadeless.',
'M6':'Dahulukan bonus UAS 2025/2026 no. 5c(i) tentang escalation dan 5c(ii) tentang tree protocol; lanjutkan trace lengkap dari UTS 2020/2021. Soal lock-based concurrency muncul pada ketiga UTS. Automatic acquisition muncul pada UTS 2019/2020 dan 2020/2021, sedangkan multiple granularity muncul pada UTS 2017/2018 serta 2020/2021. Tree protocol muncul pada UTS 2020/2021. Utamakan trace request/grant/wait dan backlog, kemudian aturan umur untuk prevention, serta compatibility ancestor untuk granularity. Soal UAS tentang timestamp, validation, atau multiversion tidak dijadikan pengganti materi lock-based Anda.'}

def source_figures(item,embed,source):
 result=''
 for i,c in enumerate(item['crops'],1):
  width,height=struct.unpack('>II',(ROOT/c['path']).read_bytes()[16:24])
  result+=f'<figure class="source-crop"><img src="{embed(c["path"])}" width="{width}" height="{height}" alt="Cuplikan asli {E(source)} halaman PDF {c["page"]}, bagian {i}" loading="lazy"><figcaption>{E(source)} · halaman fisik PDF {c["page"]} · potongan {i}</figcaption></figure>'
 return result

def bundle_card(q,embed):
 ident=q['id'];label=f'{q["exam"]} {q["year"]} · No. {q["number"]}';pages=', '.join(map(str,q['pages']))
 result=f'<details class="source-question bundle-question" id="{ident}" data-source="bundle"><summary><span class="question-ref">{E(label)}</span><span>{E(q["title"])}</span></summary><div class="source-question-body">'
 result+=f'<p class="source"><a href="../../Bundel Soal Sistem Basis Data.pdf#page={q["pages"][0]}" target="_blank" rel="noopener">Buka bundel · PDF {pages}</a></p><p><b>Soal asli.</b> Cuplikan berikut mempertahankan bunyi soal, data, simbol, dan konteks pada bundel.</p>'
 result+=source_figures(q,embed,label)
 result+='<details class="source-transcript"><summary>Teks Bantu untuk Pencarian dan Salin</summary><p class="small">Tata letak disederhanakan. Skema, tabel, ekspresi, serta keseluruhan konteks mengacu pada cuplikan asli di atas.</p><div class="source-verbatim">'+E(q['text'])+'</div></details>'
 result+='<div class="question-analysis"><p><b>Yang Dilatih.</b> '+E(q['analysis'])+'</p>'
 if q['note']:result+='<p class="source-note">'+E(q['note'])+'</p>'
 return result+'</div>'+format_fragment(answer_widget(q))+'</div></details>'

def docs_card(q,embed):
 label=f'Google Docs · {q["heading"]} · {"No. " if q["number"].isdigit() else ""}{q["number"]}'
 result=f'<details class="source-question docs-question" id="{q["id"]}" data-source="google-docs"><summary><span class="question-ref">{E(label)}</span><span>{E(q["title"])}</span></summary><div class="source-question-body">'
 result+=f'<p class="source"><a href="{E(DOCS["url"])}" target="_blank" rel="noopener">Dokumen latihan</a> · halaman ekspor PDF {", ".join(map(str,q["pages"]))}. Tahun ujian tidak dicantumkan pada latihan ini.</p>'
 text=E(q['text'])
 if q['heading']=='SQL Performance Tuning':
  text=re.sub(r'(?ms)^SELECT\b.*?(?=\n\s*Berikut)',lambda m:'<pre><code>'+m[0]+'</code></pre>',text)
 result+=format_fragment('<div class="source-verbatim">'+text+'</div>')
 if q['crops']:result+='<details class="question-context" open><summary>Skema, Diagram, atau Tata Letak Sumber</summary>'+source_figures(q,embed,'Google Docs · '+q['heading'])+'</details>'
 result+='<div class="question-analysis"><p><b>Yang Dilatih.</b> '+E(q['analysis'])+'</p>'
 if q['note']:result+='<p class="source-note">'+E(q['note'])+'</p>'
 return result+'</div>'+format_fragment(answer_widget(q))+'</div></details>'

def material_bank(mid,embed):
 b=sorted([q for q in BUNDLE['items'] if q['material']==mid],key=lambda q:-int(q['year'][:4]));d=[q for q in DOCS['items'] if q['material']==mid]
 assert len(b)==5
 result=f'<section class="source-bank" id="bank-{mid}"><h4>Soal Asli dan Pola {mid}</h4><p class="bank-count">5 Soal Bundel · {len(d)} Soal atau Kelompok Soal Google Docs</p><p>{E(MATERIAL_NOTES[mid])}</p>'
 result+='<h4>Lima Soal Pilihan dari Bundel, Terbaru Lebih Dahulu</h4><p class="small">Tahun terbaru yang relevan didahulukan; soal lama melengkapi variasi keterampilan. Nomor asli beserta subsoalnya dipertahankan. Satu pilihan dapat memuat beberapa subsoal yang menggunakan konteks bersama. Gunakan Cek Jawaban untuk membuka pembahasan.</p>'
 result+=''.join(bundle_card(q,embed) for q in b)
 result+='<h4>Latihan dari Google Docs</h4><p class="small">Penomoran di dokumen berulang pada setiap heading. Soal tanpa nomor tetap diberi label tanpa nomor. Bagian ini memuat pertanyaan sumber; jawaban yang ada di dokumen tidak diperlakukan sebagai kunci resmi.</p>'
 result+=''.join(docs_card(q,embed) for q in d)
 return result+'</section>'

def occurrences(topics,kind):
 return [x for x in INVENTORY['exams'] if x['exam']==kind and any(p['topic'] in topics for q in x['questions'] for p in q['parts'])]

def analysis_page():
 result='<section id="question-map" class="section"><h2>Pola Soal dari Seluruh Bundel</h2><p>Audit mencakup seluruh 36 halaman: tiga bagian UTS dan tujuh bagian UAS. Frekuensi dihitung per naskah ujian, sehingga beberapa subsoal pada tahun yang sama tidak menggandakan hitungan. UTS dan UAS dibandingkan terpisah karena cakupannya berbeda. Temuan historis ini menentukan prioritas latihan, bukan peluang pasti soal ujian berikutnya.</p>'
 result+='<div class="table-wrap"><table><thead><tr><th>Pola</th><th>UTS</th><th>UAS</th><th>Arti untuk Persiapan</th></tr></thead><tbody>'
 patterns=[
 ('Pemilihan/desain indeks',{'index'},'Ketiga UTS meminta alasan pemilihan atau penggunaan indeks.'),
 ('Insert/delete B+-tree',{'btree'},'Latih perubahan state, split, separator, borrow, dan merge.'),
 ('Tuning: skema, level, atau hardware',{'schema','tuning','buffer','raid'},'Jenis tugas berbeda antar-UTS; gunakan alasan workload untuk menyatukannya.'),
 ('Query processing dan optimization',{'join','queryplan','algebra','sort'},'Latih plan, algoritme, dan equivalence. Lewati hitung cost numerik.'),
 ('Properti ACID',{'acid'},'Siapkan satu contoh di luar perbankan yang menjelaskan keempat sifat.'),
 ('Schedule / fenomena isolasi',{'schedule'},'Pada UTS berupa serializability/recoverability; pada UAS terbaru juga fenomena isolasi.'),
 ('Locking / 2PL',{'locks'},'Automatic acquisition khusus muncul di UTS 2019/2020 no. 4a dan 2020/2021 no. 5A.'),
 ('Multiple granularity / escalation',{'granularity'},'UTS 2017/2018 no. 4b dan 2020/2021 no. 5C; UAS juga memuat hierarki dan escalation.'),
 ('Tree protocol',{'tree'},'Bukti UTS: 2020/2021 no. 5B. UAS 2025/2026 mencatatnya sebagai pilihan bonus.'),
 ('Arsitektur database',{'architecture'},'Tidak ada soal pengantar DBMS langsung di tiga UTS. Bukti arsitektur pada UAS adalah pendalaman, bukan prediksi komponen DBMS pada UTS.'),
 ('Recovery / logging / WAL',{'recovery'},'Dominan pada UAS; bukan materi rinci yang diminta pada enam kelompok UTS ini.'),
 ('Security / integrity constraints',{'security','integrity'},'Tercatat untuk kelengkapan audit, tetapi soal implementasi rinci berada di luar cakupan Anda.'),
 ('Timestamp / validation / multiversion / snapshot',{'timestamp','validation','multiversion','snapshot'},'Muncul dalam bundel, tetapi tidak menggantikan latihan lock-based pada scope ini.'),
 ('Data warehouse / mining / integration / governance',{'warehouse','mining','integration','governance','bigdata','open','nosql'},'Tercatat sebagai materi lain, sehingga frekuensinya tidak dipakai menentukan prioritas UTS ini.')]
 for label,tags,meaning in patterns:
  result+=f'<tr><td>{E(label)}</td><td>{len(occurrences(tags,"UTS"))} dari 3</td><td>{len(occurrences(tags,"UAS"))} dari 7</td><td>{E(meaning)}</td></tr>'
 result+='</tbody></table></div><h3>Prioritas Latihan yang Didukung Soal</h3><p>Mulailah dari pemilihan indeks, ACID dan schedule, serta eksekusi lock, karena bentuk-bentuk tersebut berulang pada ketiga UTS. Lanjutkan dengan perubahan B+-tree, query plan dan transformasi, kemudian tuning berbasis workload. Multiple granularity serta tree protocol tetap perlu dikuasai karena termasuk scope dan mempunyai bukti soal konkret. SQL tuning dari Google Docs melengkapi pola yang tidak tampak sebagai tugas eksplisit pada tiga UTS bundel.</p>'
 result+='<h3>Soal Pilihan per Materi</h3><ul>'
 for mid,note in MATERIAL_NOTES.items():
  result+=f'<li><a href="#bank-{mid}">{mid}: lima soal bundel dan latihan Google Docs</a>. {E(note)}</li>'
 result+='</ul><h3>Audit Seluruh Soal dalam Bundel</h3><p>Daftar berikut mencatat setiap nomor utama dan seluruh kelompok subsoal yang terlihat, termasuk soal di luar scope. PDF 23 tidak memuat soal. UTS 2020/2021 dimulai dari nomor 2; soal nomor 1 tidak tersedia. Pada UAS 2024/2025, heading pilihan ganda menyebut 10 soal, tetapi isinya tidak disertakan. Nomor dan isi yang hilang tidak direkonstruksi dengan dugaan.</p>'
 for exam in INVENTORY['exams']:
  label=exam['exam']+' '+exam['year'];result+=f'<details class="exam-audit"><summary>{label} · PDF {", ".join(map(str,exam["pages"]))}</summary>'
  if exam['notes']:result+='<p>'+E(exam['notes'])+'</p>'
  result+='<div class="table-wrap"><table><thead><tr><th>Nomor Asli</th><th>Materi dan Status Cakupan</th><th>Halaman PDF</th></tr></thead><tbody>'
  for q in exam['questions']:
   parts='<br>'.join(E(p['number']+' — '+TOPICS[p['topic']]+'. '+p['scope']) for p in q['parts'])
   result+=f'<tr><td>{E(q["number"])}. {E(q["title"])}</td><td>{parts}</td><td><a href="../../Bundel Soal Sistem Basis Data.pdf#page={q["pages"][0]}" target="_blank" rel="noopener">{", ".join(map(str,q["pages"]))}</a></td></tr>'
  result+='</tbody></table></div></details>'
 result+='<h3>Batas Ketepatan Sumber</h3><p>Halaman 35–36 berupa catatan ringkas soal UAS 2024/2025 dan 2025/2026. Teksnya dapat tidak lengkap atau ambigu, sehingga tidak dianggap naskah resmi yang lengkap. Pilihan soal bundel menampilkan cuplikan sumber agar angka, tabel, pohon, dan ejaan dapat diperiksa langsung. Soal Google Docs ditandai dengan heading dan nomor lokal, tanpa menambahkan tahun ujian yang tidak dicantumkan.</p></section>'
 return result

def enrich(body,outline,embed):
 root=dom.fragment_fromstring(body,create_parent='div')
 for g in outline:
  practice=root.get_element_by_id('latihan-'+g['id']);heading=practice.find('h3');heading.text='Soal dan Pembahasan '+g['title']
  practice.insert(1,dom.fragment_fromstring(material_bank(g['id'],embed)))
  label=dom.Element('h4');label.text='Pembahasan Terpandu dan Contoh Adaptasi';practice.insert(2,label)
  paragraph=practice.find('p');paragraph.text='Bagian berikut merumuskan ulang pertanyaan untuk menuntun penalaran dan memberi contoh tambahan. Soal persis beserta konteks lengkapnya tersedia pada bank sumber di atas. Tulis jawaban sendiri, lalu gunakan Berikutnya untuk menelusuri pembahasan.'
 old=root.get_element_by_id('question-map');old.getparent().replace(old,dom.fragment_fromstring(analysis_page()))
 return (root.text or '')+''.join(etree.tostring(c,encoding='unicode',method='html') for c in root)
