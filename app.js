/*
 * CREATIVE UIN — public catalogue prototype
 * All entries below are demonstration data, not official faculty publications.
 * Rendered text is escaped so this file can later consume Supabase records safely.
 */

const DEMO_COLLECTIONS = {
  books: [
    {
      id: "book-01", type: "Buku dosen", title: "Membaca Masyarakat",
      author: "Nama dosen menunggu verifikasi", category: "Sosiologi",
      year: "Belum dikonfirmasi", tag: "Karya akademik", style: "art-sand",
      artwork: "MEMBACA / MASYARAKAT",
      synopsis: "Contoh sinopsis buku yang membahas cara memahami perubahan, relasi sosial, dan dinamika kehidupan masyarakat.",
      abstract: "Abstrak resmi akan ditambahkan setelah naskah dan persetujuan penulis diterima.",
      tableOfContents: "Daftar isi resmi belum tersedia.",
      detail: "Entri ini merupakan data simulasi untuk memperlihatkan tampilan halaman buku. Katalog resmi akan memuat sinopsis yang disetujui penulis, abstrak, daftar isi, identitas penerbit, ISBN, dan cuplikan isi apabila memperoleh izin.",
      availability: "Informasi stok belum tersedia", stockStatus: "unknown",
      meta: [["Program studi", "Belum dikonfirmasi"], ["Penerbit", "Belum dikonfirmasi"], ["ISBN", "Belum diisi"], ["Jumlah halaman", "Belum diisi"]],
      marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "book-02", type: "Buku dosen", title: "Politik dan Ruang Publik",
      author: "Nama dosen menunggu verifikasi", category: "Ilmu Politik",
      year: "Belum dikonfirmasi", tag: "Kajian politik", style: "art-blue",
      artwork: "POLITIK & / RUANG PUBLIK",
      synopsis: "Contoh ringkasan mengenai partisipasi warga, demokrasi, kebijakan, dan perdebatan di ruang publik.",
      abstract: "Abstrak resmi akan ditambahkan setelah naskah dan persetujuan penulis diterima.",
      tableOfContents: "Daftar isi resmi belum tersedia.",
      detail: "Detail ini hanya contoh rancangan. Data buku, biografi penulis, ISBN, harga, stok, serta tautan toko harus dimasukkan dan diverifikasi sebelum publikasi.",
      availability: "Informasi stok belum tersedia", stockStatus: "unknown",
      meta: [["Program studi", "Belum dikonfirmasi"], ["Penerbit", "Belum dikonfirmasi"], ["ISBN", "Belum diisi"], ["Jumlah halaman", "Belum diisi"]],
      marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "book-03", type: "Buku dosen", title: "Administrasi untuk Publik",
      author: "Nama dosen menunggu verifikasi", category: "Administrasi Publik",
      year: "Belum dikonfirmasi", tag: "Tata kelola", style: "art-green",
      artwork: "ADMINISTRASI / UNTUK PUBLIK",
      synopsis: "Contoh ringkasan buku tentang pelayanan publik, tata kelola, inovasi, dan hubungan pemerintah dengan masyarakat.",
      abstract: "Abstrak resmi akan ditambahkan setelah naskah dan persetujuan penulis diterima.",
      tableOfContents: "Daftar isi resmi belum tersedia.",
      detail: "Halaman detail nantinya menampilkan profil penulis, sinopsis, daftar isi, kutipan resensi, serta pilihan membeli buku fisik atau menghubungi pengelola untuk pre-order.",
      availability: "Informasi stok belum tersedia", stockStatus: "unknown",
      meta: [["Program studi", "Belum dikonfirmasi"], ["Penerbit", "Belum dikonfirmasi"], ["ISBN", "Belum diisi"], ["Jumlah halaman", "Belum diisi"]],
      marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "book-04", type: "Buku dosen", title: "Komunikasi di Era Digital",
      author: "Nama dosen menunggu verifikasi", category: "Komunikasi",
      year: "Belum dikonfirmasi", tag: "Media & masyarakat", style: "art-rust",
      artwork: "KOMUNIKASI / ERA DIGITAL",
      synopsis: "Contoh abstrak tentang media digital, budaya, interaksi, dan perubahan praktik komunikasi masyarakat.",
      abstract: "Abstrak resmi akan ditambahkan setelah naskah dan persetujuan penulis diterima.",
      tableOfContents: "Daftar isi resmi belum tersedia.",
      detail: "Gunakan data bibliografis yang benar dan persetujuan penulis. File buku penuh tidak otomatis diunggah; akses digital hanya diberikan jika pemegang hak memberikan izin.",
      availability: "Informasi stok belum tersedia", stockStatus: "unknown",
      meta: [["Program studi", "Belum dikonfirmasi"], ["Penerbit", "Belum dikonfirmasi"], ["ISBN", "Belum diisi"], ["Jumlah halaman", "Belum diisi"]],
      marketplaceUrl: "", whatsappNumber: ""
    }
  ],
  journals: [
    {
      id: "journal-01", type: "Direktori jurnal", title: "Jurnal Kajian Sosial",
      author: "Pengelola jurnal menunggu verifikasi", category: "Sosiologi",
      year: "Volume dan edisi belum diisi", tag: "Jurnal ilmiah", style: "art-cream",
      artwork: "JURNAL / KAJIAN SOSIAL",
      synopsis: "Contoh direktori jurnal untuk mengakses informasi terbitan, artikel, abstrak, dan tautan naskah.",
      abstract: "Deskripsi dan fokus kajian resmi akan ditambahkan berdasarkan keterangan pengelola jurnal.",
      detail: "Entri jurnal resmi akan mencantumkan pengelola, ISSN, fokus dan ruang lingkup, frekuensi terbit, kebijakan akses, status akreditasi terverifikasi, serta tautan ke laman OJS.",
      availability: "Tautan penerbit belum ditambahkan",
      meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Frekuensi terbit", "Belum diisi"], ["Akreditasi", "Perlu verifikasi"]],
      ojsUrl: ""
    },
    {
      id: "journal-02", type: "Direktori jurnal", title: "Jurnal Administrasi & Kebijakan",
      author: "Pengelola jurnal menunggu verifikasi", category: "Administrasi Publik",
      year: "Volume dan edisi belum diisi", tag: "Riset kebijakan", style: "art-slate",
      artwork: "ADMINISTRASI / & KEBIJAKAN",
      synopsis: "Contoh laman untuk menelusuri penelitian administrasi, kebijakan publik, dan tata kelola.",
      abstract: "Deskripsi dan fokus kajian resmi akan ditambahkan berdasarkan keterangan pengelola jurnal.",
      detail: "Daftar artikel nantinya dapat ditelusuri berdasarkan judul, penulis, kata kunci, volume, nomor, dan tahun. Pembaca diarahkan ke sumber resmi penerbit atau DOI.",
      availability: "Tautan penerbit belum ditambahkan",
      meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Frekuensi terbit", "Belum diisi"], ["Akreditasi", "Perlu verifikasi"]],
      ojsUrl: ""
    },
    {
      id: "journal-03", type: "Direktori jurnal", title: "Jurnal Komunikasi & Media",
      author: "Pengelola jurnal menunggu verifikasi", category: "Komunikasi",
      year: "Volume dan edisi belum diisi", tag: "Media & budaya", style: "art-rust",
      artwork: "KOMUNIKASI / & MEDIA",
      synopsis: "Contoh direktori publikasi ilmiah seputar media, komunikasi, budaya, dan teknologi.",
      abstract: "Deskripsi dan fokus kajian resmi akan ditambahkan berdasarkan keterangan pengelola jurnal.",
      detail: "Informasi akreditasi, indeksasi, DOI, dan tautan artikel harus selalu merujuk pada sumber resmi dan diperiksa sebelum ditampilkan.",
      availability: "Tautan penerbit belum ditambahkan",
      meta: [["Pengelola", "Menunggu verifikasi"], ["ISSN", "Belum diisi"], ["Frekuensi terbit", "Belum diisi"], ["Akreditasi", "Perlu verifikasi"]],
      ojsUrl: ""
    }
  ],
  merch: [
    {
      id: "merch-01", type: "Merchandise", title: "Tote Bag FISIP",
      author: "Contoh produk · Identitas fakultas", category: "Aksesori",
      year: "Edisi contoh", tag: "Produk kreatif", symbol: "▱",
      synopsis: "Contoh produk tote bag dengan identitas visual fakultas. Varian bahan, ukuran, warna, dan harga akan ditampilkan setelah dikonfirmasi.",
      abstract: "Spesifikasi resmi produk belum tersedia.",
      detail: "Halaman produk final akan memuat foto asli, spesifikasi bahan, pilihan warna, harga, variasi, informasi stok, serta tautan marketplace atau WhatsApp untuk pre-order.",
      availability: "Status produk belum dikonfirmasi", stockStatus: "unknown",
      meta: [["Kategori", "Aksesori"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]],
      price: null, marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "merch-02", type: "Merchandise", title: "Kaos Identitas FISIP",
      author: "Contoh produk · Apparel", category: "Pakaian",
      year: "Edisi contoh", tag: "Apparel", symbol: "◒",
      synopsis: "Contoh produk kaos fakultas dengan pilihan ukuran dan warna yang dapat disesuaikan.",
      abstract: "Spesifikasi resmi produk belum tersedia.",
      detail: "Informasi ukuran, panduan size chart, bahan, harga, dan foto produk resmi perlu dimasukkan sebelum katalog dibuka untuk pemesanan.",
      availability: "Status produk belum dikonfirmasi", stockStatus: "unknown",
      meta: [["Kategori", "Pakaian"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]],
      price: null, marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "merch-03", type: "Merchandise", title: "Hoodie UIN",
      author: "Contoh produk · Apparel universitas", category: "Pakaian",
      year: "Edisi contoh", tag: "University goods", symbol: "◈",
      synopsis: "Contoh merchandise universitas yang dapat dikembangkan dalam beberapa warna dan ukuran.",
      abstract: "Spesifikasi resmi produk belum tersedia.",
      detail: "Penggunaan nama, logo, lambang, serta identitas visual UIN harus mengikuti izin dan pedoman identitas resmi universitas.",
      availability: "Status produk belum dikonfirmasi", stockStatus: "unknown",
      meta: [["Kategori", "Pakaian"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]],
      price: null, marketplaceUrl: "", whatsappNumber: ""
    },
    {
      id: "merch-04", type: "Merchandise", title: "Notebook Akademik",
      author: "Contoh produk · Stationery", category: "Alat tulis",
      year: "Edisi contoh", tag: "Stationery", symbol: "▤",
      synopsis: "Contoh notebook untuk kebutuhan kuliah, catatan riset, dan aktivitas akademik.",
      abstract: "Spesifikasi resmi produk belum tersedia.",
      detail: "Foto produk, ukuran, jumlah halaman, jenis kertas, harga, dan jalur pembelian akan ditambahkan setelah produk tersedia secara resmi.",
      availability: "Status produk belum dikonfirmasi", stockStatus: "unknown",
      meta: [["Kategori", "Alat tulis"], ["Harga", "Belum diatur"], ["Stok", "Belum diatur"], ["Pembelian", "Belum diatur"]],
      price: null, marketplaceUrl: "", whatsappNumber: ""
    }
  ]
};

let COLLECTIONS = DEMO_COLLECTIONS;

const COLLECTION_LABELS = {
  books: "KATALOG BUKU DOSEN",
  journals: "DIREKTORI JURNAL",
  merch: "KATALOG MERCHANDISE"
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
const tabs = [...document.querySelectorAll(".tab")];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safeExternalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function getWhatsAppUrl(number, title) {
  const digits = String(number ?? "").replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? "62" + digits.slice(1) : digits;
  if (normalized.length < 8 || normalized.length > 15) return "";
  const message = "Halo, saya ingin bertanya tentang " + title + " di CREATIVE UIN.";
  return "https://wa.me/" + normalized + "?text=" + encodeURIComponent(message);
}

function formatPrice(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return "";
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(amount);
}

function getCurrentItems() {
  return COLLECTIONS[state.collection] || [];
}

function getArtworkMarkup(item, isMerch = false) {
  const imageUrl = safeExternalUrl(item.coverUrl || item.imageUrl);
  if (imageUrl) {
    return '<img class="catalog-image" src="' + escapeHTML(imageUrl) + '" alt="' +
      escapeHTML(item.title || "Gambar koleksi") + '" loading="lazy" decoding="async">';
  }
  if (isMerch) {
    return '<span class="visual-product" aria-hidden="true">' + escapeHTML(item.symbol || "◇") + '</span>' +
      '<span class="product-caption">CREATIVE UIN · SAMPLE PRODUCT</span>';
  }
  const lines = String(item.artwork || item.title || "").split("/").map(line => escapeHTML(line.trim()));
  return '<div class="visual-art ' + escapeHTML(item.style || "art-sand") + '">' +
    '<small>CREATIVE UIN / SAMPLE</small><strong>' + lines.join("<br>") + '</strong>' +
    '<span>FISIP · UIN BANDUNG</span></div>';
}

function renderFilters() {
  const items = getCurrentItems();
  const categories = ["Semua", ...new Set(items.map(item => item.category).filter(Boolean))];
  if (!categories.includes(state.filter)) state.filter = "Semua";

  filterChips.innerHTML = categories.map(category =>
    '<button type="button" class="filter-chip ' + (state.filter === category ? "active" : "") +
    '" data-filter="' + escapeHTML(category) + '" aria-pressed="' + String(state.filter === category) + '">' +
    escapeHTML(category) + '</button>'
  ).join("");
}

function renderCard(item) {
  const isMerch = state.collection === "merch";
  const visualClass = isMerch ? "visual-merch" : state.collection === "journals" ? "visual-journal" : "visual-book";
  const visual = '<div class="card-visual ' + visualClass + '">' +
    '<span class="card-badge">DATA SIMULASI</span>' + getArtworkMarkup(item, isMerch) + '</div>';
  const price = isMerch && item.price != null ? '<span class="card-price">' + escapeHTML(formatPrice(item.price)) + '</span>' : "";
  const category = '<span class="card-category">' + escapeHTML(item.category || "Lainnya") + '</span>';

  return '<article class="collection-card">' + visual +
    '<div class="card-body">' +
      '<div class="card-meta"><span>' + escapeHTML(item.type) + '</span><span>' + escapeHTML(item.year) + '</span></div>' +
      '<h3 class="card-title">' + escapeHTML(item.title) + '</h3>' +
      '<p class="card-author">' + escapeHTML(item.author) + '</p>' +
      '<div class="card-bottom">' + category + price +
        '<button class="card-open" type="button" data-open="' + escapeHTML(item.id) +
        '" aria-label="Lihat detail ' + escapeHTML(item.title) + '">Lihat detail <span aria-hidden="true">↗</span></button>' +
      '</div>' +
    '</div></article>';
}

function render() {
  const items = getCurrentItems();
  const query = state.query.trim().toLocaleLowerCase("id");
  const filtered = items.filter(item => {
    const searchable = [
      item.title, item.author, item.category, item.synopsis, item.abstract,
      item.detail, item.tag, item.year, item.relatedCourses, ...(item.keywords || [])
    ].join(" ").toLocaleLowerCase("id");
    const matchQuery = !query || searchable.includes(query);
    const matchFilter = state.filter === "Semua" || item.category === state.filter;
    return matchQuery && matchFilter;
  });

  grid.innerHTML = filtered.map(renderCard).join("");
  grid.hidden = filtered.length === 0;
  emptyState.hidden = filtered.length !== 0;
  countLabel.textContent = String(filtered.length).padStart(2, "0") + " ITEM";
  resultsLabel.textContent = COLLECTION_LABELS[state.collection] || "KOLEKSI";
  grid.setAttribute("aria-label", COLLECTION_LABELS[state.collection] || "Koleksi");

  tabs.forEach(tab => {
    const active = tab.dataset.tab === state.collection;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    const count = COLLECTIONS[tab.dataset.tab]?.length ?? 0;
    const countNode = tab.querySelector(".tab-count");
    if (countNode) countNode.textContent = String(count).padStart(2, "0");
  });

  renderFilters();
}

function renderMeta(meta = []) {
  return meta.map(pair =>
    '<div><small>' + escapeHTML(pair[0]) + '</small><strong>' + escapeHTML(pair[1]) + '</strong></div>'
  ).join("");
}

function getPurchaseAction(item) {
  const status = item.stockStatus || "unknown";
  const marketplace = safeExternalUrl(item.marketplaceUrl);
  const whatsapp = getWhatsAppUrl(item.whatsappNumber, item.title);

  if (status === "ready_stock" && marketplace) {
    return '<a class="detail-action primary-action" href="' + escapeHTML(marketplace) +
      '" target="_blank" rel="noopener noreferrer">Beli di marketplace <span aria-hidden="true">↗</span></a>';
  }
  if (status === "pre_order" && whatsapp) {
    return '<a class="detail-action primary-action" href="' + escapeHTML(whatsapp) +
      '" target="_blank" rel="noopener noreferrer">Pesan melalui WhatsApp <span aria-hidden="true">↗</span></a>';
  }
  if (status === "out_of_stock") {
    return '<span class="detail-action disabled-action" aria-disabled="true">Stok sedang habis</span>';
  }
  return '<span class="detail-action disabled-action" aria-disabled="true">Informasi pemesanan belum tersedia</span>';
}

function openDetail(id) {
  const item = getCurrentItems().find(entry => entry.id === id);
  if (!item) return;

  const isMerch = state.collection === "merch";
  const isJournal = state.collection === "journals";
  const art = '<div class="detail-art ' + (isMerch ? "detail-art-merch" : "") + '">' +
    getArtworkMarkup(item, isMerch) + '</div>';
  const abstractTitle = isJournal ? "Fokus dan ruang lingkup" : "Abstrak";
  const ojsUrl = isJournal ? safeExternalUrl(item.ojsUrl) : "";
  const journalAction = ojsUrl
    ? '<a class="detail-action primary-action" href="' + escapeHTML(ojsUrl) +
      '" target="_blank" rel="noopener noreferrer">Buka laman jurnal <span aria-hidden="true">↗</span></a>'
    : '<span class="detail-action disabled-action" aria-disabled="true">Tautan jurnal belum tersedia</span>';
  const action = isJournal ? journalAction : getPurchaseAction(item);
  const price = isMerch && item.price != null
    ? '<div class="detail-price">' + escapeHTML(formatPrice(item.price)) + '</div>' : "";
  const toc = !isMerch && !isJournal
    ? '<section class="detail-section"><h3>Daftar isi</h3><p>' +
      escapeHTML(item.tableOfContents || "Informasi daftar isi belum tersedia.") + '</p></section>' : "";
  const abstract = '<section class="detail-section"><h3>' + abstractTitle + '</h3><p>' +
    escapeHTML(item.abstract || "Informasi ini belum tersedia.") + '</p></section>';
  const articleList = isJournal && Array.isArray(item.articles) && item.articles.length
    ? '<section class="detail-section"><h3>Artikel terbitan</h3><div class="journal-article-list">' +
      item.articles.map(article => {
        const articleUrl = safeExternalUrl(article.article_url);
        const articleTitle = escapeHTML(article.title || "Artikel tanpa judul");
        const authors = escapeHTML(Array.isArray(article.authors) ? article.authors.join(", ") : "");
        const link = articleUrl
          ? '<a href="' + escapeHTML(articleUrl) + '" target="_blank" rel="noopener noreferrer">Buka artikel ↗</a>'
          : '<span>Tautan artikel belum tersedia</span>';
        return '<article><strong>' + articleTitle + '</strong><small>' + authors + '</small>' + link + '</article>';
      }).join("") + '</div></section>' : "";
  const synopsis = '<section class="detail-section"><h3>' +
    (isMerch ? "Deskripsi produk" : isJournal ? "Tentang jurnal" : "Ringkasan buku") +
    '</h3><p>' + escapeHTML(item.synopsis || item.detail || "") + '</p></section>';
  const authorProfile = !isMerch && !isJournal && item.authorBio
    ? '<section class="detail-section"><h3>Tentang penulis</h3><p>' + escapeHTML(item.authorBio) + '</p></section>' : "";
  const courseInfo = !isMerch && !isJournal && Array.isArray(item.relatedCourses) && item.relatedCourses.length
    ? '<section class="detail-section"><h3>Mata kuliah terkait</h3><div class="course-tags">' +
      item.relatedCourses.map(course => '<span>' + escapeHTML(course) + '</span>').join("") + '</div></section>' : "";

  detailContent.innerHTML =
    '<div class="detail-layout">' + art +
      '<div class="detail-copy">' +
        '<span class="section-index">' + escapeHTML(item.type) + ' / DATA SIMULASI</span>' +
        '<h2 id="detailTitle">' + escapeHTML(item.title) + '</h2>' +
        '<p class="detail-byline">' + escapeHTML(item.author) + '</p>' +
        price + synopsis + abstract + authorProfile + courseInfo + articleList + toc +
        '<div class="detail-facts">' + renderMeta(item.meta) + '</div>' +
        '<div class="detail-actions">' + action + '</div>' +
        '<div class="detail-notice"><strong>Catatan:</strong> ' + escapeHTML(item.availability ||
          "Data ini masih berupa simulasi dan harus diverifikasi sebelum publikasi.") + '</div>' +
      '</div>' +
    '</div>';

  if (typeof dialog.showModal === "function") dialog.showModal();
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    state.collection = tab.dataset.tab;
    state.filter = "Semua";
    state.query = "";
    searchInput.value = "";
    render();
  });
});

document.querySelector(".collection-tabs")?.addEventListener("keydown", event => {
  const currentIndex = tabs.indexOf(document.activeElement);
  if (currentIndex < 0) return;
  let nextIndex = currentIndex;
  if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
  else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = tabs.length - 1;
  else return;
  event.preventDefault();
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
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

searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape" && searchInput.value) {
    searchInput.value = "";
    state.query = "";
    render();
  }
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
  searchInput.focus();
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
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka navigasi");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "/" &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) &&
      !event.ctrlKey && !event.metaKey && !dialog.open) {
    event.preventDefault();
    searchInput.focus();
  }
});



function mapBookRow(row) {
  return {
    id: row.id,
    type: "Buku dosen",
    title: row.title,
    author: row.author_name,
    category: row.program || "Lainnya",
    year: row.published_year || "Tahun belum dicantumkan",
    tag: row.publisher || "Buku akademik",
    style: "art-sand",
    artwork: "KARYA / AKADEMIK",
    synopsis: row.synopsis || "",
    abstract: row.abstract || "",
    tableOfContents: row.table_of_contents || "",
    detail: "",
    authorBio: row.author_bio || "",
    relatedCourses: Array.isArray(row.related_courses) ? row.related_courses : [],
    keywords: Array.isArray(row.keywords) ? row.keywords : [],
    stockStatus: row.stock_status || "unknown",
    availability: stockLabel(row.stock_status),
    coverUrl: row.cover_url || "",
    previewUrl: row.preview_url || "",
    marketplaceUrl: row.marketplace_url || "",
    whatsappNumber: row.whatsapp_number || "",
    meta: [
      ["Program studi", row.program || "Belum dicantumkan"],
      ["Penerbit", row.publisher || "Belum dicantumkan"],
      ["ISBN", row.isbn || "Belum dicantumkan"],
      ["Jumlah halaman", row.page_count || "Belum dicantumkan"]
    ]
  };
}

function mapJournalRow(row, articles) {
  return {
    id: row.id,
    type: "Direktori jurnal",
    title: row.name,
    author: row.program || "Pengelola jurnal",
    category: row.program || "Lainnya",
    year: "Direktori jurnal",
    tag: "Jurnal ilmiah",
    style: "art-cream",
    artwork: "JURNAL / ILMIAH",
    synopsis: row.description || "",
    abstract: row.focus_scope || "",
    detail: "",
    ojsUrl: row.ojs_url || "",
    articles: articles.filter(article => article.journal_id === row.id),
    availability: "Akses melalui penerbit resmi",
    meta: [
      ["Program studi", row.program || "Belum dicantumkan"],
      ["ISSN", row.issn || "Belum dicantumkan"],
      ["E-ISSN", row.e_issn || "Belum dicantumkan"],
      ["Akreditasi", row.accreditation || "Belum diverifikasi"]
    ]
  };
}

function mapMerchandiseRow(row) {
  return {
    id: row.id,
    type: "Merchandise",
    title: row.name,
    author: row.category || "Produk kreatif",
    category: row.category || "Lainnya",
    year: "Produk",
    tag: "Merchandise",
    symbol: "◇",
    synopsis: row.description || "",
    abstract: "Informasi produk dan ketersediaan mengikuti data pengelola.",
    detail: "",
    stockStatus: row.stock_status || "unknown",
    availability: stockLabel(row.stock_status),
    imageUrl: row.image_url || "",
    price: row.price,
    marketplaceUrl: row.marketplace_url || "",
    whatsappNumber: row.whatsapp_number || "",
    meta: [
      ["Kategori", row.category || "Lainnya"],
      ["Harga", row.price == null ? "Belum dicantumkan" : formatPrice(row.price)],
      ["Jumlah stok", row.stock_quantity == null ? "Tidak dicantumkan" : row.stock_quantity],
      ["Ukuran", Array.isArray(row.size_options) && row.size_options.length ? row.size_options.join(", ") : "Tidak tersedia"],
      ["Warna", Array.isArray(row.color_options) && row.color_options.length ? row.color_options.join(", ") : "Tidak tersedia"]
    ]
  };
}

function stockLabel(status) {
  const labels = {
    ready_stock: "Ready stock",
    pre_order: "Pre-order melalui WhatsApp",
    out_of_stock: "Stok habis",
    unknown: "Informasi stok belum tersedia"
  };
  return labels[status] || labels.unknown;
}

async function loadLiveCatalog() {
  const config = window.CREATIVE_UIN_SUPABASE || {};
  const configured = typeof config.url === "string" && config.url.trim() &&
    typeof config.publishableKey === "string" && config.publishableKey.trim();
  if (!configured) return;

  const ribbon = document.querySelector(".prototype-ribbon");
  if (ribbon) ribbon.textContent = "MENGHUBUNGKAN KATALOG…";

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    if (ribbon) ribbon.textContent = "SDK DATABASE TIDAK TERSEDIA · DATA SIMULASI";
    return;
  }

  try {
    const client = window.supabase.createClient(config.url.trim(), config.publishableKey.trim(), {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const [booksResult, journalsResult, articlesResult, merchResult] = await Promise.all([
      client.from("books").select("*").eq("status", "published").order("published_year", { ascending: false }),
      client.from("journals").select("*").eq("status", "published").order("name", { ascending: true }),
      client.from("journal_articles").select("*").eq("status", "published").order("publication_year", { ascending: false }),
      client.from("merchandise").select("*").eq("status", "published").order("created_at", { ascending: false })
    ]);

    const failure = [booksResult, journalsResult, articlesResult, merchResult].find(result => result.error);
    if (failure) throw failure.error;

    COLLECTIONS = {
      books: (booksResult.data || []).map(mapBookRow),
      journals: (journalsResult.data || []).map(row => mapJournalRow(row, articlesResult.data || [])),
      merch: (merchResult.data || []).map(mapMerchandiseRow)
    };

    state.filter = "Semua";
    render();
    if (ribbon) ribbon.textContent = "KATALOG TERHUBUNG · DATA PUBLIK";
  } catch (error) {
    console.error("CREATIVE UIN catalog connection:", error);
    if (ribbon) ribbon.textContent = "KONEKSI DATABASE GAGAL · DATA SIMULASI";
  }
}


document.getElementById("currentYear").textContent = new Date().getFullYear();
render();
loadLiveCatalog();

