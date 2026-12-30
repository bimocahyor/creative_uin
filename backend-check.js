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
  copyButton.disabled = true;
  configError.hidden = true;
  const startedAt = new Date();
  checkedAt.textContent = "Dimulai: " + startedAt.toLocaleString("id-ID");
  latestResults = [];

  const pending = [
    {name:"Supabase SDK",detail:"Memeriksa library Supabase JS.",status:"pending",label:"MEMERIKSA"},
    {name:"Konfigurasi proyek",detail:"Memeriksa URL dan publishable key.",status:"pending",label:"MEMERIKSA"}
  ];
  latestResults = pending.slice();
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
    copyButton.disabled = false;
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
    copyButton.disabled = false;
    return;
  }

  const rows = [
    {name:"Supabase SDK",detail:"Library berhasil dimuat.",status:"success",label:"OK"},
    {name:"Konfigurasi proyek",detail:"URL dan publishable key ditemukan.",status:"success",label:"OK"}
  ];
  latestResults = rows.slice();
  renderRows(rows);

  let client;
  try {
    client = window.supabase.createClient(CONFIG.url, CONFIG.publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
  } catch (error) {
    const failed = {
      name: "Inisialisasi Supabase",
      detail: error.message || "Client Supabase tidak dapat dibuat.",
      status: "error",
      label: "GAGAL"
    };
    latestResults = rows.concat([failed]);
    renderRows(latestResults);
    overallTitle.textContent = "Inisialisasi Supabase gagal";
    overallDescription.textContent = failed.detail;
    checkedAt.textContent = "Diperiksa: " + new Date().toLocaleString("id-ID");
    runButton.disabled = false;
    copyButton.disabled = false;
    return;
  }

  let authHealthOutcome;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    let response;
    try {
      response = await fetch((CONFIG.url.endsWith("/") ? CONFIG.url.slice(0, -1) : CONFIG.url) + "/auth/v1/health", {
        method: "GET",
        headers: { apikey: CONFIG.publishableKey },
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const health = await response.json().catch(() => ({}));
    if (response.ok) {
      authHealthOutcome = {
        name: "Layanan autentikasi (Auth / GoTrue)",
        detail: "Endpoint Auth merespons dengan HTTP " + response.status +
          (health.version ? " · GoTrue " + health.version : "") + ".",
        status: "success",
        label: "TERHUBUNG"
      };
    } else {
      authHealthOutcome = {
        name: "Layanan autentikasi (Auth / GoTrue)",
        detail: "Endpoint Auth merespons, tetapi menolak pemeriksaan dengan HTTP " + response.status +
          ". Periksa API key dan status layanan Auth di Supabase.",
        status: "error",
        label: "HTTP " + response.status
      };
    }
  } catch (error) {
    authHealthOutcome = {
      name: "Layanan autentikasi (Auth / GoTrue)",
      detail: error.name === "AbortError"
        ? "Permintaan ke Auth melewati batas 10 detik."
        : "Browser tidak menerima respons dari endpoint Auth. Kemungkinan gangguan jaringan, DNS, CORS, pemblokir script, atau layanan Auth.",
      status: "error",
      label: error.name === "AbortError" ? "TIMEOUT" : "GAGAL"
    };
  }

  latestResults = rows.concat([authHealthOutcome]);
  renderRows(latestResults);

  let authPostOutcome;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    let response;
    try {
      response = await fetch(
        (CONFIG.url.endsWith("/") ? CONFIG.url.slice(0, -1) : CONFIG.url) + "/auth/v1/token?grant_type=password",
        {
          method: "POST",
          headers: {
            apikey: CONFIG.publishableKey,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: "creative-uin-auth-diagnostic@invalid.example",
            password: "diagnostic-only-invalid-password"
          }),
          signal: controller.signal
        }
      );
    } finally {
      clearTimeout(timeoutId);
    }

    if (response.status >= 400 && response.status < 500) {
      authPostOutcome = {
        name: "Alur permintaan login (POST)",
        detail: "Endpoint token menerima POST dan mengembalikan HTTP " + response.status +
          ". Uji memakai akun dan kata sandi dummy yang sengaja tidak valid; kredensial admin tidak digunakan.",
        status: "success",
        label: "POST MERESPONS"
      };
    } else if (response.ok) {
      authPostOutcome = {
        name: "Alur permintaan login (POST)",
        detail: "Endpoint token merespons HTTP " + response.status +
          ". Uji memakai kredensial diagnostik dummy, bukan akun admin.",
        status: "warning",
        label: "PERIKSA LANJUT"
      };
    } else {
      authPostOutcome = {
        name: "Alur permintaan login (POST)",
        detail: "Endpoint token merespons HTTP " + response.status +
          ". Koneksi jaringan tersedia, tetapi layanan Auth perlu diperiksa.",
        status: "error",
        label: "HTTP " + response.status
      };
    }
  } catch (error) {
    authPostOutcome = {
      name: "Alur permintaan login (POST)",
      detail: error.name === "AbortError"
        ? "Permintaan POST ke endpoint token melewati batas 10 detik."
        : "Browser gagal menyelesaikan POST ke endpoint token. Periksa CORS/preflight, ekstensi pemblokir, DNS, atau kebijakan jaringan.",
      status: "error",
      label: error.name === "AbortError" ? "TIMEOUT" : "GAGAL"
    };
  }

  latestResults = rows.concat([authHealthOutcome, authPostOutcome]);
  renderRows(latestResults);

  let sdkAuthOutcome;
  try {
    const sdkResult = await client.auth.signInWithPassword({
      email: "creative-uin-auth-diagnostic@invalid.example",
      password: "diagnostic-only-invalid-password"
    });
    if (sdkResult.error) {
      const error = sdkResult.error;
      const status = Number(error.status || 0);
      sdkAuthOutcome = {
        name: "Supabase SDK login (dummy)",
        detail: "SDK menyelesaikan permintaan dan menerima respons. Jenis: " +
          (error.name || "AuthApiError") +
          (status ? " · HTTP " + status : "") +
          (error.code ? " · kode " + error.code : "") +
          ". Pesan: " + (error.message || "Tidak tersedia") +
          ". Kredensial diagnostik dummy digunakan, bukan akun admin.",
        status: status >= 500 || !status ? "error" : "success",
        label: status >= 500 || !status ? "PERLU DICEK" : "SDK MERESPONS"
      };
    } else {
      sdkAuthOutcome = {
        name: "Supabase SDK login (dummy)",
        detail: "SDK tidak mengembalikan error untuk kredensial diagnostik dummy. Periksa konfigurasi Auth.",
        status: "warning",
        label: "HASIL TIDAK TERDUGA"
      };
    }
  } catch (error) {
    sdkAuthOutcome = {
      name: "Supabase SDK login (dummy)",
      detail: "SDK gagal menyelesaikan permintaan. Jenis: " + (error.name || "Error") +
        (error.status ? " · HTTP " + error.status : "") +
        (error.code ? " · kode " + error.code : "") +
        ". Pesan: " + (error.message || "Tidak tersedia"),
      status: "error",
      label: "SDK GAGAL"
    };
  }

  latestResults = rows.concat([authHealthOutcome, authPostOutcome, sdkAuthOutcome]);
  renderRows(latestResults);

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

  latestResults = rows.concat([authHealthOutcome, authPostOutcome, sdkAuthOutcome], outcomes);
  renderRows(latestResults);
  const failed = [authHealthOutcome, authPostOutcome, sdkAuthOutcome, ...outcomes]
    .filter(row => row.status === "error").length;
  if (failed === 0) {
    overallTitle.textContent = "Koneksi layanan berhasil";
    overallDescription.textContent = sdkAuthOutcome.status === "success"
      ? "Auth, endpoint POST, SDK, dan semua tabel merespons. Jika login admin tetap gagal, periksa akun, kata sandi, email terkonfirmasi, dan peran pengelola."
      : "Pemeriksaan jaringan berhasil; periksa hasil SDK dan setiap layanan di bawah.";
  } else {
    overallTitle.textContent = failed + " pemeriksaan gagal";
    overallDescription.textContent = authHealthOutcome.status === "error"
      ? "Layanan Auth belum dapat dipastikan. Gunakan hasil pemeriksaan Auth / GoTrue untuk menentukan langkah perbaikan."
      : "Periksa nama tabel, grant SELECT, kebijakan RLS, serta konfigurasi Supabase.";
  }
  checkedAt.textContent = "Diperiksa: " + new Date().toLocaleString("id-ID");
  runButton.disabled = false;
  copyButton.disabled = false;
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
