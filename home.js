(() => {
  "use strict";
  const target = document.getElementById("homeBookHighlights");
  const note = document.getElementById("homeCatalogNote");
  if (!target || !note) return;

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
  const safeUrl = value => {
    try { const url = new URL(String(value || "")); return url.protocol === "https:" ? url.href : ""; }
    catch { return ""; }
  };

  function renderBooks(rows) {
    if (!rows.length) {
      target.innerHTML = '<div class="cu-no-home-books"><span>✳</span><strong>Ruang karya sedang disiapkan.</strong><p>Buku yang sudah diverifikasi dan diterbitkan akan tampil di sini.</p><a href="books.html">Kunjungi toko buku ↗</a></div>';
      note.textContent = "Katalog publik akan diperbarui setelah koleksi resmi diterbitkan.";
      return;
    }
    target.innerHTML = rows.map((row, index) => {
      const image = safeUrl(row.cover_url);
      const art = image
        ? '<img src="' + escapeHTML(image) + '" alt="Sampul ' + escapeHTML(row.title) + '" loading="lazy">'
        : '<div class="cu-featured-cover"><small>CREATIVE UIN / BOOKS</small><strong>' + escapeHTML(row.title) + '</strong><span>' + escapeHTML(row.published_year || "PUBLICATION") + '</span></div>';
      return '<article class="cu-featured-card cu-reveal"><div class="cu-featured-art">' + art + '</div><div class="cu-featured-info"><small>' +
        escapeHTML(row.program || "BUKU AKADEMIK") + '</small><h3>' + escapeHTML(row.title) +
        '</h3><p>' + escapeHTML(row.author_name || "Penulis") + '</p><a href="books.html">Lihat di toko buku ↗</a></div></article>';
    }).join("");
    note.textContent = "Menampilkan " + rows.length + " karya terbit yang dipilih dari katalog buku.";
    window.refreshCreativeReveal?.();
  }

  async function loadHighlights() {
    const config = window.CREATIVE_UIN_SUPABASE || {};
    if (!window.supabase?.createClient || !config.url || !config.publishableKey) {
      renderBooks([]);
      note.textContent = "Katalog publik belum terhubung. Silakan muat ulang halaman.";
      return;
    }
    try {
      const client = window.supabase.createClient(config.url, config.publishableKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      const { data, error } = await client.from("books").select("id,title,author_name,program,published_year,cover_url,featured,status")
        .eq("status", "published").order("featured", { ascending: false }).order("published_year", { ascending: false }).limit(4);
      if (error) throw error;
      renderBooks(data || []);
    } catch (error) {
      console.error("CREATIVE UIN home catalogue:", error);
      renderBooks([]);
      note.textContent = "Katalog sedang tidak dapat dimuat. Coba kembali beberapa saat lagi.";
    }
  }
  loadHighlights();
})();