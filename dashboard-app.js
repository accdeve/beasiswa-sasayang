// Apple HIG Executive Dashboard & Unified View Coordinator
(function () {
  const dashboardSection = document.getElementById('dashboardSection');
  const controlsSection = document.getElementById('controlsSection');
  const programsSection = document.getElementById('programsSection');
  const careerSection = document.getElementById('careerSection');

  const navDashboardBtn = document.getElementById('navDashboardBtn');
  const navProgramsBtn = document.getElementById('navProgramsBtn');
  const navCareerBtn = document.getElementById('navCareerBtn');
  const navBookmarksBtn = document.getElementById('navBookmarksBtn');
  const brandLogo = document.getElementById('brandLogo');

  if (!dashboardSection || !navDashboardBtn) return;

  function setActiveNav(activeBtn) {
    [navDashboardBtn, navProgramsBtn, navCareerBtn, navBookmarksBtn].forEach((btn) => {
      if (btn) btn.classList.remove('active');
    });
    if (activeBtn) activeBtn.classList.add('active');
  }

  window.switchMainView = function (view, opts) {
    dashboardSection.style.display = 'none';
    controlsSection.style.display = 'none';
    programsSection.style.display = 'none';
    careerSection.style.display = 'none';

    if (view === 'dashboard') {
      setActiveNav(navDashboardBtn);
      dashboardSection.style.display = 'block';
      renderDashboard();
    } else if (view === 'programs' || view === 'bookmarks') {
      setActiveNav(view === 'bookmarks' ? navBookmarksBtn : navProgramsBtn);
      controlsSection.style.display = 'block';
      programsSection.style.display = 'block';
      if (typeof state !== 'undefined') {
        state.activeTab = view === 'bookmarks' ? 'bookmarks' : 'programs';
        if (typeof renderPrograms === 'function') renderPrograms();
      }
    } else if (view === 'career') {
      setActiveNav(navCareerBtn);
      careerSection.style.display = 'block';
      if (typeof window.openCareerView === 'function') {
        window.openCareerView(opts);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  navDashboardBtn.addEventListener('click', () => window.switchMainView('dashboard'));
  if (brandLogo) {
    brandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.switchMainView('dashboard');
    });
  }
  if (navProgramsBtn) navProgramsBtn.addEventListener('click', () => window.switchMainView('programs'));
  if (navBookmarksBtn) navBookmarksBtn.addEventListener('click', () => window.switchMainView('bookmarks'));
  if (navCareerBtn) navCareerBtn.addEventListener('click', () => window.switchMainView('career'));

  function getCareerCount(person) {
    if (typeof CAREER_DATA === 'undefined') return 0;
    return CAREER_DATA.filter((d) => d.person === person).reduce((acc, d) => acc + d.items.length, 0);
  }

  function getOverallChecklistProgress() {
    if (typeof SCHOLARSHIP_DATA === 'undefined' || typeof getCampusChecklistStats !== 'function') {
      return { checked: 0, total: 0, pct: 0 };
    }
    let checked = 0;
    let total = 0;
    SCHOLARSHIP_DATA.forEach((p) => {
      const s = getCampusChecklistStats(p.id);
      checked += s.checked;
      total += s.total;
    });
    const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
    return { checked, total, pct };
  }

  function renderDashboard() {
    const scholarshipCount = typeof SCHOLARSHIP_DATA !== 'undefined' ? SCHOLARSHIP_DATA.length : 24;
    const sasaCareerCount = getCareerCount('Sasa');
    const aditCareerCount = getCareerCount('Adit');
    const progress = getOverallChecklistProgress();

    const priorityItems = [
      {
        title: 'Stipendium Hungaricum — MOME Budapest',
        subtitle: 'Wajib daftar lewat portal dan Sending Partner Indonesia (Kemendikbudristek). Prioritas utama S2 UX/IxD.',
        date: '15 Jan 2027',
        status: 'Terdekat',
        actionLabel: 'Buka Checklist',
        onClick: "openDetailModal('hu-mome-ixd', 'checklist')"
      },
      {
        title: 'Umeå Institute of Design (Swedia)',
        subtitle: 'Admisi UniversityAdmissions 15 Jan; portofolio akhir Jan; beasiswa SI Global Professionals 10–20 Feb (butuh 3.000 jam kerja).',
        date: '15 Jan 2027',
        status: 'Terdekat',
        actionLabel: 'Buka Checklist',
        onClick: "openDetailModal('eu-umea-uid-ixd', 'checklist')"
      },
      {
        title: 'Apple Developer Institute for DevOps (Adit)',
        subtitle: 'Cohort 2027 di BSD Tangerang (full-time 8 bulan, mulai 5 Apr 2027). Perlu pertimbangan berhenti kerja sementara.',
        date: '1 Feb 2027',
        status: 'Buka Sekarang',
        actionLabel: 'Lihat Analisis',
        onClick: "switchMainView('career', { person: 'Adit', category: 'Apple DevOps Institute' })"
      },
      {
        title: 'GKS Korea — KAIST & SNU',
        subtitle: 'Panduan 2027 belum terbit. Pantau studyinkorea.go.kr mulai awal Feb; siapkan apostille dan IELTS/TOPIK.',
        date: 'Feb–Mar 2027 (Est.)',
        status: 'Pantau',
        actionLabel: 'Buka KAIST',
        onClick: "openDetailModal('kr-kaist-id', 'timeline')"
      },
      {
        title: 'Pantauan Rekrutmen BUMN, CPNS & MT (Sasa & Adit)',
        subtitle: 'Target BUMN non-bank (karyawan tetap/PKWTT), CPNS 2026, serta MT & Product.',
        date: 'Rolling 2026–2027',
        status: 'Aktif',
        actionLabel: 'Buka Karier',
        onClick: "switchMainView('career', { person: 'Semua', category: 'Semua' })"
      },
      {
        title: 'Erasmus Mundus SDSI & TU Delft van Effen',
        subtitle: 'SDSI tidak menyediakan beasiswa EMJM untuk 2027–2029 (tuition €10.000/th non-EU). TU Delft van Effen tutup 1 Des 2026.',
        date: 'Tidak Tersedia',
        status: 'Catatan Penting',
        actionLabel: 'Lihat Detail',
        onClick: "openDetailModal('eu-erasmus-sdsi', 'info')"
      }
    ];

    dashboardSection.innerHTML = `
      <div style="margin-bottom: 32px;">
        <h2 style="margin: 0 0 6px; font-size: 2rem; font-weight: 700; letter-spacing: -0.025em; color: #1D1D1F;">
          Ringkasan Rencana 2026–2027
        </h2>
        <p style="margin: 0; font-size: 1rem; color: #86868B;">
          Pusat pantauan studi S2 Design Experience (Sasa) dan target karier (Sasa &amp; Adit).
        </p>
      </div>

      <!-- 4 HIG Summary Metric Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px; margin-bottom: 36px;">
        <button onclick="switchMainView('programs')" style="
          text-align: left; background: #F5F5F7; border: none; border-radius: 16px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 6px; transition: background 0.15s ease;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Beasiswa S2 (Sasa)</span>
          <span style="font-size: 1.75rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${scholarshipCount} Program</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">Kesiapan berkas: ${progress.pct}% (${progress.checked}/${progress.total}) ›</span>
        </button>

        <button onclick="openDetailModal('hu-mome-ixd', 'checklist')" style="
          text-align: left; background: #F5F5F7; border: none; border-radius: 16px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Deadline Terdekat</span>
          <span style="font-size: 1.75rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">15 Jan 2027</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">Stipendium Hungaricum &amp; Umeå ›</span>
        </button>

        <button onclick="switchMainView('career', { person: 'Sasa', category: 'Semua' })" style="
          text-align: left; background: #F5F5F7; border: none; border-radius: 16px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Pantauan Karier Sasa</span>
          <span style="font-size: 1.75rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${sasaCareerCount} Target</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">BUMN, CPNS 2026, MT &amp; Product ›</span>
        </button>

        <button onclick="switchMainView('career', { person: 'Adit', category: 'Semua' })" style="
          text-align: left; background: #F5F5F7; border: none; border-radius: 16px; padding: 20px; cursor: pointer;
          display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Pantauan Karier Adit</span>
          <span style="font-size: 1.75rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${aditCareerCount} Target</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">BUMN, CPNS, MT &amp; Apple DevOps ›</span>
        </button>
      </div>

      <!-- English Requirement Key Alert -->
      <div style="
        background: #F5F5F7;
        border-left: 3px solid #0071E3;
        border-radius: 12px;
        padding: 16px 20px;
        margin-bottom: 36px;
      ">
        <div style="font-size: 0.9rem; font-weight: 600; color: #1D1D1F; margin-bottom: 4px;">
          Prasyarat Bahasa Inggris (Sasa)
        </div>
        <p style="margin: 0; font-size: 0.86rem; color: #48484A; line-height: 1.55;">
          Skor EF SET C2 (91/100) kuat sebagai bukti kemampuan, namun tidak menggantikan syarat resmi. Targetkan <strong>IELTS 6.5 / TOEFL iBT 80+</strong> untuk beasiswa S2, serta <strong>TOEFL ITP 500</strong> untuk rekrutmen BUMN.
        </p>
      </div>

      <!-- Prioritized Action List (Apple HIG Grouped List) -->
      <div>
        <h3 style="margin: 0 0 14px; font-size: 1.25rem; font-weight: 600; color: #1D1D1F; letter-spacing: -0.015em;">
          Prioritas &amp; Jadwal Terverifikasi
        </h3>

        <div style="background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 16px; overflow: hidden;">
          ${priorityItems
            .map(
              (item, idx) => `
            <div style="
              padding: 18px 20px;
              display: flex;
              flex-wrap: wrap;
              justify-content: space-between;
              align-items: center;
              gap: 16px;
              ${idx > 0 ? 'border-top: 1px solid rgba(0, 0, 0, 0.06);' : ''}
            ">
              <div style="flex: 1; min-width: 240px;">
                <div style="font-size: 0.98rem; font-weight: 600; color: #1D1D1F; margin-bottom: 3px;">
                  ${item.title}
                </div>
                <div style="font-size: 0.85rem; color: #86868B; line-height: 1.45;">
                  ${item.subtitle}
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 18px;">
                <div style="text-align: right;">
                  <div style="font-size: 0.85rem; font-weight: 600; color: #1D1D1F;">${item.date}</div>
                  <div style="font-size: 0.76rem; color: #86868B;">${item.status}</div>
                </div>
                <button onclick="${item.onClick}" style="
                  background: transparent; border: none; color: #0071E3; font-size: 0.86rem; font-weight: 600;
                  cursor: pointer; padding: 6px 0; white-space: nowrap;
                ">${item.actionLabel} ›</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // Initial load shows dashboard
  window.switchMainView('dashboard');
})();
