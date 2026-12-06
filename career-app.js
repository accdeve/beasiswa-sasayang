// Career & Job Tracker (Sasa & Adit) — Apple-style Card/List Layout
// Powered by CAREER_DATA from daftar-pantauan-bumn-2027-3.xlsx
(function () {
  if (typeof CAREER_DATA === 'undefined') return;

  const careerSection = document.getElementById('careerSection');
  const navCareerBtn = document.getElementById('navCareerBtn');
  const navProgramsBtn = document.getElementById('navProgramsBtn');
  const navBookmarksBtn = document.getElementById('navBookmarksBtn');

  if (!careerSection || !navCareerBtn) return;

  let activePerson = 'Semua';
  let activeCategory = 'Semua';
  let searchQuery = '';

  const mainSections = Array.from(document.querySelectorAll('main > section')).filter(
    (sec) => sec.id !== 'careerSection'
  );

  function showCareerView() {
    mainSections.forEach((sec) => {
      sec.dataset.prevDisplay = sec.style.display || '';
      sec.style.display = 'none';
    });
    careerSection.style.display = 'block';
    [navProgramsBtn, navBookmarksBtn].forEach((btn) => btn && btn.classList.remove('active'));
    navCareerBtn.classList.add('active');
    renderCareerSection();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showScholarshipView() {
    careerSection.style.display = 'none';
    mainSections.forEach((sec) => {
      sec.style.display = sec.dataset.prevDisplay || '';
    });
    navCareerBtn.classList.remove('active');
  }

  navCareerBtn.addEventListener('click', showCareerView);
  if (navProgramsBtn) navProgramsBtn.addEventListener('click', showScholarshipView);
  if (navBookmarksBtn) navBookmarksBtn.addEventListener('click', showScholarshipView);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCell(text) {
    const escaped = escapeHtml(text);
    return escaped
      .replace(
        /(https?:\/\/[^\s<]+)/g,
        '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#0071E3;text-decoration:none;font-weight:500;">$1</a>'
      )
      .replace(/\n/g, '<br>');
  }

  function renderItemCard(item, headers) {
    const titleKey = headers[1] || headers[0];
    const subtitleKey = headers[2] || '';
    const titleVal = item[titleKey] || item[headers[0]] || '—';
    const subtitleVal = subtitleKey ? item[subtitleKey] : '';

    const skipKeys = new Set(['No', titleKey, subtitleKey]);
    const metaFields = headers.filter((h) => !skipKeys.has(h) && item[h] && item[h].trim() !== '');

    return `
      <div style="
        background:#FFFFFF;
        border:1px solid rgba(0,0,0,0.08);
        border-radius:16px;
        padding:20px 22px;
        box-shadow:0 2px 10px rgba(0,0,0,0.03);
        display:flex;
        flex-direction:column;
        gap:8px;
      ">
        <h4 style="margin:0;font-size:1.05rem;font-weight:700;color:#1D1D1F;line-height:1.35;">
          ${formatCell(titleVal)}
        </h4>

        ${
          subtitleVal
            ? `<div style="font-size:0.9rem;font-weight:600;color:#0071E3;line-height:1.4;">
                ${formatCell(subtitleVal)}
              </div>`
            : ''
        }

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));
          gap:10px 18px;
          padding-top:10px;
          margin-top:4px;
          border-top:1px solid rgba(0,0,0,0.06);
          font-size:0.84rem;
          line-height:1.45;
        ">
          ${metaFields
            .map(
              (key) => `
            <div>
              <div style="font-size:0.75rem;font-weight:600;color:#86868B;margin-bottom:2px;">${escapeHtml(key)}</div>
              <div style="color:#1D1D1F;">${formatCell(item[key])}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderCareerSection() {
    const persons = ['Semua', 'Sasa', 'Adit'];
    const categories = ['Semua', 'BUMN 2027', 'CPNS 2026', 'MT & Product', 'Apple DevOps Institute'];

    const filteredDatasets = CAREER_DATA.filter((ds) => {
      const matchPerson = activePerson === 'Semua' || ds.person === activePerson;
      const matchCat = activeCategory === 'Semua' || ds.category === activeCategory;
      return matchPerson && matchCat;
    });

    const totalRows = filteredDatasets.reduce((sum, ds) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return sum + ds.items.length;
      return (
        sum +
        ds.items.filter((item) =>
          Object.values(item).some((v) => String(v).toLowerCase().includes(q))
        ).length
      );
    }, 0);

    careerSection.innerHTML = `
      <div style="background:#FFFFFF;border:1px solid rgba(0,0,0,0.06);border-radius:18px;box-shadow:0 4px 24px rgba(0,0,0,0.06);padding:24px;margin-bottom:28px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:16px;">
          <div>
            <h2 style="margin:0;font-size:1.75rem;color:#1D1D1F;letter-spacing:-0.02em;">Pantauan Karier — Sasa & Adit</h2>
            <p style="margin:4px 0 0;color:#86868B;font-size:0.92rem;">
              BUMN 2027, CPNS 2026, MT & Product, dan Apple DevOps Institute (${totalRows} entri)
            </p>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:14px;">
          <div style="display:inline-flex;gap:4px;flex-wrap:wrap;background:#F5F5F7;padding:4px;border-radius:999px;">
            ${persons
              .map(
                (p) => `
              <button class="career-person-btn" data-person="${p}" style="
                padding:7px 14px;border:none;border-radius:999px;font-weight:600;cursor:pointer;font-size:0.85rem;
                background:${activePerson === p ? '#0071E3' : 'transparent'};
                color:${activePerson === p ? '#fff' : '#1D1D1F'};
              ">${p}</button>
            `
              )
              .join('')}
          </div>

          <div style="display:inline-flex;gap:4px;flex-wrap:wrap;background:#F5F5F7;padding:4px;border-radius:999px;">
            ${categories
              .map(
                (c) => `
              <button class="career-cat-btn" data-cat="${c}" style="
                padding:7px 12px;border:none;border-radius:999px;font-weight:500;cursor:pointer;font-size:0.83rem;
                background:${activeCategory === c ? '#1D1D1F' : 'transparent'};
                color:${activeCategory === c ? '#fff' : '#1D1D1F'};
              ">${c}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <input
          type="text"
          id="careerSearchInput"
          placeholder="Cari perusahaan, posisi, portal, syarat, atau kata kunci..."
          value="${escapeHtml(searchQuery)}"
          style="width:100%;padding:11px 16px;border:1px solid rgba(0,0,0,0.12);border-radius:12px;font-size:0.95rem;box-sizing:border-box;background:#F5F5F7;color:#1D1D1F;"
        />
      </div>

      ${filteredDatasets
        .map((ds) => {
          const q = searchQuery.trim().toLowerCase();
          const rows = q
            ? ds.items.filter((item) =>
                Object.values(item).some((v) => String(v).toLowerCase().includes(q))
              )
            : ds.items;

          if (rows.length === 0 && q) return '';

          return `
            <div style="margin-bottom:36px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
                <h3 style="margin:0;font-size:1.3rem;color:#1D1D1F;letter-spacing:-0.015em;">${escapeHtml(ds.title)}</h3>
                <span style="background:#F5F5F7;color:#0071E3;border-radius:999px;padding:4px 12px;font-weight:600;font-size:0.8rem;">
                  ${escapeHtml(ds.person)} • ${escapeHtml(ds.category)} (${rows.length})
                </span>
              </div>

              ${
                ds.notes && ds.notes.length
                  ? `<div style="background:#FFF9E6;border:1px solid rgba(0,0,0,0.08);border-radius:14px;padding:14px 18px;margin-bottom:16px;font-size:0.86rem;line-height:1.55;color:#1D1D1F;">
                      ${ds.notes.map((n) => `<div style="margin-bottom:4px;">${formatCell(n)}</div>`).join('')}
                    </div>`
                  : ''
              }

              <div style="display:grid;grid-template-columns:1fr;gap:14px;">
                ${rows.map((item) => renderItemCard(item, ds.headers)).join('')}
              </div>
            </div>
          `;
        })
        .join('')}
    `;

    careerSection.querySelectorAll('.career-person-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePerson = btn.dataset.person;
        renderCareerSection();
      });
    });

    careerSection.querySelectorAll('.career-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCareerSection();
      });
    });

    const searchInput = document.getElementById('careerSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderCareerSection();
        const newInput = document.getElementById('careerSearchInput');
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(pos, pos);
        }
      });
    }
  }
})();
