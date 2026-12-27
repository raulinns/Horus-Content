---
title: Pemrograman dan Scripting
mode: mendalam
layout: berlapis
---

## Mengapa scripting penting dalam keamanan

**Praktisi keamanan tidak harus menjadi ==developer==, tetapi harus mampu ==mengotomasi pekerjaan berulang== dan membaca script orang lain, termasuk script berbahaya.**

**==Python== mencakup sebagian besar tooling keamanan, sedangkan ==Bash== dan ==PowerShell== adalah yang ditemukan di sistem nyata.**

Katalog topik memberi definisi satu baris berikut sebagai ringkasan. Definisi ini hanya titik awal; mekanismenya dibahas pada bagian-bagian berikutnya sejauh sumber menjelaskannya.

| Istilah | Ringkasan katalog |
|---|---|
| Interpreter | Menjalankan kode baris demi baris, misalnya Python dan Bash. |
| Library atau module | Kode yang dapat dipakai ulang. |
| Regex | Bahasa pola untuk mencocokkan teks. |
| API | Antarmuka yang dipanggil program. |
| JSON | Format data yang umum. |
| Shebang | Baris pertama yang menamai interpreter, misalnya `#!/bin/bash`. |
| Exit code | `0` berarti berhasil. |

> [!note]- Penjelasan
> Katalog menamai enam subtopik, yaitu Python basics, Bash scripting, PowerShell basics, regular expressions, API dan JSON, serta menulis alat keamanan kecil seperti port scanner dan log parser, tetapi tidak menjelaskan mekanismenya. Karena itu, materi ini disusun mengikuti sumber yang benar-benar mengajarkan mekanismenya: terminal dan script Bash lebih dahulu, kemudian alur kontrol dan pustaka standar Python, lalu API dan token.
>
> Sumber yang dipakai tidak membahas tipe data Python, perbedaan interpreter dan kompilasi di luar definisi katalog, penulisan alat keamanan kecil seperti port scanner atau log parser, maupun teknik menganalisis script berbahaya selain nasihat untuk membaca script sebelum menjalankannya.

## Terminal, shell, dan perintah

**==Terminal== adalah jendela yang menampilkan teks dan meneruskan ketikan, sedangkan ==shell== adalah program di dalam jendela itu yang membaca perintah lalu menjalankannya.**

**Sebuah ==command== terdiri atas nama program, argumen, dan kadang option; shell membacanya dari kiri ke kanan dan ==memecahnya pada spasi==.**

| Istilah | Arti |
|---|---|
| Terminal | Jendela yang menampilkan teks dan meneruskan ketikan pengguna. |
| Shell | Program di dalam terminal yang membaca dan menjalankan perintah, misalnya Bash, zsh, dan PowerShell. |
| Prompt | Baris pendek tanda shell siap, biasanya berakhir dengan `$` (Bash), `%` (zsh), atau `>` (PowerShell). |
| Command | Satu instruksi: nama program, argumen (objek kerjanya), dan kadang option atau flag (cara kerjanya). |

> [!abstract]- Prasyarat
> Pembaca perlu mengenal gagasan berkas dan direktori yang dibahas pada [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md).

> [!note]- Penjelasan
> Nama terminal berasal dari tahun 1970-an, ketika terminal adalah layar dan papan ketik fisik. Jendela dan programnya terpisah, sehingga Bash atau PowerShell dapat berjalan di aplikasi terminal yang sama.
>
> Sumber mengajarkan satu shell per sistem: Bash untuk Linux, macOS, dan WSL, serta PowerShell untuk Windows native. Kedua jalur mengajarkan gagasan yang sama dengan urutan yang sama. Windows memiliki dua PowerShell, yaitu Windows PowerShell 5.1 bawaan dan PowerShell 7 (`pwsh`) yang lintas platform. Di macOS, aplikasi Terminal menjalankan zsh secara bawaan (perkiraan penulis sumber), dan mengetik `bash` di dalamnya memulai Bash. Padanan PowerShell dalam materi ini berasal dari sumber yang tidak menjalankan script PowerShell-nya, sehingga padanan itu dibaca sebagai perkiraan.
>
> Membuka terminal tidak berbahaya karena tidak ada yang dijalankan sampai Enter ditekan. Tombol Tab melengkapi nama, Ctrl+C menghentikan perintah yang sedang berjalan, dan panah atas memanggil kembali perintah terakhir.
>
> Fakta bahwa baris perintah dipecah pada spasi menjelaskan sebagian besar galat pemula, termasuk kegagalan nama berkas berspasi yang dibahas pada bagian quoting.

**Shell selalu berdiri di satu ==current directory==; nama relatif berarti "di folder ini", sedangkan ==path absolut== menunjuk tempat yang sama dari mana pun.**

> [!note]- Penjelasan
> Path absolut diawali `/` di Bash atau huruf drive seperti `C:\` di Windows. Di Bash, tanda `~` berarti folder home pengguna.
>
> PowerShell menyediakan alias pendek seperti `ls`, `cd`, dan `cat` agar nama perintah terasa akrab. PowerShell juga meneruskan objek antarperintah, bukan teks biasa, sehingga `Get-ChildItem | Select-Object Name` memilih properti alih-alih memotong kolom (perkiraan penulis sumber). Untuk membuat folder latihan lalu berpindah ke dalamnya, PowerShell memakai `New-Item -ItemType Directory` dan `Set-Location`.

> [!example] Contoh
> Diadaptasi dari sumber: pada perintah `ls -l`, `ls` adalah nama program dan `-l` adalah option yang mengubah cara `ls` menampilkan isi folder. Pada perintah `cd ~`, `cd` adalah nama program dan `~` adalah argumen yang menunjuk folder home. Shell memisahkan ketiga bagian itu karena ada spasi di antaranya.

> [!warning] Miskonsepsi umum
> Keliru: karena PowerShell mengenal alias `ls`, perintah `ls -la` dari Bash juga berjalan di PowerShell. Benar: alias hanya menyamakan nama, sedangkan option-nya berbeda, sehingga `ls -la` berhasil di Bash dan gagal di PowerShell.

## Berkas, pipe, dan redirect

**Shell menyediakan perintah harian untuk berpindah folder, menyalin, memindah, membaca, mencari, dan menghapus berkas, dan ==`rm` menghapus seketika== tanpa recycle bin.**

| Tujuan | Bash | PowerShell (perkiraan) |
|---|---|---|
| Lokasi saat ini | `pwd` | `Get-Location` |
| Daftar isi folder | `ls` | `Get-ChildItem` |
| Pindah folder | `cd` | `Set-Location` |
| Buat folder | `mkdir` | `mkdir` |
| Salin | `cp` | `Copy-Item` |
| Pindah atau ganti nama | `mv` | `Move-Item` |
| Hapus | `rm` | `Remove-Item` |
| Tampilkan berkas | `cat`, `less` | `Get-Content` |
| Cari teks | `grep` | `Select-String` |
| Lima baris awal atau akhir | `head -n 5 file`, `tail -n 5 file` | `Get-Content -TotalCount 5`, `-Tail 5` |

> [!note]- Penjelasan
> Karena `rm` dan `Remove-Item` tidak dapat dibatalkan, sumber menganjurkan beberapa kebiasaan aman. Pertama, jalankan `ls` dengan pola yang persis sama sebelum `rm`, dan periksa lokasi dengan `pwd`, karena `rm *.log` menghapus semua berkas `.log` di folder saat ini. Kedua, selama belajar, `rm -i` menanyakan setiap berkas, dan `Remove-Item -WhatIf` hanya mencetak apa yang akan dihapus tanpa menghapus (perkiraan).
>
> Ketiga, waspadai option `-r` yang berarti "beserta seluruh isinya" dan `-f` yang berarti "jangan bertanya, abaikan galat". Perintah `rm -rf` yang diarahkan ke tempat yang salah membuat orang kehilangan mesin, dan `sudo` tidak boleh dipakai untuk membungkam galat.
>
> Option tidak perlu dihafal. Perintah `man ls`, `ls --help`, `Get-Help -Examples`, serta `type -a` atau `Get-Command` menjelaskan sebuah nama; di dalam `man`, tekan `/` untuk mencari kata.

> [!tip]- Turunan
> Keempat, kutip variabel dan jangan biarkan variabel itu tidak diset atau kosong. Perintah `rm -rf "$DIR"/*` menjadi `rm -rf /*` bila `DIR` tidak diset atau berisi string kosong. Strict mode hanya menangkap kasus tidak diset, sedangkan nilai kosong lolos. Bentuk `${DIR:?pesan}` menghentikan script dengan galat untuk kedua kasus, dan `--` mengakhiri penguraian option. Meskipun begitu, path akhirnya tetap harus dibaca dengan `echo` atau `ls` sebelum perintah destruktif dijalankan.

> [!warning] Miskonsepsi umum
> Keliru: `rm -rf "$DIR"/*` sudah aman karena variabelnya dikutip dan script memakai strict mode. Benar: bila `DIR` berisi string kosong, strict mode tidak berhenti dan perintah itu menjadi `rm -rf /*`; penjaga `${DIR:?pesan}` diperlukan, lalu path akhirnya tetap dibaca sebelum dijalankan.

**Setiap perintah memiliki tiga kanal, yaitu ==standard input==, ==stdout==, dan ==stderr==; secara bawaan input berasal dari papan ketik dan kedua output menuju layar.**

**==Redirect== mengirim sebuah kanal ke tempat lain, misalnya ke berkas.**

| Bentuk | Arti |
|---|---|
| `command > file` | Menulis stdout ke berkas dengan menggantikan isinya. |
| `command >> file` | Menambahkan stdout ke akhir berkas. |
| `command 2> errors.txt` | Mengirim stderr ke berkas. |
| `echo "pesan" >&2` | Mengirim pesan ke stderr sehingga laporan dan keluhan dapat dipisahkan. |
| `command > gate.log 2>&1` | Menyimpan output perintah ke berkas log, seperti pada kebiasaan gate di bagian exit code. |

> [!note]- Penjelasan
> Redirect bekerja sama di Bash dan PowerShell, termasuk `2>` (perkiraan penulis sumber). Perbedaan `>` dan `>>` sering menjadi sumber kesalahan: `>` mengganti isi berkas, sedangkan `>>` menambahkan baris baru di akhirnya.

Diadaptasi dari sumber: dua kali menulis dengan `>` hanya menyisakan satu baris, sedangkan `>` lalu `>>` menyisakan dua baris. Hasil berikut dijalankan ulang oleh penulis catatan.

```bash
echo "first line" > b.txt; echo "second line" > b.txt
wc -l < b.txt     # 1
echo "first line" > c.txt; echo "second line" >> c.txt
wc -l < c.txt     # 2
```

Jadi, bila berkas hanya berisi satu baris setelah dua kali menulis, operator `>` dipakai dua kali.

**==Pipe== (`|`) mengalirkan stdout satu perintah ke input perintah berikutnya, sehingga perintah kecil yang disambung dengan pipe menjadi inti dari shell.**

Dari sumber: perintah `ls -l | head -n 3` menampilkan daftar isi folder lalu hanya mempertahankan tiga baris pertamanya. Perintah berikut menghitung baris berkas log yang menyebut kata "error".

```bash
grep -i error app.log | wc -l
```

```powershell
Select-String -Pattern error -Path app.log | Measure-Object
```

Perintah pertama memakai Bash, sedangkan padanan PowerShell-nya memakai `Measure-Object` untuk menghitung kecocokan.

![Tiga kanal bawaan, pipe dari grep ke wc, dan redirect stdout serta stderr ke berkas](diagrams/pemrograman-dan-scripting-kanal-pipe-redirect.svg)

Diagram ini merangkum perbedaan pipe dan redirect: pipe menyambungkan stdout ke input perintah berikutnya, sedangkan redirect mengirim stdout atau stderr ke berkas, sehingga stderr tetap tampil di layar kecuali dialihkan sendiri.

## Environment variable, PATH, dan exit code

**==Environment variable== adalah nilai bernama yang dapat dibaca setiap program yang dijalankan, dan nilai ini juga sering menjadi jalur perjalanan secret.**

| Tujuan | Bash | PowerShell |
|---|---|---|
| Tampilkan satu variabel | `echo "$HOME"` | `$env:USERPROFILE` |
| Tampilkan semua | `env` | `Get-ChildItem Env:` |
| Setel untuk jendela ini | `export MODE=demo` | `$env:MODE = 'demo'` |
| Setel untuk satu perintah | `MODE=demo ./checkup.sh` | bukan satu baris: setel, jalankan, lalu hapus (perkiraan penulis sumber) |

> [!note]- Penjelasan
> Program memakai environment variable untuk pengaturan, misalnya bahasa yang dipakai atau letak folder home. Karena environment variable juga sering membawa secret, secret dijauhkan dari berkas dan dibaca dari variabel ini. Variabel yang disetel di sebuah jendela hilang ketika jendela itu ditutup.

**Saat sebuah nama diketik, shell membaca ==PATH==, yaitu daftar folder yang diperiksa dari kiri ke kanan, lalu menjalankan ==program pertama yang cocok==.**

> [!note]- Penjelasan
> Shell tidak mencari ke seluruh disk. Folder dalam PATH dipisah `:` di Bash atau `;` di Windows. Isinya dapat ditampilkan satu folder per baris dengan `echo "$PATH" | tr ':' '\n'`, dan `type -a ls` menampilkan semua salinan sebuah perintah sesuai urutan. Bila sebuah program terpasang tetapi muncul pesan `command not found`, foldernya tidak ada di PATH.

> [!tip]- Turunan
> Karena kecocokan pertama yang menang, siapa pun yang mengendalikan urutan folder di PATH mengendalikan arti `git` atau `ls`. Akibat ini dipakai lagi pada bagian script yang aman.

**Setiap perintah mengembalikan ==exit code== saat selesai; menurut konvensi `0` berarti berhasil dan nilai lain berarti gagal, sehingga ==pemeriksaan CI== lulus atau gagal berdasarkan angka itu.**

> [!note]- Penjelasan
> Arti angka selain `0` bergantung pada manual alatnya. Di Bash, exit code perintah terakhir tersimpan di `$?`. Di PowerShell, `$?` bernilai True atau False, sedangkan `$LASTEXITCODE` menyimpan angka dari program native atau script terakhir (perkiraan penulis sumber).
>
> Manusia membaca kata-kata, sedangkan mesin hanya membaca angka. Karena setiap pemeriksaan CI pada dasarnya adalah perintah yang exit code-nya menentukan lulus atau gagal, sumber menganjurkan satu kebiasaan: jalankan seluruh gate, simpan output-nya ke berkas, lalu cetak kodenya, misalnya `./gate-command > gate.log 2>&1; echo "gate exit=$?"`.

> [!tip]- Turunan
> Kebiasaan itu menghindari tiga jebakan. Pertama, `$?` harus dibaca segera karena perintah berikutnya menimpanya. Kedua, pipe menyembunyikan kegagalan sisi kiri: tanpa `pipefail`, `false | cat` berakhir dengan exit `0`, sedangkan dengan `set -o pipefail` pipeline melaporkan `1`. Karena yang dibaca adalah kode `grep`, pola `gate | grep something && push` tidak boleh ditulis. Di PowerShell, ketiadaan kecocokan pada `Select-String` dikembalikan sebagai hasil kosong, bukan galat, dan PowerShell tidak memiliki flag pipefail (perkiraan penulis sumber).
>
> Ketiga, exit `0` tidak berarti hal yang diperiksa benar-benar bekerja, sehingga keadaan akhirnya juga harus diperiksa.

Dari sumber, dijalankan ulang oleh penulis catatan dengan hasil yang sama. Perintah `grep` keluar dengan `0` bila menemukan kecocokan dan `1` bila tidak menemukan apa pun.

```bash
ls /nonexistent; echo "exit=$?"          # No such file or directory, exit=2
false; echo "first=$?"; echo "second=$?" # first=1, lalu second=0
false | cat; echo "exit=$?"              # exit=0: kegagalan false tersembunyi
set -o pipefail; false | cat; echo "exit=$?"; set +o pipefail   # exit=1
printf 'first line\nsecond line\n' > a.txt
grep first a.txt; echo "exit=$?"         # exit=0
grep zebra a.txt; echo "exit=$?"         # exit=1
```

Nilai `second=0` muncul karena `echo` pertama berhasil dan menimpa `$?`.

> [!warning] Miskonsepsi umum
> Keliru: pemeriksaan yang keluar dengan `0` membuktikan sistemnya bekerja. Benar: exit `0` hanya menyatakan perintah tidak melaporkan kegagalan, sehingga keadaan akhirnya tetap diperiksa; pemeriksaan yang diam-diam tidak berjalan bahkan lebih buruk daripada pemeriksaan yang gagal.

## Quoting, izin berkas, dan membaca galat

**Shell memecah baris perintah pada spasi dan mengekspansi `$name` menjadi nilainya sebelum program melihatnya, dan ==tanda kutip== mengendalikan keduanya.**

| Bentuk | Arti di Bash |
|---|---|
| `"ganda"` | Menjaga spasi tetap menyatu dan masih mengekspansi variabel. |
| `'tunggal'` | Menjaga spasi tetap menyatu dan tidak mengekspansi apa pun. |
| `\` | Meng-escape karakter berikutnya; di PowerShell karakter escape adalah backtick (perkiraan penulis sumber). |

**Aturan yang mencegah sebagian besar bencana adalah memberi ==kutip ganda== pada setiap variabel yang diekspansi: `"$file"`, bukan `$file`.**

> [!note]- Penjelasan
> Tanpa kutip, satu nama berspasi dipecah menjadi beberapa nama. Pemecahan yang sama pada nama `a b` dengan `rm` akan menghapus berkas lain bernama `a`. Nama berspasi lazim di Windows dan macOS, dan penyerang dapat memilih nama berkas, sehingga setiap variabel yang diekspansi selalu dikutip.

Dari sumber, dijalankan ulang oleh penulis catatan pada berkas `my notes.txt` yang berisi tiga baris.

```text
$ f="my notes.txt"
$ wc -l $f
wc: my: No such file or directory
wc: notes.txt: No such file or directory
0 total
$ wc -l "$f"
3 my notes.txt
```

Tanpa kutip, shell memecah satu nama menjadi dua; dengan kutip, `wc` menerima satu nama utuh.

**Script di Linux atau macOS baru dapat dijalankan setelah diberi ==bit execute== dengan `chmod +x`, sedangkan di Windows script juga dapat diblokir oleh ==execution policy==.**

> [!note]- Penjelasan
> Sumber hanya merujuk halaman lain untuk alasan mode berkas `600` lebih baik daripada `777` dan untuk pembahasan `sudo`, sehingga materi ini juga tidak memperluasnya.

**Saat membaca kegagalan, baca ==baris terakhir== dahulu, lalu ==galat pertama==, lalu nomor baris, karena galat berikutnya sering hanya akibat.**

| Pesan (Bash) | Arti |
|---|---|
| `Permission denied` saat menjalankan `./checkup.sh` | Bit execute tidak ada; perbaiki dengan `chmod +x` atau jalankan sebagai `bash checkup.sh`. |
| `command not found` | Nama salah atau foldernya tidak ada di PATH. |
| `No such file or directory` | Path salah atau posisi folder keliru. |
| `unbound variable` | Strict mode menangkap variabel yang tidak pernah disetel. |
| `syntax error near unexpected token` | Ada `fi`, `done`, atau kutip yang hilang; `bash -n` memeriksa sintaks tanpa menjalankan apa pun. |

> [!note]- Penjelasan
> Teks galat PowerShell memuat nomor baris dan tanda caret yang menunjuk posisi kesalahan, sehingga kebiasaan membaca yang sama juga berlaku di sana.

> [!warning] Miskonsepsi umum
> Keliru: pesan `unbound variable` berarti script rusak. Benar: pesan itu berarti strict mode menangkap variabel yang tidak pernah disetel, sehingga fitur pengaman sedang bekerja.

## Anatomi script pertama

**==Script== adalah berkas teks berisi perintah yang dijalankan shell secara berurutan, sehingga perintah yang sama dapat diulang dengan persis.**

**Script contoh sumber memuat lima hal yang ada di setiap script: ==argumen==, fungsi, loop, penanganan galat, dan ==exit code==.**

| Bagian | Fungsi |
|---|---|
| `#!/usr/bin/env bash` | Shebang: memberi tahu sistem program mana yang menjalankan berkas. |
| `set -euo pipefail` | Strict mode: `-e` berhenti pada perintah gagal pertama, `-u` menganggap variabel yang tidak diset sebagai galat, dan `-o pipefail` menggagalkan pipeline bila salah satu bagiannya gagal. |
| `local name=$1` | `local` menjaga variabel tetap di dalam fungsinya; `"$1"` adalah argumen pertama. |
| `"$@"` | Semua argumen, tetap terpisah satu sama lain. |
| `${1:-90}` | Argumen pertama, atau `90` bila argumen tidak ada. |
| `if ... then ... else ... fi` | Keputusan. |
| `for ... in ... do ... done` | Loop. |
| `[ "$used" -lt "$limit" ]` | Perbandingan angka. |
| `command -v`, `df -P /`, `ss -tln` | Memeriksa program di PATH, melaporkan disk, dan mendaftar socket TCP yang mendengarkan. |
| `failures=$((failures + 1))` | Penghitung yang aman di bawah `set -e`. |

> [!abstract]- Prasyarat
> Bagian ini memakai exit code, PATH, dan quoting dari bagian sebelumnya, serta gagasan port dan socket TCP dari [Dasar Jaringan untuk Keamanan](dasar-jaringan.md).

> [!note]- Penjelasan
> Script contoh sumber, `checkup.sh`, bersifat read-only. Pemeriksaan yang membaca dan melapor dipisahkan dari perubahan yang menulis, sehingga script itu dapat dijalankan sesering apa pun. Kontrak exit code-nya adalah `0` bila semua lulus, `1` bila ada yang gagal, dan `2` bila dipakai dengan salah. Argumen batas disk divalidasi sebagai bilangan bulat `1` sampai `100`, sehingga nilai seperti `abc`, `0`, dan `101` mencetak baris usage lalu keluar dengan `2`.
>
> Menurut sumber, `./checkup.sh` setelah `chmod +x checkup.sh` mencetak baris PASS dan INFO serta `RESULT: all checks passed` dengan `exit=0`. Perintah `./checkup.sh 90 git nosuchtool` menghasilkan satu baris FAIL untuk `nosuchtool` dan `exit=1`. Nama berspasi seperti `"my tool"` dilaporkan sebagai satu perintah dan gagal dengan rapi karena setiap variabel dikutip.
>
> Script yang disimpan sebaiknya masuk git (`git init`, `git add`, `git commit`, `git log --oneline`) agar ada riwayat, jalan kembali dari suntingan buruk, dan review. Dalam proyek nyata, script menjadi pull request dan linter shell berjalan di CI bersama pemeriksaan lain.

> [!tip]- Turunan
> Versi PowerShell dari script sumber menolak nilai yang sama melalui `[ValidateRange(1, 100)]`, tetapi sebagai galat parameter yang keluar dengan `1`; kedua shell sepakat tentang apa yang ditolak, bukan tentang angka exit-nya. Di PowerShell, `Set-StrictMode -Version Latest` menjadikan variabel salah eja atau tidak pernah disetel sebagai galat, dan `$ErrorActionPreference = 'Stop'` mengubah galat cmdlet menjadi penghentian seperti `set -e`. Kedua pengaturan itu tidak menangkap kegagalan program native (`.exe`), sehingga `$LASTEXITCODE` harus dibaca sendiri setelah pemanggilan (perkiraan penulis sumber). Script itu juga sengaja menghindari `Write-Host` karena linter menandainya.
>
> Execution policy dapat diatasi untuk script sendiri dengan `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` (perkiraan penulis sumber, berdasarkan dokumentasi Microsoft), tetapi execution policy hanya penjaga dari kecelakaan, bukan batas keamanan. Penulis sumber tidak menjalankan script PowerShell tersebut, sehingga script itu harus dibaca secermat membaca script orang asing.

Dibuat penulis catatan: kerangka berikut memadatkan lima unsur script menjadi satu pemeriksaan read-only, yaitu apakah setiap nama program ada di PATH.

```bash
#!/usr/bin/env bash
# kerangka.sh: memeriksa apakah setiap nama program ada di PATH. Read-only.
# Exit code: 0 semua lulus, 1 ada yang gagal, 2 dipakai dengan salah.
set -euo pipefail

failures=0

check_command() {
  local name=$1
  if command -v "$name" >/dev/null 2>&1; then
    echo "PASS command:$name"
  else
    echo "FAIL command:$name"
    failures=$((failures + 1))
  fi
}

main() {
  if [ "$#" -eq 0 ]; then
    echo "usage: $0 COMMAND ..." >&2
    return 2
  fi
  local name
  for name in "$@"; do
    check_command "$name"
  done
  if [ "$failures" -gt 0 ]; then
    echo "RESULT: $failures check(s) failed" >&2
    return 1
  fi
  echo "RESULT: all checks passed"
}

main "$@"
```

Hasil jalankan penulis catatan:

```text
$ ./kerangka.sh bash ls; echo "exit=$?"
PASS command:bash
PASS command:ls
RESULT: all checks passed
exit=0
$ ./kerangka.sh bash nosuchtool "my tool"; echo "exit=$?"
PASS command:bash
FAIL command:nosuchtool
FAIL command:my tool
RESULT: 2 check(s) failed
exit=1
$ ./kerangka.sh; echo "exit=$?"
usage: ./kerangka.sh COMMAND ...
exit=2
```

Argumen ada pada `"$@"`, fungsi pada `check_command`, loop pada `for`, penanganan galat pada penghitung `failures` dan penolakan pemakaian tanpa argumen, sedangkan exit code mengikuti kontrak `0`, `1`, dan `2`.

> [!warning] Miskonsepsi umum
> Keliru: `((failures++))` dan `failures=$((failures + 1))` sama saja. Benar: `((failures++))` mengembalikan `1` pada kali pertama karena nilai lamanya `0`, sehingga `set -e` menghentikan script yang sebenarnya benar.

## Script yang aman, lint, dan otomasi

**==Strict mode== menangkap variabel yang tidak diset, tetapi tidak menangkap variabel berisi string kosong, dan `set -e` tidak berhenti di dalam uji `if` maupun sisi kiri `&&` dan `||`.**

> [!note]- Penjelasan
> Tanpa variabel yang disetel, script dengan `set -u` berhenti dengan pesan `LIMIT: unbound variable` dan `exit=1`. Tanpa `set -u`, perintah yang sama melanjutkan dengan nilai kosong dan mencetak `limit is []`; sumber meminta pembaca membayangkan nilai kosong itu sebagai nama folder dalam `rm`.
>
> Dalam string `bash -c`, bash 5.2 keluar dengan `127` alih-alih `1`, sedangkan berkas script memberi `1`; yang penting adalah exit-nya bukan nol. Karena strict mode tidak menangkap string kosong, variabel penting dijaga dengan `"${NAME:?message}"`. Selain itu, `((n++))` mengembalikan `1` ketika `n` bernilai `0`, sehingga di bawah `set -e` bentuk itu mematikan script yang benar. Di PowerShell, nilai diteruskan sebagai parameter, bukan dengan merangkai string menjadi perintah.

Dari sumber, dijalankan ulang oleh penulis catatan dengan hasil yang sama.

```text
$ printf 'set -u\necho "limit is $LIMIT"\n' > unset.sh
$ bash unset.sh; echo "exit=$?"
unset.sh: line 2: LIMIT: unbound variable
exit=1
$ bash -c 'echo "limit is [$LIMIT]"'
limit is []
```

Baris kedua tidak memakai `set -u`, sehingga script melanjutkan dengan nilai kosong alih-alih berhenti.

**Script yang aman ==dibaca sebelum dijalankan==, tidak menyimpan ==secret== di script atau argumennya, dan ==mengutamakan read-only== sebelum diizinkan mengubah apa pun.**

> [!note]- Penjelasan
> Perintah `curl ... | sh` atau `irm ... | iex` tidak boleh dijalankan tanpa dibaca, karena keduanya mengunduh dan menjalankan script sebagai pengguna dalam satu langkah. Alternatifnya adalah mengunduh ke berkas, membacanya, lalu memutuskan apakah akan menjalankannya. Bila penerbit menyediakan checksum, bandingkan checksum itu sebelum menjalankan.
>
> Secret tidak boleh ditaruh di script atau argumennya karena akan berakhir di berkas, riwayat, dan daftar proses; secret dibaca dari environment variable atau secrets manager. Prinsip read-only berarti script melapor dahulu sebelum diizinkan mengubah, dan opsi dry run ditambahkan sebelum fitur hapus.

Dari sumber: unduh ke berkas, baca, lalu putuskan. Alamat `example.com` adalah placeholder dari sumber.

```bash
curl -fsSL -o install.sh https://example.com/install.sh
less install.sh
```

**==Linter== membaca script tanpa menjalankannya dan memperingatkan kesalahan umum; Bash memakai ==ShellCheck==, sedangkan PowerShell memakai ==PSScriptAnalyzer==.**

| Exit code ShellCheck | Arti |
|---|---|
| `0` | Bersih. |
| `1` | Ada temuan. |
| `2` | Sebagian berkas tidak dapat diproses. |
| `3` | Sintaks pemanggilan buruk. |

> [!note]- Penjelasan
> Karena ShellCheck keluar dengan kode bukan nol saat ada temuan, langkah CI yang menjalankannya gagal berdasarkan exit code, sama seperti pemeriksaan lain. ShellCheck menamai peringatan variabel tanpa kutip sebagai SC2086 (perkiraan penulis sumber).
>
> PSScriptAnalyzer berperilaku berbeda. `Invoke-ScriptAnalyzer` saja tidak membuat shell keluar non-nol, sehingga di CI perlu ditambahkan `-EnableExit` dan dijalankan di proses anak. Option `-EnableExit` menghitung error record, sehingga peringatan saja mungkin tetap keluar `0` (perkiraan penulis sumber; tidak dijalankan); level yang menggagalkan build perlu diputuskan dengan sengaja.
>
> Membungkam peringatan dengan komentar seperti `# shellcheck disable=...` memerlukan alasan tertulis di sampingnya, karena tanpa alasan itu temuan hanya disembunyikan.

**Otomasi adalah ==script ditambah trigger==, dan trigger itu sendiri adalah ==izin==: siapa pun yang dapat menyunting script atau berkas yang dipanggilnya dapat menjalankan kode sebagai akun job tersebut.**

| Otomasi | Trigger |
|---|---|
| CI | Pull request atau push. |
| cron | Pola waktu, misalnya setiap 15 menit dengan baris crontab `*/15 * * * * /home/you/terminal-practice/checkup.sh` (perkiraan penulis sumber). |
| systemd timer | Unit timer. |
| Task Scheduler | Waktu, boot, login, atau event. |

> [!note]- Penjelasan
> Job terjadwal biasanya memiliki PATH lebih kecil dan berjalan tanpa terminal, sehingga script terjadwal memakai path absolut dan menyetel PATH di awal script. Karena tidak ada yang mengawasi job terjadwal, exit code dan log adalah satu-satunya suaranya, sehingga kegagalan harus dibuat keras.

> [!tip]- Turunan
> Sumber juga menunjukkan bagaimana kegagalan disembunyikan, agar pembaca dapat mengenalinya. Bentuk `|| true`, `set +e`, `2>/dev/null`, `if command`, dan mengabaikan `$?` membuat script keluar `0` padahal ada yang gagal; perintah `false || true` mencetak `exit=0`. Riwayat shell hanya kemudahan, bukan audit log, karena perintah berawalan spasi dapat dilewati dengan `HISTCONTROL=ignorespace` (perkiraan penulis sumber) dan berkas riwayat dapat disunting; bukti berasal dari log yang dikirim ke luar mesin. Folder yang dapat ditulis pengguna, atau `.` (folder saat ini), di awal PATH memungkinkan program palsu bernama `ls` atau `git` berjalan menggantikan yang asli.
>
> Pertahanannya adalah strict mode dan quoting di setiap script, serta linter di CI agar kebiasaan itu ditegakkan, bukan sekadar diingat.

> [!warning] Miskonsepsi umum
> Keliru: langkah CI yang hijau berarti semua pemeriksaannya lulus. Benar: `|| true`, `set +e`, atau `2>/dev/null` dapat membuat langkah itu keluar `0` walaupun pemeriksaannya gagal, sehingga setiap bentuk tersebut perlu ditanyai kegagalan apa yang disembunyikannya.

## Alur kontrol dan fungsi di Python

**Python memilih cabang dengan ==`if`, `elif`, dan `else`== dan mengulang dengan ==`for`== yang mengiterasi item sebuah sekuens, misalnya list atau string, sesuai urutan kemunculannya.**

> [!note]- Penjelasan
> Pernyataan `if` dapat memiliki nol atau lebih bagian `elif`, dan bagian `else` bersifat opsional. Kata `elif` adalah singkatan "else if" untuk menghindari indentasi berlebihan, dan rangkaian `if ... elif ...` menggantikan `switch` atau `case` di bahasa lain.
>
> Mengubah koleksi sambil mengiterasinya sulit dibuat benar, sehingga lebih mudah mengiterasi salinannya atau membuat koleksi baru. Untuk deret angka, `range` dipakai. Titik akhir `range` tidak pernah termasuk: `range(10)` menghasilkan 10 nilai, yaitu indeks sah untuk sekuens sepanjang 10. Objek `range` berperilaku seperti list tetapi bukan list; ia iterable yang menghasilkan item berurutan tanpa membuat list, sehingga menghemat ruang.
>
> Sumber yang dipakai hanya menyebut loop `while` dan exception (`try`, `except`, `raise`) tanpa menjelaskannya, sehingga keduanya tidak dibahas di sini.

Dari sumber, dijalankan ulang oleh penulis catatan:

```python
print(len(range(10)))           # 10
print(list(range(0, 10, 3)))    # [0, 3, 6, 9]
print(list(range(5, 10)))       # [5, 6, 7, 8, 9]
```

Angka `10` tidak muncul pada hasil kedua dan ketiga karena titik akhir `range` tidak pernah termasuk.

**==`break`== keluar dari loop terdalam, `continue` melanjutkan ke iterasi berikutnya, dan ==klausa `else` pada loop== berjalan hanya bila loop selesai tanpa menjalankan `break`.**

> [!note]- Penjelasan
> `break` keluar dari loop `for` atau `while` terdalam yang melingkupinya. Pada `while`, klausa `else` berjalan setelah kondisinya menjadi salah. Selain `break`, `return` atau exception juga melewati klausa `else`. Pernyataan `pass` tidak melakukan apa pun dan dipakai ketika sintaks memerlukan pernyataan, misalnya sebagai placeholder badan fungsi.

Dari sumber, dijalankan ulang oleh penulis catatan: pencarian bilangan prima dari 2 sampai 9.

```python
for n in range(2, 10):
    for x in range(2, n):
        if n % x == 0:
            print(n, 'equals', x, '*', n // x)
            break
    else:
        print(n, 'is a prime number')
```

```text
2 is a prime number
3 is a prime number
4 equals 2 * 2
5 is a prime number
6 equals 2 * 3
7 is a prime number
8 equals 2 * 4
9 equals 3 * 3
```

Untuk 4, 6, 8, dan 9, loop dalam menemukan faktor lalu menjalankan `break`, sehingga `else` dilewati. Untuk 2, 3, 5, dan 7, loop dalam selesai tanpa `break`, sehingga `else` mencetak "is a prime number".

> [!warning] Miskonsepsi umum
> Keliru: `else` pada contoh bilangan prima adalah pasangan `if`. Benar: `else` itu milik loop `for`, karena indentasinya sejajar dengan `for x in ...`, sehingga ia berjalan ketika loop tidak pernah menjalankan `break`.

**Pernyataan ==`match`== membandingkan nilai dengan pola `case` secara berurutan, dan hanya ==pola pertama yang cocok== yang dijalankan.**

> [!note]- Penjelasan
> Nama `_` bertindak sebagai wildcard yang selalu cocok; bila tidak ada `case` yang cocok, tidak ada cabang yang dijalankan. Beberapa literal dapat digabung dalam satu pola dengan `|`, misalnya status HTTP `401`, `403`, dan `404`.
>
> Guard adalah klausa `if` pada pola. Bila guard bernilai salah, `match` mencoba `case` berikutnya, dan penangkapan nilai terjadi sebelum guard dievaluasi. Mapping pattern seperti `{"bandwidth": b, "latency": l}` menangkap nilai dari dictionary, dan kunci tambahan diabaikan.

Dibuat penulis catatan: fungsi ini menerjemahkan kode status HTTP dari bagian API menjadi saran tindakan.

```python
def jelaskan_status(status):
    match status:
        case 200 | 201 | 204:
            return "berhasil"
        case 401:
            return "tidak terautentikasi"
        case 403:
            return "ditolak: periksa scope"
        case 429:
            return "rate limit: perlambat"
        case code if 500 <= code <= 599:
            return "masalah di server"
        case _:
            return "lihat dokumentasi"

for s in (201, 401, 403, 429, 503, 404):
    print(s, jelaskan_status(s))
```

```text
201 berhasil
401 tidak terautentikasi
403 ditolak: periksa scope
429 rate limit: perlambat
503 masalah di server
404 lihat dokumentasi
```

Nilai `503` ditangkap ke `code` lebih dahulu, lalu guard memeriksanya; nilai `404` tidak cocok dengan pola mana pun sebelum `_`, sehingga jatuh ke wildcard.

**Fungsi didefinisikan dengan ==`def`==, nama fungsi, dan daftar parameter, dengan badan berindentasi, dan fungsi tanpa `return` tetap mengembalikan ==`None`==.**

> [!note]- Penjelasan
> Pernyataan pertama badan fungsi dapat berupa docstring, dan menyertakannya adalah praktik yang baik. Perintah `return` tanpa ekspresi dan jatuh dari akhir fungsi juga mengembalikan `None`.
>
> Referensi variabel dicari di tabel simbol lokal, lalu di fungsi yang melingkupi, lalu global, lalu built-in. Akibatnya, variabel global tidak dapat langsung diberi nilai di dalam fungsi tanpa pernyataan `global`. Argumen diteruskan dengan call by value, dengan nilai yang selalu berupa referensi objek.

> [!tip]- Turunan
> Cara meneruskan argumen dapat diatur. Keyword argument harus mengikuti positional argument, dan tidak ada argumen yang boleh menerima nilai lebih dari sekali. Parameter `*name` menerima tuple berisi positional argument tambahan, sedangkan `**name` menerima dictionary berisi keyword argument tambahan. Parameter sebelum `/` bersifat positional-only, dan parameter setelah `*` bersifat keyword-only.
>
> Lambda adalah fungsi anonim kecil yang secara sintaksis dibatasi pada satu ekspresi. Function annotation adalah metadata tipe yang sepenuhnya opsional dan tidak berpengaruh pada bagian lain fungsi.

Diadaptasi dari sumber, dijalankan ulang oleh penulis catatan:

```python
def function(a):
    pass

function(0, a=0)
# TypeError: function() got multiple values for argument 'a'

def combined_example(pos_only, /, standard, *, kwd_only):
    print(pos_only, standard, kwd_only)

combined_example(1, 2, kwd_only=3)   # 1 2 3
combined_example(1, 2, 3)
# TypeError: combined_example() takes 2 positional arguments but 3 were given
```

Pemanggilan pertama gagal karena `a` menerima nilai dua kali; pemanggilan terakhir gagal karena `kwd_only` berada setelah `*`, sehingga hanya boleh diisi dengan keyword.

**Nilai ==default argumen== dievaluasi hanya sekali saat definisi, sehingga default mutable seperti `L=[]` terbagi dan mengakumulasi isi pada pemanggilan berikutnya.**

Dari sumber, dijalankan ulang oleh penulis catatan:

```python
def f(a, L=[]):
    L.append(a)
    return L

print(f(1))   # [1]
print(f(2))   # [1, 2]
print(f(3))   # [1, 2, 3]

def g(a, L=None):
    if L is None:
        L = []
    L.append(a)
    return L

print(g(1))   # [1]
print(g(2))   # [2]
```

Fungsi `f` memakai satu list yang sama di setiap pemanggilan, sedangkan `g` membuat list baru setiap kali karena default-nya `None`.

**==PEP 8== menganjurkan indentasi 4 spasi tanpa tab, baris tidak lebih dari 79 karakter, `UpperCamelCase` untuk class, dan `lowercase_with_underscores` untuk fungsi.**

> [!note]- Penjelasan
> Konvensi penamaan `lowercase_with_underscores` berlaku untuk fungsi dan method. Contoh di bagian ini, seperti `jelaskan_status` dan `combined_example`, mengikuti konvensi tersebut.

## Pustaka standar Python

**Python berfilosofi =="batteries included"==: pustaka standarnya menyediakan modul untuk sistem operasi, argumen baris perintah, regular expression, internet, data, dan pengujian.**

| Modul | Kegunaan menurut sumber |
|---|---|
| `os` | Puluhan fungsi untuk berinteraksi dengan sistem operasi, seperti `os.getcwd()` dan `os.chdir()`. |
| `shutil` | Antarmuka tingkat tinggi untuk pengelolaan berkas, seperti `shutil.copyfile` dan `shutil.move`. |
| `glob` | Daftar berkas dari pencarian wildcard direktori. |
| `sys` | `sys.argv`, `sys.stderr`, dan `sys.exit()`. |
| `argparse` | Pemrosesan argumen baris perintah yang lebih canggih. |
| `re` | Regular expression untuk pemrosesan string tingkat lanjut. |
| `math`, `random`, `statistics` | Fungsi matematika floating-point, pemilihan acak, serta mean, median, dan variance. |
| `urllib.request`, `smtplib` | Mengambil data dari URL dan mengirim surat. |
| `datetime` | Manipulasi tanggal dan waktu, termasuk aritmetika tanggal dan zona waktu. |
| `zlib`, `gzip`, `bz2`, `lzma`, `zipfile`, `tarfile` | Format arsip dan kompresi umum. |
| `timeit`, `profile`, `pstats` | Mengukur kinerja potongan kecil kode dan menemukan bagian kritis waktu pada kode besar. |
| `doctest`, `unittest` | Tes di dalam docstring dan kumpulan tes di berkas terpisah. |
| `json`, `csv`, `sqlite3` | Mengurai JSON, membaca dan menulis CSV, serta membungkus basis data SQLite. |

> [!note]- Penjelasan
> Fungsi built-in `dir()` dan `help()` membantu menjelajahi modul besar seperti `os` secara interaktif. Perintah `os.system('mkdir today')` menjalankan perintah di shell sistem dan mengembalikan `0`. Fungsi `random.random()` menghasilkan float acak pada interval `[0.0, 1.0)`. Data yang dibaca dari respons `urlopen` berupa bytes, sehingga perlu `line.decode()` untuk menjadi `str`. Contoh `smtplib` di sumber memerlukan mail server di localhost.
>
> Sumber yang dipakai tidak membahas membaca dan menulis berkas dengan `open`, maupun membuat modul, paket, `pip`, atau `venv`; katalog hanya mendefinisikan module sebagai kode yang dapat dipakai ulang.

**Gunakan gaya ==`import os`==, bukan `from os import *`, agar `os.open` tidak membayangi fungsi built-in `open` yang bekerja sangat berbeda.**

> [!warning] Miskonsepsi umum
> Keliru: `from os import *` hanya cara singkat yang setara dengan `import os`. Benar: bentuk itu memasukkan `os.open` dengan nama `open`, sehingga membayangi fungsi built-in `open` yang bekerja sangat berbeda.

**Script baris perintah membaca argumen dari ==`sys.argv`== atau ==`argparse`==, dan menulis peringatan ke ==`sys.stderr`== agar tetap terlihat walaupun stdout di-redirect.**

> [!abstract]- Prasyarat
> Bagian ini memakai stdout, stderr, dan redirect dari bagian berkas, pipe, dan redirect.

> [!note]- Penjelasan
> Argumen baris perintah disimpan di `sys.argv` sebagai list, dengan nama script sebagai item pertama. Modul `argparse` menyediakan mekanisme yang lebih canggih, misalnya option bertipe bilangan bulat dengan nilai default. Cara paling langsung untuk mengakhiri script adalah `sys.exit()`.

Dari sumber, dijalankan ulang oleh penulis catatan. Berkas `demo.py` berisi `import sys` dan `print(sys.argv)`, sedangkan `top.py` berisi parser berikut.

```python
import argparse

parser = argparse.ArgumentParser(
    prog='top',
    description='Show top lines from each file')
parser.add_argument('filenames', nargs='+')
parser.add_argument('-l', '--lines', type=int, default=10)
args = parser.parse_args()
print(args)
```

```text
$ python3 demo.py one two three
['demo.py', 'one', 'two', 'three']
$ python3 top.py --lines=5 alpha.txt beta.txt
Namespace(filenames=['alpha.txt', 'beta.txt'], lines=5)
$ python3 top.py alpha.txt
Namespace(filenames=['alpha.txt'], lines=10)
```

Tanpa `--lines`, nilai `args.lines` menjadi default `10`.

Diadaptasi dari sumber, dijalankan oleh penulis catatan: script ini menulis peringatan ke stderr dan laporan ke stdout, lalu stdout di-redirect ke berkas.

```python
import sys
sys.stderr.write('Warning, log file not found starting a new one\n')
print('laporan utama')
```

```text
$ python3 peringatan.py > laporan.txt
Warning, log file not found starting a new one
$ cat laporan.txt
laporan utama
```

Peringatan tetap tampil di layar karena redirect `>` hanya memindahkan stdout.

**Modul ==`re`== menyediakan regular expression untuk pemrosesan string tingkat lanjut, tetapi untuk kebutuhan sederhana ==method string== lebih disukai karena lebih mudah dibaca dan di-debug.**

> [!note]- Penjelasan
> Sumber hanya memberi dua contoh regular expression dan tidak menjelaskan sintaksnya, seperti kelas karakter, quantifier, anchor, atau group; materi ini pun tidak memperluasnya.

Dari sumber, dijalankan ulang oleh penulis catatan:

```python
import re
print(re.findall(r'\bf[a-z]*', 'which foot or hand fell fastest'))
# ['foot', 'fell', 'fastest']
print(re.sub(r'(\b[a-z]+) \1', r'\1', 'cat in the the hat'))
# cat in the hat
print('tea for too'.replace('too', 'two'))
# tea for two
```

Contoh pertama mengambil kata yang diawali huruf `f`, contoh kedua memakai backreference `\1` untuk menghapus kata ganda, dan contoh ketiga menunjukkan bahwa penggantian sederhana cukup memakai method string.

Dari sumber, dijalankan ulang oleh penulis catatan dengan Python 3.14:

```python
import zlib
s = b'witch which has which witches wrist watch'
t = zlib.compress(s)
print(len(s), len(t), zlib.decompress(t) == s)   # 41 37 True
```

Data 41 byte mengecil menjadi 37 byte, dan dekompresi mengembalikan data aslinya secara utuh.

## API, HTTP, dan JSON

**==API== adalah pengaturan antara dua program: ==client== mengirim request ke server dan menerima response, dengan dokumentasi API sebagai kontraknya.**

> [!abstract]- Prasyarat
> Pembaca perlu mengenal perjalanan request HTTPS dan DNS dari [Dasar Jaringan untuk Keamanan](dasar-jaringan.md).

> [!note]- Penjelasan
> Ringkasan katalog menyebut API sebagai antarmuka yang dipanggil program. Sumber memakai analogi restoran: dokumentasi API adalah menu, dan menu itu adalah kontraknya, sehingga permintaan di luar menu ditolak.
>
> API web adalah request dan response melalui HTTP. Bedanya dengan browser hanya siapa yang membaca jawaban, yaitu manusia atau program, dan program biasanya menerima JSON. Contoh proyek penulis sumber, bukan kebenaran umum: OpenTofu mengirim request HTTP ke API DigitalOcean untuk membuat mesin.

**Request HTTP memiliki empat bagian, yaitu ==URL, method, header==, dan kadang body, dan method ==GET tidak boleh mengubah== apa pun.**

| Method | Arti |
|---|---|
| `GET` | Membaca. |
| `POST` | Membuat sesuatu atau menjalankan aksi. |
| `PUT` | Mengganti seluruhnya. |
| `PATCH` | Mengubah sebagian. |
| `DELETE` | Menghapus. |

> [!note]- Penjelasan
> URL terdiri atas scheme (`https`), host (`api.github.com`), path (`/users/octocat`), dan query string opsional seperti `?per_page=5`. Karena GET tidak boleh mengubah apa pun, hanya GET yang dipakai saat menjelajahi API yang belum dikenal.
>
> Header `Authorization` membawa kredensial, misalnya `Authorization: Bearer <token>`. Header `Content-Type` menyatakan format body, dengan `application/json` berarti JSON, sedangkan `Accept` menyatakan format yang diinginkan.

**Response memiliki status line, header, dan biasanya body, dan ==digit pertama kode status== menunjukkan keluarganya: 2 berhasil, 3 lihat tempat lain, 4 kesalahan client, 5 masalah server.**

| Kode | Arti |
|---|---|
| `200` OK | Berhasil. |
| `201` Created | Ada sesuatu yang baru dibuat. |
| `204` No Content | Berhasil tanpa isi balasan. |
| `400` Bad Request | Server tidak memahami kiriman, misalnya JSON rusak atau field hilang. |
| `401` Unauthorized | Sebenarnya berarti tidak terautentikasi: server tidak tahu siapa pengirimnya. |
| `403` Forbidden | Server tahu siapa pengirimnya tetapi menolak; kredensialnya sah tetapi tidak diizinkan, biasanya masalah scope. |
| `404` Not Found | Tidak ada; sebagian layanan memakainya untuk menyembunyikan sesuatu, sehingga bisa merupakan masalah izin yang tersamar. |
| `429` Too Many Requests | Terkena rate limit; perlambat dan baca header `Retry-After`. |
| `500` Internal Server Error | Server rusak; coba lagi nanti tanpa membanjirinya. |

> [!note]- Penjelasan
> Contoh proyek penulis sumber: galat `403` menunjukkan bahwa token DigitalOcean sah tetapi kekurangan satu scope.

> [!warning] Miskonsepsi umum
> Keliru: `401 Unauthorized` berarti pengirim tidak diizinkan melakukan tindakan itu. Benar: meskipun namanya demikian, `401` berarti server tidak tahu siapa pengirimnya; penolakan atas pengirim yang dikenal adalah `403`.

**==Authentication== menjawab "siapa Anda", sedangkan ==authorization== memeriksa apakah sebuah tindakan diizinkan setelah identitasnya diketahui.**

> [!note]- Penjelasan
> Kode `401` adalah kegagalan authentication, sedangkan `403` adalah kegagalan authorization. Pembedaan ini penting karena authentication yang kuat dengan authorization yang lemah membuat login curian menjadi pembobolan seluruh jaringan.

**==JSON== menulis data sebagai object berisi pasangan `"name": value` dan array berurutan, dan ==kutip tunggal==, koma di akhir, atau kutip yang hilang merusaknya.**

> [!note]- Penjelasan
> Ringkasan katalog menyebut JSON sebagai format data yang umum. Nama dalam object selalu memakai kutip ganda, dan item array dipisahkan koma. Nilai JSON berupa string berkutip ganda, number, `true` atau `false`, `null`, atau object dan array lain. Nesting lazim dan dibaca seperti pohon. Karena kesalahan penulisan JSON mudah terjadi, galat `400` sering disebabkan olehnya.

Dibuat penulis catatan dengan data JSON dari sumber: Python membaca JSON memakai `json.loads`, lalu menolak teks yang memakai kutip tunggal atau koma di akhir.

```python
import json
teks = '{"id": 7, "tags": ["basics", "web"], "owner": {"name": "example-user", "admin": null}}'
data = json.loads(teks)
print(data["owner"]["name"], data["tags"][1], data["owner"]["admin"])
# example-user web None
json.loads("{'id': 7}")      # gagal: JSONDecodeError
json.loads('{"id": 7,}')     # gagal: JSONDecodeError
```

Field `owner` berisi object lain, sehingga namanya dibaca dua tingkat seperti cabang pohon; `null` dalam JSON menjadi `None` di Python.

**==REST== adalah kebiasaan desain, bukan produk: objek menjadi kata benda di URL, method HTTP menjadi kata kerjanya, dan setiap request membawa semua yang diperlukan server.**

> [!note]- Penjelasan
> Karena setiap request membawa semua yang diperlukan, server REST tidak perlu mengingat client antar-request. GraphQL, gRPC, dan SOAP adalah gaya lain; gagasan token dan kode status tetap berlaku, dan hanya bentuk request yang berubah.

**==Rate limit== adalah jumlah request yang diizinkan dalam satu jendela waktu, sedangkan ==pagination== mengirim daftar panjang per halaman.**

> [!note]- Penjelasan
> Contoh rate limit adalah 60 request per jam tanpa login, dan melebihinya menghasilkan `429`. Pada pagination, response memberi tahu cara meminta halaman berikutnya melalui header `Link` atau field `next`.

Dari sumber: hasil berikut dicatat penulis sumber pada 2026-10-21 dan tidak dijalankan ulang oleh penulis catatan, karena catatan ini tidak memanggil API nyata.

```bash
curl -i https://jsonplaceholder.typicode.com/todos/1
curl -s 'https://jsonplaceholder.typicode.com/todos?_limit=2' | python3 -m json.tool
curl -i https://api.github.com/user
curl -i -X POST -H 'Content-Type: application/json' \
  -d '{"title":"demo"}' https://jsonplaceholder.typicode.com/posts
```

Perintah pertama memakai `-i` sehingga status line `200` dan header `content-type` ikut terlihat. Perintah kedua meminta dua item dan menghasilkan array of objects. Perintah ketiga tanpa header `Authorization` menghasilkan `401` dengan pesan `Requires authentication`, sedangkan root API GitHub tanpa autentikasi menampilkan rate limit per alamat sebesar 60. Perintah keempat menghasilkan `201`, tetapi `GET /posts/101` menghasilkan `404`; `201` hanya berarti server mengaku membuat, sehingga hasilnya selalu dibaca kembali.

## Token, scope, dan rotasi

**==Credential== adalah apa pun yang diajukan untuk membuktikan identitas, dan karena hampir semuanya disebut "token", jenisnya perlu dibedakan.**

| Jenis | Arti |
|---|---|
| API key | String acak panjang berumur panjang yang dikirim lewat header; pengiriman di URL dihindari karena URL dicatat di log. |
| Bearer token | Kredensial yang membuat siapa pun pemegangnya diterima tanpa bukti lain; istilah ini menggambarkan cara pakai, bukan jenisnya. |
| Session cookie | Identifier acak yang diberikan situs setelah login dan dikirim balik otomatis oleh browser. |
| OAuth access token | Bearer token berumur pendek dari authorization server setelah pengguna menyetujui daftar izin terbatas. |
| OIDC ID token | Pernyataan tentang siapa yang baru login, ditujukan bagi aplikasi yang meminta login, bukan untuk memanggil API. |
| JWT | Format token yang ditandatangani dan mendeskripsikan dirinya sendiri, bukan tujuan yang berbeda. |

> [!note]- Penjelasan
> OAuth 2.0 memungkinkan aplikasi bertindak atas nama pengguna tanpa menyerahkan password. OIDC adalah lapisan tipis di atas OAuth, dan SSO adalah login sekali untuk banyak layanan. Pembedaan yang sering terlewat adalah bahwa ID token menyatakan siapa Anda, sedangkan access token menyatakan apa yang boleh dilakukan; karena itu, ID token tidak dikirim ke API.

**==JWT bertanda tangan== terdiri atas `header.payload.signature`, dan payload-nya hanya ==di-encode dengan Base64==, bukan dienkripsi, sehingga siapa pun pemegang token dapat membacanya.**

> [!note]- Penjelasan
> JWT bertanda tangan (JWS) terdiri atas tiga bagian yang dipisah titik, sedangkan JWT terenkripsi (JWE) terdiri atas lima bagian. Payload memuat claim seperti `sub`, `iss`, `exp` (Unix time), dan `scope`. Base64 adalah encoding, bukan encryption: siapa pun dapat membaliknya tanpa kunci, sehingga secret tidak boleh ditaruh di claim. Signature mencegah perubahan, bukan pembacaan.
>
> Algoritme asimetris (RS, ES) hanya membuat penerbit dapat menandatangani, sedangkan algoritme simetris (HS) memakai satu secret bersama, sehingga siapa pun yang dapat memverifikasi juga dapat memalsukan. JWT asli adalah credential yang tidak boleh ditempel ke situs decoder, chat, tiket, atau screenshot; decode dilakukan secara lokal saja.

> [!tip]- Turunan
> JWT dapat diperiksa tanpa menghubungi penerbit, tetapi karena itu pula JWT sulit ditarik sebelum kedaluwarsa. Inilah alasan JWT diberi masa berlaku pendek.

Dari sumber, dijalankan ulang oleh penulis catatan: script ini membangun JWT palsu dengan `json.dumps` dan `base64.urlsafe_b64encode`, lalu membaca payload-nya kembali dengan `json.loads` tanpa kunci apa pun.

```python
import base64, json

def b64url(obj):
    raw = json.dumps(obj, separators=(",", ":")).encode()
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()

header = {"alg": "none", "typ": "JWT"}
claims = {"sub": "example-user", "scope": "read", "exp": 1893456000}
fake = b64url(header) + "." + b64url(claims) + "."
print("three parts, split on dots:", len(fake.split(".")))
print("fake token length:", len(fake))

payload = fake.split(".")[1]
payload += "=" * (-len(payload) % 4)
print(json.loads(base64.urlsafe_b64decode(payload)))
```

```text
three parts, split on dots: 3
fake token length: 109
{'sub': 'example-user', 'scope': 'read', 'exp': 1893456000}
```

Payload terbaca tanpa kunci karena hanya di-encode. Nilai `exp` 1893456000 dikonversi dengan `date -u -d @1893456000` menjadi 1 Januari 2030 pukul 00.00 UTC (hasil hitung penulis catatan; sumber menyebut Januari 2030).

**==Scope== adalah satu izin bernama pada token, dan ==least privilege== berarti memberi scope sesedikit mungkin yang cukup, sehingga token yang bocor hanya dapat berbuat sedikit.**

> [!abstract]- Prasyarat
> Prinsip desain keamanan yang lebih umum dibahas pada [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](prinsip-keamanan.md).

> [!note]- Penjelasan
> Contoh scope adalah `read` atau `droplet:create`. Contoh proyek penulis sumber: token DigitalOcean tidak dapat disunting setelah dibuat, sehingga scope yang kurang diperbaiki dengan token pengganti, bukan dengan token yang dilebarkan ke akses penuh.

**Siklus hidup token diatur oleh ==expiry==, ==rotation==, dan ==revocation==: token berhenti sendiri, diganti sebelum kedaluwarsa, atau dimatikan seketika di penerbitnya.**

> [!note]- Penjelasan
> Token tanpa expiry berbahaya selamanya. Rotation mengganti token dengan yang baru sebelum kedaluwarsa atau sesuai jadwal, lalu menghapus yang lama. Token yang tidak dapat dicabut adalah desain yang buruk.

**Program sebaiknya memakai ==service token== miliknya sendiri, bukan ==personal access token==, karena token pribadi bertindak sebagai pemiliknya.**

> [!note]- Penjelasan
> Bila program memakai token pribadi, program rusak saat pemiliknya pergi, dan semua tindakannya di log tampak seperti dilakukan pemiliknya. Sebaliknya, token sempit milik program dapat dicabut sendiri.

**Secret tidak boleh berada di ==repositori git==, URL, log, atau ==riwayat shell==, karena setiap tempat itu menyimpan atau menyebarkan nilainya.**

| Tempat | Alasan dan pengganti |
|---|---|
| Repositori git | Menghapus berkas belakangan tidak menghapusnya dari commit lama. |
| URL atau query string | URL dicatat server, proxy, dan riwayat browser, serta bocor lewat header `Referer`. |
| Log dan output CI | Secret tidak di-echo, dan fitur penyamaran secret CI dipakai. |
| Riwayat shell | `export TOKEN=...` tersimpan di riwayat; nilai dibaca secara diam dengan `read -rs`. |
| Argumen perintah | Argumen terlihat oleh pengguna dan program lain, misalnya di daftar proses; header dikirim lewat stdin dengan `curl -H @-`. |

Dari sumber: token dibaca tanpa ditampilkan, lalu header dikirim lewat stdin dengan here-string agar tidak muncul di argumen perintah. Catatan ini tidak menjalankannya karena perintah itu memanggil API nyata.

```bash
read -rs GH_TOKEN
curl -i -H @- https://api.github.com/user <<<"Authorization: Bearer $GH_TOKEN"
```

Dengan token read-only, `GET /user` diharapkan menghasilkan `200` dan `PATCH` diharapkan `403`: authorization gagal sementara authentication berhasil (perkiraan penulis sumber). Token yang sudah dicabut gagal sebagai credential tak dikenal dan diharapkan menghasilkan `401` (perkiraan penulis sumber).

**Saat secret bocor, urutannya adalah ==revoke dahulu==, lalu rotate, periksa log, bersihkan, dan belajar, tanpa menunggu tahu apakah token sudah dipakai.**

1. Revoke: matikan token di penerbitnya.
2. Rotate: terbitkan pengganti dengan scope sempit dan expiry pendek.
3. Periksa log: cari tindakan token yang tidak dilakukan pemiliknya.
4. Bersihkan: hapus nilai dari berkas, riwayat, dan chat.
5. Belajar: catat bagaimana kebocoran terjadi dan pemeriksaan apa yang akan menangkapnya.

> [!note]- Penjelasan
> Membersihkan nilai dari berkas, riwayat, dan chat hanyalah kerapian, bukan keamanan, karena nilai lama dianggap sudah disalin. Karena itu, revoke selalu menjadi langkah pertama.

> [!tip]- Turunan
> Token cloud bocor dengan scope luas dan tanpa expiry dapat membuat mesin penambang kripto atas tagihan korban, membaca data, atau menghapus lingkungan. Penggunaannya dideteksi melalui audit log atau field last used, yang ketersediaannya berbeda antarvendor (perkiraan penulis sumber), dengan mencari pemakaian dari tempat atau waktu yang tidak dikenal. Pertahanannya berlapis: expiry membatasi jendela, revocation mengakhirinya, scope membatasi kerusakan, dan secrets manager menjauhkan nilai dari berkas, chat, dan riwayat.

> [!warning] Miskonsepsi umum
> Keliru: menghapus berkas berisi token dari repositori menyelesaikan kebocoran. Benar: nilai itu tetap ada di commit lama dan dianggap sudah disalin, sehingga token harus di-revoke lebih dahulu; pembersihan hanyalah kerapian.

## Prasyarat dan lanjutan

### Prasyarat

- [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](prinsip-keamanan.md) · Fondasi
- [Dasar Jaringan untuk Keamanan](dasar-jaringan.md) · Fondasi

### Lanjutan

- [Git dan Format Data](git-dan-format-data.md) · Fondasi
- [Teknologi Web dan API](../../Web-dan-Cloud/materials/teknologi-web-dan-api.md) · Web dan Cloud
- [Keamanan Aplikasi Web](../../Web-dan-Cloud/materials/keamanan-aplikasi-web.md) · Web dan Cloud
- [Keamanan IoT dan ICS](../../Tata-Kelola-dan-Domain-Khusus/materials/keamanan-iot-dan-ics.md) · Tata Kelola dan Domain Khusus
- [Analisis Malware dan Reverse Engineering](../../Ofensif-Red-Team/materials/analisis-malware.md) · Ofensif (Red Team)
