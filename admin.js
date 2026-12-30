const CONFIG = window.CREATIVE_UIN_SUPABASE || {};
const hasConfig = Boolean(CONFIG.url && CONFIG.publishableKey);
const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const configNotice = document.getElementById("configNotice");
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");
const workspaceMessage = document.getElementById("workspaceMessage");
const resourceView = document.getElementById("resourceView");
const submissionView = document.getElementById("submissionView");
const recordList = document.getElementById("recordList");
const recordForm = document.getElementById("recordForm");
const dynamicFields = document.getElementById("dynamicFields");
const uploadField = document.getElementById("uploadField");
const imageFile = document.getElementById("imageFile");
const deleteRecordButton = document.getElementById("deleteRecordButton");

const RESOURCE_CONFIG = {
  books: {
    table: "books",
    label: "Buku dosen",
    roles: ["super_admin", "book_editor"],
    imageColumn: "cover_url",
    fields: [
      { name: "title", label: "Judul buku", required: true, full: true },
      { name: "slug", label: "Slug / URL", hint: "Boleh dikosongkan; akan dibuat otomatis dari judul." },
      { name: "author_name", label: "Nama penulis", required: true },
      { name: "program", label: "Program studi / bidang" },
      { name: "related_courses", label: "Mata kuliah terkait", hint: "Pisahkan dengan koma. Contoh: Teori Sosiologi Modern, Sosiologi Perkotaan", full: true },
      { name: "keywords", label: "Kata kunci", hint: "Pisahkan dengan koma. Contoh: masyarakat, perubahan sosial, kebudayaan", full: true },
      { name: "author_bio", label: "Profil singkat penulis", type: "textarea", full: true },
      { name: "synopsis", label: "Sinopsis / ringkasan", type: "textarea", full: true },
      { name: "abstract", label: "Abstrak", type: "textarea", full: true },
      { name: "table_of_contents", label: "Daftar isi", type: "textarea", full: true },
      { name: "publisher", label: "Penerbit" },
      { name: "isbn", label: "ISBN" },
      { name: "published_year", label: "Tahun terbit", type: "number", min: 1000, max: 2200 },
      { name: "page_count", label: "Jumlah halaman", type: "number", min: 1 },
      { name: "cover_url", label: "URL sampul", type: "url", full: true },
      { name: "preview_url", label: "URL cuplikan (jika diizinkan)", type: "url", full: true },
      { name: "stock_status", label: "Status stok", type: "select", options: [["unknown","Belum diketahui"],["ready_stock","Ready stock"],["pre_order","Pre-order"],["out_of_stock","Habis"]] },
      { name: "marketplace_url", label: "Link marketplace", type: "url" },
      { name: "whatsapp_number", label: "Nomor WhatsApp pengelola", type: "tel" },
      { name: "featured", label: "Tampilkan sebagai unggulan", type: "checkbox" },
      { name: "status", label: "Status publikasi", type: "select", options: [["draft","Draft"],["published","Terbitkan"],["archived","Arsip"]] }
    ]
  },
  journals: {
    table: "journals",
    label: "Jurnal",
    roles: ["super_admin", "journal_editor"],
    fields: [
      { name: "name", label: "Nama jurnal", required: true, full: true },
      { name: "slug", label: "Slug / URL", hint: "Boleh dikosongkan; akan dibuat otomatis." },
      { name: "program", label: "Program studi / pengelola" },
      { name: "issn", label: "ISSN" },
      { name: "e_issn", label: "E-ISSN" },
      { name: "description", label: "Deskripsi jurnal", type: "textarea", full: true },
      { name: "focus_scope", label: "Fokus dan ruang lingkup", type: "textarea", full: true },
      { name: "ojs_url", label: "URL OJS / penerbit", type: "url", full: true },
      { name: "accreditation", label: "Status akreditasi (perlu verifikasi)" },
      { name: "accreditation_checked_at", label: "Tanggal terakhir diverifikasi", type: "date" },
      { name: "status", label: "Status publikasi", type: "select", options: [["draft","Draft"],["published","Terbitkan"],["archived","Arsip"]], full: true }
    ]
  },
  merchandise: {
    table: "merchandise",
    label: "Merchandise",
    roles: ["super_admin", "merch_editor"],
    imageColumn: "image_url",
    fields: [
      { name: "name", label: "Nama produk", required: true, full: true },
      { name: "slug", label: "Slug / URL", hint: "Boleh dikosongkan; akan dibuat otomatis." },
      { name: "category", label: "Kategori" },
      { name: "price", label: "Harga (Rupiah)", type: "number", min: 0, step: 1000 },
      { name: "description", label: "Deskripsi produk", type: "textarea", full: true },
      { name: "image_url", label: "URL foto produk", type: "url", full: true },
      { name: "size_options", label: "Pilihan ukuran", hint: "Pisahkan dengan koma. Contoh: S, M, L, XL", full: true },
      { name: "color_options", label: "Pilihan warna", hint: "Pisahkan dengan koma. Contoh: Hitam, Putih, Navy", full: true },
      { name: "stock_quantity", label: "Jumlah stok", type: "number", min: 0 },
      { name: "stock_status", label: "Status stok", type: "select", options: [["unknown","Belum diketahui"],["ready_stock","Ready stock"],["pre_order","Pre-order"],["out_of_stock","Habis"]] },
      { name: "marketplace_url", label: "Link marketplace", type: "url", full: true },
      { name: "whatsapp_number", label: "Nomor WhatsApp pengelola", type: "tel" },
      { name: "featured", label: "Tampilkan sebagai unggulan", type: "checkbox" },
      { name: "status", label: "Status publikasi", type: "select", options: [["draft","Draft"],["published","Terbitkan"],["archived","Arsip"]] }
    ]
  }
};

const state = {
  supabase: null,
  user: null,
  role: null,
  resource: "books",
  records: [],
  selectedId: null,
  submissions: []
};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function setMessage(message, type = "") {
  workspaceMessage.textContent = message;
  workspaceMessage.className = "workspace-message" + (type ? " " + type : "");
}

function setLoginMessage(message) {
  loginMessage.textContent = message;
}

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function canAccess(resource) {
  const config = RESOURCE_CONFIG[resource];
  return Boolean(config && config.roles.includes(state.role));
}

function showDashboard() {
  loginView.hidden = true;
  dashboardView.hidden = false;
  document.getElementById("userEmail").textContent = state.user?.email || "Pengelola";
  document.getElementById("userInitial").textContent = (state.user?.email || "A").slice(0,1).toUpperCase();
  document.getElementById("userRole").textContent = state.role.replaceAll("_", " ");

  document.querySelectorAll("[data-resource]").forEach(button => {
    const resource = button.dataset.resource;
    button.hidden = resource === "submissions"
      ? !["super_admin","content_editor","book_editor","journal_editor"].includes(state.role)
      : !canAccess(resource);
  });

  const first = Object.keys(RESOURCE_CONFIG).find(canAccess);
  const hasSubmissions = ["super_admin","content_editor","book_editor","journal_editor"].includes(state.role);
  if (!first && hasSubmissions) {
    openResource("submissions");
  } else if (first) {
    openResource(first);
  } else {
    setMessage("Peran akun ini belum memiliki menu pengelolaan.", "error");
  }
}

async function verifyAndEnter(user) {
  setLoginMessage("Login berhasil. Memeriksa hak akses pengelola…");

  let data;
  let error;
  try {
    const result = await state.supabase
      .from("staff_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();
    data = result.data;
    error = result.error;
  } catch (requestError) {
    const detail = requestError?.message || "Permintaan tidak dapat diselesaikan.";
    throw new Error(
      "Autentikasi berhasil, tetapi browser gagal memeriksa peran akun pada tabel staff_roles. " +
      "Periksa koneksi database atau kebijakan akses. Detail: " + detail
    );
  }

  if (error) {
    throw new Error(
      "Autentikasi berhasil, tetapi pemeriksaan peran pada tabel staff_roles ditolak. " +
      "Periksa grant SELECT dan kebijakan RLS untuk akun authenticated. Detail: " +
      (error.message || "Kesalahan database tidak diketahui.")
    );
  }

  if (!data || !data.role) {
    try {
      await state.supabase.auth.signOut();
    } catch (signOutError) {
      console.warn("CREATIVE UIN sign-out after missing role:", signOutError);
    }
    throw new Error(
      "Email dan kata sandi benar, tetapi akun ini belum memiliki peran pengelola pada public.staff_roles. " +
      "Tambahkan peran super_admin melalui Supabase SQL Editor."
    );
  }

  state.user = user;
  state.role = data.role;
  showDashboard();
}

function renderFields(record = {}) {
  const config = RESOURCE_CONFIG[state.resource];
  dynamicFields.innerHTML = config.fields.map(field => {
    const value = record[field.name];
    const id = "field-" + field.name;
    const required = field.required ? " required" : "";
    const full = field.full ? " full-width" : "";
    const hint = field.hint ? '<small class="field-hint">' + escapeHTML(field.hint) + '</small>' : "";
    let control = "";

    if (field.type === "textarea") {
      control = '<textarea class="field-control" id="' + id + '" name="' + field.name + '"' + required + '>' + escapeHTML(value || "") + '</textarea>';
    } else if (field.type === "select") {
      const options = field.options.map(([optionValue, label]) =>
        '<option value="' + escapeHTML(optionValue) + '"' +
        (String(value ?? "") === optionValue ? " selected" : "") + ">" +
        escapeHTML(label) + "</option>"
      ).join("");
      control = '<select class="field-control" id="' + id + '" name="' + field.name + '"' + required + '>' + options + '</select>';
    } else if (field.type === "checkbox") {
      control = '<div class="checkbox-wrap"><input id="' + id + '" name="' + field.name +
        '" type="checkbox"' + (value ? " checked" : "") + '><label for="' + id + '">Aktif</label></div>';
    } else {
      const type = field.type || "text";
      const min = field.min != null ? ' min="' + field.min + '"' : "";
      const max = field.max != null ? ' max="' + field.max + '"' : "";
      const step = field.step != null ? ' step="' + field.step + '"' : "";
      control = '<input class="field-control" id="' + id + '" name="' + field.name +
        '" type="' + type + '" value="' + escapeHTML(value ?? "") + '"' +
        min + max + step + required + '>';
    }

    return '<div class="form-field' + full + '"><label for="' + id + '">' +
      escapeHTML(field.label) + (field.required ? " *" : "") + "</label>" + control + hint + "</div>";
  }).join("");

  uploadField.hidden = !config.imageColumn;
  imageFile.value = "";
}

function resetEditor() {
  state.selectedId = null;
  recordForm.reset();
  renderFields();
  document.getElementById("editorTitle").textContent = "Tambah " + RESOURCE_CONFIG[state.resource].label.toLowerCase();
  document.getElementById("editorHint").textContent = "Status awal: draft";
  deleteRecordButton.hidden = true;
  imageFile.value = "";
}

function loadRecordIntoEditor(id) {
  const record = state.records.find(item => item.id === id);
  if (!record) return;
  state.selectedId = id;
  renderFields(record);
  Object.entries(record).forEach(([key, value]) => {
    const input = recordForm.elements.namedItem(key);
    if (!input) return;
    if (input.type === "checkbox") input.checked = Boolean(value);
    else if (Array.isArray(value)) input.value = value.join(", ");
    else input.value = value ?? "";
  });
  document.getElementById("editorTitle").textContent = "Ubah " + RESOURCE_CONFIG[state.resource].label.toLowerCase();
  document.getElementById("editorHint").textContent = "ID: " + id;
  deleteRecordButton.hidden = false;
  renderRecordList();
}

function statusLabel(status) {
  return ({ published: "Terbit", draft: "Draft", archived: "Arsip" })[status] || status || "Belum diatur";
}

function renderRecordList() {
  document.getElementById("recordCount").textContent = state.records.length + " koleksi";
  if (!state.records.length) {
    recordList.innerHTML = '<div class="no-records">Belum ada data. Tambahkan koleksi pertama melalui formulir di samping.</div>';
    return;
  }
  const config = RESOURCE_CONFIG[state.resource];
  const titleField = state.resource === "journals" ? "name" : state.resource === "merchandise" ? "name" : "title";
  recordList.innerHTML = state.records.map(record => {
    const title = record[titleField] || "Tanpa judul";
    const description = record.author_name || record.program || record.category || record.issn || "";
    return '<button type="button" class="record-row' + (state.selectedId === record.id ? " active" : "") +
      '" data-record-id="' + escapeHTML(record.id) + '">' +
      '<strong>' + escapeHTML(title) + '</strong><span>' + escapeHTML(description) + '</span>' +
      '<span class="status-chip ' + (record.status === "published" ? "published" : "") + '">' +
      escapeHTML(statusLabel(record.status)) + '</span></button>';
  }).join("");
}

async function loadRecords() {
  const config = RESOURCE_CONFIG[state.resource];
  setMessage("Memuat " + config.label.toLowerCase() + "…");
  const { data, error } = await state.supabase
    .from(config.table)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  state.records = data || [];
  state.selectedId = null;
  renderRecordList();
  resetEditor();
  setMessage("Data berhasil dimuat.", "success");
}

async function openResource(resource) {
  if (resource === "submissions") {
    if (!["super_admin","content_editor","book_editor","journal_editor"].includes(state.role)) return;
    state.resource = resource;
    resourceView.hidden = true;
    submissionView.hidden = false;
    document.querySelectorAll("[data-resource]").forEach(button => button.classList.toggle("active", button.dataset.resource === resource));
    document.getElementById("workspaceTitle").textContent = "Pengajuan karya";
    document.getElementById("resourceBreadcrumb").textContent = "PENGAJUAN";
    try {
      await loadSubmissions();
    } catch (error) {
      setMessage(error.message || "Pengajuan tidak dapat dimuat.", "error");
    }
    return;
  }

  if (!canAccess(resource)) return;
  state.resource = resource;
  resourceView.hidden = false;
  submissionView.hidden = true;
  document.querySelectorAll("[data-resource]").forEach(button => button.classList.toggle("active", button.dataset.resource === resource));
  document.getElementById("workspaceTitle").textContent = RESOURCE_CONFIG[resource].label;
  document.getElementById("resourceBreadcrumb").textContent = RESOURCE_CONFIG[resource].label.toUpperCase();

  try {
    await loadRecords();
  } catch (error) {
    setMessage(error.message || "Data tidak dapat dimuat.", "error");
  }
}

function collectPayload() {
  const config = RESOURCE_CONFIG[state.resource];
  const payload = {};

  for (const field of config.fields) {
    const input = recordForm.elements.namedItem(field.name);
    if (!input) continue;

    let value;
    if (field.type === "checkbox") value = Boolean(input.checked);
    else value = input.value.trim();

    if (["price", "stock_quantity", "published_year", "page_count"].includes(field.name)) {
      value = value === "" ? null : Number(value);
      if (value !== null && !Number.isFinite(value)) throw new Error(field.label + " harus berupa angka yang valid.");
    }
    if (["size_options", "color_options", "related_courses", "keywords"].includes(field.name)) {
      value = value ? value.split(",").map(part => part.trim()).filter(Boolean) : [];
    }
    payload[field.name] = value === "" ? null : value;
  }

  const titleField = state.resource === "journals" || state.resource === "merchandise" ? "name" : "title";
  if (!payload.slug) payload.slug = slugify(payload[titleField]);
  if (!payload.slug) throw new Error("Slug belum dapat dibuat. Isi judul atau nama koleksi.");

  return payload;
}

async function uploadImageIfSelected(payload) {
  const config = RESOURCE_CONFIG[state.resource];
  if (!config.imageColumn || !imageFile.files?.length) return payload;

  const file = imageFile.files[0];
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) throw new Error("Format gambar harus JPG, PNG, atau WebP.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Ukuran gambar melebihi batas 5 MB.");

  const cleanName = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-").slice(-90);
  const unique = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now());
  const path = state.resource + "/" + unique + "-" + cleanName;
  const { error } = await state.supabase.storage.from("catalog-media").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type
  });
  if (error) throw error;

  const { data } = state.supabase.storage.from("catalog-media").getPublicUrl(path);
  payload[config.imageColumn] = data.publicUrl;
  return payload;
}

async function saveRecord(event) {
  event.preventDefault();
  const saveButton = document.getElementById("saveButton");
  saveButton.disabled = true;

  try {
    let payload = collectPayload();
    payload = await uploadImageIfSelected(payload);
    const config = RESOURCE_CONFIG[state.resource];
    let result;

    if (state.selectedId) {
      result = await state.supabase.from(config.table).update(payload).eq("id", state.selectedId).select().single();
    } else {
      result = await state.supabase.from(config.table).insert(payload).select().single();
    }
    if (result.error) throw result.error;

    setMessage("Koleksi berhasil disimpan.", "success");
    await loadRecords();
  } catch (error) {
    setMessage(error.message || "Koleksi gagal disimpan.", "error");
  } finally {
    saveButton.disabled = false;
  }
}

async function deleteRecord() {
  if (!state.selectedId) return;
  const config = RESOURCE_CONFIG[state.resource];
  if (!window.confirm("Hapus koleksi ini secara permanen?")) return;

  deleteRecordButton.disabled = true;
  try {
    const { error } = await state.supabase.from(config.table).delete().eq("id", state.selectedId);
    if (error) throw error;
    setMessage("Koleksi berhasil dihapus.", "success");
    await loadRecords();
  } catch (error) {
    setMessage(error.message || "Koleksi gagal dihapus.", "error");
  } finally {
    deleteRecordButton.disabled = false;
  }
}

function renderSubmissions() {
  document.getElementById("submissionCount").textContent = state.submissions.length + " pengajuan";
  const canReview = ["super_admin","content_editor"].includes(state.role);

  if (!state.submissions.length) {
    document.getElementById("submissionList").innerHTML = '<div class="no-records">Belum ada pengajuan karya.</div>';
    return;
  }

  document.getElementById("submissionList").innerHTML = state.submissions.map(item => {
    const created = item.created_at ? new Date(item.created_at).toLocaleString("id-ID") : "Tanggal tidak tersedia";
    const metadata = item.metadata && Object.keys(item.metadata).length
      ? '<p>' + escapeHTML(JSON.stringify(item.metadata, null, 2)) + '</p>' : "";
    const controls = canReview
      ? '<div class="submission-controls"><select data-submission-status="' + escapeHTML(item.id) + '">' +
        ["submitted","in_review","needs_revision","approved","rejected"].map(status =>
          '<option value="' + status + '"' + (item.status === status ? " selected" : "") + '>' + status.replaceAll("_"," ") + '</option>'
        ).join("") + '</select><textarea data-submission-notes="' + escapeHTML(item.id) +
        '" placeholder="Catatan peninjauan">' + escapeHTML(item.reviewer_notes || "") + '</textarea>' +
        '<button class="primary-button compact" type="button" data-save-submission="' + escapeHTML(item.id) + '">Simpan peninjauan</button></div>'
      : '<p class="submission-meta">Mode lihat saja. Hanya super admin atau editor konten yang dapat mengubah status pengajuan.</p>';

    return '<article class="submission-card"><span class="section-kicker">' +
      escapeHTML(item.submission_type) + " / " + escapeHTML(item.status) +
      '</span><h3>' + escapeHTML(item.title) + '</h3><div class="submission-meta">' +
      escapeHTML(item.submitter_name) + " · " + escapeHTML(item.submitter_email) + " · " + escapeHTML(created) +
      '</div><p>' + escapeHTML(item.description || "Tidak ada deskripsi.") + '</p>' +
      metadata + controls + '</article>';
  }).join("");
}

async function loadSubmissions() {
  setMessage("Memuat pengajuan karya…");
  const { data, error } = await state.supabase
    .from("publication_submissions")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  state.submissions = data || [];
  renderSubmissions();
  setMessage("Pengajuan berhasil dimuat.", "success");
}

async function saveSubmission(id) {
  if (!["super_admin","content_editor"].includes(state.role)) return;
  const status = document.querySelector('[data-submission-status="' + CSS.escape(id) + '"]')?.value;
  const notes = document.querySelector('[data-submission-notes="' + CSS.escape(id) + '"]')?.value || "";
  if (!status) return;

  const { error } = await state.supabase.from("publication_submissions")
    .update({ status, reviewer_notes: notes })
    .eq("id", id);
  if (error) throw error;
  setMessage("Peninjauan pengajuan berhasil diperbarui.", "success");
  await loadSubmissions();
}

async function logout() {
  await state.supabase.auth.signOut();
  state.user = null;
  state.role = null;
  dashboardView.hidden = true;
  loginView.hidden = false;
  loginForm.reset();
  setLoginMessage("Anda telah keluar dari portal pengelola.");
}

document.querySelectorAll("[data-resource]").forEach(button => {
  button.addEventListener("click", () => openResource(button.dataset.resource));
});
recordList.addEventListener("click", event => {
  const button = event.target.closest("[data-record-id]");
  if (button) loadRecordIntoEditor(button.dataset.recordId);
});
document.getElementById("newRecordButton").addEventListener("click", resetEditor);
document.getElementById("cancelEditButton").addEventListener("click", resetEditor);
recordForm.addEventListener("submit", saveRecord);
deleteRecordButton.addEventListener("click", deleteRecord);
document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("submissionList").addEventListener("click", async event => {
  const button = event.target.closest("[data-save-submission]");
  if (!button) return;
  button.disabled = true;
  try {
    await saveSubmission(button.dataset.saveSubmission);
  } catch (error) {
    setMessage(error.message || "Peninjauan gagal disimpan.", "error");
  } finally {
    button.disabled = false;
  }
});

loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!state.supabase) return;
  loginButton.disabled = true;
  setLoginMessage("Mengautentikasi akun…");

  let stage = "AUTH";
  try {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const { data, error } = await state.supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (!data?.user) throw new Error("Supabase tidak mengembalikan identitas pengguna setelah login.");

    stage = "ROLE_CHECK";
    await verifyAndEnter(data.user);
    setLoginMessage("");
  } catch (error) {
    const message = String(error?.message || "");
    const isNetworkFailure = error?.name === "AuthRetryableFetchError" ||
      (error?.status === 0 && /fetch|network/i.test(message)) ||
      (error instanceof TypeError && /fetch|network/i.test(message));

    if (stage === "ROLE_CHECK") {
      setLoginMessage(message || "Login berhasil, tetapi pemeriksaan hak akses akun gagal.");
    } else if (isNetworkFailure) {
      setLoginMessage(
        "Browser tidak dapat menyelesaikan permintaan login ke Supabase Auth. " +
        "Periksa koneksi, pemblokir browser, dan hasil diagnostik Auth / GoTrue."
      );
    } else {
      setLoginMessage(message || "Login gagal. Periksa email, kata sandi, dan status konfirmasi email.");
    }
  } finally {
    loginButton.disabled = false;
  }
});

async function initializeAdmin() {
  if (!hasConfig) {
    configNotice.hidden = false;
    loginButton.disabled = true;
    setLoginMessage("Konfigurasi Supabase belum tersedia.");
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    configNotice.hidden = false;
    setLoginMessage("SDK Supabase tidak berhasil dimuat. Periksa koneksi internet lalu muat ulang halaman.");
    loginButton.disabled = true;
    return;
  }

  state.supabase = window.supabase.createClient(CONFIG.url, CONFIG.publishableKey);
  try {
    const { data, error } = await state.supabase.auth.getSession();
    if (error) throw error;
    if (data.session?.user) await verifyAndEnter(data.session.user);
  } catch (error) {
    setLoginMessage(error.message || "Sesi sebelumnya tidak dapat diverifikasi.");
  }
}

initializeAdmin();
