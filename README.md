# CREATIVE UIN

Platform literasi, publikasi akademik, dan produk kreatif untuk lingkungan FISIP UIN Sunan Gunung Djati Bandung.

## Status saat ini

Repository ini berisi **prototipe front-end** dan rancangan database awal.

- Katalog buku, direktori jurnal, dan merchandise sudah memiliki tampilan awal.
- Pencarian, filter kategori, navigasi mobile, dan dialog detail berjalan menggunakan data simulasi di `app.js`.
- Data pada prototipe **bukan daftar buku, jurnal, dosen, maupun produk resmi**.
- Backend Supabase, autentikasi admin, unggah media, formulir kontribusi, dan jalur pemesanan belum dihubungkan.
- Tidak ada pembayaran yang diproses di dalam website. Pembelian nantinya diarahkan ke marketplace atau WhatsApp.

## Struktur proyek

    .
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── README.md
    └── supabase/
        └── schema.sql

## Arah fitur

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
| Hosting front-end | Cloudflare Pages Free | Rp0 |
| Database dan autentikasi | Supabase Free | Rp0 dalam kuota gratis |
| Pemesanan buku/merchandise | Tautan marketplace atau WhatsApp | Rp0 biaya integrasi |
| Domain | Subdomain bawaan `pages.dev` | Rp0 |

Kuota layanan gratis dapat berubah. Supabase Free memiliki batas database, penyimpanan, dan bandwidth serta proyek dapat dijeda setelah periode tidak aktif. Ini cocok untuk prototipe/pilot, bukan jaminan layanan produksi tanpa pemantauan. Jangan menyimpan file buku penuh dalam storage tanpa izin dan jangan menjadikan platform gratis sebagai satu-satunya salinan arsip.

### Catatan hosting

GitHub tetap dipakai untuk source code. Untuk situs yang memuat katalog penjualan, gunakan hosting seperti Cloudflare Pages, bukan GitHub Pages. Kebijakan GitHub Pages membatasi pemakaian Pages sebagai hosting situs e-commerce/online business.

## Menjalankan prototipe secara lokal

Buka `index.html` di browser, atau jalankan server statis lokal dari folder proyek. Tidak ada proses build atau paket npm pada prototipe saat ini.

## Deploy ke Cloudflare Pages

1. Masuk ke Cloudflare Dashboard dan pilih **Workers & Pages → Create → Pages → Connect to Git**.
2. Hubungkan akun GitHub dan pilih repository `bimocahyor/creative_uin`.
3. Pilih branch `main`.
4. Framework preset: **None**.
5. Build command: kosongkan.
6. Build output directory: `/` atau folder root proyek sesuai pilihan yang tersedia di dashboard.
7. Deploy. Setelah selesai, situs mendapat alamat `*.pages.dev`.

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
6. Integrasikan URL proyek dan public anon key Supabase ke front-end setelah kebijakan Row Level Security diperiksa.

**Keamanan:** public anon key boleh digunakan pada browser hanya dengan RLS aktif dan diuji. Jangan pernah memasukkan `service_role` key, password database, atau secret lain ke JavaScript, HTML, maupun repository publik.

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
