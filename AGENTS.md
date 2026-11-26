<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.agents/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.agents/skills/antislop-ui/SKILL.md`
- People: `antislop-human`: `.agents/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.agents/skills/antislop-layoutmobile/SKILL.md`
- Copy & text: `antislop-copywriting`: `.agents/skills/antislop-copywriting/SKILL.md`
- Code comments: `antislop-code`: `.agents/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->


AGENTS.md: VASSA Web Studio

Dokumen ini adalah aturan kerja untuk agent (Antigravity) saat membangun website VASSA Web Studio. Baca seluruh file sebelum mulai. Jika ada aturan yang bertentangan, atau informasi yang belum ada, tanya dulu dan jangan eksekusi.

1. Ringkasan proyek
Nama: VASSA Web Studio
Jenis: website multi-page untuk freelance pembuatan website UMKM dan perusahaan.
Pemilik: freelancer yang masih membangun portofolio. Website ini adalah etalase utama, jadi harus rapi, jujur, dan tidak berlebihan.
2. Stack
Next.js (App Router) dengan TypeScript
Tailwind CSS
Font: Plus Jakarta Sans (judul dan teks utama), DM Sans (label, tombol, teks pendukung)
Konten disimpan sebagai data lokal di src/data/. Belum ada CMS, database, atau dashboard admin.

Dependensi di luar stack di atas wajib dikonfirmasi dulu.

3. Aturan umum
Bahasa tampilan dan konten: Bahasa Indonesia. Nama variabel, fungsi, dan komponen: English.
Kerjakan bertahap. Selesaikan satu tahap, laporkan, lalu lanjut ke tahap berikutnya setelah dikonfirmasi.
Jangan mengubah file yang tidak berhubungan dengan tugas yang sedang dikerjakan.
Jangan menghapus file atau folder tanpa konfirmasi.
Jangan mengarang data: nomor telepon, email, nama klien, testimoni, angka, atau screenshot proyek. Gunakan placeholder yang jelas, misalnya TODO: isi nomor WhatsApp.
4. Wajib konfirmasi sebelum eksekusi

Berhenti dan tanyakan dulu jika menyangkut hal berikut:

Menginstal paket atau library baru
Mengubah harga, isi paket, batas revisi, atau batas halaman
Menambah CMS, database, login, atau dashboard admin
Menambah halaman atau route di luar daftar di bagian 6
Menghapus atau mengganti nama file yang sudah ada
Menambah analytics, tracking, pop-up, chat widget, atau script pihak ketiga
Menggunakan gambar, logo, teks, atau desain dari sumber luar selain referensi yang disebut di bagian 8
Git commit, git push, deploy, atau perubahan domain dan hosting
Ada aturan di dokumen ini yang tampak bertentangan dengan permintaan

Untuk hal yang sifatnya teknis kecil dan jelas (misalnya memperbaiki typo, merapikan class Tailwind, atau memisahkan komponen), tidak perlu konfirmasi. Cukup sebutkan di laporan.

5. Struktur halaman (multi-page)
Route	Isi
/	Hero, ringkasan layanan, proyek unggulan, ajakan konsultasi
/layanan	Paket Starter, Bisnis, Pro/Custom, perawatan bulanan, proses kerja, FAQ singkat
/portofolio	Daftar proyek dengan filter kategori sederhana
/portofolio/[slug]	Detail proyek: masalah, solusi, teknologi, peran
/tentang	Cerita singkat, pendekatan kerja, nilai layanan
/kontak	Formulir kontak dan tombol WhatsApp
not-found.tsx	Halaman 404 sederhana dengan tautan kembali

Komponen bersama yang wajib ada: Navbar, Footer, Button, ServiceCard, ProjectCard, WhatsAppButton.

Navbar berisi: logo VASSA, Layanan, Portofolio, Tentang, Kontak, dan tombol "Konsultasi" yang mengarah ke WhatsApp.

6. Data

Semua konten diambil dari folder src/data/:

pricing.ts: paket dan harga. Harga sudah final dan boleh dipakai. Ubah hanya atas konfirmasi pemilik.
projects.ts: daftar proyek portofolio.
site.ts: nama, tagline, nomor WhatsApp (placeholder), email, dan media sosial.

Jangan menulis harga langsung di dalam komponen.

7. Sistem desain

Palet

Nama	Hex	Penggunaan
Charcoal	#171717	Teks utama, footer, section gelap
Warm White	#FAF9F6	Latar utama
VASSA Yellow	#F5C542	Tombol utama, highlight, aksen
Soft Gray	#EAE8E1	Kartu, garis pembatas, elemen sekunder

Simpan palet sebagai token di tailwind.config dan jangan menulis hex langsung di komponen.

Aturan visual

Kuning hanya untuk aksen dan tombol utama. Teks di atas kuning selalu charcoal.
Layout mobile-first. Wajib diuji pada lebar 360px, 768px, dan 1440px. Tidak boleh ada scroll horizontal.
Animasi CSS ringan. Hormati prefers-reduced-motion. Tidak ada efek scroll yang berlebihan.
Semua gambar memakai next/image, dengan alt yang bermakna.
Setiap halaman punya metadata (title dan description) yang unik.
8. Referensi desain

Dua gambar referensi dipakai sebagai inspirasi, bukan untuk disalin:

Referensi 1 (oranye hangat): struktur hero dengan foto lingkaran, kartu "Tersedia untuk proyek", grid kartu portofolio dengan label kategori, dan footer CTA yang sederhana.
Referensi 2 (hitam-kuning): headline besar dengan satu kata berwarna, daftar layanan berbentuk accordion, strip marquee untuk kata kunci, dan section "Tentang" yang gelap.

Yang tidak boleh dibawa dari referensi: foto, nama, logo, merek, dan teks milik orang lain. Blok "Trusted by" tidak dipakai sampai ada klien nyata.

9. Kejujuran konten
Jangan menampilkan testimoni, daftar klien, atau angka statistik sampai ada data nyata. Gunakan placeholder bertanda TODO.
Jangan menulis "paling laris", "terpercaya nomor satu", atau klaim sejenis.
Proyek sekolah atau proyek pribadi tidak boleh ditampilkan sebagai pekerjaan klien. Beri label yang sesuai, misalnya "Proyek pribadi" atau "Proyek sekolah".
Jangan menjanjikan waktu pengerjaan atau fitur tertentu di halaman mana pun.
Domain dan hosting tidak termasuk harga paket. Tulis keterangan ini di halaman layanan.
10. Standar kode
Server Component secara default. Gunakan 'use client' hanya jika perlu, misalnya untuk accordion atau menu mobile.
TypeScript strict. Dilarang menggunakan any. Semua data di src/data/ harus bertipe.
Komponen kecil dan reusable di src/components/. Halaman cukup merangkai komponen.
Nama file komponen: PascalCase. Nama file route mengikuti konvensi App Router.
Kode dan komentar teknis dalam English. Komentar yang menandai draft atau placeholder boleh Bahasa Indonesia.
Commit kecil dan per tahap, dengan pesan dalam English. Commit hanya setelah konfirmasi.
11. Definition of done (per halaman)

Sebuah halaman dianggap selesai jika:

[ ] Tampilan sesuai sistem desain di bagian 7
[ ] Responsif pada 360px, 768px, dan 1440px tanpa scroll horizontal
[ ] Semua tautan internal berfungsi
[ ] Gambar punya alt
[ ] Metadata unik
[ ] Tidak ada placeholder yang tersisa tanpa TODO
[ ] npm run build dan npm run lint lulus tanpa error
12. Cara melapor

Setelah setiap tahap, laporkan dengan format singkat:

Dikerjakan: apa yang dibuat atau diubah
File: daftar file yang berubah
Perlu dicek: placeholder atau keputusan yang masih menunggu
Pertanyaan: hal yang perlu dikonfirmasi sebelum tahap berikutnya
13. Daftar isian dari pemilik (belum tersedia)

Agent tidak boleh mengisi hal berikut sendiri. Tanyakan kepada pemilik:

Nomor WhatsApp dan email profesional
Nama lengkap dan foto untuk halaman Tentang
Screenshot dan detail proyek portofolio
Teks FAQ final