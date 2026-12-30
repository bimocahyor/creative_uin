const CONFIG = window.CREATIVE_UIN_SUPABASE || {};
const list = document.getElementById("diagnosticList");
const overallTitle = document.getElementById("overallTitle");
const overallDescription = document.getElementById("overallDescription");
const checkedAt = document.getElementById("checkedAt");
const runButton = document.getElementById("runAgain");
const copyButton = document.getElementById("copyResults");
const configError = document.getElementById("configError");

const TABLES = [
  ["books", "Buku dosen"],
  ["journals", "Jurnal"],
  ["journal_articles", "Artikel jurnal"],
  ["merchandise", "Merchandise"],
  ["announcements", "Berita dan agenda"]
];

let latestResults = [];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderRows(rows) {
  list.innerHTML = rows.map(row =>
    '<div class="diagnostic-row">' +
      '<span class="diag-state ' + row.status + '"></span>' +
      '<div><strong>' + escapeHTML(row.name) + '</strong><small>' + escapeHTML(row.detail) + '</small></div>' +
      '<span class="diag-result ' + row.status + '">' + escapeHTML(row.label) + '</span>' +
    '</div>'
  ).join("");
}

async function runChecks() {
  runButton.disabled = true;
  configError.hidden = true;
  latestResults = [];

  const pending = [
    {name:"Supabase SDK",detail:"Memeriksa library Supabase JS.",status:"pending",label:"MEMERIKSA"},
    {name:"Konfigurasi proyek",detail:"Memeriksa URL dan publishable key.",status:"pending",label:"MEMERIKSA"}
  ];
  renderRows(pending);
  overallTitle.textContent = "Pemeriksaan berlangsung…";
  overallDescription.textContent = "Menghubungkan halaman ini ke Supabase.";

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    const rows = [
      {name:"Supabase SDK",detail:"SDK tidak berhasil dimuat. Periksa koneksi internet atau pemblokir script.",status:"error",label:"GAGAL"},
      {name:"Konfigurasi proyek",detail:"Belum diperiksa karena SDK tidak tersedia.",status:"pending",label:"MENUNGGU"}
    ];
    renderRows(rows);
    latestResults = rows;
    overallTitle.textContent = "SDK tidak tersedia";
    overallDescription.textContent = "Supabase JavaScript tidak berhasil dimuat.";
    runButton.disabled = false;
    checkedAt.textContent = "Diperiksa: " + new Date().toLocaleString("id-ID");
    return;
  }

  if (!CONFIG.url || !CONFIG.publishableKey) {
    configError.hidden = false;
    const rows = [
      {name:"Supabase SDK",detail:"Library berhasil dimuat.",status:"success",label:"OK"},
      {name:"Konfigurasi proyek",detail:"URL atau publishable key belum diisi.",status:"error",label:"BELUM DIATUR"}
    ];
    renderRows(rows);
    latestResults = rows;
    overallTitle.textContent = "Konfigurasi belum lengkap";
    overallDescription.textContent = "Isi supabase-config.js sebelum menguji tabel.";
    runButton.disabled = false;
    checkedAt.textContent = "Diperiksa: " + new Date().toLocaleString("id-ID");
    return;
  }

  const rows = [
    {name:"Supabase SDK",detail:"Library berhasil dimuat.",status:"success",label:"OK"},
    {name:"Konfigurasi proyek",detail:"URL dan publishable key ditemukan.",status:"success",label:"OK"}
  ];
  renderRows(rows);

  const client = window.supabase.createClient(CONFIG.url, CONFIG.publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const outcomes = await Promise.all(TABLES.map(async ([table, label]) => {
    try {
      const { data, error } = await client.from(table).select("id").limit(1);
      if (error) return {
        name: label + " (" + table + ")",
        detail: error.message || "Database menolak permintaan baca.",
        status: "error",
        label: error.code ? "ERROR " + error.code : "GAGAL"
      };
      return {
        name: label + " (" + table + ")",
        detail: (data || []).length
          ? "Permintaan berhasil; minimal satu baris dapat dibaca."
          : "Permintaan berhasil; belum ada baris yang dapat dibaca atau belum ada koleksi terbit.",
        status: "success",
        label: "TERHUBUNG"
      };
    } catch (error) {
      return {
        name: label + " (" + table + ")",
        detail: error.message || "Permintaan tidak dapat diselesaikan.",
        status: "error",
        label: "GAGAL"
      };
    }
  }));

  latestResults = rows.concat(outcomes);
  renderRows(latestResults);
  const failed = outcomes.filter(row => row.status === "error").length;
  if (failed === 0) {
    overallTitle.textContent = "Koneksi database berhasil";
    overallDescription.textContent = "Semua tabel publik dapat dibaca. Berikutnya uji login pada portal admin.";
  } else {
    overallTitle.textContent = failed + " pemeriksaan tabel gagal";
    overallDescription.textContent = "Periksa nama tabel, grant SELECT, kebijakan RLS, serta konfigurasi Supabase.";
  }
  checkedAt.textContent = "Diperiksa: " + new Date().toLocaleString("id-ID");
  runButton.disabled = false;
}

runButton.addEventListener("click", runChecks);
copyButton.addEventListener("click", async () => {
  const text = [
    "CREATIVE UIN — HASIL PEMERIKSAAN BACKEND",
    "Waktu: " + checkedAt.textContent,
    ...latestResults.map(row => row.name + " — " + row.label + ": " + row.detail)
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Hasil tersalin ✓";
    setTimeout(() => { copyButton.textContent = "Salin hasil pemeriksaan"; }, 1800);
  } catch {
    copyButton.textContent = "Salin tidak tersedia di browser ini";
  }
});

runChecks();
