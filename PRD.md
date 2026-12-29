# PRD — Portfolio Aldi Saragih

## 1. Ringkasan

Membangun ulang situs portfolio personal Aldi Saragih menjadi situs statis yang cepat, mudah dipelihara, dan nyaman digunakan pada berbagai ukuran layar. Isi situs mengikuti CV yang tersedia dan memosisikan Aldi sebagai Backend Developer dengan pengalaman tambahan pada penggunaan atau pengolahan database sql

Situs menggunakan HTML, CSS, JavaScript, dan satu berkas JSON sebagai sumber data portfolio. Bahasa dipilih melalui query string: `?lang=id` untuk Bahasa Indonesia dan `?lang=en` untuk Bahasa Inggris.

## 2. Tujuan

- Menampilkan profil profesional terkini dan konsisten dengan CV.
- Membantu perekrut atau calon kolaborator memahami spesialisasi, pengalaman, pendidikan, dan cara menghubungi Aldi dengan cepat.
- Menyediakan pengalaman bilingual yang dapat dibagikan sebagai URL langsung.
- Menyediakan layout yang dapat dibaca dan digunakan pada desktop, tablet, serta ponsel kecil, sedang, dan besar.
- Mengurangi duplikasi konten dengan memisahkan data portfolio dari markup.

## 3. Pengguna dan kebutuhan

### Pengguna utama

- Perekrut dan hiring manager yang menilai kecocokan untuk posisi backend.
- Engineer atau calon kolaborator yang ingin memahami pengalaman teknis Aldi.

### Kebutuhan pengguna

- Mengetahui nama, peran, spesialisasi, dan ringkasan pengalaman sejak bagian awal halaman.
- Menemukan pengalaman kerja, teknologi, pendidikan, GitHub, LinkedIn, portfolio, dan kontak tanpa mencari terlalu lama.
- Membaca konten dalam Bahasa Indonesia atau Inggris dan membuka bahasa yang dipilih lewat URL.
- Menggunakan halaman dengan keyboard, layar sentuh, dan pembaca layar.

## 4. Posisi dan arah visual

- Arah: portfolio personal minimalis dengan hierarki tipografi yang jelas dan komposisi yang tenang.
- Konten pengalaman backend menjadi fokus utama; riwayat Android, web, dan pendidikan berfungsi sebagai konteks pendukung.
- Gunakan palet netral dengan satu aksen yang hemat. Warna, jenis huruf, dan spasi perlu ditetapkan dalam sistem desain saat implementasi.
- Hindari dekorasi, angka pencapaian, testimonial, atau logo perusahaan yang tidak didukung informasi nyata.
- Jangan membuat foto profil atau ilustrasi baru tanpa aset yang diberikan. Bila belum ada foto, layout harus tetap utuh tanpa foto.

## 5. Cakupan

### Termasuk

- Satu halaman portfolio responsif.
- Bahasa Indonesia dan Inggris melalui query parameter.
- Konten profil yang diambil dari CV.
- Navigasi menuju bagian halaman yang benar-benar tersedia.
- Tautan eksternal yang bersumber dari CV atau data yang dikonfirmasi.
- Pemisahan struktur (HTML), presentasi (CSS), perilaku (JS), dan data (JSON).
- Metadata dasar, semantik HTML, aksesibilitas keyboard, serta dukungan reduced motion.

### Tidak termasuk pada versi pertama

- CMS atau backend.
- Formulir kontak yang menyimpan atau mengirim data. Kontak menggunakan tautan email langsung.
- Blog, dashboard, autentikasi, analitik, tema gelap, atau halaman detail proyek terpisah.
- Klaim performa terukur atau studi kasus dengan hasil yang belum tersedia.

## 6. Informasi profil dari CV

### Identitas dan spesialisasi

- Nama: Aldi Wahyu Saragih (CV juga menampilkan bentuk singkat “Aldi Saragih”).
- Peran utama: Backend Developer.
- Spesialisasi: PHP/Laravel dan arsitektur database SQL.
- Keahlian pendukung yang disebutkan: optimasi data, API, reliabilitas, skalabilitas dan pengembangan web.

### Pengalaman

Urutan dan rentang tanggal final perlu diverifikasi sebelum publikasi karena ekstraksi tanggal dari PDF tidak terbaca dengan andal.

1. **Teknologi Digital Pesat — Backend Developer**
   - Berkontribusi pada platform edukasi untuk institusi pendidikan di Indonesia.
   - Fokus pada backend yang mendukung kebutuhan operasional dan manajemen pendidikan.
   - CV menyebut kolaborasi dengan developer dan DevOps untuk reliabilitas, skalabilitas, serta performa.
2. **Direktorat Pusat Teknologi Informasi Telkom University — Backend Developer**
   - Mengembangkan dan memelihara sistem penerimaan mahasiswa baru (PMB).
   - CV menyebut arsitektur backend Laravel, integrasi pembayaran dan notifikasi email, serta pengelolaan PostgreSQL.
   - Bekerja bersama tim frontend dan security serta menangani troubleshooting dan pemeliharaan.
3. **Vision Media — Android Developer**
   - Mengembangkan aplikasi Android dari rancangan UI/UX, implementasi fitur, pengujian, hingga publikasi Google Play Store.
4. **Bandung Techno Park — Web Development Intern**
   - Mengembangkan landing page dan template untuk situs resmi Bandung Techno Park dengan perhatian pada konsistensi visual dan aksesibilitas.

### Pendidikan

- Telkom University — Sarjana Informatika.
- Telkom University — Diploma Rekayasa Perangkat Lunak.
- Tahun dan tanggal pendidikan harus disalin dari CV sumber yang telah diverifikasi; jangan menebak dari teks PDF yang tidak terbaca.

### Tautan yang tercantum

- Email: `aldiwahyu.saragih@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/aldi-saragih`
- Situs portfolio: `https://asengsaragih.github.io/`
- GitHub: `https://github.com/asengsaragih`

## 7. Struktur halaman dan kebutuhan konten

1. **Header dan navigasi**
   - Identitas teks “Aldi Saragih”.
   - Tautan ke bagian Tentang, Pengalaman, Pendidikan, dan Kontak.
   - Pemilih bahasa ID / EN yang mengubah `lang` di URL dan mempertahankan hash bagian bila ada.
   - Navigasi mobile yang dapat dibuka/ditutup dengan tombol berlabel dan keyboard.
2. **Hero / pengenalan**
   - Nama, peran Backend Developer, ringkasan spesialisasi, dan CTA yang spesifik: lihat pengalaman atau hubungi melalui email.
   - Tidak menampilkan angka statistik atau klaim yang tidak ada pada CV.
3. **Tentang**
   - Ringkasan profesional yang menjelaskan fokus pada backend PHP/Laravel, SQL, dan sistem yang dapat diandalkan.
4. **Pengalaman**
   - Empat pengalaman kerja/internship dari CV, dalam urutan kronologis setelah tanggal diverifikasi.
   - Setiap entri berisi organisasi, peran, periode bila terverifikasi, ringkasan kontribusi, dan teknologi yang benar-benar didukung CV.
5. **Keahlian**
   - Kelompokkan teknologi dan kemampuan yang disebutkan di CV. Hindari menambah teknologi baru hanya karena umum digunakan pada peran serupa.
6. **Pendidikan**
   - Dua kualifikasi dari Telkom University beserta tahun setelah diverifikasi.
7. **Kontak dan footer**
   - Email, LinkedIn, GitHub jika URL telah dikonfirmasi, serta hak cipta dengan tahun dinamis.

Bagian proyek hanya ditampilkan bila data proyek, tautan, dan kontribusi spesifik tersedia. Pengalaman kerja tidak boleh diubah menjadi studi kasus proyek yang menyiratkan detail tambahan.

## 8. Persyaratan bahasa dan URL

- `?lang=id` menampilkan seluruh label dan konten antarmuka dalam Bahasa Indonesia.
- `?lang=en` menampilkan seluruh label dan konten antarmuka dalam Bahasa Inggris.
- Jika parameter hilang atau nilainya tidak dikenal, gunakan Bahasa Inggris sebagai fallback dan rapikan URL menjadi `?lang=en` melalui `history.replaceState` tanpa reload.
- Pemilih bahasa harus menghasilkan URL yang dapat disalin dan dibagikan.
- Perubahan bahasa tidak menghapus hash bagian yang sedang dituju.
- Set `<html lang>` sesuai bahasa aktif.
- Semua teks antarmuka dan konten yang ditampilkan harus memiliki terjemahan. Nama orang, organisasi, produk, dan nama teknologi dipertahankan.
- Data dua bahasa disimpan berpasangan di JSON dengan struktur konsisten.

## 9. Persyaratan data dan berkas

- `index.html`: landmark, struktur halaman, metadata, dan elemen mount konten.
- `styles.css`: token visual, layout, state interaksi, dan breakpoint responsif.
- `script.js`: membaca parameter bahasa, memuat data JSON, merender konten dengan aman, mengelola menu mobile, dan memperbarui URL bahasa.
- `data.json`: profil, navigasi, pengalaman, pendidikan, keahlian, dan tautan dalam Bahasa Indonesia dan Inggris.
- Render konten sebagai teks, bukan HTML mentah dari JSON.
- Jika pemuatan JSON gagal, tampilkan pesan kegagalan yang jelas dan cara tetap mengakses kontak dasar bila tersedia di HTML.
- Semua link eksternal harus memiliki URL nyata yang sudah diverifikasi.

## 10. Persyaratan responsif

Layout diuji dan disesuaikan berdasarkan lebar konten, dengan rentang target berikut sebagai titik pemeriksaan:

| Kategori | Lebar pemeriksaan | Perilaku yang diharapkan |
|---|---:|---|
| Small phone | 320–359 px | Satu kolom, teks membungkus, navigasi ringkas, tidak ada scroll horizontal. |
| Medium phone | 360–399 px | Satu kolom dengan jarak dan ukuran teks yang nyaman disentuh. |
| Large phone | 400–599 px | Konten tetap satu kolom; elemen kontak boleh membentuk dua kolom jika terbaca. |
| Tablet | 600–1023 px | Navigasi dan bagian pengalaman menyesuaikan; kolom hanya digunakan bila lebar baca memadai. |
| Desktop | 1024 px ke atas | Lebar konten dibatasi agar baris teks tetap nyaman; bagian dapat memakai layout dua kolom bila memperjelas hierarki. |

Persyaratan lintas ukuran:

- Tidak ada konten penting terpotong atau halaman melebar secara horizontal.
- Navigasi, tombol, dan link memiliki area sentuh sekurangnya 44 × 44 px.
- Teks tetap terbaca pada zoom browser dan tidak bergantung pada hover.
- Ukuran judul, padding, dan jarak menyesuaikan viewport.
- Menu mobile memiliki state buka/tutup yang dapat diakses lewat keyboard dan sentuhan.

## 11. Aksesibilitas dan interaksi

- Gunakan landmark `header`, `nav`, `main`, dan `footer`, satu `h1`, serta heading berurutan.
- Semua tombol dan link mempunyai nama aksesibel dan tujuan yang jelas.
- Tampilkan indikator fokus keyboard yang terlihat.
- Kontras teks memenuhi WCAG AA: minimal 4.5:1 untuk teks biasa dan 3:1 untuk teks besar.
- Hormati `prefers-reduced-motion`; animasi tidak boleh menjadi syarat memahami konten.
- Link email memakai `mailto:` dan link bagian memakai anchor yang valid.
- Menu mobile ditutup setelah pemilihan bagian dan dapat dibuka/ditutup melalui tombol yang sama.

## 12. Kebutuhan nonfungsional

- Situs dapat di-host sebagai file statis, termasuk GitHub Pages.
- Tidak membutuhkan framework, backend, atau dependensi eksternal untuk fungsi inti.
- Font sistem menjadi fallback jika font eksternal tidak tersedia.
- Hindari aset besar dan skrip pihak ketiga yang tidak diperlukan.
- Konten tetap memiliki struktur dasar yang bermakna jika JavaScript gagal.

## 13. Kriteria penerimaan

- [ ] Konten profil, pengalaman, pendidikan, dan teknologi konsisten dengan CV.
- [ ] Tidak ada tanggal, hasil kerja, tautan proyek, statistik, atau klaim yang dibuat-buat.
- [ ] `?lang=id` dan `?lang=en` menampilkan terjemahan lengkap dan memperbarui atribut bahasa dokumen.
- [ ] URL bahasa dapat dibagikan dan hash bagian dipertahankan saat bahasa berubah.
- [ ] Semua link navigasi mengarah ke bagian atau URL yang benar-benar ada.
- [ ] Layout dapat digunakan pada seluruh rentang small phone, medium phone, large phone, tablet, dan desktop tanpa overflow horizontal.
- [ ] Menu mobile dapat digunakan dengan keyboard dan sentuhan.
- [ ] Fokus keyboard terlihat, kontras memenuhi WCAG AA, dan target sentuh memenuhi ukuran minimum.
- [ ] Struktur data dipisahkan di JSON dan teks dirender tanpa mengeksekusi markup dari data.
- [ ] Halaman tetap menyajikan struktur dan kontak dasar ketika JavaScript atau pemuatan JSON gagal.

## 14. Hal yang perlu dikonfirmasi sebelum publikasi

- Rentang tanggal yang tepat untuk setiap pengalaman dan pendidikan.
- URL GitHub yang ingin ditampilkan.
- Apakah tersedia proyek publik yang boleh ditautkan beserta ringkasan kontribusinya.
- Apakah ada foto profil yang ingin digunakan.
- Apakah alamat email dan URL LinkedIn pada CV masih aktif.

