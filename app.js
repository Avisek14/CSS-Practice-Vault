// ============================================================
//  CSS PRACTICE VAULT — APP LOGIC
//  Renders questions + notes from data.js, handles search/filter
// ============================================================

(function () {
  'use strict';

  /* ── STATUS CONFIG ───────────────────────────────────── */
  const STATUS = {
    correct: { label: '✅ CORRECT', cls: 'status-correct' },
    wrong:   { label: '❌ WRONG',   cls: 'status-wrong'   },
    fixed:   { label: '🔧 FIXED',   cls: 'status-fixed'   },
    partial: { label: '⚠️ PARTIAL', cls: 'status-partial' }
  };

  /* ── BLOCK RENDERERS ─────────────────────────────────── */
  const BLOCK = {
    label:   (b) => `<div class="section-label">${b.content}</div>`,
    text:    (b) => `<div class="answer-text">${b.content}</div>`,
    correct: (b) => `<div class="highlight-correct">${b.content}</div>`,
    wrong:   (b) => `<div class="highlight-wrong">${b.content}</div>`,
    tip:     (b) => `<div class="highlight-tip">${b.content}</div>`,
    rule:    (b) => `<div class="highlight-rule">${b.content}</div>`,
    calc:    (b) => `<div class="calc-block">${b.content}</div>`,
  };

  /* ── RENDER QUESTIONS ────────────────────────────────── */
  function renderTopics() {
    const container = document.getElementById('topicsContainer');
    if (!container) return;

    let totalQ = 0;
    let html = '';

    VAULT_DATA.topics.forEach((topic, tIdx) => {
      const qCount = topic.questions.length;
      totalQ += qCount;
      const topicNum = String(tIdx + 1).padStart(2, '0');

      let cardsHtml = '';
      topic.questions.forEach((q, qIdx) => {
        const s = STATUS[q.status] || STATUS.correct;
        const tagsStr = (q.tags || []).join(' ');

        // Build code block
        const codeHtml = q.code
          ? `<div class="code-block">${escHtml(q.code)}</div>`
          : '';

        // Build answer blocks
        const blocksHtml = (q.blocks || [])
          .map(b => (BLOCK[b.type] ? BLOCK[b.type](b) : ''))
          .join('');

        cardsHtml += `
          <div class="q-card" data-status="${q.status}" data-text="${escAttr(tagsStr)} ${escAttr(q.text.toLowerCase())}">
            <div class="q-header" onclick="toggleCard(this)">
              <div class="q-num">Q${qIdx + 1}</div>
              <div class="q-text">${q.text}</div>
              <div class="status-badge ${s.cls}">${s.label}</div>
              <div class="toggle-arrow">▼</div>
            </div>
            <div class="q-body">
              ${codeHtml}
              ${blocksHtml}
            </div>
          </div>`;
      });

      html += `
        <div class="topic-section" data-topic="${escAttr(topic.id)}">
          <div class="topic-header">
            <div>
              <div class="topic-label">Topic ${topicNum}</div>
              <div class="topic-title">${topic.title}</div>
            </div>
            <div class="topic-line"></div>
            <div class="topic-count">${qCount} Question${qCount !== 1 ? 's' : ''}</div>
          </div>
          ${cardsHtml}
        </div>`;
    });

    // Placeholder for future topics
    html += `
      <div class="topic-section future-placeholder">
        <div class="topic-header">
          <div>
            <div class="topic-label">Topic ${String(VAULT_DATA.topics.length + 1).padStart(2, '0')}</div>
            <div class="topic-title">⏳ More Topics Coming...</div>
          </div>
          <div class="topic-line"></div>
          <div class="topic-count" style="color:var(--muted);border-color:var(--border);background:transparent">Flexbox, Grid, Positioning...</div>
        </div>
      </div>`;

    container.innerHTML = html;
    updateFooter(totalQ);
  }

  /* ── RENDER NOTES ────────────────────────────────────── */
  // FIX: renderNotes now builds the full wrapper HTML inside #notesSection
  // instead of looking for a pre-existing #notesGrid that didn't exist in index.html
  function renderNotes() {
    const section = document.getElementById('notesSection');
    if (!section) return;

    const notes = VAULT_DATA.notes || [];

    // Always build the full section skeleton first
    section.innerHTML = `
      <div class="notes-section-header">
        <div class="notes-section-title">
          <span class="icon">📌</span>
          <h2>Important Notes</h2>
        </div>
        <div class="notes-divider"></div>
        <span class="notes-count">${notes.length} note${notes.length !== 1 ? 's' : ''}</span>
      </div>
      <div class="notes-grid" id="notesGrid"></div>`;

    const grid = document.getElementById('notesGrid');

    if (notes.length === 0) {
      grid.innerHTML = `<p style="color:var(--muted);font-size:14px;padding:10px 0">No notes yet. Add some via the Admin portal!</p>`;
      return;
    }

    // Pinned first
    const sorted = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    grid.innerHTML = sorted.map(n => `
      <div class="note-card ${escHtml(n.color || 'purple')}">
        <div class="note-stripe"></div>
        ${n.pinned ? '<div class="note-pin">📌</div>' : ''}
        <div class="note-tag">${escHtml(n.tag || 'Note')}</div>
        <div class="note-title">${escHtml(n.title)}</div>
        <div class="note-content">${n.content}</div>
      </div>`).join('');
  }

  /* ── STATS BAR ───────────────────────────────────────── */
  function renderStats() {
    const bar = document.querySelector('.stats-bar');
    if (!bar || !VAULT_DATA.topics) return;

    let counts = { correct: 0, fixed: 0, wrong: 0, partial: 0 };
    VAULT_DATA.topics.forEach(t =>
      t.questions.forEach(q => { if (counts[q.status] !== undefined) counts[q.status]++; })
    );

    const total = Object.values(counts).reduce((a, b) => a + b, 0);

    bar.innerHTML = `
      <div class="stat"><div class="stat-dot" style="background:var(--correct)"></div>${counts.correct} Correct</div>
      <div class="stat"><div class="stat-dot" style="background:var(--fixed)"></div>${counts.fixed} Fixed</div>
      <div class="stat"><div class="stat-dot" style="background:var(--wrong)"></div>${counts.wrong} Wrong</div>
      <div class="stat"><div class="stat-dot" style="background:var(--partial)"></div>${counts.partial} Partial</div>
      <div class="stat" style="margin-left:auto"><div class="stat-dot" style="background:var(--accent)"></div>${total} Total</div>`;
  }

  /* ── FOOTER ──────────────────────────────────────────── */
  function updateFooter(totalQ) {
    const f = document.querySelector('footer');
    if (f) {
      // preserve the admin link already in the footer HTML
      const link = f.querySelector('a');
      f.childNodes[0].textContent = `css_practice_vault · ${totalQ} question${totalQ !== 1 ? 's' : ''} · keep grinding 🔥 · `;
    }
  }

  /* ── SEARCH + FILTER ─────────────────────────────────── */
  let activeFilter = 'all';

  function filterCards() {
    const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    let anyVisible = false;

    document.querySelectorAll('.q-card').forEach(card => {
      const text   = (card.dataset.text || '') + ' ' + card.innerText.toLowerCase();
      const status = card.dataset.status || '';
      const matchSearch = !query || text.includes(query);
      const matchFilter = activeFilter === 'all' || status === activeFilter;

      if (matchSearch && matchFilter) {
        card.style.display = '';
        anyVisible = true;
      } else {
        card.style.display = 'none';
        card.classList.remove('open');
      }
    });

    // Hide topic sections with no visible cards
    document.querySelectorAll('.topic-section:not(.future-placeholder)').forEach(sec => {
      const cards   = sec.querySelectorAll('.q-card');
      const visible = [...cards].some(c => c.style.display !== 'none');
      sec.style.display = visible ? '' : 'none';
    });

    const noRes = document.getElementById('noResults');
    if (noRes) noRes.style.display = anyVisible ? 'none' : 'block';
  }

  /* ── TOGGLE CARD ─────────────────────────────────────── */
  window.toggleCard = function (header) {
    header.parentElement.classList.toggle('open');
  };

  /* ── ESCAPE HELPERS ──────────────────────────────────── */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escAttr(str) {
    return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ── INIT ────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    renderTopics();
    renderNotes();
    renderStats();

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.addEventListener('input', filterCards);

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        filterCards();
      });
    });
  });

})();
