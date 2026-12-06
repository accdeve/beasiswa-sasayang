// Apple HIG Executive Dashboard & Unified View Coordinator
(function () {
  const dashboardSection = document.getElementById('dashboardSection');
  const scholarshipViewSection = document.getElementById('scholarshipViewSection');
  const careerSection = document.getElementById('careerSection');

  const navDashboardBtn = document.getElementById('navDashboardBtn');
  const navProgramsBtn = document.getElementById('navProgramsBtn');
  const navCareerBtn = document.getElementById('navCareerBtn');
  const navBookmarksBtn = document.getElementById('navBookmarksBtn');
  const brandLogo = document.getElementById('brandLogo');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  if (!dashboardSection || !navDashboardBtn) return;

  window.closeMobileMenu = function () {
    if (mobileNavDrawer) mobileNavDrawer.style.display = 'none';
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  };

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileNavDrawer.style.display === 'flex';
      mobileNavDrawer.style.display = isOpen ? 'none' : 'flex';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  function setActiveNav(activeBtn) {
    [navDashboardBtn, navProgramsBtn, navCareerBtn, navBookmarksBtn].forEach((btn) => {
      if (btn) btn.classList.remove('active');
    });
    if (activeBtn) activeBtn.classList.add('active');
  }

  window.switchMainView = function (view, opts) {
    dashboardSection.style.display = 'none';
    if (scholarshipViewSection) scholarshipViewSection.style.display = 'none';
    if (careerSection) careerSection.style.display = 'none';

    const compactBar = document.getElementById('compactFilterBar');
    const segBar = document.querySelector('.segmented-bar-wrap');

    if (view === 'dashboard') {
      setActiveNav(navDashboardBtn);
      dashboardSection.style.display = 'block';
      renderDashboard();
    } else if (view === 'programs' || view === 'bookmarks') {
      setActiveNav(view === 'bookmarks' ? navBookmarksBtn : navProgramsBtn);
      if (scholarshipViewSection) scholarshipViewSection.style.display = 'block';
      if (compactBar) compactBar.style.display = view === 'bookmarks' ? 'none' : 'flex';
      if (segBar) segBar.style.display = view === 'bookmarks' ? 'none' : 'flex';
      if (typeof state !== 'undefined') {
        state.activeTab = view === 'bookmarks' ? 'bookmarks' : 'programs';
        if (typeof renderPrograms === 'function') renderPrograms();
      }
    } else if (view === 'career') {
      setActiveNav(navCareerBtn);
      if (careerSection) careerSection.style.display = 'block';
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

  function getClosestUpcomingScholarship() {
    if (typeof SCHOLARSHIP_DATA === 'undefined' || typeof getNearestDeadlineInfo !== 'function') {
      return null;
    }
    const upcoming = SCHOLARSHIP_DATA
      .map((p) => ({ program: p, dl: getNearestDeadlineInfo(p) }))
      .filter((x) => x.dl.daysLeft >= 0)
      .sort((a, b) => a.dl.daysLeft - b.dl.daysLeft);
    return upcoming[0] || null;
  }

  function renderDashboard() {
    const scholarshipCount = typeof SCHOLARSHIP_DATA !== 'undefined' ? SCHOLARSHIP_DATA.length : 24;
    const sasaCareerCount = getCareerCount('Sasa');
    const aditCareerCount = getCareerCount('Adit');
    const progress = getOverallChecklistProgress();
    const closest = getClosestUpcomingScholarship();

    const closestDateText = closest ? closest.dl.displayDate : '15 Jan 2027';
    const closestLabelText = closest
      ? `${closest.program.university.split('(')[0].trim()} (${closest.dl.daysLeft} hari lagi)`
      : 'Cek jadwal beasiswa';

    const priorityItems = [
      ...(closest
        ? [
            {
              title: `${closest.program.university} — ${closest.dl.scheme}`,
              subtitle: closest.dl.description || closest.program.programName,
              date: closest.dl.displayDate,
              status: `${closest.dl.daysLeft} hari lagi`,
              actionLabel: 'Lihat Detail',
              onClick: `openDetailModal('${closest.program.id}', 'checklist')`
            }
          ]
        : []),
      {
        title: 'Stipendium Hungaricum — MOME Budapest',
        subtitle: 'Wajib daftar lewat portal dan Sending Partner Indonesia (Kemendikbudristek). Prioritas utama S2 UX/IxD.',
        date: '15 Jan 2027',
        status: 'Prioritas Utama',
        actionLabel: 'Buka Checklist',
        onClick: "openDetailModal('hu-mome-ixd', 'checklist')"
      },
      {
        title: 'Umeå Institute of Design (Swedia)',
        subtitle: 'Admisi UniversityAdmissions 15 Jan; portofolio akhir Jan; beasiswa SI Global Professionals 10–20 Feb (butuh 3.000 jam kerja).',
        date: '15 Jan 2027',
        status: 'Prioritas',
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
        title: 'Erasmus Mundus SDSI & TU Delft van Effen',
        subtitle: 'SDSI tidak menyediakan beasiswa EMJM untuk 2027–2029 (tuition €10.000/th non-EU). TU Delft van Effen tutup 1 Des 2026.',
        date: 'Tidak Tersedia',
        status: 'Catatan Penting',
        actionLabel: 'Lihat Detail',
        onClick: "openDetailModal('eu-erasmus-sdsi', 'info')"
      }
    ];

    dashboardSection.innerHTML = `
      <div class="hero-header-centered" style="padding-bottom: 24px;">
        <h1 class="page-hero-title">Ringkasan Rencana 2026–2027</h1>
        <p class="page-hero-subtitle">
          Pusat pantauan studi S2 Design Experience untuk Sasa dan peluang karier untuk Sasa &amp; Adit.
        </p>
      </div>

      <!-- 4 HIG Summary Metric Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; margin-bottom: 28px;">
        <button onclick="switchMainView('programs')" style="
          text-align: left; background: #FFFFFF; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 20px; cursor: pointer;
          box-shadow: 0 2px 14px rgba(0,0,0,0.04); display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Beasiswa S2 (Sasa)</span>
          <span style="font-size: 1.7rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${scholarshipCount} Program</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">Kesiapan: ${progress.pct}% (${progress.checked}/${progress.total}) ›</span>
        </button>

        <button onclick="switchMainView('programs')" style="
          text-align: left; background: #FFFFFF; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 20px; cursor: pointer;
          box-shadow: 0 2px 14px rgba(0,0,0,0.04); display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Deadline Terdekat</span>
          <span style="font-size: 1.7rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${closestDateText}</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">${closestLabelText} ›</span>
        </button>

        <button onclick="switchMainView('career', { person: 'Sasa', category: 'Semua' })" style="
          text-align: left; background: #FFFFFF; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 20px; cursor: pointer;
          box-shadow: 0 2px 14px rgba(0,0,0,0.04); display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Pantauan Karier Sasa</span>
          <span style="font-size: 1.7rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${sasaCareerCount} Target</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">BUMN, CPNS 2026, MT &amp; Product ›</span>
        </button>

        <button onclick="switchMainView('career', { person: 'Adit', category: 'Semua' })" style="
          text-align: left; background: #FFFFFF; border: 1px solid rgba(0,0,0,0.06); border-radius: 18px; padding: 20px; cursor: pointer;
          box-shadow: 0 2px 14px rgba(0,0,0,0.04); display: flex; flex-direction: column; gap: 6px;
        ">
          <span style="font-size: 0.8rem; font-weight: 600; color: #86868B;">Pantauan Karier Adit</span>
          <span style="font-size: 1.7rem; font-weight: 700; color: #1D1D1F; letter-spacing: -0.02em;">${aditCareerCount} Target</span>
          <span style="font-size: 0.82rem; color: #0071E3; font-weight: 500;">BUMN, CPNS, MT &amp; Apple DevOps ›</span>
        </button>
      </div>

      <!-- English Requirement Callout -->
      <div style="
        background: #FFFFFF;
        border: 1px solid rgba(0,0,0,0.06);
        border-left: 3px solid #0071E3;
        border-radius: 14px;
        padding: 16px 20px;
        margin-bottom: 28px;
      ">
        <div style="font-size: 0.9rem; font-weight: 600; color: #1D1D1F; margin-bottom: 4px;">
          Prasyarat Bahasa Inggris (Sasa)
        </div>
        <p style="margin: 0; font-size: 0.86rem; color: #6E6E73; line-height: 1.55;">
          EF SET C2 (91/100) tidak menggantikan syarat resmi. Targetkan <strong>IELTS 6.5 / TOEFL iBT 80+</strong> untuk beasiswa S2, dan <strong>TOEFL ITP 500</strong> untuk rekrutmen BUMN.
        </p>
      </div>

      <!-- Prioritized Action List (Apple HIG Grouped Card) -->
      <div class="grouped-list-card">
        ${priorityItems
          .map(
            (item, idx) => `
          <div style="
            padding: 18px 24px;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            ${idx > 0 ? 'border-top: 1px solid rgba(0, 0, 0, 0.05);' : ''}
          ">
            <div style="flex: 1; min-width: 240px;">
              <div style="font-size: 0.98rem; font-weight: 600; color: #1D1D1F; margin-bottom: 3px;">
                ${item.title}
              </div>
              <div style="font-size: 0.85rem; color: #6E6E73; line-height: 1.45;">
                ${item.subtitle}
              </div>
            </div>

            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="text-align: right;">
                <div style="font-size: 0.86rem; font-weight: 600; color: #1D1D1F;">${item.date}</div>
                <div style="font-size: 0.76rem; color: #86868B;">${item.status}</div>
              </div>
              <button class="btn-apple-primary" style="padding: 8px 16px; font-size: 0.82rem;" onclick="${item.onClick}">
                ${item.actionLabel}
              </button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  window.switchMainView('dashboard');
})();
