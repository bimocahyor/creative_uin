(() => {
  "use strict";
  const kind = document.body.dataset.catalog;
  const grid = document.getElementById("catalogGrid");
  const search = document.getElementById("catalogSearch");
  const filters = document.getElementById("catalogFilters");
  const sort = document.getElementById("catalogSort");
  const count = document.getElementById("catalogCount");
  const status = document.getElementById("catalogStatus");
  const empty = document.getElementById("catalogEmpty");
  const emptyTitle = document.getElementById("emptyTitle");
  const emptyText = document.getElementById("emptyText");
  const reset = document.getElementById("resetCatalog");
  const dialog = document.getElementById("detailDialog");
  const detail = document.getElementById("detailContent");

  const labels = {
    books: { table:"books", title:"Buku dosen", empty:"Belum ada buku yang diterbitkan.", hint:"Buku terverifikasi akan tampil setelah pengelola menerbitkannya." },
    journals: { table:"journals", title:"Jurnal", empty:"Belum ada jurnal yang diterbitkan.", hint:"Direktori akan menampilkan jurnal yang sudah diverifikasi." },
    merchandise: { table:"merchandise", title:"Merchandise", empty:"Belum ada produk yang diterbitkan.", hint:"Produk tersedia akan ditampilkan setelah data dan stok dikonfirmasi." }
  };
  const page = labels[kind];
  if (!page) return;

  const state = { rows:[], articles:[], filter:"Semua", query:"" };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
  const safeUrl = value => {
    try { const url = new URL(String(value || "")); return url.protocol === "https:" ? url.href : ""; }
    catch { return ""; }
  };
  const formatPrice = value => {
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(amount) : "";
  };
  const waUrl = (number, title) => {
    const digits = String(number || "").replace(/\D/g, "");
    const normalized = digits.startsWith("0") ? "62" + digits.slice(1) : digits;
    if (normalized.length < 8 || normalized.length > 15) return "";
    return "https://wa.me/" + normalized + "?text=" + encodeURIComponent("Halo, saya ingin bertanya tentang " + title + " di CREATIVE UIN.");
  };
  const rowCategory = row => kind === "merchandise" ? (row.category || "Lainnya") : (row.program || "Lainnya");
  const rowTitle = row => kind === "journals" ? row.name : kind === "merchandise" ? row.name : row.title;
  const rowAuthor = row => kind === "books" ? (row.author_name || "Penulis") : kind === "journals" ? (row.program || "Pengelola jurnal") : (row.category || "Produk kreatif");
  const rowSubtitle = row => kind === "books" ? (row.published_year || "Tahun belum dicantumkan") : kind === "journals" ? (row.issn || "Direktori jurnal") : (row.stock_status === "out_of_stock" ? "Stok habis" : "Produk kreatif");

  function artwork(row) {
    const image = safeUrl(kind === "books" ? row.cover_url : row.image_url);
    if (image) return '<img src="' + esc(image) + '" alt="' + esc(kind === "books" ? "Sampul " : "Foto ") + esc(rowTitle(row)) + '" loading="lazy" decoding="async">';
    if (kind === "journals") {
      return '<div class="cu-catalog-art-journal"><small>JOURNAL / RESEARCH</small><strong>' + esc(rowTitle(row)) + '</strong><i></i></div>';
    }
    if (kind === "merchandise") {
      return '<span class="cu-catalog-art-product">◇</span>';
    }
    return '<div class="cu-catalog-art-cover"><small>CREATIVE UIN / BOOKS</small><strong>' + esc(rowTitle(row)) + '</strong><span>' + esc(row.published_year || "ACADEMIC WORK") + '</span></div>';
  }

  function renderCard(row, index) {
    const title = rowTitle(row);
    const typeLabel = kind === "books" ? "BUKU AKADEMIK" : kind === "journals" ? "JURNAL ILMIAH" : "CREATIVE GOODS";
    const price = kind === "merchandise" && row.price != null ? '<span class="cu-catalog-price">' + esc(formatPrice(row.price)) + '</span>' : "";
    return '<article class="cu-catalog-card cu-reveal"><div class="cu-catalog-art">' +
      '<span class="cu-catalog-badge">' + typeLabel + '</span>' + artwork(row) +
      '</div><div class="cu-catalog-info"><div class="cu-catalog-meta"><span>' + esc(rowCategory(row)) +
      '</span><span>' + esc(rowSubtitle(row)) + '</span></div><h3>' + esc(title) +
      '</h3><p>' + esc(rowAuthor(row)) + '</p><div class="cu-catalog-info-bottom">' + price +
      '<button type="button" class="cu-catalog-open" data-open="' + esc(row.id) + '">Lihat detail <span>↗</span></button></div></div></article>';
  }

  function renderFilters() {
    const categories = ["Semua", ...new Set(state.rows.map(rowCategory).filter(Boolean))];
    if (!categories.includes(state.filter)) state.filter = "Semua";
    filters.innerHTML = categories.map(category =>
      '<button type="button" class="cu-filter-chip ' + (state.filter === category ? "active" : "") +
      '" data-filter="' + esc(category) + '" aria-pressed="' + String(state.filter === category) + '">' +
      esc(category) + '</button>'
    ).join("");
  }

  function getVisibleRows() {
    const query = state.query.trim().toLocaleLowerCase("id");
    let rows = state.rows.filter(row => {
      const searchable = [
        rowTitle(row), rowAuthor(row), rowCategory(row), row.synopsis, row.abstract,
        row.description, row.focus_scope, row.issn, row.e_issn, row.isbn, row.publisher,
        row.keywords, row.related_courses, row.stock_status
      ].flat().join(" ").toLocaleLowerCase("id");
      return (!query || searchable.includes(query)) &&
        (state.filter === "Semua" || rowCategory(row) === state.filter);
    });
    const order = sort.value;
    if (order === "title") rows = rows.sort((a,b) => String(rowTitle(a)).localeCompare(String(rowTitle(b)), "id"));
    if (order === "year" && kind === "books") rows = rows.sort((a,b) => Number(b.published_year || 0) - Number(a.published_year || 0));
    if (order === "price-low" && kind === "merchandise") rows = rows.sort((a,b) => Number(a.price ?? Infinity) - Number(b.price ?? Infinity));
    if (order === "price-high" && kind === "merchandise") rows = rows.sort((a,b) => Number(b.price ?? -Infinity) - Number(a.price ?? -Infinity));
    return rows;
  }

  function render() {
    const visible = getVisibleRows();
    grid.innerHTML = visible.map(renderCard).join("");
    grid.hidden = visible.length === 0;
    empty.hidden = visible.length !== 0;
    count.textContent = String(visible.length).padStart(2,"0") + " / " + String(state.rows.length).padStart(2,"0") + " KOLEKSI";
    if (!state.rows.length) {
      emptyTitle.textContent = page.empty;
      emptyText.textContent = page.hint;
    } else {
      emptyTitle.textContent = "Tidak ada hasil yang cocok.";
      emptyText.textContent = "Coba kata kunci atau kategori yang berbeda.";
    }
    renderFilters();
    window.refreshCreativeReveal?.();
  }

  function facts(items) {
    return '<div class="cu-detail-facts">' + items.map(([key,value]) =>
      '<div><small>' + esc(key) + '</small><strong>' + esc(value || "Belum dicantumkan") + '</strong></div>'
    ).join("") + '</div>';
  }
  function section(title, text) {
    if (!text) return "";
    return '<section class="cu-detail-section"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></section>';
  }

  function openDetail(id) {
    const row = state.rows.find(item => String(item.id) === String(id));
    if (!row) return;
    const title = rowTitle(row);
    let factsHtml = "";
    let sections = "";
    let action = "";
    const image = safeUrl(kind === "books" ? row.cover_url : row.image_url);
    let art = image
      ? '<img src="' + esc(image) + '" alt="' + esc(title) + '">'
      : kind === "journals"
        ? '<div class="cu-catalog-art-journal"><small>JOURNAL / RESEARCH</small><strong>' + esc(title) + '</strong><i></i></div>'
        : kind === "merchandise"
          ? '<span class="cu-catalog-art-product">◇</span>'
          : '<div class="cu-catalog-art-cover"><small>CREATIVE UIN / BOOKS</small><strong>' + esc(title) + '</strong><span>' + esc(row.published_year || "ACADEMIC WORK") + '</span></div>';

    if (kind === "books") {
      factsHtml = facts([
        ["Penulis",row.author_name],["Program / bidang",row.program],["Penerbit",row.publisher],
        ["ISBN",row.isbn],["Tahun terbit",row.published_year],["Jumlah halaman",row.page_count],
        ["Status stok",row.stock_status]
      ]);
      sections = section("Sinopsis",row.synopsis) + section("Abstrak",row.abstract) +
        section("Daftar isi",row.table_of_contents) + section("Profil penulis",row.author_bio);
      const marketplace = safeUrl(row.marketplace_url);
      const wa = waUrl(row.whatsapp_number,title);
      if (row.stock_status === "ready_stock" && marketplace) action = '<a class="cu-detail-action" href="' + esc(marketplace) + '" target="_blank" rel="noopener noreferrer">Beli di marketplace ↗</a>';
      else if (row.stock_status === "pre_order" && wa) action = '<a class="cu-detail-action" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">Pesan melalui WhatsApp ↗</a>';
      else action = '<span class="cu-detail-action secondary">Informasi pemesanan belum tersedia</span>';
    } else if (kind === "journals") {
      factsHtml = facts([["Pengelola / program",row.program],["ISSN",row.issn],["E-ISSN",row.e_issn],["Akreditasi",row.accreditation],["Pemeriksaan akreditasi",row.accreditation_checked_at]]);
      sections = section("Deskripsi jurnal",row.description) + section("Fokus dan ruang lingkup",row.focus_scope);
      const articles = state.articles.filter(article => article.journal_id === row.id);
      if (articles.length) {
        sections += '<section class="cu-detail-section"><h3>Artikel terbitan</h3><div class="cu-journal-articles">' + articles.map(article => {
          const link = safeUrl(article.article_url);
          return '<article><strong>' + esc(article.title) + '</strong><small>' +
            esc(Array.isArray(article.authors) ? article.authors.join(", ") : "") + '</small>' +
            (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">Buka artikel ↗</a>' : '<span>Tautan artikel belum tersedia</span>') +
            '</article>';
        }).join("") + '</div></section>';
      }
      const ojs = safeUrl(row.ojs_url);
      action = ojs ? '<a class="cu-detail-action" href="' + esc(ojs) + '" target="_blank" rel="noopener noreferrer">Buka laman jurnal ↗</a>' :
        '<span class="cu-detail-action secondary">Tautan penerbit belum tersedia</span>';
    } else {
      factsHtml = facts([
        ["Kategori",row.category],["Harga",row.price == null ? "Belum dicantumkan" : formatPrice(row.price)],
        ["Jumlah stok",row.stock_quantity == null ? "Tidak dicantumkan" : row.stock_quantity],
        ["Ukuran",Array.isArray(row.size_options) ? row.size_options.join(", ") : ""],
        ["Warna",Array.isArray(row.color_options) ? row.color_options.join(", ") : ""],
        ["Status stok",row.stock_status]
      ]);
      sections = section("Deskripsi produk",row.description);
      const marketplace = safeUrl(row.marketplace_url);
      const wa = waUrl(row.whatsapp_number,title);
      if (row.stock_status === "ready_stock" && marketplace) action = '<a class="cu-detail-action" href="' + esc(marketplace) + '" target="_blank" rel="noopener noreferrer">Beli di marketplace ↗</a>';
      else if (row.stock_status === "pre_order" && wa) action = '<a class="cu-detail-action" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">Pre-order melalui WhatsApp ↗</a>';
      else action = '<span class="cu-detail-action secondary">Informasi pemesanan belum tersedia</span>';
    }

    detail.innerHTML = '<div class="cu-detail-layout"><div class="cu-detail-art">' + art + '</div><div class="cu-detail-copy">' +
      '<small>' + esc(page.title.toUpperCase()) + ' / KOLEKSI TERBIT</small><h2>' + esc(title) +
      '</h2><p class="cu-detail-byline">' + esc(rowAuthor(row)) + '</p>' + sections + factsHtml +
      '<div class="cu-detail-actions">' + action + '</div><div class="cu-detail-note">Informasi ditampilkan berdasarkan data yang telah diterbitkan oleh pengelola CREATIVE UIN.</div></div></div>';
    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  }

  search.addEventListener("input", () => { state.query = search.value; render(); });
  search.addEventListener("keydown", event => {
    if (event.key === "Escape" && search.value) { search.value = ""; state.query = ""; render(); }
  });
  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    render();
  });
  sort.addEventListener("change", render);
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-open]");
    if (button) openDetail(button.dataset.open);
  });
  reset.addEventListener("click", () => {
    search.value = ""; state.query = ""; state.filter = "Semua"; render(); search.focus();
  });
  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName) && !dialog.open) {
      event.preventDefault(); search.focus();
    }
  });

  async function loadCatalog() {
    const config = window.CREATIVE_UIN_SUPABASE || {};
    if (!window.supabase?.createClient || !config.url || !config.publishableKey) {
      status.textContent = "Konfigurasi backend belum tersedia";
      emptyTitle.textContent = "Katalog belum dapat dihubungkan.";
      emptyText.textContent = "Periksa koneksi website dan muat ulang halaman.";
      grid.hidden = true; empty.hidden = false; count.textContent = "0 KOLEKSI";
      return;
    }
    try {
      const client = window.supabase.createClient(config.url,config.publishableKey,{auth:{persistSession:false,autoRefreshToken:false}});
      let result;
      if (kind === "books") {
        result = await client.from("books").select("*").eq("status","published")
          .order("featured",{ascending:false}).order("published_year",{ascending:false});
      } else if (kind === "journals") {
        const [journalsResult,articlesResult] = await Promise.all([
          client.from("journals").select("*").eq("status","published").order("name",{ascending:true}),
          client.from("journal_articles").select("*").eq("status","published").order("publication_year",{ascending:false})
        ]);
        if (journalsResult.error) throw journalsResult.error;
        if (articlesResult.error) throw articlesResult.error;
        state.articles = articlesResult.data || [];
        result = journalsResult;
      } else {
        result = await client.from("merchandise").select("*").eq("status","published")
          .order("featured",{ascending:false}).order("created_at",{ascending:false});
      }
      if (result.error) throw result.error;
      state.rows = result.data || [];
      status.textContent = state.rows.length ? "Katalog publik · data terbit" : "Belum ada koleksi yang diterbitkan";
      render();
    } catch (error) {
      console.error("CREATIVE UIN catalog page:",error);
      status.textContent = "Katalog tidak dapat dimuat";
      emptyTitle.textContent = "Terjadi kendala saat memuat katalog.";
      emptyText.textContent = "Periksa koneksi database atau coba muat ulang halaman.";
      grid.hidden = true; empty.hidden = false; count.textContent = "KONEKSI GAGAL";
    }
  }
  loadCatalog();
})();