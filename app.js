// ==========================================================================
// SASA'S STUDY HUB - LOGIKA APLIKASI
// Kurasi Beasiswa S2 Design Experience Khusus Sasayang
// ==========================================================================

// State Management
const state = {
  currentCountry: "Korea", // Filter per negara langsung (Default: Korea)
  searchQuery: "",
  coverageFilter: "all",
  sortBy: "default",
  activeTab: "programs", // 'programs' | 'bookmarks'
  bookmarks: JSON.parse(localStorage.getItem("dx_scholarship_bookmarks") || "[]"),
  compareList: [],
  campusChecklists: JSON.parse(localStorage.getItem("sasa_campus_checklists") || "{}"),
  soundEnabled: true,
  currentModalProgramId: null,
  currentModalTab: "checklist" // 'checklist' | 'timeline' | 'info'
};

// Subtle Web Audio Synthesizer for Neobrutalist Tactile Feedback
class SoundFX {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  playPop() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {}
  }
  playSnap() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {}
  }
}

const sfx = new SoundFX();

// DOM Elements
const programsGrid = document.getElementById("programsGrid");
const resultsCountBadge = document.getElementById("resultsCountBadge");
const searchInput = document.getElementById("searchInput");
const countryPillsContainer = document.getElementById("countryPillsContainer");
const coverageSelect = document.getElementById("coverageSelect");
const sortSelect = document.getElementById("sortSelect");
const bookmarkCountBadge = document.getElementById("bookmarkCountBadge");
const compareCountBadge = document.getElementById("compareCountBadge");
const compareDock = document.getElementById("compareDock");
const compareCountText = document.getElementById("compareCountText");
const openCompareBtn = document.getElementById("openCompareBtn");
const clearCompareBtn = document.getElementById("clearCompareBtn");
const programsSection = document.getElementById("programsSection");

// Modals
const detailModalOverlay = document.getElementById("detailModalOverlay");
const detailModalContainer = document.getElementById("detailModalContainer");
const compareModalOverlay = document.getElementById("compareModalOverlay");
const compareModalCloseBtn = document.getElementById("compareModalCloseBtn");
const compareModalContent = document.getElementById("compareModalContent");

// Navigation View Tabs
const navViewButtons = document.querySelectorAll("[data-nav-view]");

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderCountryPills();
  renderPrograms();
  updateBookmarkBadges();
  setupEventListeners();
});

// ==========================================================================
// COUNTRY PILLS RENDER (Filter Khusus Per Negara - Tanpa "Semua Negara")
// ==========================================================================
function renderCountryPills() {
  const countries = [
    { name: "Korea", label: "🇰🇷 Korea", filterKey: "Korea" },
    { name: "Jepang", label: "🇯🇵 Jepang", filterKey: "Jepang" },
    { name: "Hungaria", label: "🇭🇺 Hungaria", filterKey: "Hungaria" },
    { name: "Europe", label: "🇪🇺 Eropa (EU)", filterKey: "Europe" },
    { name: "Rusia", label: "🇷🇺 Rusia", filterKey: "Rusia" },
    { name: "Malaysia", label: "🇲🇾 Malaysia", filterKey: "Malaysia" }
  ];

  if (!countryPillsContainer) return;

  countryPillsContainer.innerHTML = countries.map(c => {
    const count = SCHOLARSHIP_DATA.filter(item => item.country === c.filterKey).length;
    const isActive = state.currentCountry === c.filterKey ? "active" : "";
    return `
      <button class="pill-btn ${isActive}" data-country="${c.filterKey}">
        ${c.label}
        <span class="pill-count">${count}</span>
      </button>
    `;
  }).join("");

  // Attach click listener
  countryPillsContainer.querySelectorAll(".pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      sfx.playPop();
      state.currentCountry = btn.getAttribute("data-country");
      countryPillsContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // If was viewing bookmarks, switch back to regular program list
      if (state.activeTab === "bookmarks") {
        state.activeTab = "programs";
        navViewButtons.forEach(b => {
          if (b.getAttribute("data-nav-view") === "programs") b.classList.add("active");
          else b.classList.remove("active");
        });
      }

      renderPrograms();
    });
  });
}

// ==========================================================================
// FILTER & SORT DATA
// ==========================================================================
function getFilteredData() {
  return SCHOLARSHIP_DATA.filter(item => {
    // If in bookmarks tab, show only bookmarked items
    if (state.activeTab === "bookmarks") {
      const isBookmarked = state.bookmarks.includes(item.id);
      const q = state.searchQuery.toLowerCase().trim();
      const matchesSearch = !q || (
        item.university.toLowerCase().includes(q) ||
        item.programName.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q)
      );
      return isBookmarked && matchesSearch;
    }

    // Strict filter per negara
    const matchesCountry = item.country === state.currentCountry;

    // Search Query (matches uni, program, city, scholarship, keywords)
    const q = state.searchQuery.toLowerCase().trim();
    const matchesSearch = !q || (
      item.university.toLowerCase().includes(q) ||
      item.programName.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.scholarshipName.toLowerCase().includes(q) ||
      item.curriculumHighlights.some(curr => curr.toLowerCase().includes(q))
    );

    // Coverage Filter
    let matchesCoverage = true;
    if (state.coverageFilter === "full") {
      matchesCoverage = item.coverageLevel.toLowerCase().includes("full");
    } else if (state.coverageFilter === "partial") {
      matchesCoverage = item.coverageLevel.toLowerCase().includes("partial");
    }

    return matchesCountry && matchesSearch && matchesCoverage;
  }).sort((a, b) => {
    if (state.sortBy === "deadline") {
      const dateA = new Date(a.nearestDeadline ? a.nearestDeadline.date : "2099-12-31").getTime();
      const dateB = new Date(b.nearestDeadline ? b.nearestDeadline.date : "2099-12-31").getTime();
      return dateA - dateB;
    } else if (state.sortBy === "university") {
      return a.university.localeCompare(b.university);
    } else if (state.sortBy === "country") {
      return a.country.localeCompare(b.country);
    }
    return 0; // Default ordering
  });
}

// ==========================================================================
// NEAREST DEADLINE HELPER (Dihitung akurat per tanggal hari ini: 24 Oktober 2026)
// ==========================================================================
function getNearestDeadlineInfo(item) {
  if (!item.nearestDeadline || !item.nearestDeadline.date) {
    return {
      date: "2027-01-15",
      displayDate: "Januari 2027",
      scheme: "Jadwal Reguler",
      description: "Lihat detail jadwal resmi kampus",
      daysLeft: 90,
      urgencyLevel: "safe",
      countdownText: "Tersedia",
      urgencyIcon: "🌱"
    };
  }

  const deadlineDateStr = item.nearestDeadline.date;
  const targetDate = new Date(deadlineDateStr + "T23:59:59");
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const targetMidnight = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  
  const diffMs = targetMidnight - todayMidnight;
  const daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));

  let urgencyLevel = "safe";
  let countdownText = "";
  let urgencyIcon = "🌱";

  if (daysLeft < 0) {
    urgencyLevel = "passed";
    countdownText = "Telah Berakhir";
    urgencyIcon = "⌛";
  } else if (daysLeft === 0) {
    urgencyLevel = "critical";
    countdownText = "HARI TERAKHIR INI!";
    urgencyIcon = "🚨";
  } else if (daysLeft === 1) {
    urgencyLevel = "critical";
    countdownText = "1 HARI LAGI (BESOK)!";
    urgencyIcon = "🚨";
  } else if (daysLeft <= 14) {
    urgencyLevel = "critical";
    countdownText = `HANYA ${daysLeft} HARI LAGI!`;
    urgencyIcon = "🔥";
  } else if (daysLeft <= 45) {
    urgencyLevel = "warning";
    countdownText = `${daysLeft} hari lagi`;
    urgencyIcon = "⚠️";
  } else {
    urgencyLevel = "safe";
    countdownText = `${daysLeft} hari lagi`;
    urgencyIcon = "🗓️";
  }

  return {
    ...item.nearestDeadline,
    daysLeft,
    urgencyLevel,
    countdownText,
    urgencyIcon
  };
}

// Helper to format language requirements for cards so they fit neatly without overflow
function formatLanguageForCard(raw) {
  if (!raw) return "IELTS 6.0+";
  if (raw.includes("TOPIK level 3+")) return "TOPIK 3+ / IELTS 6.0+";
  if (raw.includes("TOEFL iBT 85+") && raw.includes("IELTS 6.5+")) return "IELTS 6.5+ / TOEFL 85+";
  if (raw.includes("IELTS minimal 7.0")) return "IELTS 7.0 / TOEFL 100";
  if (raw.includes("B2 (IELTS 6.0 - 6.5")) return "IELTS 6.0 - 6.5 (B2)";
  if (raw.includes("Duolingo")) return "IELTS 6.5+ / Duolingo";
  if (raw.includes("writing min. 5.5")) return "IELTS 6.5 (W 5.5)";
  if (raw.includes("subscore di bawah 5.5")) return "IELTS 6.5 (min 5.5)";
  if (raw.includes("B2/C1")) return "IELTS 6.0+ (B2/C1)";
  if (raw.includes("setara IELTS 6.0")) return "IELTS 6.0 / B2";
  if (raw.includes("Skoltech gratis")) return "IELTS 6.0+ / Tes Kampus";
  if (raw.includes("MUET Band 4")) return "IELTS 6.0 / MUET 4";
  
  let clean = raw.split("(")[0].trim();
  clean = clean.replace(/min\.\s*/gi, "").replace(/minimal\s*/gi, "");
  const parts = clean.split("/").map(s => s.trim()).slice(0, 2);
  return parts.join(" / ");
}

// Helper to format GPA requirements for cards so they fit neatly without overflow
function formatGPAForCard(raw) {
  if (!raw) return "Min. 3.0 / 4.0";
  if (raw.includes("Min. 80% dari skala 100")) return "Min. 2.64 / 4.0 (80%)";
  if (raw.includes("IPK MEXT min. 2.30")) return "Min. 3.2 / 4.0 (MEXT)";
  if (raw.includes("kumulatif minimal 80%")) return "Min. 3.2 - 3.4 / 4.0";
  if (raw.includes("3.3/4.0 (Sangat kompetitif)")) return "Min. 3.3 / 4.0";
  if (raw.includes("3.4/4.0")) return "Min. 3.4 / 4.0";
  if (raw.includes("rata-rata pelamar sukses")) return "Min. 3.0 / 4.0";
  if (raw.includes("Lebih mengutamakan portfolio")) return "Min. 3.0 / 4.0";
  if (raw.includes("2nd Class Upper")) return "Min. 3.0 / 4.0";
  if (raw.includes("dari jenjang S1")) return "Min. 3.0 / 4.0";

  let clean = raw.split("(")[0].trim();
  clean = clean.replace(/^IPK\s*(S1\s*)?/i, "").trim();
  clean = clean.replace(/^min\.\s*/i, "").trim();
  clean = clean.replace(/\/4\.0/g, " / 4.0");
  return "Min. " + clean;
}

// ==========================================================================
// RENDER SCHOLARSHIP CARDS
// ==========================================================================
function renderPrograms() {
  const filtered = getFilteredData();
  const countryDisplayName = {
    "Korea": "Korea Selatan",
    "Jepang": "Jepang",
    "Hungaria": "Hungaria",
    "Europe": "Eropa (EU)",
    "Rusia": "Rusia",
    "Malaysia": "Malaysia"
  }[state.currentCountry] || state.currentCountry;

  const sectionHeadingTitle = document.getElementById("sectionHeadingTitle");
  if (sectionHeadingTitle) {
    sectionHeadingTitle.textContent = state.activeTab === "bookmarks"
      ? "★ Program Tersimpan di Bookmark Sasayang"
      : `🏛️ Program Pilihan di ${countryDisplayName}`;
  }

  resultsCountBadge.textContent = `${filtered.length} Kampus`;

  if (filtered.length === 0) {
    if (state.activeTab === "bookmarks") {
      programsGrid.innerHTML = `
        <div class="empty-state">
          <span style="font-size: 3rem;">★</span>
          <h3>Belum Ada Program yang Disimpan</h3>
          <p style="color: #666; max-width: 440px; margin: 0 auto 18px;">
            Sasayang belum menandai kampus favorit. Klik tombol bintang (☆) pada kartu kampus untuk menyimpannya di sini.
          </p>
          <button class="nav-btn" onclick="showAllPrograms()">Lihat Semua Kampus</button>
        </div>
      `;
    } else {
      programsGrid.innerHTML = `
        <div class="empty-state">
          <span style="font-size: 3rem;">🔍</span>
          <h3>Tidak Ada Program yang Cocok di ${countryDisplayName}</h3>
          <p style="color: #666; max-width: 440px; margin: 0 auto 18px;">
            Tidak ada program yang memenuhi kriteria pencarian di ${countryDisplayName}. Coba ubah kata kunci atau pilih negara lain di atas.
          </p>
          <button class="nav-btn" onclick="resetFilters()">Reset Filter</button>
        </div>
      `;
    }
    return;
  }

  programsGrid.innerHTML = filtered.map(item => {
    const isBookmarked = state.bookmarks.includes(item.id);
    const isInCompare = state.compareList.includes(item.id);
    const isFullRide = item.coverageLevel.includes("Full");
    const stats = getCampusChecklistStats(item.id);
    const dl = getNearestDeadlineInfo(item);

    return `
      <article class="scholarship-card" data-id="${item.id}">
        <div class="card-top-strip">
          <div class="country-meta">
            <span class="country-flag-icon">${item.countryFlag}</span>
            <span>${item.country.toUpperCase()} • ${item.city}</span>
          </div>
          <span class="coverage-pill ${isFullRide ? 'full-ride' : 'partial'}">
            ${item.coverageLevel}
          </span>
        </div>

        <div class="card-body">
          <div class="university-name">
            🏛️ ${item.university}
          </div>
          <h3 class="program-title">${item.programName}</h3>
          
          <div class="scholarship-name-badge">
            🏆 ${item.scholarshipName}
          </div>

          <!-- DEADLINE TERDEKAT PER HARI INI -->
          <div class="card-nearest-deadline ${dl.urgencyLevel}" title="${dl.description}">
            <div class="deadline-badge-header">
              <span class="deadline-badge-countdown">${dl.urgencyIcon} ${dl.countdownText}</span>
              <span class="deadline-badge-date">📅 ${dl.displayDate}</span>
            </div>
            <div class="deadline-badge-scheme">
              <span class="deadline-badge-label">Jalur Terdekat:</span> <strong>${dl.scheme}</strong>
            </div>
          </div>

          <div class="specs-grid">
            <div class="spec-item" title="${item.requirements.language}">
              <span class="spec-label">IELTS / English</span>
              <span class="spec-val">🗣️ ${formatLanguageForCard(item.requirements.language)}</span>
            </div>
            <div class="spec-item" title="${item.requirements.gpa}">
              <span class="spec-label">Batas IPK / GPA</span>
              <span class="spec-val">📊 ${formatGPAForCard(item.requirements.gpa)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Portofolio UX</span>
              <span class="spec-val">${item.requirements.portfolioRequirement.isMandatory ? '⭐ Wajib / Krusial' : '💡 Nilai Plus'}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Progres Berkas</span>
              <span class="spec-val" style="color: ${stats.pct === 100 ? '#00875A' : (stats.pct > 0 ? '#B45309' : '#000')};">
                ✅ ${stats.checked}/${stats.total} (${stats.pct}%)
              </span>
            </div>
          </div>

          <div class="curriculum-pills">
            ${item.curriculumHighlights.slice(0, 3).map(c => `<span class="curr-tag"># ${c}</span>`).join("")}
          </div>

          <div class="card-direct-links">
            <a href="${item.officialUrl}" target="_blank" rel="noopener noreferrer" class="chip-link" title="Buka website resmi departemen">
              🌐 Web Jurusan ↗
            </a>
            <a href="${item.portalUrl}" target="_blank" rel="noopener noreferrer" class="chip-link" style="background: var(--c-cyan);" title="Buka portal resmi beasiswa">
              🚀 Portal Beasiswa ↗
            </a>
          </div>

          <div class="card-footer">
            <button class="btn-detail" onclick="openDetailModal('${item.id}', 'checklist')">
              📋 Detail, Checklist & Jadwal ➔
            </button>
            <button class="btn-icon-action ${isBookmarked ? 'bookmarked' : ''}" 
                    title="Simpan Beasiswa" 
                    onclick="toggleBookmark('${item.id}')">
              ${isBookmarked ? '★' : '☆'}
            </button>
            <button class="btn-icon-action ${isInCompare ? 'in-compare' : ''}" 
                    title="Bandingkan Program" 
                    onclick="toggleCompare('${item.id}')">
              ⚖️
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Reset filter
window.resetFilters = function() {
  sfx.playSnap();
  state.currentCountry = "Korea";
  state.searchQuery = "";
  state.coverageFilter = "all";
  state.sortBy = "default";
  state.activeTab = "programs";
  searchInput.value = "";
  coverageSelect.value = "all";
  sortSelect.value = "default";
  renderCountryPills();
  renderPrograms();
};

window.showAllPrograms = function() {
  state.activeTab = "programs";
  navViewButtons.forEach(b => {
    if (b.getAttribute("data-nav-view") === "programs") b.classList.add("active");
    else b.classList.remove("active");
  });
  renderPrograms();
};

// ==========================================================================
// SASAYANG PER-CAMPUS CHECKLIST GENERATOR & STATS
// ==========================================================================
function getEncouragementQuote(pct) {
  if (pct === 0) return "Yuk mulai dari cek berkas resmi universitas ini ya sasayang 💕";
  if (pct < 30) return "Awal yang hebat sasayang! Satu per satu berkas mulai terkumpul 🚀";
  if (pct < 60) return "Keren banget sasayang! Udah lebih dari separuh jalan, tetap semangat ya manis ✨";
  if (pct < 85) return "Luar biasa! Portofolio dan dokumen akademik udah matang, tinggal sedikit lagi 🌟";
  if (pct < 100) return "Hampir tuntas! Tinggal finishing touch dan siap kirim ke kampus impian 💖✈️";
  return "SEMPURNA! Semua persiapan sasayang untuk kampus ini udah lengkap 100%! Ready to submit & reach your dreams! 🎓🎉";
}

function getDefaultChecklistForCampus(program) {
  return [
    {
      category: `📄 Dokumen Persyaratan Resmi (${program.university.split('(')[0].trim()})`,
      categoryKey: "academic",
      items: [
        ...(program.requirements.documents || []).map((doc, idx) => ({
          id: `doc_${idx}`,
          text: doc,
          required: true,
          checked: false
        })),
        {
          id: "std_apostille",
          text: "Ijazah & Transkrip S1 Terjemahan Tersumpah Bahasa Inggris (Legalisir / Apostille Kemenkumham & Kemlu)",
          required: true,
          checked: false
        },
        {
          id: "std_passport",
          text: "Paspor Internasional Aktif (Masa berlaku minimal 18 bulan ke depan)",
          required: true,
          checked: false
        }
      ]
    },
    {
      category: `🗣️ Sertifikasi Bahasa Inggris & Standar Minimum`,
      categoryKey: "language",
      items: [
        {
          id: "lang_cert",
          text: `Sertifikat Resmi Bahasa Inggris: ${program.requirements.language}`,
          required: true,
          checked: false
        },
        {
          id: "lang_interview",
          text: "Latihan Mock Interview Bahasa Inggris (Persiapan Wawancara Dosen & Komite Beasiswa)",
          required: false,
          checked: false
        }
      ]
    },
    {
      category: `🎨 Spesifikasi Portofolio UX / IxD Khusus Kampus Ini`,
      categoryKey: "portfolio",
      items: [
        {
          id: "port_spec",
          text: `Format & Spesifikasi Portofolio: ${program.requirements.portfolioRequirement.specs}`,
          required: program.requirements.portfolioRequirement.isMandatory,
          checked: false
        },
        {
          id: "port_tips",
          text: `Fokus Utama Dosen: ${program.requirements.portfolioRequirement.tips}`,
          required: true,
          checked: false
        },
        {
          id: "port_interactive",
          text: "Interactive Prototype di Figma / Live Web yang dapat diakses publik tanpa login",
          required: true,
          checked: false
        }
      ]
    },
    {
      category: `🚀 Pendaftaran Akun Portal Resmi`,
      categoryKey: "portal",
      items: [
        {
          id: "portal_scholarship",
          text: `Registrasi Akun Portal Beasiswa Resmi: ${program.scholarshipName}`,
          required: true,
          checked: false
        },
        {
          id: "portal_univ",
          text: `Aplikasi Online pada Sistem Pendaftaran Pascasarjana: ${program.university}`,
          required: true,
          checked: false
        }
      ]
    }
  ];
}

function getCampusChecklist(programId) {
  if (!state.campusChecklists[programId]) {
    const prog = SCHOLARSHIP_DATA.find(p => p.id === programId);
    if (prog) {
      state.campusChecklists[programId] = getDefaultChecklistForCampus(prog);
      // Restore any previously checked items from sasa_checked_items_map
      try {
        const checkedMap = JSON.parse(localStorage.getItem("sasa_checked_items_map") || "{}");
        const checkedIds = checkedMap[programId] || [];
        if (checkedIds.length > 0) {
          state.campusChecklists[programId].forEach(cat => {
            cat.items.forEach(it => {
              if (checkedIds.includes(it.id)) it.checked = true;
            });
          });
        }
      } catch (e) {
        console.warn("Storage read error:", e);
      }
      saveCampusChecklists();
    }
  }
  return state.campusChecklists[programId] || [];
}

function saveCampusChecklists() {
  try {
    localStorage.setItem("sasa_campus_checklists", JSON.stringify(state.campusChecklists));
    
    // Simpan juga map sederhana ID yang sudah dicentang per kampus
    const checkedMap = {};
    Object.keys(state.campusChecklists).forEach(progId => {
      checkedMap[progId] = [];
      const list = state.campusChecklists[progId];
      if (Array.isArray(list)) {
        list.forEach(cat => {
          cat.items.forEach(it => {
            if (it.checked) checkedMap[progId].push(it.id);
          });
        });
      }
    });
    localStorage.setItem("sasa_checked_items_map", JSON.stringify(checkedMap));
    localStorage.setItem("sasa_checklist_last_saved", new Date().toISOString());
  } catch (err) {
    console.error("Gagal menyimpan ke LocalStorage:", err);
  }
}

window.resetCampusChecklist = function(programId) {
  const prog = SCHOLARSHIP_DATA.find(p => p.id === programId);
  const campusName = prog ? prog.university.split('(')[0].trim() : "kampus ini";
  if (confirm(`Apakah Sasayang yakin ingin mengosongkan centang checklist untuk ${campusName}? Catatan custom tetap tersimpan.`)) {
    sfx.playSnap();
    const list = getCampusChecklist(programId);
    list.forEach(cat => {
      cat.items.forEach(it => {
        it.checked = false;
      });
    });
    saveCampusChecklists();
    if (prog) renderDetailModalContent(prog);
    renderPrograms();
  }
};

function getCampusChecklistStats(programId) {
  const checklist = getCampusChecklist(programId);
  let total = 0;
  let checked = 0;
  checklist.forEach(cat => {
    cat.items.forEach(item => {
      total++;
      if (item.checked) checked++;
    });
  });
  const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
  return { total, checked, pct };
}

// ==========================================================================
// SASAYANG PER-CAMPUS TIMELINE & MILESTONES GENERATOR (DILENGKAPI TAHUN RESMI 2026/2027)
// ==========================================================================
function getCampusMilestones(p) {
  let openDate = "Oktober – Desember 2026";
  let deadlineDate = Object.values(p.deadline)[0] || "Januari – Maret 2027";
  let interviewDate = "Maret – Mei 2027";
  let resultDate = "Juni – Juli 2027";
  let intakeDate = p.intakePeriod || "September 2027 (Fall Semester 2027/2028)";

  if (p.country === "Korea") {
    openDate = "Desember 2026 – Januari 2027 (Registrasi Akun Portal)";
    deadlineDate = p.deadline.gksEmbassy 
      ? `Kedubes: ${p.deadline.gksEmbassy} | Univ: ${p.deadline.gksUniversity || p.deadline.kaistDirectFall || 'Maret 2027'}` 
      : Object.values(p.deadline).join(" | ");
    interviewDate = "April – Mei 2027 (Review Portofolio & Wawancara Dosen)";
    resultDate = "Juni 2027 (Pengumuman Resmi Awardee NIIED)";
    intakeDate = "Akhir Agustus – Awal September 2027 (Tahun Akademik 2027/2028)";
  } else if (p.country === "Jepang") {
    openDate = "Agustus – Oktober 2026 (Univ Track) / April 2027 (Embassy Track)";
    deadlineDate = Object.entries(p.deadline).map(([k, v]) => `${k.replace(/([A-Z])/g, ' $1')}: ${v}`).join(" | ");
    interviewDate = "November – Desember 2026 / Mei 2027 (Wawancara Online & Ujian Portofolio)";
    resultDate = "Januari – Februari 2027 / Juli 2027";
    intakeDate = "September / Oktober 2027 (Fall Intake 2027)";
  } else if (p.country === "Hungaria") {
    openDate = "Pertengahan November 2026 (DreamApply Portal Dibuka)";
    deadlineDate = p.deadline.stipendiumHungaricumPortal || "15 Januari 2027 (Pukul 14:00 CET)";
    interviewDate = "Maret – Mei 2027 (Online Exam & Design Task MOME)";
    resultDate = "Akhir Juni 2027 (Pengumuman Tempus Public Foundation)";
    intakeDate = "1 September 2027 (Autumn Semester 2027/2028)";
  } else if (p.country === "Europe") {
    if (p.id.includes("sdsi")) {
      openDate = "November 2026 (Portal apply.sdsi.ma Dibuka)";
      deadlineDate = p.deadline.erasmusScholarshipDeadline || "28 Februari 2027 (Beasiswa Penuh Erasmus+)";
      interviewDate = "Maret – April 2027 (Wawancara Online & Presentation Task)";
      resultDate = "Juni 2027 (Pengumuman Kelolosan SDSI)";
      intakeDate = "September 2027 (Latvia / Estonia / Finlandia)";
    } else if (p.id.includes("delft")) {
      openDate = "1 Oktober 2026 (Studielink Belanda Dibuka)";
      deadlineDate = p.deadline.justusScholarship || "1 Desember 2026 (Justus van Effen)";
      interviewDate = "Februari – Maret 2027 (Review Komite Seleksi IDE Delft)";
      resultDate = "Maret – April 2027 (Pengumuman Awardee)";
      intakeDate = "Awal September 2027 (Fall Intake 2027)";
    } else {
      openDate = "Oktober – Desember 2026";
      deadlineDate = Object.values(p.deadline).join(" | ");
      interviewDate = "Februari – April 2027";
      resultDate = "April – Mei 2027";
      intakeDate = "Agustus – September 2027";
    }
  } else if (p.country === "Rusia") {
    openDate = "20 Agustus 2026 (Open Doors Olympiad Stage 1 Dibuka)";
    deadlineDate = p.deadline.openDoorsOlympiadStage1 || "1 November 2026 (Batas Akhir Upload Portofolio)";
    interviewDate = "Desember 2026 – Januari 2027 (Stage 2 Proctored Tasks & Problem Solving)";
    resultDate = "Januari 2027 (Pengumuman Pemenang Beasiswa 100% Free Tuition)";
    intakeDate = "1 September 2027 (Fall Semester 2027/2028)";
  } else if (p.country === "Malaysia") {
    openDate = "Januari – Februari 2027 (Portal MIS MOHE & Kampus Dibuka)";
    deadlineDate = Object.values(p.deadline)[0] || "Maret – April 2027";
    interviewDate = "Juni 2027 (Review Portofolio & Dokumen MOHE)";
    resultDate = "Juli – Agustus 2027 (Penerbitan Surat Tawaran)";
    intakeDate = "Oktober 2027 (Semester 1 Intake) / Maret 2027 (Semester 2 Intake)";
  }

  return [
    {
      step: "1",
      title: "Pembukaan Portal Pendaftaran",
      time: openDate,
      desc: `Registrasi akun resmi pada portal beasiswa (${p.scholarshipName}) dan sistem pendaftaran kampus.`,
      tag: "BUKA",
      highlight: false
    },
    {
      step: "2",
      title: "Batas Akhir Submit Berkas & Portofolio",
      time: deadlineDate,
      desc: `Batas akhir submit dokumen akademik terlegalisir, skor IELTS/TOEFL, dan portofolio UX ke komite seleksi.`,
      tag: "DEADLINE",
      highlight: true
    },
    {
      step: "3",
      title: "Tahap Seleksi Portofolio & Wawancara",
      time: interviewDate,
      desc: `Penilaian portofolio desain oleh dewan profesor, ujian masuk daring (design task), dan wawancara panel.`,
      tag: "SELEKSI",
      highlight: false
    },
    {
      step: "4",
      title: "Pengumuman Kelolosan Beasiswa",
      time: resultDate,
      desc: `Pengumuman resmi awardee beasiswa, penerbitan Letter of Acceptance (LoA), dan penandatanganan kontrak beasiswa.`,
      tag: "PENGUMUMAN",
      highlight: false
    },
    {
      step: "5",
      title: "Keberangkatan & Mulai Perkuliahan",
      time: intakeDate,
      desc: `Pengurusan visa pelajar, asrama kampus, tiket penerbangan, dan orientasi mahasiswa internasional di ${p.city}.`,
      tag: "INTAKE",
      highlight: false
    }
  ];
}

// ==========================================================================
// MODAL: DETAIL PER KAMPUS (DILENGKAPI CHECKLIST & JADWAL DEADLINE)
// ==========================================================================
window.openDetailModal = function(id, initialTab = "checklist") {
  sfx.playPop();
  const program = SCHOLARSHIP_DATA.find(p => p.id === id);
  if (!program) return;

  state.currentModalProgramId = id;
  if (initialTab) state.currentModalTab = initialTab;

  renderDetailModalContent(program);
  detailModalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.switchModalTab = function(tabName) {
  sfx.playPop();
  state.currentModalTab = tabName;
  const program = SCHOLARSHIP_DATA.find(p => p.id === state.currentModalProgramId);
  if (program) renderDetailModalContent(program);
};

window.closeDetailModal = function() {
  sfx.playSnap();
  detailModalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
  state.currentModalProgramId = null;
};

detailModalOverlay.addEventListener("click", (e) => {
  if (e.target === detailModalOverlay) {
    closeDetailModal();
  }
});

function renderDetailModalContent(program) {
  const isBookmarked = state.bookmarks.includes(program.id);
  const isInCompare = state.compareList.includes(program.id);
  const stats = getCampusChecklistStats(program.id);
  const milestones = getCampusMilestones(program);
  const categories = getCampusChecklist(program.id);
  const dl = getNearestDeadlineInfo(program);

  const primaryDeadline = Object.values(program.deadline)[0] || "Lihat detail jadwal resmi";

  detailModalContainer.innerHTML = `
    <!-- Modal Header -->
    <div class="modal-header-strip">
      <div class="modal-title-area">
        <span style="font-family: var(--font-mono); font-size: 0.8rem; background: #000; color: #fff; padding: 2px 8px; border-radius: 4px;">
          ${program.countryFlag} ${program.country.toUpperCase()} • ${program.city}
        </span>
        <h2 style="margin-top: 6px;">${program.university}</h2>
        <p>🎓 ${program.programName} (${program.degree})</p>

        <!-- Prominent Nearest Deadline Banner in Modal Header -->
        <div class="modal-nearest-deadline-banner ${dl.urgencyLevel}">
          <div class="modal-nd-header">
            <span class="modal-nd-badge">${dl.urgencyIcon} DEADLINE TERDEKAT HARI INI: ${dl.countdownText.toUpperCase()}</span>
            <span class="modal-nd-date">📅 <strong>${dl.displayDate}</strong></span>
          </div>
          <div class="modal-nd-details">
            🎯 <strong>${dl.scheme}:</strong> ${dl.description}
          </div>
        </div>
      </div>
      <button class="modal-close-btn" onclick="closeDetailModal()" aria-label="Tutup Detail">✕</button>
    </div>

    <!-- Modal Tabs Navigation Bar -->
    <div class="modal-tabs-nav" role="tablist">
      <button class="modal-tab-btn ${state.currentModalTab === 'checklist' ? 'active' : ''}" 
              onclick="switchModalTab('checklist')" role="tab" aria-selected="${state.currentModalTab === 'checklist'}">
        📋 Checklist Persiapan Sasayang
        <span class="modal-tab-badge" id="modalTabChecklistBadge">${stats.checked}/${stats.total}</span>
      </button>
      <button class="modal-tab-btn ${state.currentModalTab === 'timeline' ? 'active' : ''}" 
              onclick="switchModalTab('timeline')" role="tab" aria-selected="${state.currentModalTab === 'timeline'}">
        🗓️ Jadwal (perlu verifikasi)
      </button>
      <button class="modal-tab-btn ${state.currentModalTab === 'info' ? 'active' : ''}" 
              onclick="switchModalTab('info')" role="tab" aria-selected="${state.currentModalTab === 'info'}">
        ℹ️ Detail Jurusan & Beasiswa
      </button>
    </div>

    <div class="modal-body">
      <!-- ================= TAB 1: CHECKLIST PERSYARATAN KHUSUS SASAYANG ================= -->
      <div class="modal-tab-pane ${state.currentModalTab === 'checklist' ? 'active' : ''}" id="modalPaneChecklist">
        <!-- Progress Card for this Campus -->
        <div class="checklist-progress-card" style="margin-bottom: 24px;">
          <div class="progress-header">
            <div class="progress-title">Progres Kesiapan: ${program.university.split('(')[0].trim()}</div>
            <div class="progress-badge" id="modalChecklistProgressBadge">${stats.checked} / ${stats.total} Berkas (${stats.pct}%)</div>
          </div>
          <div class="progress-track" aria-label="Progress Bar Kesiapan Dokumen">
            <div class="progress-fill" id="modalChecklistProgressFill" style="width: ${stats.pct}%;"></div>
          </div>
          <div class="progress-quote" id="modalChecklistProgressQuote">
            ${getEncouragementQuote(stats.pct)}
          </div>
        </div>

        <!-- LocalStorage Status & Control Bar -->
        <div class="storage-sync-bar">
          <div class="storage-sync-badge">
            <span class="storage-dot"></span>
            <span>💾 <strong>Disimpan Otomatis di LocalStorage Browser</strong> • Nilai centang tersimpan permanen</span>
          </div>
          <button class="btn-reset-checklist" onclick="resetCampusChecklist('${program.id}')" title="Reset semua centang khusus kampus ini">
            🔄 Kosongkan Centang
          </button>
        </div>

        <!-- Categories & Items Grid -->
        <div class="checklist-categories-grid" style="grid-template-columns: 1fr;">
          ${categories.map(cat => {
            const catChecked = cat.items.filter(i => i.checked).length;
            return `
              <div class="checklist-cat-card">
                <div class="checklist-cat-header">
                  <div class="checklist-cat-title">
                    <span>${cat.category}</span>
                  </div>
                  <div class="checklist-cat-count">
                    ${catChecked} / ${cat.items.length} Selesai
                  </div>
                </div>
                <ul class="checklist-items-list">
                  ${cat.items.map(item => `
                    <li class="checklist-row">
                      <div class="checklist-left" onclick="toggleModalChecklistItem('${program.id}', '${cat.categoryKey}', '${item.id}')">
                        <div class="brutal-checkbox ${item.checked ? 'checked' : ''}">
                          ${item.checked ? '✓' : ''}
                        </div>
                        <span class="checklist-label-text ${item.checked ? 'checked' : ''}">
                          ${item.text}
                        </span>
                        <span class="item-badge-req ${item.required ? 'required' : 'optional'}">
                          ${item.required ? 'Wajib' : 'Opsional'}
                        </span>
                      </div>
                      ${item.isCustom ? `
                        <button class="checklist-item-del-btn" title="Hapus catatan ini" onclick="deleteModalChecklistItem('${program.id}', '${cat.categoryKey}', '${item.id}')">
                          🗑️
                        </button>
                      ` : ''}
                    </li>
                  `).join("")}
                </ul>
              </div>
            `;
          }).join("")}
        </div>

        <!-- Add Custom Item Bar for this Campus -->
        <div class="add-custom-item-bar" style="margin-top: 18px;">
          <span style="font-size: 1.2rem;">➕</span>
          <input 
            type="text" 
            id="modalNewChecklistInput" 
            class="add-item-input" 
            placeholder="Tambah berkas atau catatan baru khusus kampus ${program.university.split('(')[0].trim()}..."
            aria-label="Tambah catatan khusus kampus ini"
          >
          <button class="btn-add-item" onclick="addModalChecklistItem('${program.id}')">
            + Tambah Catatan
          </button>
        </div>
      </div>

      <!-- ================= TAB 2: JADWAL & TIMELINE DEADLINE RESMI ================= -->
      <div class="modal-tab-pane ${state.currentModalTab === 'timeline' ? 'active' : ''}" id="modalPaneTimeline">
        <div class="modal-deadline-callout ${dl.urgencyLevel}">
          <div class="callout-left">
            <div class="callout-badge-line">
              <span class="callout-pill-urgent">${dl.urgencyIcon} DEADLINE PALING DEKAT: ${dl.countdownText.toUpperCase()}</span>
              <span class="callout-date-highlight">📅 ${dl.displayDate}</span>
            </div>
            <h4 style="margin-top: 8px; font-size: 1.05rem;">🎯 ${dl.scheme}</h4>
            <p style="margin-top: 4px; font-size: 0.9rem; color: #222; line-height: 1.4;">${dl.description}</p>
          </div>
          <div class="callout-right" style="text-align: right; min-width: 130px;">
            <span style="font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; color: #555;">Intake Semester</span>
            <div style="font-family: var(--font-display); font-size: 1rem; font-weight: 800; color: #000;">${program.intakePeriod}</div>
          </div>
        </div>

        <div class="detail-block">
          <h3 class="detail-block-title">📅 Alur 5 Tahapan Seleksi Masuk</h3>
          <div class="milestones-stepper">
            ${milestones.map(m => `
              <div class="milestone-row">
                <div class="milestone-step-num ${m.highlight ? 'highlight' : ''}">${m.step}</div>
                <div class="milestone-step-content">
                  <div class="milestone-step-header">
                    <span class="milestone-step-title">${m.title}</span>
                    <span class="milestone-step-time">${m.time}</span>
                  </div>
                  <p class="milestone-step-desc">${m.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="detail-block" style="margin-top: 20px;">
          <h3 class="detail-block-title">🕒 Rincian Jadwal Pendaftaran</h3>
          <div style="background: var(--c-white); border: 2px solid #000; padding: 14px; border-radius: 8px;">
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
              ${Object.entries(program.deadline).map(([key, val]) => `
                <li style="display: flex; justify-content: space-between; border-bottom: 1px dashed #ccc; padding-bottom: 6px;">
                  <span style="font-family: var(--font-mono); font-size: 0.85rem; text-transform: capitalize;">${key.replace(/([A-Z])/g, ' $1')}:</span>
                  <span style="font-weight: 800; color: var(--c-coral);">${val}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      </div>

      <!-- ================= TAB 3: DETAIL JURUSAN & BEASISWA ================= -->
      <div class="modal-tab-pane ${state.currentModalTab === 'info' ? 'active' : ''}" id="modalPaneInfo">
        <!-- Info Singkat Box -->
        <div style="background: var(--c-gray-100); border: 2px solid #000; padding: 14px 18px; border-radius: 8px; margin-bottom: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px;">
          <div>
            <span style="font-size: 0.75rem; text-transform: uppercase; font-family: var(--font-mono); color: #555;">Skema Beasiswa</span>
            <p style="font-weight: 800;">${program.scholarshipName}</p>
          </div>
          <div>
            <span style="font-size: 0.75rem; text-transform: uppercase; font-family: var(--font-mono); color: #555;">Tingkat Pendanaan</span>
            <p style="font-weight: 800; color: #00875A;">${program.coverageLevel}</p>
          </div>
          <div>
            <span style="font-size: 0.75rem; text-transform: uppercase; font-family: var(--font-mono); color: #555;">Durasi & Pengantar</span>
            <p style="font-weight: 800;">${program.duration} • ${program.languageOfInstruction}</p>
          </div>
        </div>

        <!-- Manfaat Finansial -->
        <div class="detail-block">
          <h3 class="detail-block-title">💰 Cakupan Finansial & Manfaat Beasiswa</h3>
          <ul class="benefits-list">
            ${program.fundingBenefits.map(b => `<li>${b}</li>`).join("")}
          </ul>
        </div>

        <!-- Syarat Akademik & Dokumen -->
        <div class="detail-block">
          <h3 class="detail-block-title">📋 Persyaratan Akademik & Berkas</h3>
          <div style="margin-bottom: 12px; font-size: 0.9rem;">
            <p><strong>Minimum IPK/GPA:</strong> ${program.requirements.gpa}</p>
            <p><strong>Sertifikasi Bahasa:</strong> ${program.requirements.language}</p>
            <p><strong>Latar Belakang S1:</strong> ${program.requirements.background}</p>
          </div>
          <ul class="docs-list">
            ${program.requirements.documents.map(doc => `<li>${doc}</li>`).join("")}
          </ul>
        </div>

        <!-- Fokus Kurikulum UX -->
        <div class="detail-block">
          <h3 class="detail-block-title">🎓 Topik Kurikulum & Lab Riset Interaksi</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${program.curriculumHighlights.map(c => `
              <span style="background: var(--c-yellow); border: 1.5px solid #000; padding: 6px 12px; border-radius: 6px; font-weight: 700; font-size: 0.85rem;">
                ✨ ${c}
              </span>
            `).join("")}
          </div>
        </div>

        <!-- Syarat Portofolio Khusus Design Experience -->
        <div class="detail-block">
          <div class="portfolio-callout">
            <h4>🎨 Panduan Portofolio Khusus Program Ini</h4>
            <p style="font-size: 0.9rem; line-height: 1.6; margin-bottom: 10px;">
              ${program.requirements.portfolioRequirement.specs}
            </p>
            <div style="background: rgba(255,255,255,0.7); border: 1px solid #000; padding: 10px; border-radius: 6px; font-size: 0.85rem;">
              <strong>💡 Kunci Sukses Tim Seleksi:</strong> ${program.requirements.portfolioRequirement.tips}
            </div>
          </div>
        </div>

        <!-- Catatan Tambahan -->
        <div style="margin-top: 16px; font-size: 0.85rem; color: #555; font-style: italic;">
          ℹ️ ${program.notes}
        </div>
      </div>
    </div>

    <!-- Modal Footer -->
    <div class="modal-footer">
      <button class="nav-btn" onclick="toggleBookmark('${program.id}')">
        ${isBookmarked ? '★ Tersimpan di Bookmark' : '☆ Simpan ke Bookmark'}
      </button>
      <button class="nav-btn" onclick="toggleCompare('${program.id}')">
        ${isInCompare ? '⚖️ Batalkan Bandingkan' : '⚖️ Bandingkan Kampus'}
      </button>
      <a href="${program.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-link">
        🌐 Website Jurusan ↗
      </a>
      <a href="${program.portalUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary-link" style="background: var(--c-cyan);">
        🚀 Portal Pendaftaran ↗
      </a>
    </div>
  `;

  // Attach Enter key listener to add-item input
  const customInput = document.getElementById("modalNewChecklistInput");
  if (customInput) {
    customInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") addModalChecklistItem(program.id);
    });
  }
}

// Checklist Item Toggling Inside Modal
window.toggleModalChecklistItem = function(programId, catKey, itemId) {
  sfx.playPop();
  const list = getCampusChecklist(programId);
  const cat = list.find(c => c.categoryKey === catKey);
  if (!cat) return;
  const item = cat.items.find(i => i.id === itemId);
  if (!item) return;

  item.checked = !item.checked;
  saveCampusChecklists();

  const program = SCHOLARSHIP_DATA.find(p => p.id === programId);
  if (program) renderDetailModalContent(program);
  renderPrograms();
};

window.deleteModalChecklistItem = function(programId, catKey, itemId) {
  sfx.playSnap();
  const list = getCampusChecklist(programId);
  const cat = list.find(c => c.categoryKey === catKey);
  if (!cat) return;
  cat.items = cat.items.filter(i => i.id !== itemId);
  saveCampusChecklists();

  const program = SCHOLARSHIP_DATA.find(p => p.id === programId);
  if (program) renderDetailModalContent(program);
  renderPrograms();
};

window.addModalChecklistItem = function(programId) {
  const input = document.getElementById("modalNewChecklistInput");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  sfx.playPop();
  const list = getCampusChecklist(programId);
  let targetCat = list.find(c => c.categoryKey === "academic") || list[0];

  targetCat.items.push({
    id: "custom_" + Date.now(),
    text: text,
    required: false,
    checked: false,
    isCustom: true
  });

  saveCampusChecklists();
  const program = SCHOLARSHIP_DATA.find(p => p.id === programId);
  if (program) renderDetailModalContent(program);
  renderPrograms();
};

// ==========================================================================
// BOOKMARK SYSTEM
// ==========================================================================
window.toggleBookmark = function(id) {
  sfx.playPop();
  const idx = state.bookmarks.indexOf(id);
  if (idx > -1) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(id);
  }
  localStorage.setItem("dx_scholarship_bookmarks", JSON.stringify(state.bookmarks));
  updateBookmarkBadges();
  renderPrograms();

  if (state.currentModalProgramId === id) {
    const prog = SCHOLARSHIP_DATA.find(p => p.id === id);
    if (prog) renderDetailModalContent(prog);
  }
};

function updateBookmarkBadges() {
  if (bookmarkCountBadge) {
    bookmarkCountBadge.textContent = state.bookmarks.length;
  }
}

// ==========================================================================
// COMPARISON TOOL
// ==========================================================================
window.toggleCompare = function(id) {
  sfx.playPop();
  const idx = state.compareList.indexOf(id);
  if (idx > -1) {
    state.compareList.splice(idx, 1);
  } else {
    if (state.compareList.length >= 3) {
      alert("Maksimal membandingkan 3 program sekaligus.");
      return;
    }
    state.compareList.push(id);
  }
  updateCompareDock();
  renderPrograms();

  if (state.currentModalProgramId === id) {
    const prog = SCHOLARSHIP_DATA.find(p => p.id === id);
    if (prog) renderDetailModalContent(prog);
  }
};

function updateCompareDock() {
  if (compareCountBadge) {
    compareCountBadge.textContent = state.compareList.length;
  }
  if (compareCountText) {
    compareCountText.textContent = `${state.compareList.length} / 3 Terpilih`;
  }
  if (compareDock) {
    if (state.compareList.length > 0) {
      compareDock.classList.add("visible");
    } else {
      compareDock.classList.remove("visible");
    }
  }
}

if (clearCompareBtn) {
  clearCompareBtn.addEventListener("click", () => {
    sfx.playSnap();
    state.compareList = [];
    updateCompareDock();
    renderPrograms();
  });
}

if (openCompareBtn) {
  openCompareBtn.addEventListener("click", () => {
    sfx.playPop();
    if (state.compareList.length === 0) return;
    renderCompareModal();
    compareModalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });
}

window.closeCompareModal = function() {
  sfx.playSnap();
  compareModalOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
};

if (compareModalCloseBtn) compareModalCloseBtn.addEventListener("click", closeCompareModal);
if (compareModalOverlay) {
  compareModalOverlay.addEventListener("click", (e) => {
    if (e.target === compareModalOverlay) closeCompareModal();
  });
}

function renderCompareModal() {
  const items = state.compareList.map(id => SCHOLARSHIP_DATA.find(p => p.id === id)).filter(Boolean);

  compareModalContent.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th style="width: 160px;">Parameter</th>
          ${items.map(it => `
            <th>
              <div style="font-size: 1.1rem;">${it.countryFlag} ${it.university}</div>
              <div style="font-size: 0.8rem; font-weight: 500; margin-top: 4px;">${it.programName}</div>
            </th>
          `).join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="header-col">Negara & Kota</td>
          ${items.map(it => `<td><strong>${it.country}</strong> (${it.city})</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Nama Beasiswa</td>
          ${items.map(it => `<td>${it.scholarshipName}</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Tingkat Pendanaan</td>
          ${items.map(it => `<td><span class="coverage-pill ${it.coverageLevel.includes('Full') ? 'full-ride' : 'partial'}">${it.coverageLevel}</span></td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Uang Saku / Biaya Hidup</td>
          ${items.map(it => `<td>${it.fundingBenefits[1] || it.fundingBenefits[0]}</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Bahasa Pengantar</td>
          ${items.map(it => `<td>${it.languageOfInstruction}</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Syarat Bahasa Inggris</td>
          ${items.map(it => `<td>${it.requirements.language}</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Syarat Minimal IPK</td>
          ${items.map(it => `<td>${it.requirements.gpa}</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Portofolio UX</td>
          ${items.map(it => `<td>${it.requirements.portfolioRequirement.specs.substring(0, 120)}...</td>`).join("")}
        </tr>
        <tr>
          <td class="header-col">Aksi</td>
          ${items.map(it => `
            <td>
              <button class="nav-btn" onclick="closeCompareModal(); openDetailModal('${it.id}', 'checklist')">
                Detail Lengkap ➔
              </button>
            </td>
          `).join("")}
        </tr>
      </tbody>
    </table>
  `;
}

// ==========================================================================
// EVENT LISTENERS & NAVIGATION
// ==========================================================================
function setupEventListeners() {
  // Search input with debounce
  let searchTimeout;
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        state.searchQuery = e.target.value;
        renderPrograms();
      }, 180);
    });
  }

  // Coverage filter
  if (coverageSelect) {
    coverageSelect.addEventListener("change", (e) => {
      sfx.playPop();
      state.coverageFilter = e.target.value;
      renderPrograms();
    });
  }

  // Sort select
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sfx.playPop();
      state.sortBy = e.target.value;
      renderPrograms();
    });
  }

  // Navigation tab switcher (Direktori Kampus, Bookmarks)
  navViewButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sfx.playPop();
      const targetView = btn.getAttribute("data-nav-view");
      navViewButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      state.activeTab = targetView;

      if (targetView === "programs" || targetView === "bookmarks") {
        if (programsSection) programsSection.scrollIntoView({ behavior: "smooth" });
        renderPrograms();
      }
    });
  });

  // Sound toggle button
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
      sfx.playPop();
    });
  }

  // Keyboard shortcut: ESC to close modals
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (detailModalOverlay && detailModalOverlay.classList.contains("active")) closeDetailModal();
      if (compareModalOverlay && compareModalOverlay.classList.contains("active")) closeCompareModal();
    }
  });
}
