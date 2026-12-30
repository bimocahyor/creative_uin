const COLLECTIONS = {
  books: [
    {
      id: "book-01", type: "Buku dosen", title: "Membaca Masyarakat", author: "Contoh entri · Dosen FISIP", category: "Sosiologi",
      year: "2026", tag: "Karya akademik", style: "art-sand", artwork: "Membaca<br>MASYARAKAT",
      summary: "Contoh sinopsis buku yang membahas cara memahami perubahan, relasi sosial, dan dinamika kehidupan masyarakat.",
      detail: "Entri ini merupakan data simulasi untuk memperlihatkan tampilan halaman buku. Pada katalog resmi, bagian ini akan memuat sinopsis yang disetujui penulis, abstrak, daftar isi, informasi penerbit, ISBN, dan cuplikan isi apabila memperoleh izin.",
      availability: "Informasi stok belum tersedia", meta: [["Kategori", "Sosiologi"], ["Tahun", "Contoh 2026"], ["Penulis", "Menunggu verifikasi"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "book-02", type: "Buku dosen", title: "Politik dan Ruang Publik", author: "Contoh entri · Dosen FISIP", category: "Ilmu Politik",
      year: "2025", tag: "Kajian politik", style: "art-blue", artwork: "POLITIK &<br>RUANG PUBLIK",
      summary: "Contoh ringkasan mengenai partisipasi warga, demokrasi, kebijakan, dan perdebatan di ruang publik.",
      detail: "Detail ini hanya contoh rancangan. Data buku, biografi penulis, ISBN, harga, stok, serta tautan toko harus dimasukkan dan diverifikasi oleh pengelola sebelum publikasi.",
      availability: "Informasi stok belum tersedia", meta: [["Kategori", "Ilmu Politik"], ["Tahun", "Contoh 2025"], ["Penulis", "Menunggu verifikasi"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "book-03", type: "Buku dosen", title: "Administrasi untuk Publik", author: "Contoh entri · Dosen FISIP", category: "Administrasi Publik",
      year: "2025", tag: "Tata kelola", style: "art-green", artwork: "ADMINISTRASI<br>UNTUK PUBLIK",
      summary: "Contoh ringkasan buku tentang pelayanan publik, tata kelola, inovasi, dan hubungan pemerintah dengan masyarakat.",
      detail: "Halaman detail nantinya dapat menampilkan profil penulis, sinopsis, daftar isi, kutipan resensi, serta pilihan membeli buku fisik atau menghubungi pengelola untuk pre-order.",
      availability: "Informasi stok belum tersedia", meta: [["Kategori", "Administrasi Publik"], ["Tahun", "Contoh 2025"], ["Penulis", "Menunggu verifikasi"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "book-04", type: "Buku dosen", title: "Komunikasi di Era Digital", author: "Contoh entri · Dosen FISIP", category: "Komunikasi",
      year: "2024", tag: "Media & masyarakat", style: "art-rust", artwork: "KOMUNIKASI<br>ERA DIGITAL",
      summary: "Contoh abstrak tentang media digital, budaya, interaksi, dan perubahan praktik komunikasi masyarakat.",
      detail: "Gunakan data bibliografis yang benar dan persetujuan penulis. File buku penuh tidak otomatis diunggah; akses digital hanya diberikan jika pemegang hak memberikan izin.",
      availability: "Informasi stok belum tersedia", meta: [["Kategori", "Komunikasi"], ["Tahun", "Contoh 2024"], ["Penulis", "Menunggu verifikasi"], ["Pembelian", "Belum diatur"]]
    }
  ],
  journals: [
    {
      id: "journal-01", type: "Direktori jurnal", title: "Jurnal Kajian Sosial", author: "Contoh direktori · Program studi", category: "Sosiologi",
      year: "Volume & edisi", tag: "Jurnal ilmiah", style: "art-cream", artwork: "JURNAL<br>KAJIAN SOSIAL",
      summary: "Contoh direktori jurnal untuk mengakses informasi terbitan, artikel, abstrak, dan tautan naskah.",
      detail: "Pada versi resmi, entri jurnal akan mencantumkan nama pengelola, ISSN, fokus dan ruang lingkup, frekuensi terbit, kebijakan akses, status akreditasi yang terverifikasi, serta tautan ke laman OJS.",
      availability: "Tautan penerbit belum ditambahkan", meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Terbitan", "Belum diisi"], ["Akses", "Tautan menyusul"]]
    },
    {
      id: "journal-02", type: "Direktori jurnal", title: "Jurnal Administrasi & Kebijakan", author: "Contoh direktori · Program studi", category: "Administrasi Publik",
      year: "Volume & edisi", tag: "Riset kebijakan", style: "art-slate", artwork: "ADMINISTRASI<br>& KEBIJAKAN",
      summary: "Contoh laman untuk menelusuri penelitian administrasi, kebijakan publik, dan tata kelola.",
      detail: "Daftar artikel nantinya dapat ditelusuri berdasarkan judul, penulis, kata kunci, volume, nomor, dan tahun. Pembaca diarahkan ke sumber resmi penerbit atau DOI.",
      availability: "Tautan penerbit belum ditambahkan", meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Terbitan", "Belum diisi"], ["Akses", "Tautan menyusul"]]
    },
    {
      id: "journal-03", type: "Direktori jurnal", title: "Jurnal Komunikasi & Media", author: "Contoh direktori · Program studi", category: "Komunikasi",
      year: "Volume & edisi", tag: "Media & budaya", style: "art-rust", artwork: "KOMUNIKASI<br>& MEDIA",
      summary: "Contoh direktori publikasi ilmiah seputar media, komunikasi, budaya, dan teknologi.",
      detail: "Informasi akreditasi, indeksasi, DOI, dan tautan artikel harus selalu merujuk pada sumber resmi dan diperiksa sebelum ditampilkan.",
      availability: "Tautan penerbit belum ditambahkan", meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Terbitan", "Belum diisi"], ["Akses", "Tautan menyusul"]]
    }
  ],
  merch: [
    {
      id: "merch-01", type: "Merchandise", title: "Tote Bag FISIP", author: "Contoh produk · Identitas fakultas", category: "Aksesori", year: "Edisi contoh", tag: "Produk kreatif", symbol: "▱",
      summary: "Contoh produk tote bag dengan identitas visual fakultas. Varian bahan, ukuran, warna, dan harga akan ditampilkan setelah dikonfirmasi.",
      detail: "Halaman produk final akan memuat foto asli, spesifikasi bahan, pilihan warna, harga, variasi, informasi stok, serta tautan marketplace atau WhatsApp untuk pre-order.",
      availability: "Status produk belum dikonfirmasi", meta: [["Kategori", "Aksesori"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "merch-02", type: "Merchandise", title: "Kaos Identitas FISIP", author: "Contoh produk · Apparel", category: "Pakaian", year: "Edisi contoh", tag: "Apparel", symbol: "◒",
      summary: "Contoh produk kaos fakultas dengan pilihan ukuran dan warna yang dapat disesuaikan.",
      detail: "Informasi ukuran, panduan size chart, bahan, harga, dan foto produk resmi perlu dimasukkan sebelum katalog dibuka untuk pemesanan.",
      availability: "Status produk belum dikonfirmasi", meta: [["Kategori", "Pakaian"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "merch-03", type: "Merchandise", title: "Hoodie UIN", author: "Contoh produk · Apparel universitas", category: "Pakaian", year: "Edisi contoh", tag: "University goods", symbol: "◈",
      summary: "Contoh merchandise universitas yang dapat dikembangkan dalam beberapa warna dan ukuran.",
      detail: "Penggunaan nama, logo, lambang, serta identitas visual UIN harus mengikuti izin dan pedoman identitas resmi universitas.",
      availability: "Status produk belum dikonfirmasi", meta: [["Kategori", "Pakaian"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]]
    },
    {
      id: "merch-04", type: "Merchandise", title: "Notebook Akademik", author: "Contoh produk · Stationery", category: "Alat tulis", year: "Edisi contoh", tag: "Stationery", symbol: "▤",
      summary: "Contoh notebook untuk kebutuhan kuliah, catatan riset, dan aktivitas akademik.",
      detail: "Foto produk, ukuran, jumlah halaman, jenis kertas, harga, dan jalur pembelian akan ditambahkan setelah produk tersedia secara resmi.",
      availability: "Status produk belum dikonfirmasi", meta: [["Kategori", "Alat tulis"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]]
    }
  ]
};

const state = { collection: "books", filter: "Semua", query: "" };
const grid = document.getElementById("collectionGrid");
const searchInput = document.getElementById("searchInput");
const countLabel = document.getElementById("resultsCount");
const resultsLabel = document.getElementById("resultsLabel");
const emptyState = document.getElementById("emptyState");
const filterChips = document.getElementById("filterChips");
const dialog = document.getElementById("detailDialog");
const detailContent = document.getElementById("detailContent");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (char) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
  });
}

function getCurrentItems() {
  return COLLECTIONS[state.collection] || [];
}

function getVisual(item, large) {
  if (state.collection === "merch") {
    return '<div class="visual-merch"><span class="visual-product">' + escapeHTML(item.symbol) + '</span><span class="product-caption">CREATIVE UIN · SAMPLE PRODUCT</span></div>';
  }
  const typeClass = state.collection === "journals" ? "visual-journal" : "visual-book";
  return '<div class="' + typeClass + '"><div class="visual-art ' + escapeHTML(item.style) + '"><small>CREATIVE UIN / SAMPLE</small><strong>' + item.artwork + '</strong><span>FISIP · UIN BANDUNG</span></div></div>';
}

function renderFilters() {
  const items = getCurrentItems();
  const categories = ["Semua", ...new Set(items.map(item => item.category))];
  filterChips.innerHTML = categories.map(category =>
    '<button type="button" class="filter-chip ' + (state.filter === category ? "active" : "") + '" data-filter="' + escapeHTML(category) + '">' + escapeHTML(category) + '</button>'
  ).join("");
}

function renderCard(item) {
  const visual = state.collection === "merch"
    ? '<div class="card-visual visual-merch"><span class="card-badge">CONTOH</span><span class="visual-product">' + escapeHTML(item.symbol) + '</span><span class="product-caption">CREATIVE UIN · SAMPLE</span></div>'
    : '<div class="card-visual ' + (state.collection === "journals" ? "visual-journal" : "visual-book") + '"><span class="card-badge">CONTOH</span><div class="visual-art ' + escapeHTML(item.style) + '"><small>CREATIVE UIN / SAMPLE</small><strong>' + item.artwork + '</strong><span>FISIP · UIN BANDUNG</span></div></div>';
  return '<article class="collection-card">' + visual +
    '<div class="card-body"><div class="card-meta"><span>' + escapeHTML(item.type) + '</span><span>' + escapeHTML(item.year) + '</span></div>' +
    '<h3 class="card-title">' + escapeHTML(item.title) + '</h3><p class="card-author">' + escapeHTML(item.author) + '</p>' +
    '<div class="card-bottom"><span class="card-category">' + escapeHTML(item.category) + '</span><button class="card-open" type="button" data-open="' + escapeHTML(item.id) + '">Lihat detail <span>↗</span></button></div></div></article>';
}

function render() {
  const items = getCurrentItems();
  const query = state.query.trim().toLocaleLowerCase("id");
  const filtered = items.filter(item => {
    const searchable = [item.title, item.author, item.category, item.summary, item.tag].join(" ").toLocaleLowerCase("id");
    const matchQuery = !query || searchable.includes(query);
    const matchFilter = state.filter === "Semua" || item.category === state.filter;
    return matchQuery && matchFilter;
  });

  grid.innerHTML = filtered.map(renderCard).join("");
  grid.hidden = filtered.length === 0;
  emptyState.hidden = filtered.length !== 0;
  countLabel.textContent = String(filtered.length).padStart(2, "0") + " ITEM";
  resultsLabel.textContent = state.collection === "books" ? "KATALOG BUKU DOSEN" : state.collection === "journals" ? "DIREKTORI JURNAL" : "KATALOG MERCHANDISE";
  document.querySelectorAll(".tab").forEach(tab => {
    const active = tab.dataset.tab === state.collection;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderFilters();
}

function openDetail(id) {
  const item = getCurrentItems().find(entry => entry.id === id);
  if (!item) return;
  const art = state.collection === "merch"
    ? '<div class="detail-art"><span class="visual-product" style="font-size:92px">' + escapeHTML(item.symbol) + '</span></div>'
    : '<div class="detail-art"><div class="visual-art ' + escapeHTML(item.style) + '"><small>CREATIVE UIN / SAMPLE</small><strong>' + item.artwork + '</strong><span>FISIP · UIN BANDUNG</span></div></div>';
  const facts = item.meta.map(pair => '<div><small>' + escapeHTML(pair[0]) + '</small><strong>' + escapeHTML(pair[1]) + '</strong></div>').join("");
  detailContent.innerHTML = '<div class="detail-layout">' + art + '<div class="detail-copy"><span class="section-index">' + escapeHTML(item.type) + ' / DATA SIMULASI</span><h2 id="detailTitle">' + escapeHTML(item.title) + '</h2><p class="detail-byline">' + escapeHTML(item.author) + '</p><p>' + escapeHTML(item.detail) + '</p><div class="detail-facts">' + facts + '</div><div class="detail-notice"><strong>Pratinjau konsep:</strong> ' + escapeHTML(item.availability) + '. Detail dan tautan transaksi baru akan aktif setelah data resmi dikonfirmasi.</div></div></div>';
  if (typeof dialog.showModal === "function") dialog.showModal();
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    state.collection = tab.dataset.tab;
    state.filter = "Semua";
    state.query = "";
    searchInput.value = "";
    render();
  });
});

filterChips.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  render();
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  render();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-open]");
  if (button) openDetail(button.dataset.open);
});

document.getElementById("resetSearch").addEventListener("click", () => {
  state.filter = "Semua";
  state.query = "";
  searchInput.value = "";
  render();
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
render();