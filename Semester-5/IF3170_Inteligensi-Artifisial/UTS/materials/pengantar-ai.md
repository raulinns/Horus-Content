---
title: Pengantar Inteligensi Artifisial
---

## Gambaran besar

Aplikasi AI kini hadir di asisten digital, robot gudang, analisis citra medis, mobil swakemudi, dan chatbot, tetapi istilah AI sering dipakai tanpa batas yang jelas. Materi ini menjawab pertanyaan dasar "apa itu AI" dengan memetakan definisi AI pada dua sumbu: apakah yang diukur adalah proses berpikir atau perilaku, dan apakah ukurannya kemiripan dengan manusia atau rasionalitas. Keempat pendekatan yang dihasilkan dibahas sesuai urutan slide, lalu materi ditutup dengan perbedaan AI dan automation serta cara mengidentifikasi pendekatan sebuah sistem.

## Definisi AI dan dua sumbu pendekatan

Artificial Intelligence mempelajari sistem yang menunjukkan perilaku cerdas, yaitu sistem yang menerima informasi, mengambil keputusan, dan bertindak untuk mencapai tujuan. Definisi AI pada buku rujukan dapat dikelompokkan menurut dua sumbu, sehingga terbentuk empat pendekatan.

| | Humanly | Rationally |
| --- | --- | --- |
| Thinking | Meniru proses berpikir manusia | Mengikuti penalaran yang benar |
| Acting | Perilaku tidak dapat dibedakan dari manusia | Memilih aksi dengan hasil terbaik |

Sumbu pertama membedakan *thinking*, yang menilai proses penalaran di dalam sistem, dari *acting*, yang menilai perilaku yang tampak dari luar. Sumbu kedua membedakan *humanly*, yang mengukur kemiripan terhadap manusia, dari *rationally*, yang mengukur kesesuaian penalaran atau aksi terhadap tujuan.

> [!warning] Miskonsepsi umum
> Disusun penulis. Sistem yang rasional tidak harus meniru cara berpikir manusia. Sebuah sistem dapat bertindak rasional, yaitu memilih aksi terbaik untuk tujuannya, dengan mekanisme yang sama sekali berbeda dari otak manusia.

## Acting humanly dan Turing Test

Pendekatan *acting humanly* menilai sistem dari perilakunya: sistem dianggap cerdas bila perilakunya tidak dapat dibedakan dari manusia. Ukuran klasiknya adalah Turing Test. Dalam tes ini, seorang interrogator berkomunikasi melalui teks dan harus menentukan apakah lawan bicaranya manusia atau komputer; mesin lulus bila jawabannya tidak dapat dibedakan secara andal dari jawaban manusia.

Agar lulus Turing Test, mesin memerlukan empat kemampuan: *natural language processing* untuk berkomunikasi, *knowledge representation* untuk menyimpan pengetahuan, *automated reasoning* untuk menjawab dan menarik kesimpulan, serta *machine learning* untuk beradaptasi dan mengenali pola. **Total Turing Test** menambahkan persepsi dan manipulasi objek fisik, sehingga mesin juga memerlukan *computer vision* dan robotika.

> [!warning] Miskonsepsi umum
> Disusun penulis. Lulus Turing Test tidak membuktikan bahwa mesin cerdas atau rasional dalam segala aspek. Tes ini hanya mengukur kemiripan perilaku percakapan dengan manusia.

## Thinking humanly

Bila *acting humanly* hanya melihat perilaku, pendekatan *thinking humanly* melihat proses di dalamnya. Pendekatan ini membangun model komputasional dari proses mental manusia, lalu menguji model tersebut terhadap manusia melalui observasi, eksperimen psikologi, atau pencitraan otak. Karena itu, sistem dinilai dari kemiripan prosesnya dengan proses berpikir manusia, bukan hanya dari benar atau salahnya jawaban.

## Thinking rationally

Pendekatan *thinking rationally* juga menilai proses berpikir, tetapi ukurannya adalah kebenaran penalaran, bukan kemiripan dengan manusia. Pendekatan ini memakai logika formal: dari premis dan kaidah inferensi, sistem menghasilkan kesimpulan yang pasti benar.

Keterbatasan pendekatan ini muncul di dunia nyata. Informasi sering tidak pasti dan tidak lengkap, dan tidak selalu ada aksi yang dapat dibuktikan paling benar. Inferensi yang benar memang bagian dari rasionalitas, tetapi agent tetap harus bertindak ketika bukti tidak cukup untuk membuktikan apa pun.

## Acting rationally

Keterbatasan tersebut diatasi oleh pendekatan *acting rationally*. Rational agent memilih aksi yang memaksimalkan hasil berdasarkan percept, knowledge, goal, dan bukti yang tersedia; dalam ketidakpastian, targetnya adalah *expected outcome* terbaik. Pendekatan ini menjadi dasar mata kuliah, dan materi Intelligent Agent menguraikannya melalui sensor, actuator, *performance measure*, dan jenis agent program.

> [!warning] Miskonsepsi umum
> Disusun penulis. Rasionalitas bukan keberuntungan dan bukan omniscience. Agent hanya dapat dinilai dari informasi yang tersedia saat keputusan dibuat, sehingga keputusan yang rasional tetap dapat berakhir buruk.

## AI dan automation

Setelah keempat pendekatan dipahami, muncul pertanyaan praktis: kapan sebuah sistem otomatis layak disebut AI? Automation mengulang pekerjaan dengan alur dan respons yang telah ditentukan sebelumnya. Sebaliknya, AI menyesuaikan respons terhadap perubahan informasi atau kebutuhan lingkungan, dan dapat melakukan inferensi, pencarian, atau pembelajaran.

| Automation | AI |
| --- | --- |
| Tugas stabil dan berulang | Keputusan kompleks atau berubah |
| Respons ditentukan sebelumnya | Respons menyesuaikan lingkungan |
| Tidak selalu perlu interpretasi | Dapat menginterpretasi dan belajar |

> [!warning] Miskonsepsi umum
> Disusun penulis. Sensor atau aturan otomatis saja tidak cukup untuk menyebut sebuah sistem sebagai AI. Lampu yang menyala ketika ada gerakan bekerja otomatis, tetapi responsnya tetap ditentukan sebelumnya.

## Identifikasi pendekatan AI

Pengetahuan tentang dua sumbu dapat dipakai untuk mengklasifikasikan sebuah sistem. Pertama, tentukan apakah fokusnya *thinking* atau *acting*. Kedua, tentukan apakah ukuran keberhasilannya *humanly* atau *rationally*. Gabungan kedua jawaban menunjukkan pendekatan yang dominan.

> [!example] Contoh
> Diadaptasi dari latihan slide. Pengenalan gambar yang meniru prinsip biologi neocortex termasuk *thinking humanly*, karena prosesnya meniru otak. Sistem pakar yang meniru perilaku pakar saat mendiagnosis termasuk *acting humanly*, karena yang ditiru adalah perilaku pakar. Penyelesaian puzzle dengan modus ponens dan modus tollens termasuk *thinking rationally*, karena memakai kaidah inferensi logika.

> [!warning] Miskonsepsi umum
> Disusun penulis. Klasifikasi menilai pendekatan yang dominan, bukan label tunggal yang mutlak. Satu sistem nyata dapat memakai beberapa pendekatan sekaligus.

Soal terkait ada pada Peta Soal, bagian Latihan Pengantar Inteligensi Artifisial.
