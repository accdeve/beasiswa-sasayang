// Unified View Coordinator (Beasiswa | Karier | Tersimpan)
(function () {
  const scholarshipViewSection = document.getElementById('scholarshipViewSection');
  const careerSection = document.getElementById('careerSection');

  const navProgramsBtn = document.getElementById('navProgramsBtn');
  const navCareerBtn = document.getElementById('navCareerBtn');
  const navBookmarksBtn = document.getElementById('navBookmarksBtn');
  const brandLogo = document.getElementById('brandLogo');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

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
    [navProgramsBtn, navCareerBtn, navBookmarksBtn].forEach((btn) => {
      if (btn) btn.classList.remove('active');
    });
    if (activeBtn) activeBtn.classList.add('active');
  }

  window.switchMainView = function (view, opts) {
    if (scholarshipViewSection) scholarshipViewSection.style.display = 'none';
    if (careerSection) careerSection.style.display = 'none';

    const compactBar = document.getElementById('compactFilterBar');
    const segBar = document.querySelector('.segmented-bar-wrap');

    if (view === 'career') {
      setActiveNav(navCareerBtn);
      if (careerSection) careerSection.style.display = 'block';
      if (typeof window.openCareerView === 'function') {
        window.openCareerView(opts);
      }
    } else {
      const isBookmarks = view === 'bookmarks';
      setActiveNav(isBookmarks ? navBookmarksBtn : navProgramsBtn);
      if (scholarshipViewSection) scholarshipViewSection.style.display = 'block';
      if (compactBar) compactBar.style.display = isBookmarks ? 'none' : 'flex';
      if (segBar) segBar.style.display = isBookmarks ? 'none' : 'flex';
      if (typeof state !== 'undefined') {
        state.activeTab = isBookmarks ? 'bookmarks' : 'programs';
        if (typeof renderPrograms === 'function') renderPrograms();
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (brandLogo) {
    brandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.switchMainView('programs');
    });
  }
  if (navProgramsBtn) navProgramsBtn.addEventListener('click', () => window.switchMainView('programs'));
  if (navBookmarksBtn) navBookmarksBtn.addEventListener('click', () => window.switchMainView('bookmarks'));
  if (navCareerBtn) navCareerBtn.addEventListener('click', () => window.switchMainView('career'));

  // Default home view: Beasiswa
  window.switchMainView('programs');
})();
