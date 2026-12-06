// Career & Job Tracker (Sasa & Adit) — Apple HIG Grouped List & Collapsible Notes
// Powered by CAREER_DATA from daftar-pantauan-bumn-2027-3.xlsx
(function () {
  if (typeof CAREER_DATA === 'undefined') return;

  const careerSection = document.getElementById('careerSection');
  if (!careerSection) return;

  let activePerson = 'Sasa';
  let activeCategory = 'Semua';
  let searchQuery = '';
  const expandedNotes = {};
  const expandedRows = {};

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

  function getNotesSummary(ds) {
    if (ds.category === 'CPNS 2026') {
      return 'Deadline 21 Des 2026 · SKD Feb 2027 (PG Umum: TWK 65, TIU 80, TKP 166) · CPNS 80% gapok & tukin (PP 5/2024)';
    }
    if (ds.category === 'BUMN 2027') {
      return ds.person === 'Sasa'
        ? 'Baseline RBB: S1 maks 30 th, IPK 3,00, SKCK Jan–Feb 2027 · Wajib TOEFL ITP 500 (EF SET tidak menggantikan)'
        : 'Baseline RBB: S1 maks 30 th, IPK 3,00, SKCK Jan–Feb 2027 · Estimasi jadwal & gaji dari sumber sekunder 2022–2026';
    }
    if (ds.category === 'Apple DevOps Institute') {
      return 'Daftar 1 Des 2026–1 Feb 2027 (tutup 14.00 WIB) · Info Session 7 Des 2026 · Stipend 2027 belum terverifikasi';
    }
    return 'Gaji adalah estimasi sekunder / proxy sektor (bukan angka resmi) · MT 2027 estimasi buka Mar–Mei 2027';
  }

  function extractRowSummary(item, headers) {
    const titleKey = headers[1] || headers[0];
    const subtitleKey = headers[2] || '';
    const titleVal = item[titleKey] || item[headers[0]] || '—';
    const subtitleVal = subtitleKey ? item[subtitleKey] : '';

    // Pick up to 3 concise fields for the scannable row
    const skipKeys = new Set(['No', titleKey, subtitleKey]);
    const allMeta = headers.filter((h) => !skipKeys.has(h) && item[h] && item[h].trim() !== '');

    // Identify a deadline/status/salary field if present for the right column
    const deadlineKey = allMeta.find((k) =>
      /estimasi buka|deadline|jadwal|status|pekerjaan sekarang|estimasi gaji/i.test(k)
    );
    const deadlineVal = deadlineKey ? item[deadlineKey] : '';

    // Prioritize salary/key info in inline metadata when not already in the right column
    const salaryKey = allMeta.find((k) => /gaji/i.test(k));
    const preferredInline = allMeta.filter((k) => k !== deadlineKey);
    if (salaryKey && salaryKey !== deadlineKey) {
      const idx = preferredInline.indexOf(salaryKey);
      if (idx > 2) {
        preferredInline.splice(idx, 1);
        preferredInline.unshift(salaryKey);
      }
    }
    const inlineMetaKeys = preferredInline.slice(0, 3);
    const remainingKeys = allMeta;

    return { titleVal, subtitleVal, deadlineKey, deadlineVal, inlineMetaKeys, remainingKeys };
  }

  function renderGroupedRow(item, headers, rowId, isLast) {
    const titleKey = headers[1] || headers[0];
    const primaryTitle = (item[titleKey] || '').trim();
    const noText = (item['No'] || '').trim();

    // Render section subheader or timeline bullet rows cleanly without empty "Detail" button
    if (!primaryTitle && noText) {
      const isSectionHeader = /^BAGIAN\s+[A-D]|^Timeline|^Catatan/i.test(noText);
      return `
        <div style="
          padding: ${isSectionHeader ? '12px 24px' : '10px 24px'};
          background: ${isSectionHeader ? '#F5F5F7' : '#FAFAFC'};
          font-size: ${isSectionHeader ? '0.82rem' : '0.84rem'};
          font-weight: ${isSectionHeader ? '700' : '500'};
          color: ${isSectionHeader ? '#1D1D1F' : '#48484A'};
          letter-spacing: ${isSectionHeader ? '0.01em' : '0'};
          ${isLast ? '' : 'border-bottom: 1px solid rgba(0, 0, 0, 0.05);'}
        ">
          ${formatCell(noText)}
        </div>
      `;
    }

    const { titleVal, subtitleVal, deadlineVal, inlineMetaKeys, remainingKeys } = extractRowSummary(item, headers);
    const isExpanded = !!expandedRows[rowId];

    return `
      <div style="
        padding: 18px 24px;
        ${isLast ? '' : 'border-bottom: 1px solid rgba(0, 0, 0, 0.05);'}
      ">
        <div style="
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 16px;
        ">
          <div style="min-width: 0;">
            <div style="font-size: 1.05rem; font-weight: 600; color: #1D1D1F; letter-spacing: -0.015em; line-height: 1.35;">
              ${formatCell(titleVal)}
            </div>
            ${
              subtitleVal
                ? `<div style="font-size: 0.88rem; font-weight: 500; color: #0071E3; margin-top: 2px; line-height: 1.4;">
                    ${formatCell(subtitleVal)}
                  </div>`
                : ''
            }
            ${
              inlineMetaKeys.length
                ? `<div style="font-size: 0.82rem; color: #6E6E73; margin-top: 4px; line-height: 1.45;">
                    ${inlineMetaKeys
                      .map((k) => {
                        const val = item[k].replace(/\n/g, ' · ');
                        const shortVal = val.length > 75 ? val.slice(0, 72) + '…' : val;
                        return `<span><strong style="font-weight:500;color:#86868B;">${escapeHtml(k)}:</strong> ${escapeHtml(shortVal)}</span>`;
                      })
                      .join(' &nbsp;·&nbsp; ')}
                  </div>`
                : ''
            }
          </div>

          <div style="display: flex; align-items: center; gap: 14px; flex-shrink: 0;">
            ${
              deadlineVal
                ? `<div style="text-align: right; max-width: 190px;">
                    <div style="font-size: 0.84rem; font-weight: 600; color: #1D1D1F; line-height: 1.3;">
                      ${escapeHtml(deadlineVal.length > 48 ? deadlineVal.slice(0, 45) + '…' : deadlineVal)}
                    </div>
                  </div>`
                : ''
            }
            <button
              class="career-row-toggle-btn ${isExpanded ? 'btn-apple-secondary' : 'btn-apple-primary'}"
              data-row-id="${rowId}"
              style="padding: 8px 14px; font-size: 0.82rem; min-height: 36px;"
            >
              ${isExpanded ? 'Tutup' : 'Detail'}
            </button>
          </div>
        </div>

        ${
          isExpanded
            ? `<div style="
                margin-top: 14px;
                padding-top: 14px;
                border-top: 1px solid rgba(0, 0, 0, 0.05);
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 12px 20px;
                font-size: 0.84rem;
                line-height: 1.5;
              ">
                ${remainingKeys
                  .map(
                    (k) => `
                  <div>
                    <div style="font-size: 0.74rem; font-weight: 600; color: #86868B; margin-bottom: 2px;">${escapeHtml(k)}</div>
                    <div style="color: #1D1D1F;">${formatCell(item[k])}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderCareerSection() {
    const persons = ['Semua', 'Sasa', 'Adit'];
    const allCategories = ['Semua', 'BUMN 2027', 'CPNS 2026', 'MT & Product', 'Apple DevOps Institute'];
    // Hide Apple DevOps Institute when Sasa is selected (Adit-only)
    const categories = activePerson === 'Sasa'
      ? allCategories.filter((c) => c !== 'Apple DevOps Institute')
      : allCategories;

    if (activePerson === 'Sasa' && activeCategory === 'Apple DevOps Institute') {
      activeCategory = 'Semua';
    }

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
        <h1 class="page-hero-title">Pantauan Karier</h1>
        <p class="page-hero-subtitle">
          Target BUMN 2027, CPNS 2026, MT &amp; Product, dan Apple DevOps · ${totalRows} entri tersedia
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;margin-bottom:16px;">
          <div class="segmented-bar">
            ${persons
              .map(
                (p) => `
              <button class="career-person-btn pill-btn ${activePerson === p ? 'active' : ''}" data-person="${p}">${p}</button>
            `
              )
              .join('')}
          </div>

          <div class="segmented-bar">
            ${categories
              .map(
                (c) => `
              <button class="career-cat-btn pill-btn ${activeCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="max-width: 520px; margin: 0 auto;">
          <input
            type="text"
            id="careerSearchInput"
            class="compact-search-input"
            style="width: 100%; text-align: left;"
            placeholder="Cari instansi, perusahaan, posisi, atau syarat..."
            value="${escapeHtml(searchQuery)}"
          />
        </div>
      </div>

      ${filteredDatasets
        .map((ds, dsIdx) => {
          const q = searchQuery.trim().toLowerCase();
          const rows = q
            ? ds.items.filter((item) =>
                Object.values(item).some((v) => String(v).toLowerCase().includes(q))
              )
            : ds.items;

          if (rows.length === 0 && q) return '';

          const cleanNotes = (ds.notes || []).filter(
            (n) => n.trim() !== ds.title.trim() && !n.trim().startsWith(`${ds.category} —`)
          );
          const isNotesOpen = !!expandedNotes[ds.sheetName];

          return `
            <div style="margin-bottom: 32px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:10px;padding:0 4px;">
                <h2 style="margin:0;font-size:1.22rem;font-weight:700;color:#1D1D1F;letter-spacing:-0.015em;">
                  ${escapeHtml(ds.title)}
                </h2>
                <span style="font-size:0.82rem;color:#6E6E73;font-weight:500;">
                  ${rows.length} entri
                </span>
              </div>

              ${
                cleanNotes.length
                  ? `<div style="
                      background: #FFFFFF;
                      border: 1px solid rgba(0,0,0,0.06);
                      border-radius: 14px;
                      padding: 12px 18px;
                      margin-bottom: 12px;
                    ">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                        <div style="font-size:0.84rem;color:#1D1D1F;font-weight:500;">
                          ${escapeHtml(getNotesSummary(ds))}
                        </div>
                        <button
                          type="button"
                          class="career-notes-toggle-btn"
                          data-sheet="${escapeHtml(ds.sheetName)}"
                          aria-expanded="${isNotesOpen}"
                          style="background:#EBF5FF;border:none;border-radius:999px;color:#0071E3;font-size:0.82rem;font-weight:600;cursor:pointer;white-space:nowrap;padding:6px 14px;min-height:34px;"
                        >
                          ${isNotesOpen ? 'Sembunyikan Catatan' : 'Baca Catatan & Koreksi ›'}
                        </button>
                      </div>
                      ${
                        isNotesOpen
                          ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,0.06);font-size:0.83rem;line-height:1.55;color:#48484A;">
                              ${cleanNotes.map((n) => `<div style="margin-bottom:6px;">${formatCell(n)}</div>`).join('')}
                            </div>`
                          : ''
                      }
                    </div>`
                  : ''
              }

              <div class="grouped-list-card">
                ${rows
                  .map((item, idx) =>
                    renderGroupedRow(item, ds.headers, `${dsIdx}-${idx}`, idx === rows.length - 1)
                  )
                  .join('')}
                <div class="grouped-list-footer">
                  Menampilkan ${rows.length} entri · Sumber: daftar-pantauan-bumn-2027-3.xlsx
                </div>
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

    careerSection.querySelectorAll('.career-notes-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sheet;
        expandedNotes[key] = !expandedNotes[key];
        renderCareerSection();
      });
    });

    careerSection.querySelectorAll('.career-row-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rowId;
        expandedRows[id] = !expandedRows[id];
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
