# CREATIVE UIN

Platform literasi, publikasi akademik, dan produk kreatif untuk lingkungan FISIP UIN Sunan Gunung Djati Bandung.

## Status saat ini

Repository ini berisi **website katalog multi-halaman**, portal pengelola, serta rancangan database Supabase.

- Beranda menjadi halaman pengenalan dan pintu masuk ke tiga ruang yang terpisah.
- `books.html`, `journals.html`, dan `merchandise.html` masing-masing memiliki katalog, pencarian, filter, halaman detail, dan jalur pembelian/tautan resmi sesuai jenis koleksi.
- Katalog publik hanya menampilkan data berstatus `published`; halaman kosong tidak diisi dengan contoh yang berpotensi disalahartikan sebagai koleksi resmi.
- Animasi meliputi loader, marquee, elemen dekoratif yang bergerak terus-menerus, dan reveal saat halaman di-scroll. Preferensi `prefers-reduced-motion` tetap dihormati.
- Koneksi Supabase dan portal admin sudah dikonfigurasi. Pemeriksaan backend telah memastikan endpoint Auth dan lima tabel publik dapat dijangkau.
- Portal admin mendukung login email/kata sandi, hak akses per peran, CRUD buku/jurnal/merchandise, unggah foto, dan peninjauan pengajuan.
- Formulir kontribusi publik dan pelacakan pengajuan belum diaktifkan; alur tersebut membutuhkan desain otorisasi dan perlindungan data tersendiri.
- Tidak ada pembayaran yang diproses di dalam website. Pembelian diarahkan ke marketplace atau WhatsApp jika data pemesanan tersedia.

## Struktur proyek

    .
    ├── index.html
    ├── books.html
    ├── journals.html
    ├── merchandise.html
    ├── styles.css
    ├── app.js (prototipe katalog lama, tidak dipakai halaman publik baru)
    ├── creative.css
    ├── site.js
    ├── home.js
    ├── catalog-page.js
    ├── supabase-config.js
    ├── admin.html
    ├── admin.css
    ├── admin.js
    ├── backend-check.html
    ├── backend-check.js
    ├── wrangler.jsonc
    ├── .assetsignore
    ├── README.md
    └── supabase/
        ├── schema.sql
        └── tests/
            └── security_policies_test.sql

## Arah fitur

### Antarmuka publik yang sudah tersedia

- Header memisahkan menu **Toko Buku**, **Jurnal**, dan **Merchandise** ke halaman masing-masing.
- Beranda berisi pengenalan platform, pintu masuk ke tiga katalog, sorotan buku yang diterbitkan, serta alur kurasi.
- `site.js` menangani navigasi responsif, loader, indikator progres scroll, dan animasi reveal.
- `home.js` memuat sorotan buku terbit dari Supabase.
- `catalog-page.js` dipakai oleh tiga halaman katalog dan memuat detail berdasarkan jenis koleksi.
- `creative.css` menampung identitas visual dan animasi baru; `styles.css` dipertahankan untuk gaya lama/admin yang belum dimigrasikan.

### Fase 1 — Katalog publik

1. Buku dosen: sampul, penulis, profil, abstrak, sinopsis, daftar isi, ISBN, tahun terbit, cuplikan yang diizinkan, status stok, dan tautan pembelian.
2. Direktori jurnal: profil jurnal, ISSN, fokus kajian, volume/nomor, daftar artikel, abstrak, DOI, dan tautan OJS.
3. Merchandise: foto, deskripsi, varian, harga, stok, marketplace, dan WhatsApp untuk pre-order.
4. Pencarian dan filter berdasarkan program studi, topik, penulis, tahun, serta kategori.
5. Profil penulis dan rekomendasi buku berdasarkan mata kuliah.

### Fase 2 — Pengelolaan konten

1. Login admin dengan peran super admin, editor buku, editor jurnal, dan pengelola merchandise.
2. Dashboard untuk menambah, mengubah, menerbitkan, mengarsipkan, dan memperbarui stok.
3. Alur pengajuan karya dosen/mahasiswa dengan status pemeriksaan dan persetujuan.
4. Berita, agenda bedah buku, peluncuran karya, dan kegiatan literasi.
5. Permintaan koleksi dari mahasiswa.

### Fase 3 — Pengembangan ekosistem

1. Pojok karya mahasiswa dan komunitas.
2. Koleksi referensi per mata kuliah/program studi.
3. Favorit dan daftar bacaan.
4. QR Code untuk katalog pameran dan display buku fisik.
5. Statistik koleksi dan aktivitas katalog yang menjaga privasi pengguna.

## Teknologi dan estimasi biaya

| Bagian | Pilihan awal | Biaya awal |
|---|---|---:|
| Source code | GitHub repository | Rp0 |
| Hosting front-end | Cloudflare Workers Static Assets | Rp0 dalam kuota gratis |
| Database dan autentikasi | Supabase Free | Rp0 dalam kuota gratis |
| Pemesanan buku/merchandise | Tautan marketplace atau WhatsApp | Rp0 biaya integrasi |
| Alamat publik | Subdomain bawaan `workers.dev` | Rp0 |

Kuota layanan gratis dapat berubah. Supabase Free memiliki batas database, penyimpanan, dan bandwidth serta proyek dapat dijeda setelah periode tidak aktif. Ini cocok untuk prototipe/pilot, bukan jaminan layanan produksi tanpa pemantauan. Jangan menyimpan file buku penuh dalam storage tanpa izin dan jangan menjadikan platform gratis sebagai satu-satunya salinan arsip.

### Catatan hosting

GitHub tetap dipakai sebagai source code. Website saat ini disajikan melalui Cloudflare Workers Static Assets pada subdomain `workers.dev`. Konfigurasi `wrangler.jsonc` memakai direktori root untuk file HTML/CSS/JS, sedangkan `.assetsignore` mengecualikan dokumentasi dan folder SQL dari aset publik.

Untuk deployment otomatis, hubungkan Worker yang sudah ada melalui **Workers & Pages → pilih Worker → Settings → Builds → Connect**, pilih repository ini dan branch `main`. Untuk situs HTML biasa, build command dikosongkan dan deploy command menggunakan `npx wrangler deploy`. Setiap commit pada branch produksi kemudian dapat memicu deployment otomatis.

## Portal pengelola

Halaman admin tersedia pada `admin.html`. Portal menggunakan Supabase Auth melalui email/kata sandi dan tidak menyediakan pendaftaran akun terbuka. Halaman `backend-check.html` menguji koneksi baca ke tabel-tabel publik tanpa menampilkan key atau isi koleksi. Peran akun dibaca dari tabel `staff_roles`; RLS di database tetap menjadi pengaman utama.

- `super_admin`: akses seluruh katalog dan peninjauan pengajuan.
- `book_editor`: mengelola buku dan membaca pengajuan.
- `journal_editor`: mengelola jurnal/artikel dan membaca pengajuan.
- `merch_editor`: mengelola merchandise.
- `content_editor`: mengelola peninjauan pengajuan.

Pengelola membuat akun melalui Supabase Dashboard, kemudian menetapkan peran menggunakan SQL. Jangan membuat tombol pendaftaran publik untuk admin.

## Menjalankan prototipe secara lokal

Buka `index.html` di browser, atau jalankan server statis lokal dari folder proyek. Tidak ada proses build atau paket npm pada prototipe saat ini.

## Deploy ke Cloudflare Workers

Konfigurasi Worker berada di `wrangler.jsonc` dan aset publik dibaca dari direktori root. Folder `supabase/`, README, serta berkas konfigurasi tidak ikut dipublikasikan karena dicantumkan dalam `.assetsignore`.

Untuk menghubungkan Worker yang sudah ada:

1. Masuk ke Cloudflare Dashboard → **Workers & Pages**.
2. Pilih Worker `creative-uin`.
3. Buka **Settings → Builds → Connect**.
4. Hubungkan GitHub dan pilih repository `bimocahyor/creative_uin`.
5. Pilih production branch `main`.
6. Kosongkan build command untuk situs HTML statis.
7. Gunakan deploy command `npx wrangler deploy`, lalu simpan dan jalankan deployment.
8. Pastikan nama Worker tetap `creative-uin`, sesuai dengan `name` pada `wrangler.jsonc`.

Setelah koneksi aktif, push ke branch produksi akan memicu deployment otomatis. Alamat publik menggunakan subdomain `*.workers.dev`.

## Menyiapkan Supabase

1. Buat proyek Supabase Free.
2. Buka SQL Editor dan jalankan isi `supabase/schema.sql`.
3. Buat akun admin pertama melalui Supabase Authentication.
4. Jalankan SQL berikut dengan email admin yang benar:

   ```sql
   insert into public.staff_roles (user_id, role)
   select id, 'super_admin'
   from auth.users
   where email = 'EMAIL_ADMIN_YANG_BENAR';
   ```

5. Buat akun editor berikutnya dan tetapkan perannya melalui SQL Editor.
6. Buka `supabase-config.js`, lalu isi `url` dan `publishableKey` dari Project Settings → API Keys / Connect. Publishable key (atau legacy anon key) memang digunakan di browser; jangan gunakan secret/service_role key.
7. Setelah konfigurasi di-commit dan website di-deploy ulang, katalog publik membaca hanya baris berstatus `published`.
8. Buka `/admin.html`, lalu masuk dengan akun pengelola.
9. Akun pengelola harus dibuat oleh pemilik proyek melalui Supabase Dashboard / Authentication. Tidak tersedia pendaftaran admin dari halaman publik.
10. Menu yang terlihat bergantung pada `staff_roles.role`: `super_admin`, `book_editor`, `journal_editor`, `merch_editor`, atau `content_editor`.
11. Editor dapat menambah, mengubah, menghapus, dan menerbitkan konten sesuai perannya. Unggah foto hanya menerima JPG, PNG, atau WebP hingga 5 MB.

**Keamanan:** public publishable/anon key boleh digunakan pada browser dengan RLS aktif dan kebijakan yang tepat. Portal admin melakukan login melalui Supabase Auth, lalu memeriksa peran di `staff_roles`. Proteksi utama tetap berada di database melalui RLS, bukan sekadar menyembunyikan tombol pada halaman admin. Jangan pernah memasukkan secret/service_role key, password database, atau secret lain ke JavaScript, HTML, maupun repository publik.

## Pemeriksaan keamanan database

Skema mengaktifkan Row Level Security pada tabel yang diakses browser. File `supabase/tests/security_policies_test.sql` berisi pemeriksaan pgTAP untuk memastikan nama kebijakan yang diharapkan tetap ada.

Untuk pengujian lokal berbasis Supabase CLI, siapkan project lokal dan migrasi terlebih dahulu, aktifkan ekstensi pgTAP, lalu jalankan `supabase test db`. Pengujian tersebut belum dijalankan pada repository ini karena belum ada project Supabase yang dikonfigurasi.

Pemeriksaan nama kebijakan bukan pengganti pengujian end-to-end. Sebelum peluncuran, uji akses nyata untuk pengunjung anonim, editor tiap peran, dan super admin, termasuk operasi yang seharusnya ditolak.

## Kebijakan data dan hak cipta

- Tampilkan hanya metadata, sampul, ringkasan, dan cuplikan yang telah disetujui pemegang hak.
- Jangan mengunggah atau membagikan PDF penuh buku/jurnal berhak cipta tanpa izin.
- Cantumkan DOI/OJS/repository resmi untuk artikel ilmiah jika tersedia.
- Status akreditasi, ISSN, harga, stok, dan identitas penulis harus diverifikasi sebelum dipublikasikan.
- Penggunaan nama, logo, dan identitas visual UIN/FISIP perlu mengikuti persetujuan serta pedoman resmi universitas.
- Jangan mengumpulkan data pribadi pembeli pada tahap awal. Arahkan transaksi ke kanal resmi yang ditetapkan pengelola.

## Konfigurasi yang masih diperlukan sebelum peluncuran

- Nama dan identitas visual final platform.
- Kontak resmi pengelola serta nomor WhatsApp pemesanan.
- Daftar buku dosen dan izin penggunaan materi promosi.
- Daftar jurnal resmi beserta OJS/DOI.
- Produk merchandise, foto, harga, varian, dan status stok.
- Akun Supabase dan Cloudflare milik pengelola.
