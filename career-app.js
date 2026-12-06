// Career & Job Tracker (Sasa & Adit) — Apple HIG Card/List Layout
// Powered by CAREER_DATA from daftar-pantauan-bumn-2027-3.xlsx
(function () {
  if (typeof CAREER_DATA === 'undefined') return;

  const careerSection = document.getElementById('careerSection');
  if (!careerSection) return;

  let activePerson = 'Semua';
  let activeCategory = 'Semua';
  let searchQuery = '';

  window.openCareerView = function (opts) {
    if (opts && opts.person) activePerson = opts.person;
    if (opts && opts.category) activeCategory = opts.category;
    renderCareerSection();
  };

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
        display:flex;
        flex-direction:column;
        gap:8px;
      ">
        <h4 style="margin:0;font-size:1.05rem;font-weight:600;color:#1D1D1F;line-height:1.35;">
          ${formatCell(titleVal)}
        </h4>

        ${
          subtitleVal
            ? `<div style="font-size:0.9rem;font-weight:500;color:#0071E3;line-height:1.4;">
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
      <div class="hero-header-centered" style="padding-bottom: 24px;">
        <h1 class="page-hero-title">Pantauan Karier — Sasa &amp; Adit</h1>
        <p class="page-hero-subtitle">
          BUMN 2027, CPNS 2026, MT &amp; Product, dan Apple DevOps Institute · ${totalRows} entri ditampilkan
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;margin-bottom:14px;">
          <div style="display:inline-flex;align-items:center;gap:8px;">
            <span style="font-size:0.8rem;font-weight:600;color:#6E6E73;">Peserta:</span>
            <div style="display:inline-flex;gap:4px;flex-wrap:wrap;background:#E5E5EA;padding:4px;border-radius:999px;">
              ${persons
                .map(
                  (p) => `
                <button class="career-person-btn pill-btn ${activePerson === p ? 'active' : ''}" data-person="${p}">${p}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div style="display:inline-flex;align-items:center;gap:8px;">
            <span style="font-size:0.8rem;font-weight:600;color:#6E6E73;">Jalur:</span>
            <div style="display:inline-flex;gap:4px;flex-wrap:wrap;background:#E5E5EA;padding:4px;border-radius:999px;">
              ${categories
                .map(
                  (c) => `
                <button class="career-cat-btn pill-btn ${activeCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div style="max-width:560px;margin:0 auto;">
          <input
            type="text"
            id="careerSearchInput"
            class="compact-search-input"
            style="width:100%;"
            placeholder="Cari perusahaan, posisi, portal, syarat, atau kata kunci..."
            value="${escapeHtml(searchQuery)}"
          />
        </div>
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

          const cleanNotes = (ds.notes || []).filter((n) => n.trim() !== ds.title.trim());

          return `
            <div style="margin-bottom:40px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:12px;">
                <h3 style="margin:0;font-size:1.25rem;font-weight:600;color:#1D1D1F;letter-spacing:-0.015em;">${escapeHtml(ds.title)}</h3>
                <span style="font-size:0.82rem;color:#86868B;font-weight:500;">
                  ${escapeHtml(ds.person)} · ${escapeHtml(ds.category)} (${rows.length})
                </span>
              </div>

              ${
                cleanNotes.length
                  ? `<div style="background:#FFFFFF;border:1px solid rgba(0,0,0,0.06);border-left:3px solid #0071E3;border-radius:12px;padding:12px 16px;margin-bottom:16px;font-size:0.85rem;line-height:1.55;color:#48484A;">
                      ${cleanNotes.map((n) => `<div style="margin-bottom:4px;">${formatCell(n)}</div>`).join('')}
                    </div>`
                  : ''
              }

              <div style="display:grid;grid-template-columns:1fr;gap:12px;">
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
