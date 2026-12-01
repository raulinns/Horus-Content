from pathlib import Path
from html import escape
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'figures'
meta=[]
class Diagram:
 def __init__(self,w=900,h=300):self.w=w;self.h=h;self.parts=[]
 def box(self,x,y,w,h,lines,fill='#e4eee5'):
  self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{fill}" stroke="#23543f" stroke-width="1.5"/>')
  if isinstance(lines,str):lines=[lines]
  for i,line in enumerate(lines):self.text(x+w/2,y+h/2+(i-(len(lines)-1)/2)*24+6,line)
 def text(self,x,y,t,size=18):self.parts.append(f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="{size}" fill="#202b28">{escape(t)}</text>')
 def arrow(self,x1,y1,x2,y2,label='',curve=0):
  dx=x2-x1;dy=y2-y1
  self.parts.append(f'<path d="M{x1},{y1} Q{(x1+x2)/2+curve},{(y1+y2)/2-curve} {x2},{y2}" fill="none" stroke="#23543f" stroke-width="2" marker-end="url(#arrow)"/>')
  if label:self.text((x1+x2)/2+curve,(y1+y2)/2-curve-10,label,15)
 def save(self,id,source,caption):
  s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" role="img" aria-label="{escape(caption)}"><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#23543f"/></marker></defs><rect width="100%" height="100%" fill="#fffef9"/>'+''.join(self.parts)+'</svg>'
  (OUT/f'{id}.svg').write_text(s);(OUT/'src'/f'{id}.svg').write_text(s);meta.append(dict(id=id,path=f'figures/{id}.svg',kind='redrawn',source=source,caption=caption,source_editable=f'figures/src/{id}.svg'))
d=Diagram(900,370)
d.box(30,35,170,65,'SQL / Aplikasi');d.box(285,35,245,65,'Query Processor');d.box(615,35,240,65,'Storage Manager');d.arrow(200,68,285,68);d.arrow(530,68,615,68)
d.box(285,160,245,90,['Parse / Translate','Optimize → Evaluate']);d.arrow(407,100,407,160)
d.box(615,160,240,90,['Buffer / File','Transaction / Integrity']);d.arrow(735,100,735,160)
d.box(615,295,240,50,'Data + Index + Catalog');d.arrow(735,250,735,295)
d.text(175,313,'SQL menyatakan hasil;',17);d.text(175,337,'engine menentukan langkah.',17)
d.save('engine','01:6–13','Query processor mengubah permintaan menjadi plan; storage manager menyediakan akses fisik dan pengelolaannya. Rekonstruksi ringkas alur slide.')
d=Diagram(900,300)
for x,lines in [(25,['Host / DBMS','Logical block B']),(335,['SSD Controller','FTL: B → B′']),(645,['NAND','B lama invalid; B′ baru'])]:d.box(x,45,230,90,lines)
d.arrow(255,90,335,90);d.arrow(565,90,645,90);d.box(335,205,540,65,'GC: salin halaman valid → erase block lama');d.arrow(760,135,760,205);d.text(155,235,'Alamat logis tetap;',17);d.text(155,260,'lokasi fisik dapat pindah.',17)
d.save('ssd','03:51–56','FTL menyembunyikan pemindahan fisik NAND dari DBMS; garbage collection bekerja pada flash, bukan logika record.')
d=Diagram(900,300)
d.box(35,35,140,220,['Page Header','slot 1 → 720','slot 2 → 610','slot 3 → 480'],'#e4eee5');d.box(225,35,230,220,'Ruang Kosong','#f4f0df')
for y,l in [(35,'Record 3 (480)'),(110,'Record 2 (610)'),(185,'Record 1 (720)')]:d.box(550,y,300,60,l)
d.arrow(175,150,550,65,'slot 3',-12);d.text(455,289,'Compaction mengubah offset directory; RID (page, slot) tetap.',17)
d.save('slotted','03:23–24','Directory slot memisahkan identitas record dari posisinya di dalam page. Angka offset adalah ilustrasi baru.')
d=Diagram(900,290)
for x,w,txt in [(40,230,['Sparse Index','2 → P1','8 → P2']),(365,220,['Page P1','2 | 4 | 6']),(640,220,['Page P2','8 | 10 | 12'])]:d.box(x,45,w,125,txt)
d.arrow(270,105,365,105);d.arrow(270,140,640,140,curve=-75);d.text(455,246,'Cari 10 → predecessor indeks 8 → scan page P2.',19)
d.save('index','04:9–13','Sparse index memerlukan keterurutan data untuk menelusuri interval setelah predecessor; contoh key disederhanakan.')
d=Diagram(900,300);d.box(345,30,210,55,'7 | 17 | 29')
for x,keys in [(30,'2 | 3 | 5'),(250,'7 | 11'),(470,'17 | 19 | 23'),(690,'29 | 31')]:d.box(x,170,175,55,keys);d.arrow(450,85,x+87,170)
for x in [205,425,645]:d.arrow(x,210,x+45,210)
d.text(450,282,'Semua leaf setingkat; next-leaf mendukung range scan.',18)
d.save('bplus','04:17–23; latihan Indexing:6','Hasil insert contoh latihan dengan maksimum 5 pointer: separator memandu descent, leaf memuat seluruh key.')
d=Diagram(900,440)
raidrows=[('RAID 0',['D1: A1, A3','D2: A2, A4']),('RAID 1',['D1: A1, A2','D2: A1, A2']),('RAID 5',['D1: A1, P2','D2: A2, A3','D3: P1, A4']),('RAID 10',['D1: A1, A3','D2: A1, A3','D3: A2, A4','D4: A2, A4'])]
for i,(name,rows) in enumerate(raidrows):
 x=20+i*220;d.text(x+100,38,name,20)
 for j,row in enumerate(rows):d.box(x,65+j*65,200,50,row)
d.text(450,365,'P1 melindungi stripe A1,A2; P2 melindungi stripe A3,A4.',17)
d.text(450,398,'RAID 10: D1/D2 satu pasangan mirror; D3/D4 pasangan lainnya.',17)
d.save('raid','02:32–37','Striping membagi blok, mirror menyalin, parity merekonstruksi. RAID 5 memakai tiga disk pada ilustrasi; RAID 10 memakai empat.')
d=Diagram(900,300);d.box(25,80,260,100,['SUPPLIER','SID, NAME, BALANCE','ADDRESS, CITY, RATING']);d.box(455,25,410,85,['SUPPLIER_MAIN','SID, NAME, BALANCE']);d.box(455,170,410,85,['SUPPLIER_DETAIL','SID, ADDRESS, CITY, RATING']);d.arrow(285,105,455,65);d.arrow(285,155,455,210);d.text(450,292,'Rekonstruksi dengan join SID; jaga hubungan satu-ke-satu.',17)
d.save('split','05:12–13; latihan Schema Tuning','Vertical splitting mengurangi lebar record panas, sambil mempertahankan key untuk rekonstruksi. Kasus memakai skema latihan.')
d=Diagram(900,350)
d.box(20,30,200,55,'R: 1, 2, 5');d.box(20,245,200,55,'S: 2, 5, 7');d.box(345,25,210,70,['Genap','R:2   S:2']);d.box(345,235,210,85,['Ganjil','R:1,5   S:5,7']);d.arrow(220,58,345,58,'h mod 2');d.arrow(220,65,345,250,curve=-25);d.arrow(220,270,345,70,curve=25);d.arrow(220,275,345,275);d.box(680,130,190,75,['Build → Probe','Match: 2, 5']);d.arrow(555,60,680,145);d.arrow(555,280,680,190)
d.save('hashjoin','06:35–39','Partisi mengisolasi calon pasangan; equality asli masih diuji saat probe sehingga collision tidak menghasilkan match palsu.')
d=Diagram(900,340);d.box(50,35,320,65,'Join Semua → Filter');d.box(530,35,320,65,'Filter Relasi → Join');d.arrow(370,68,530,68,'rewrite');d.box(50,180,150,70,['Buku','semua']);d.box(220,180,150,70,['Pinjam','semua']);d.arrow(125,180,170,100);d.arrow(290,180,255,100);d.box(530,180,150,70,['Buku','penulis=Andrea']);d.box(700,180,150,70,['Pinjam','key diperlukan']);d.arrow(605,180,645,100);d.arrow(775,180,725,100);d.text(450,307,'Pushdown mempertahankan hasil, mengurangi kandidat sebelum join.',18)
d.save('plan','07:12,17–23','Predicate yang hanya memakai satu relasi dapat didorong sebelum inner join; pertahankan seluruh key yang dibutuhkan.')
d=Diagram(900,390)
for x,y,w,txt in [(30,45,180,'Active'),(330,45,240,'Partially Committed'),(690,45,180,'Committed'),(330,240,180,'Failed'),(690,240,180,'Aborted')]:d.box(x,y,w,60,txt)
d.arrow(210,75,330,75,'last stmt');d.arrow(570,75,690,75,'commit');d.arrow(450,105,420,240,'failure');d.arrow(120,105,330,265,'failure',-20);d.arrow(510,270,690,270,'rollback');d.parts.append('<path d="M780 300V355H120V105" fill="none" stroke="#23543f" stroke-width="2" marker-end="url(#arrow)"/>');d.text(430,348,'restart (opsional)',16)
d.save('state','09:10','Commit adalah transisi setelah partially committed; kegagalan membutuhkan rollback sebelum aborted, lalu restart opsional.')
for id,source,left,right,caption in [('conflict','09:26–28','X: R1 → W2','Y: R2 → W1','Precedence graph: dua arah konflik pada item berbeda membentuk cycle, sehingga tidak conflict-serializable.'),('wait','10a:9,24','T1 menunggu B','T2 menunggu A','Wait-for graph: kedua transaksi saling menunggu lock; cycle menunjukkan deadlock.')]:
 d=Diagram(900,270);d.box(100,90,170,70,'T1');d.box(630,90,170,70,'T2');d.arrow(270,105,630,105,left,70);d.arrow(630,150,270,150,right,-70);d.text(450,250,'Dua edge memakai jalur terpisah.',17);d.save(id,source,caption)
d=Diagram(900,270);d.box(35,85,360,75,['Growing','Acquire / Upgrade']);d.box(505,85,360,75,['Shrinking','Unlock / Downgrade']);d.arrow(395,122,505,122,'lock point');d.text(450,225,'Unlock pertama melarang semua acquire/upgrade berikutnya.',18)
d.save('phases','10a:8,16','Batas fase ditentukan perilaku lock, bukan jumlah read/write atau jumlah transaksi.')
d=Diagram(900,250);d.box(40,70,180,70,'Item A');d.box(325,35,200,70,['GRANTED','S: T1, T2']);d.box(650,35,200,70,['WAITING','X: T3']);d.arrow(220,105,325,70);d.arrow(525,70,650,70);d.text(450,185,'Saat S holder dilepas, periksa ulang request X yang menunggu.',18)
d.save('locktable','10b:2–3','Lock table membedakan request yang sudah diberi grant dengan request yang masih menunggu.')
d=Diagram(900,370)
coords={'A':(450,20),'B':(280,115),'C':(650,115),'D':(100,220),'E':(280,220),'F':(460,220),'G':(50,310),'H':(150,310)}
for a,b in [('A','B'),('A','C'),('B','D'),('B','E'),('B','F'),('D','G'),('D','H')]:x,y=coords[a];u,v=coords[b];d.arrow(x,y+40,u,v)
for k,(x,y) in coords.items():d.box(x-35,y,70,40,k)
d.text(680,240,'First lock bebas;',18);d.text(680,270,'lock selanjutnya',18);d.text(680,300,'perlu parent dimiliki.',18)
d.save('tree','10b:5; latihan CC2 PDF 51','Tree protocol menggunakan partial order. Pohon mengikuti bagian relevan gambar latihan; node tambahan yang tidak dipakai dihilangkan.')
d=Diagram(900,350);d.box(340,20,220,60,['Database','IX1, IS2']);d.box(340,140,220,60,['File Fb','SIX1, IS2']);d.arrow(450,80,450,140)
for x,label in [(70,'rb1: S2'),(345,'rb3: X1'),(620,'rb4: X1')]:d.box(x,270,210,55,label);d.arrow(450,200,x+105,270)
d.text(170,177,'IX3(Fb) tertahan',17);d.text(170,201,'oleh SIX1(Fb).',17)
d.save('granularity','10b:7–11; latihan CC2','SIX memberi S implisit ke seluruh subtree tetapi tetap mengizinkan IS pembaca record lain; IX writer lain tertahan pada file.')
import json
(ROOT/'figures/metadata.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False))
print('Rendered',len(meta),'editable SVG figures.')
