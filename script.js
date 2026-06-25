// ============================================
//  SCORE DATA
// ============================================
const candidates = [
  {
    id: 'mark',
    name: 'Mark',
    questions: [
      { id: 'mark_q5', label: 'Question 5', max: 3, scaleId: 'markQ5Scale', msgId: 'markQ5Msg' },
      { id: 'mark_q6', label: 'Question 6', max: 4, scaleId: 'markQ6Scale', msgId: 'markQ6Msg' },
      { id: 'mark_q7', label: 'Question 7', max: 4, scaleId: 'markQ7Scale', msgId: 'markQ7Msg' },
    ],
    summaryRowsId: 'markSummaryRows',
    totalId: 'markTotal',
  },
  {
    id: 'jerry',
    name: 'Jerry',
    questions: [
      { id: 'jerry_q5', label: 'Question 5', max: 3, scaleId: 'jerryQ5Scale', msgId: 'jerryQ5Msg' },
      { id: 'jerry_q6', label: 'Question 6', max: 4, scaleId: 'jerryQ6Scale', msgId: 'jerryQ6Msg' },
      { id: 'jerry_q7', label: 'Question 7', max: 4, scaleId: 'jerryQ7Scale', msgId: 'jerryQ7Msg' },
    ],
    summaryRowsId: 'jerrySummaryRows',
    totalId: 'jerryTotal',
  }
];

// In-memory score store — no localStorage needed for portfolio demo
const scores = {};

// ============================================
//  BUILD RATING SCALES
// ============================================
function buildScales() {
  candidates.forEach(candidate => {
    candidate.questions.forEach(q => {
      const scaleEl = document.getElementById(q.scaleId);
      if (!scaleEl) return;

      for (let i = 1; i <= q.max; i++) {
        const btn = document.createElement('button');
        btn.className = 'score-btn';
        btn.dataset.value = i;
        btn.innerHTML = `<span class="pts">${i}</span><span class="label">${i === 1 ? 'pt' : 'pts'}</span>`;

        btn.addEventListener('click', () => {
          // Deselect siblings
          scaleEl.querySelectorAll('.score-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');

          // Save score
          scores[q.id] = i;

          // Show saved message
          const msg = document.getElementById(q.msgId);
          if (msg) msg.classList.add('show');

          // Update summary and comparison
          updateSummary(candidate);
          updateComparison();
        });

        scaleEl.appendChild(btn);
      }
    });
  });
}

// ============================================
//  UPDATE SUMMARY
// ============================================
function updateSummary(candidate) {
  const rowsEl = document.getElementById(candidate.summaryRowsId);
  const totalEl = document.getElementById(candidate.totalId);
  if (!rowsEl || !totalEl) return;

  rowsEl.innerHTML = '';
  let total = 0;
  let allScored = true;

  candidate.questions.forEach(q => {
    const score = scores[q.id] ?? null;
    if (score === null) allScored = false;
    else total += score;

    const row = document.createElement('div');
    row.className = 'summary-row' + (score === null ? ' missing' : '');
    row.innerHTML = `
      <div>
        <div class="row-label">${q.label}</div>
        <div class="row-max">out of ${q.max} pts</div>
      </div>
      <div class="row-score">${score !== null ? score : '—'}</div>
    `;
    rowsEl.appendChild(row);
  });

  totalEl.textContent = allScored ? total : '—';
}

// ============================================
//  BUILD & UPDATE COMPARISON
// ============================================
function buildComparison() {
  const grid = document.getElementById('comparisonGrid');
  if (!grid) return;
  grid.innerHTML = '';

  candidates.forEach(candidate => {
    const card = document.createElement('div');
    card.className = 'comp-card';
    card.id = `comp-${candidate.id}`;
    card.innerHTML = `
      <div class="comp-header">
        <div class="comp-name">${candidate.name}</div>
        <div class="comp-total" id="compTotal-${candidate.id}">—</div>
        <div class="comp-max">out of 11 pts</div>
      </div>
      <div class="comp-body" id="compBody-${candidate.id}"></div>
    `;
    grid.appendChild(card);
  });

  updateComparison();
}

function updateComparison() {
  candidates.forEach(candidate => {
    const totalEl = document.getElementById(`compTotal-${candidate.id}`);
    const bodyEl = document.getElementById(`compBody-${candidate.id}`);
    if (!totalEl || !bodyEl) return;

    bodyEl.innerHTML = '';
    let total = 0;
    let allScored = true;

    candidate.questions.forEach(q => {
      const score = scores[q.id] ?? null;
      if (score === null) allScored = false;
      else total += score;

      const row = document.createElement('div');
      row.className = 'comp-row';
      row.innerHTML = `
        <span class="comp-q">${q.label} <span>/ ${q.max}</span></span>
        <span class="comp-val ${score === null ? 'missing' : ''}">${score !== null ? score : '—'}</span>
      `;
      bodyEl.appendChild(row);
    });

    totalEl.textContent = allScored ? total : '—';
  });
}

// ============================================
//  RESET
// ============================================
function resetAll() {
  // Clear score store
  Object.keys(scores).forEach(key => delete scores[key]);

  // Clear all button selections
  document.querySelectorAll('.score-btn').forEach(btn => btn.classList.remove('selected'));

  // Hide all saved messages
  document.querySelectorAll('.saved-msg').forEach(msg => msg.classList.remove('show'));

  // Rebuild summaries and comparison
  candidates.forEach(candidate => updateSummary(candidate));
  updateComparison();
}

// ============================================
//  INIT
// ============================================
function init() {
  buildScales();

  // Initial summary render (all dashes)
  candidates.forEach(candidate => updateSummary(candidate));

  // Build comparison
  buildComparison();

  // Reset button
  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetAll);
}

document.addEventListener('DOMContentLoaded', init);
