// /* ──────────────────────────────────────────
//    STATE
// ────────────────────────────────────────── */
// let txns    = JSON.parse(localStorage.getItem('ft2_txns') || '[]');
// let budget  = parseFloat(localStorage.getItem('ft2_budget') || '0');
// let curr    = localStorage.getItem('ft2_curr') || '₹';
// let theme   = localStorage.getItem('ft2_theme') || 'dark';
// let txnType = 'expense';
// let sortDir = 'desc';
// let editId  = null;
// let delTarget = null;
// const charts = {};

// const CATS = {
//   food:          { label:'Food & Dining',   icon:'🍔', color:'#f59e0b' },
//   transport:     { label:'Transport',       icon:'🚗', color:'#3b82f6' },
//   shopping:      { label:'Shopping',        icon:'🛍️', color:'#ec4899' },
//   health:        { label:'Health',          icon:'💊', color:'#10b981' },
//   utilities:     { label:'Utilities',       icon:'⚡', color:'#f97316' },
//   education:     { label:'Education',       icon:'📚', color:'#8b5cf6' },
//   entertainment: { label:'Entertainment',   icon:'🎬', color:'#06b6d4' },
//   income:        { label:'Income',          icon:'💰', color:'#10b981' },
//   other:         { label:'Other',           icon:'📦', color:'#64748b' },
// };

// /* ──────────────────────────────────────────
//    INIT
// ────────────────────────────────────────── */
// document.addEventListener('DOMContentLoaded', () => {
//   applyTheme(theme);
//   document.getElementById('f-date').value = today();
//   document.getElementById('curr-sel').value = curr;
//   document.getElementById('month-pill').textContent =
//     new Date().toLocaleString('default', { month:'long', year:'numeric' });
//   if (!localStorage.getItem('ft2_seen')) {
//     document.getElementById('tut-overlay').style.display = 'flex';
//   } else {
//     document.getElementById('tut-overlay').style.display = 'none';
//   }
//   refresh();
// });

// const today  = () => new Date().toISOString().split('T')[0];
// const uid    = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
// const fmt    = n => parseFloat(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
// const save   = () => localStorage.setItem('ft2_txns', JSON.stringify(txns));
// const esc    = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

// /* ──────────────────────────────────────────
//    TUTORIAL
// ────────────────────────────────────────── */
// function closeTutorial() {
//   localStorage.setItem('ft2_seen', '1');
//   document.getElementById('tut-overlay').style.display = 'none';
// }
// function showTutorial() {
//   document.getElementById('tut-overlay').style.display = 'flex';
// }

// /* ──────────────────────────────────────────
//    THEME
// ────────────────────────────────────────── */
// function applyTheme(t) {
//   theme = t;
//   document.documentElement.setAttribute('data-theme', t);
//   localStorage.setItem('ft2_theme', t);
//   const dark = t === 'dark';
//   document.getElementById('theme-ico').textContent = dark ? '☀️' : '🌙';
//   document.getElementById('theme-lbl').textContent = dark ? 'Light Mode' : 'Dark Mode';
//   const dt = document.getElementById('dark-toggle');
//   if (dt) dark ? dt.classList.add('on') : dt.classList.remove('on');
//   rebuildCharts();
// }
// function toggleTheme() { applyTheme(theme === 'dark' ? 'light' : 'dark'); }

// /* ──────────────────────────────────────────
//    CURRENCY
// ────────────────────────────────────────── */
// function setCurrency(v) {
//   curr = v;
//   localStorage.setItem('ft2_curr', v);
//   refresh();
//   toast('✅', `Currency changed to ${v}`);
// }

// /* ──────────────────────────────────────────
//    NAVIGATION
// ────────────────────────────────────────── */
// function gotoPage(id, el) {
//   document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
//   document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
//   document.getElementById('page-' + id).classList.add('active');
//   if (el) el.classList.add('active');
//   const titles = { dashboard:'Dashboard', analytics:'Analytics', budgets:'Budget Manager', settings:'Settings' };
//   document.getElementById('topbar-title').textContent = titles[id] || 'FinTrack Pro';
//   closeSidebar();
//   if (id === 'analytics') { setTimeout(rebuildCharts, 50); }
//   refresh();
// }
// function openSidebar()  { document.getElementById('sidebar').classList.add('open'); document.getElementById('sb-ov').classList.add('open'); }
// function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sb-ov').classList.remove('open'); }
// function focusForm()    { document.getElementById('form-panel').scrollIntoView({ behavior:'smooth' }); switchTab('add'); }

// /* ──────────────────────────────────────────
//    FORM TABS
// ────────────────────────────────────────── */
// function switchTab(tab) {
//   const isAdd = tab === 'add';
//   document.getElementById('tab-add').classList.toggle('active', isAdd);
//   document.getElementById('tab-budget').classList.toggle('active', !isAdd);
//   document.getElementById('body-add').style.display    = isAdd ? 'block' : 'none';
//   document.getElementById('body-budget').style.display = isAdd ? 'none' : 'block';
// }

// /* ──────────────────────────────────────────
//    TRANSACTION TYPE
// ────────────────────────────────────────── */
// function setType(t) {
//   txnType = t;
//   document.getElementById('btn-expense').classList.toggle('active', t === 'expense');
//   document.getElementById('btn-income').classList.toggle('active', t === 'income');
//   updateSubmitBtn();
// }
// function updateSubmitBtn() {
//   const btn = document.getElementById('submit-btn');
//   if (editId) {
//     btn.textContent = 'Update Transaction';
//     btn.className = 'submit-btn edt-btn';
//   } else if (txnType === 'income') {
//     btn.textContent = 'Add Income';
//     btn.className = 'submit-btn inc-btn';
//   } else {
//     btn.textContent = 'Add Expense';
//     btn.className = 'submit-btn exp-btn';
//   }
// }

// /* ──────────────────────────────────────────
//    FORM SUBMIT
// ────────────────────────────────────────── */
// function submitForm() {
//   const title  = document.getElementById('f-title').value.trim();
//   const amount = parseFloat(document.getElementById('f-amount').value);
//   const date   = document.getElementById('f-date').value;
//   const cat    = document.getElementById('f-category').value;
//   const note   = document.getElementById('f-note').value.trim();
//   if (!title)          { toast('⚠️', 'Please enter a title.'); return; }
//   if (!amount || amount <= 0) { toast('⚠️', 'Enter a valid amount (> 0).'); return; }
//   if (!date)           { toast('⚠️', 'Please pick a date.'); return; }
//   if (!cat)            { toast('⚠️', 'Please select a category.'); return; }

//   if (editId) {
//     const i = txns.findIndex(t => t.id === editId);
//     if (i > -1) txns[i] = { ...txns[i], title, amount, date, cat, note, type: txnType };
//     editId = null;
//     cancelEdit();
//     toast('✏️', 'Transaction updated!');
//   } else {
//     txns.push({ id: uid(), title, amount, date, cat, note, type: txnType, createdAt: Date.now() });
//     toast('✅', txnType === 'income' ? 'Income added!' : 'Expense added!');
//   }
//   save(); refresh(); resetForm();
// }

// function resetForm() {
//   document.getElementById('f-title').value    = '';
//   document.getElementById('f-amount').value   = '';
//   document.getElementById('f-date').value     = today();
//   document.getElementById('f-category').value = '';
//   document.getElementById('f-note').value     = '';
// }

// function editTxn(id) {
//   const t = txns.find(x => x.id === id);
//   if (!t) return;
//   editId = id;
//   setType(t.type || 'expense');
//   document.getElementById('f-title').value    = t.title;
//   document.getElementById('f-amount').value   = t.amount;
//   document.getElementById('f-date').value     = t.date;
//   document.getElementById('f-category').value = t.cat;
//   document.getElementById('f-note').value     = t.note || '';
//   updateSubmitBtn();
//   document.getElementById('cancel-btn').style.display = 'block';
//   switchTab('add');
//   document.getElementById('form-panel').scrollIntoView({ behavior: 'smooth' });
// }

// function cancelEdit() {
//   editId = null;
//   resetForm();
//   document.getElementById('cancel-btn').style.display = 'none';
//   setType('expense');
//   updateSubmitBtn();
// }

// /* ──────────────────────────────────────────
//    DELETE
// ────────────────────────────────────────── */
// function deleteTxn(id) {
//   delTarget = id;
//   document.getElementById('confirm-modal').classList.add('open');
//   document.getElementById('confirm-btn').onclick = () => {
//     txns = txns.filter(t => t.id !== delTarget);
//     save(); refresh(); closeModal();
//     toast('🗑️', 'Transaction deleted.');
//   };
// }
// function closeModal() {
//   document.getElementById('confirm-modal').classList.remove('open');
//   delTarget = null;
// }

// /* ──────────────────────────────────────────
//    BUDGET
// ────────────────────────────────────────── */
// function setBudget() {
//   const v = parseFloat(document.getElementById('b-in').value);
//   if (isNaN(v) || v < 0) { toast('⚠️', 'Enter a valid budget amount.'); return; }
//   budget = v;
//   localStorage.setItem('ft2_budget', v);
//   refresh();
//   toast('🎯', `Budget set to ${curr}${fmt(v)}`);
// }
// function setBudget2() {
//   const v = parseFloat(document.getElementById('b2-in').value);
//   if (isNaN(v) || v < 0) { toast('⚠️', 'Enter a valid budget amount.'); return; }
//   budget = v;
//   localStorage.setItem('ft2_budget', v);
//   document.getElementById('b-in').value = v || '';
//   refresh();
//   toast('🎯', `Budget set to ${curr}${fmt(v)}`);
// }
// function resetBudget() {
//   budget = 0;
//   localStorage.setItem('ft2_budget', '0');
//   refresh();
//   toast('✅', 'Budget reset to 0.');
// }

// /* ──────────────────────────────────────────
//    SORT
// ────────────────────────────────────────── */
// function toggleSort() {
//   sortDir = sortDir === 'desc' ? 'asc' : 'desc';
//   document.getElementById('sort-btn').className = 'sort-btn ' + sortDir;
//   renderList();
// }

// /* ──────────────────────────────────────────
//    RENDER LIST
// ────────────────────────────────────────── */
// function renderList() {
//   const q  = document.getElementById('search-in').value.toLowerCase();
//   const cf = document.getElementById('f-cat').value;
//   const tf = document.getElementById('f-type').value;

//   const filtered = txns.filter(t => {
//     const mq = t.title.toLowerCase().includes(q) || (t.note||'').toLowerCase().includes(q) || t.cat.includes(q);
//     const mc = !cf || t.cat === cf;
//     const mt = !tf || t.type === tf;
//     return mq && mc && mt;
//   }).sort((a, b) => {
//     const d = new Date(b.date) - new Date(a.date);
//     return sortDir === 'desc' ? d : -d;
//   });

//   document.getElementById('txn-badge').textContent = filtered.length;
//   const el = document.getElementById('txn-list');

//   if (!filtered.length) {
//     el.innerHTML = `<div class="txn-empty"><div class="ei">📭</div><p>No transactions found.<br>Add one using the form!</p></div>`;
//     return;
//   }

//   // Group by date
//   const groups = {};
//   filtered.forEach(t => { groups[t.date] = groups[t.date] || []; groups[t.date].push(t); });
//   const dateKeys = Object.keys(groups).sort((a, b) => sortDir === 'desc' ? new Date(b) - new Date(a) : new Date(a) - new Date(b));

//   let html = '';
//   dateKeys.forEach(dk => {
//     html += `<div class="txn-date-group">${labelDate(dk)}</div>`;
//     groups[dk].forEach(t => {
//       const cat = CATS[t.cat] || CATS.other;
//       const isInc = t.type === 'income';
//       html += `<div class="txn-item">
//         <div class="txn-ico" style="background:${cat.color}22;color:${cat.color}">${cat.icon}</div>
//         <div class="txn-info">
//           <div class="txn-title">${esc(t.title)}</div>
//           <div class="txn-meta">
//             <span class="txn-tag" style="background:${cat.color}22;color:${cat.color}">${cat.label}</span>
//             <span class="txn-date-lbl">${fmtDate(t.date)}</span>
//             ${t.note ? `<span class="txn-note">${esc(t.note)}</span>` : ''}
//           </div>
//         </div>
//         <div class="txn-amt ${isInc ? 'pos' : 'neg'}">${isInc ? '+' : '-'}${curr}${fmt(t.amount)}</div>
//         <div class="txn-acts">
//           <button class="txn-btn edit" onclick="editTxn('${t.id}')" title="Edit">✏️</button>
//           <button class="txn-btn del" onclick="deleteTxn('${t.id}')" title="Delete">🗑️</button>
//         </div>
//       </div>`;
//     });
//   });
//   el.innerHTML = html;
// }

// function labelDate(d) {
//   const t = today();
//   const y = new Date(); y.setDate(y.getDate() - 1);
//   const yy = y.toISOString().split('T')[0];
//   if (d === t)  return 'Today';
//   if (d === yy) return 'Yesterday';
//   return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
// }
// function fmtDate(d) {
//   return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
// }

// /* ──────────────────────────────────────────
//    RENDER SUMMARY
// ────────────────────────────────────────── */
// function renderSummary() {
//   const expenses = txns.filter(t => t.type === 'expense');
//   const incomes  = txns.filter(t => t.type === 'income');
//   const spent    = expenses.reduce((s, t) => s + t.amount, 0);
//   const income   = incomes.reduce((s, t)  => s + t.amount, 0);
//   const pct      = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
//   const remaining = budget > 0 ? Math.max(budget - spent, 0) : income - spent;

//   document.getElementById('s-budget').textContent    = `${curr}${fmt(budget)}`;
//   document.getElementById('s-spent').textContent     = `${curr}${fmt(spent)}`;
//   document.getElementById('s-income').textContent    = `${curr}${fmt(income)}`;
//   document.getElementById('s-remaining').textContent = `${curr}${fmt(remaining)}`;
//   document.getElementById('s-spent-sub').textContent   = `${expenses.length} expense${expenses.length !== 1 ? 's' : ''} logged`;
//   document.getElementById('s-income-sub').textContent  = `${incomes.length} income entr${incomes.length !== 1 ? 'ies' : 'y'}`;
//   document.getElementById('s-remaining-sub').textContent = budget > 0
//     ? (spent > budget ? '⚠️ Over budget!' : `${Math.round(100 - pct)}% of budget left`)
//     : 'Net balance (income - spent)';

//   document.getElementById('bm-spent').textContent  = `${curr}${fmt(spent)}`;
//   document.getElementById('bm-budget').textContent = `${curr}${fmt(budget)}`;
//   document.getElementById('bm-left').textContent   = `${curr}${fmt(Math.max(budget - spent, 0))}`;
//   const bar = document.getElementById('budget-bar');
//   bar.style.width = pct + '%';
//   bar.className = 'bar-fill' + (pct >= 90 ? ' danger' : pct >= 75 ? ' warn' : '');
//   document.getElementById('bar-pct').textContent = budget > 0
//     ? `${Math.round(pct)}% of budget used — ${curr}${fmt(Math.max(budget - spent, 0))} remaining`
//     : 'Set a budget above to track your spending progress';

//   document.getElementById('bdb-value').textContent = `${curr}${fmt(budget)}`;
//   document.getElementById('b-in').value  = budget || '';
//   document.getElementById('b2-in').value = budget || '';

//   // Budgets page
//   const b2b = document.getElementById('b2-bar');
//   if (b2b) { b2b.style.width = pct + '%'; b2b.className = 'bar-fill' + (pct >= 90 ? ' danger' : pct >= 75 ? ' warn' : ''); }
//   const b2s = document.getElementById('b2-spent');   if (b2s) b2s.textContent = `${curr}${fmt(spent)}`;
//   const b2bu = document.getElementById('b2-budget'); if (b2bu) b2bu.textContent = `${curr}${fmt(budget)}`;
//   const b2p = document.getElementById('b2-pct');     if (b2p) b2p.textContent = budget > 0 ? Math.round(pct) + '%' : '—';

//   renderCatBars(expenses);
// }

// function renderCatBars(expenses) {
//   const el = document.getElementById('cat-bar-list');
//   if (!el) return;
//   const totals = {};
//   expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
//   const max = Math.max(...Object.values(totals), 1);
//   const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
//   if (!sorted.length) { el.innerHTML = '<p style="font-size:.83rem;color:var(--text3)">No expense data yet.</p>'; return; }
//   el.innerHTML = sorted.map(([k, v]) => {
//     const cat = CATS[k] || CATS.other;
//     const pct = Math.round((v / max) * 100);
//     return `<div class="cat-bar-item">
//       <span class="cbi-icon">${cat.icon}</span>
//       <span class="cbi-name" style="color:${cat.color}">${cat.label}</span>
//       <div class="cbi-track"><div class="cbi-fill" style="width:${pct}%;background:${cat.color}"></div></div>
//       <span class="cbi-amt">${curr}${fmt(v)}</span>
//     </div>`;
//   }).join('');
// }

// /* ──────────────────────────────────────────
//    CHARTS
// ────────────────────────────────────────── */
// function ctTheme() {
//   const light = theme === 'light';
//   return { grid: light ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)', text: '#64748b', bg: light ? '#fff' : '#111827' };
// }
// function killChart(k) { if (charts[k]) { charts[k].destroy(); delete charts[k]; } }

// function buildMiniDonut() {
//   killChart('mini');
//   const expenses = txns.filter(t => t.type === 'expense');
//   const totals = {};
//   expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
//   const keys = Object.keys(totals);
//   const ctx = document.getElementById('mini-donut');
//   if (!ctx) return;
//   if (!keys.length) {
//     const c = ctx.getContext('2d');
//     c.clearRect(0, 0, ctx.width, ctx.height);
//     c.fillStyle = '#64748b'; c.font = '13px Plus Jakarta Sans'; c.textAlign = 'center';
//     c.fillText('Add expenses to see breakdown', ctx.width / 2, ctx.height / 2);
//     return;
//   }
//   charts['mini'] = new Chart(ctx, {
//     type: 'doughnut',
//     data: {
//       labels: keys.map(k => CATS[k]?.label || k),
//       datasets: [{ data: Object.values(totals), backgroundColor: keys.map(k => CATS[k]?.color || '#64748b'), borderWidth: 2, borderColor: ctTheme().bg, hoverOffset: 5 }]
//     },
//     options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom', labels: { color: ctTheme().text, font: { family: 'Plus Jakarta Sans', size: 10 }, padding: 7, boxWidth: 10 } } } }
//   });
// }

// function buildDonut() {
//   killChart('donut');
//   const expenses = txns.filter(t => t.type === 'expense');
//   const totals = {};
//   expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
//   const keys = Object.keys(totals);
//   const ctx = document.getElementById('donut-chart');
//   if (!ctx) return;
//   if (!keys.length) return;
//   charts['donut'] = new Chart(ctx, {
//     type: 'doughnut',
//     data: {
//       labels: keys.map(k => CATS[k]?.label || k),
//       datasets: [{ data: Object.values(totals), backgroundColor: keys.map(k => CATS[k]?.color || '#64748b'), borderWidth: 2, borderColor: ctTheme().bg, hoverOffset: 8 }]
//     },
//     options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: ctTheme().text, font: { family: 'Plus Jakarta Sans', size: 11 }, padding: 10, boxWidth: 11 } } } }
//   });
// }

// function buildBar() {
//   killChart('bar');
//   const days = [];
//   for (let i = 6; i >= 0; i--) {
//     const d = new Date(); d.setDate(d.getDate() - i);
//     days.push(d.toISOString().split('T')[0]);
//   }
//   const totals = {};
//   days.forEach(d => { totals[d] = 0; });
//   txns.filter(t => t.type === 'expense').forEach(t => { if (totals[t.date] !== undefined) totals[t.date] += t.amount; });
//   const labels = days.map(d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }));
//   const ctx = document.getElementById('bar-chart');
//   if (!ctx) return;
//   const ct = ctTheme();
//   const g = ctx.getContext('2d').createLinearGradient(0, 0, 0, 230);
//   g.addColorStop(0, 'rgba(244,63,94,0.85)'); g.addColorStop(1, 'rgba(244,63,94,0.1)');
//   charts['bar'] = new Chart(ctx, {
//     type: 'bar',
//     data: { labels, datasets: [{ label: `Spent (${curr})`, data: Object.values(totals), backgroundColor: g, borderRadius: 7, borderSkipped: false }] },
//     options: {
//       responsive: true, maintainAspectRatio: false,
//       plugins: { legend: { display: false } },
//       scales: {
//         x: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 } } },
//         y: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 }, callback: v => curr + fmt(v) }, beginAtZero: true }
//       }
//     }
//   });
// }

// function buildLine() {
//   killChart('line');
//   const months = {};
//   txns.filter(t => t.type === 'expense').forEach(t => {
//     const m = t.date.slice(0, 7);
//     months[m] = (months[m] || 0) + t.amount;
//   });
//   const keys = Object.keys(months).sort().slice(-6);
//   const labels = keys.map(k => { const [y, m] = k.split('-'); return new Date(y, m - 1).toLocaleString('default', { month: 'short', year: '2-digit' }); });
//   const data = keys.map(k => months[k]);
//   const ctx = document.getElementById('line-chart');
//   if (!ctx) return;
//   const ct = ctTheme();
//   const g = ctx.getContext('2d').createLinearGradient(0, 0, 0, 260);
//   g.addColorStop(0, 'rgba(59,130,246,0.35)'); g.addColorStop(1, 'rgba(59,130,246,0.02)');
//   charts['line'] = new Chart(ctx, {
//     type: 'line',
//     data: { labels, datasets: [{ label: `Monthly Spend (${curr})`, data, borderColor: '#3b82f6', backgroundColor: g, borderWidth: 2.5, pointBackgroundColor: '#3b82f6', pointRadius: 5, pointHoverRadius: 7, tension: .4, fill: true }] },
//     options: {
//       responsive: true, maintainAspectRatio: false,
//       plugins: { legend: { display: false } },
//       scales: {
//         x: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 } } },
//         y: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 }, callback: v => curr + fmt(v) }, beginAtZero: true }
//       }
//     }
//   });
// }

// function buildCatGrid() {
//   const el = document.getElementById('cat-grid');
//   if (!el) return;
//   const expenses = txns.filter(t => t.type === 'expense');
//   const totals = {}; const counts = {};
//   expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; counts[t.cat] = (counts[t.cat] || 0) + 1; });
//   if (!Object.keys(totals).length) { el.innerHTML = '<p style="font-size:.83rem;color:var(--text3)">No expense data yet.</p>'; return; }
//   el.innerHTML = Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([k, v]) => {
//     const cat = CATS[k] || CATS.other;
//     return `<div class="cat-card">
//       <div class="cat-card-top"><div class="cat-card-icon" style="background:${cat.color}22;color:${cat.color}">${cat.icon}</div><div class="cat-card-name">${cat.label}</div></div>
//       <div class="cat-card-amt" style="color:${cat.color}">${curr}${fmt(v)}</div>
//       <div class="cat-card-cnt">${counts[k]} transaction${counts[k] !== 1 ? 's' : ''}</div>
//     </div>`;
//   }).join('');
// }

// function rebuildCharts() {
//   buildMiniDonut();
//   buildDonut(); buildBar(); buildLine(); buildCatGrid();
// }

// /* ──────────────────────────────────────────
//    EXPORT
// ────────────────────────────────────────── */
// function exportCSV() {
//   if (!txns.length) { toast('⚠️', 'No transactions to export.'); return; }
//   const rows = [['Title', 'Amount', 'Type', 'Category', 'Date', 'Note']];
//   txns.forEach(t => rows.push([`"${t.title}"`, t.amount, t.type, CATS[t.cat]?.label || t.cat, t.date, `"${t.note || ''}"`]));
//   dl('fintrack_' + today() + '.csv', rows.map(r => r.join(',')).join('\n'), 'text/csv');
//   toast('📤', 'Exported as CSV!');
// }
// function exportJSON() {
//   if (!txns.length) { toast('⚠️', 'No transactions to export.'); return; }
//   dl('fintrack_' + today() + '.json', JSON.stringify({ budget, currency: curr, transactions: txns }, null, 2), 'application/json');
//   toast('📤', 'Exported as JSON!');
// }
// function dl(name, data, type) {
//   const a = document.createElement('a');
//   a.href = URL.createObjectURL(new Blob([data], { type }));
//   a.download = name; a.click();
// }

// /* ──────────────────────────────────────────
//    CLEAR ALL
// ────────────────────────────────────────── */
// function clearAll() {
//   if (confirm('Delete ALL transactions? Cannot be undone!')) {
//     txns = []; save(); refresh(); toast('🗑️', 'All data cleared.');
//   }
// }

// /* ──────────────────────────────────────────
//    TOAST
// ────────────────────────────────────────── */
// let toastTimer;
// function toast(icon, msg) {
//   clearTimeout(toastTimer);
//   document.getElementById('toast-ico').textContent = icon;
//   document.getElementById('toast-txt').textContent = msg;
//   document.getElementById('toast').classList.add('show');
//   toastTimer = setTimeout(hideToast, 3500);
// }
// function hideToast() { document.getElementById('toast').classList.remove('show'); }

// /* ──────────────────────────────────────────
//    REFRESH
// ────────────────────────────────────────── */
// function refresh() {
//   renderSummary();
//   renderList();
//   buildMiniDonut();
//   if (document.getElementById('page-analytics').classList.contains('active')) {
//     buildDonut(); buildBar(); buildLine(); buildCatGrid();
//   }
// }

















/* ──────────────────────────────────────────
   STATE & CONFIG
────────────────────────────────────────── */
// Change this version (e.g., '1.1') whenever you want to force the tutorial to show again for everyone
const APP_VERSION = '1.0'; 

let txns    = JSON.parse(localStorage.getItem('ft2_txns') || '[]');
let budget  = parseFloat(localStorage.getItem('ft2_budget') || '0');
let curr    = localStorage.getItem('ft2_curr') || '₹';
let theme   = localStorage.getItem('ft2_theme') || 'dark';
let txnType = 'expense';
let sortDir = 'desc';
let editId  = null;
let delTarget = null;
const charts = {};

const CATS = {
  food:          { label:'Food & Dining',   icon:'🍔', color:'#f59e0b' },
  transport:     { label:'Transport',       icon:'🚗', color:'#3b82f6' },
  shopping:      { label:'Shopping',        icon:'🛍️', color:'#ec4899' },
  health:        { label:'Health',          icon:'💊', color:'#10b981' },
  utilities:     { label:'Utilities',       icon:'⚡', color:'#f97316' },
  education:     { label:'Education',       icon:'📚', color:'#8b5cf6' },
  entertainment: { label:'Entertainment',   icon:'🎬', color:'#06b6d4' },
  income:        { label:'Income',          icon:'💰', color:'#10b981' },
  other:         { label:'Other',           icon:'📦', color:'#64748b' },
};

/* ──────────────────────────────────────────
   INIT
────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(theme);
  document.getElementById('f-date').value = today();
  document.getElementById('curr-sel').value = curr;
  
  // Set month label
  document.getElementById('month-pill').textContent =
    new Date().toLocaleString('default', { month:'long', year:'numeric' });

  // TUTORIAL LOGIC: Show if never seen OR if version has changed
  const seenVersion = localStorage.getItem('ft2_seen_version');
  if (seenVersion !== APP_VERSION) {
    document.getElementById('tut-overlay').style.display = 'flex';
  } else {
    document.getElementById('tut-overlay').style.display = 'none';
  }

  refresh();
});

const today  = () => new Date().toISOString().split('T')[0];
const uid    = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const fmt    = n => parseFloat(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const save   = () => localStorage.setItem('ft2_txns', JSON.stringify(txns));
const esc    = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ──────────────────────────────────────────
   TUTORIAL
────────────────────────────────────────── */
function closeTutorial() {
  // Save current version so user doesn't see it again until you change APP_VERSION
  localStorage.setItem('ft2_seen_version', APP_VERSION);
  document.getElementById('tut-overlay').style.display = 'none';
}

function showTutorial() {
  document.getElementById('tut-overlay').style.display = 'flex';
}

/* ──────────────────────────────────────────
   THEME
────────────────────────────────────────── */
function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('ft2_theme', t);
  const dark = t === 'dark';
  
  const themeIco = document.getElementById('theme-ico');
  const themeLbl = document.getElementById('theme-lbl');
  if(themeIco) themeIco.textContent = dark ? '☀️' : '🌙';
  if(themeLbl) themeLbl.textContent = dark ? 'Light Mode' : 'Dark Mode';
  
  const dt = document.getElementById('dark-toggle');
  if (dt) dark ? dt.classList.add('on') : dt.classList.remove('on');
  rebuildCharts();
}

function toggleTheme() { applyTheme(theme === 'dark' ? 'light' : 'dark'); }

/* ──────────────────────────────────────────
   CURRENCY
────────────────────────────────────────── */
function setCurrency(v) {
  curr = v;
  localStorage.setItem('ft2_curr', v);
  refresh();
  toast('✅', `Currency changed to ${v}`);
}

/* ──────────────────────────────────────────
   NAVIGATION
────────────────────────────────────────── */
function gotoPage(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  
  const targetPage = document.getElementById('page-' + id);
  if(targetPage) targetPage.classList.add('active');
  if (el) el.classList.add('active');
  
  const titles = { dashboard:'Dashboard', analytics:'Analytics', budgets:'Budget Manager', settings:'Settings' };
  document.getElementById('topbar-title').textContent = titles[id] || 'FinTrack Pro';
  
  closeSidebar();
  if (id === 'analytics') { setTimeout(rebuildCharts, 50); }
  refresh();
}

function openSidebar()  { 
    document.getElementById('sidebar').classList.add('open'); 
    document.getElementById('sb-ov').classList.add('open'); 
}

function closeSidebar() { 
    document.getElementById('sidebar').classList.remove('open'); 
    document.getElementById('sb-ov').classList.remove('open'); 
}

function focusForm() { 
    document.getElementById('form-panel').scrollIntoView({ behavior:'smooth' }); 
    switchTab('add'); 
}

/* ──────────────────────────────────────────
   FORM TABS
────────────────────────────────────────── */
function switchTab(tab) {
  const isAdd = tab === 'add';
  document.getElementById('tab-add').classList.toggle('active', isAdd);
  document.getElementById('tab-budget').classList.toggle('active', !isAdd);
  document.getElementById('body-add').style.display    = isAdd ? 'block' : 'none';
  document.getElementById('body-budget').style.display = isAdd ? 'none' : 'block';
}

/* ──────────────────────────────────────────
   TRANSACTION TYPE
────────────────────────────────────────── */
function setType(t) {
  txnType = t;
  document.getElementById('btn-expense').classList.toggle('active', t === 'expense');
  document.getElementById('btn-income').classList.toggle('active', t === 'income');
  updateSubmitBtn();
}

function updateSubmitBtn() {
  const btn = document.getElementById('submit-btn');
  if (editId) {
    btn.textContent = 'Update Transaction';
    btn.className = 'submit-btn edt-btn';
  } else if (txnType === 'income') {
    btn.textContent = 'Add Income';
    btn.className = 'submit-btn inc-btn';
  } else {
    btn.textContent = 'Add Expense';
    btn.className = 'submit-btn exp-btn';
  }
}

/* ──────────────────────────────────────────
   FORM SUBMIT
────────────────────────────────────────── */
function submitForm() {
  const title  = document.getElementById('f-title').value.trim();
  const amount = parseFloat(document.getElementById('f-amount').value);
  const date   = document.getElementById('f-date').value;
  const cat    = document.getElementById('f-category').value;
  const note   = document.getElementById('f-note').value.trim();
  
  if (!title)          { toast('⚠️', 'Please enter a title.'); return; }
  if (!amount || amount <= 0) { toast('⚠️', 'Enter a valid amount (> 0).'); return; }
  if (!date)           { toast('⚠️', 'Please pick a date.'); return; }
  if (!cat)            { toast('⚠️', 'Please select a category.'); return; }

  if (editId) {
    const i = txns.findIndex(t => t.id === editId);
    if (i > -1) txns[i] = { ...txns[i], title, amount, date, cat, note, type: txnType };
    editId = null;
    cancelEdit();
    toast('✏️', 'Transaction updated!');
  } else {
    txns.push({ id: uid(), title, amount, date, cat, note, type: txnType, createdAt: Date.now() });
    toast('✅', txnType === 'income' ? 'Income added!' : 'Expense added!');
  }
  save(); refresh(); resetForm();
}

function resetForm() {
  document.getElementById('f-title').value    = '';
  document.getElementById('f-amount').value   = '';
  document.getElementById('f-date').value     = today();
  document.getElementById('f-category').value = '';
  document.getElementById('f-note').value     = '';
}

function editTxn(id) {
  const t = txns.find(x => x.id === id);
  if (!t) return;
  editId = id;
  setType(t.type || 'expense');
  document.getElementById('f-title').value    = t.title;
  document.getElementById('f-amount').value   = t.amount;
  document.getElementById('f-date').value     = t.date;
  document.getElementById('f-category').value = t.cat;
  document.getElementById('f-note').value     = t.note || '';
  updateSubmitBtn();
  document.getElementById('cancel-btn').style.display = 'block';
  switchTab('add');
  document.getElementById('form-panel').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  editId = null;
  resetForm();
  document.getElementById('cancel-btn').style.display = 'none';
  setType('expense');
  updateSubmitBtn();
}

/* ──────────────────────────────────────────
   DELETE
────────────────────────────────────────── */
function deleteTxn(id) {
  delTarget = id;
  document.getElementById('confirm-modal').classList.add('open');
  document.getElementById('confirm-btn').onclick = () => {
    txns = txns.filter(t => t.id !== delTarget);
    save(); refresh(); closeModal();
    toast('🗑️', 'Transaction deleted.');
  };
}

function closeModal() {
  document.getElementById('confirm-modal').classList.remove('open');
  delTarget = null;
}

/* ──────────────────────────────────────────
   BUDGET
────────────────────────────────────────── */
function setBudget() {
  const v = parseFloat(document.getElementById('b-in').value);
  if (isNaN(v) || v < 0) { toast('⚠️', 'Enter a valid budget amount.'); return; }
  budget = v;
  localStorage.setItem('ft2_budget', v);
  refresh();
  toast('🎯', `Budget set to ${curr}${fmt(v)}`);
}

function setBudget2() {
  const v = parseFloat(document.getElementById('b2-in').value);
  if (isNaN(v) || v < 0) { toast('⚠️', 'Enter a valid budget amount.'); return; }
  budget = v;
  localStorage.setItem('ft2_budget', v);
  document.getElementById('b-in').value = v || '';
  refresh();
  toast('🎯', `Budget set to ${curr}${fmt(v)}`);
}

function resetBudget() {
  budget = 0;
  localStorage.setItem('ft2_budget', '0');
  refresh();
  toast('✅', 'Budget reset to 0.');
}

/* ──────────────────────────────────────────
   SORT
────────────────────────────────────────── */
function toggleSort() {
  sortDir = sortDir === 'desc' ? 'asc' : 'desc';
  document.getElementById('sort-btn').className = 'sort-btn ' + sortDir;
  renderList();
}

/* ──────────────────────────────────────────
   RENDER LIST
────────────────────────────────────────── */
function renderList() {
  const q  = document.getElementById('search-in').value.toLowerCase();
  const cf = document.getElementById('f-cat').value;
  const tf = document.getElementById('f-type').value;

  const filtered = txns.filter(t => {
    const mq = t.title.toLowerCase().includes(q) || (t.note||'').toLowerCase().includes(q) || t.cat.includes(q);
    const mc = !cf || t.cat === cf;
    const mt = !tf || t.type === tf;
    return mq && mc && mt;
  }).sort((a, b) => {
    const d = new Date(b.date) - new Date(a.date);
    return sortDir === 'desc' ? d : -d;
  });

  document.getElementById('txn-badge').textContent = filtered.length;
  const el = document.getElementById('txn-list');

  if (!filtered.length) {
    el.innerHTML = `<div class="txn-empty"><div class="ei">📭</div><p>No transactions found.<br>Add one using the form!</p></div>`;
    return;
  }

  const groups = {};
  filtered.forEach(t => { groups[t.date] = groups[t.date] || []; groups[t.date].push(t); });
  const dateKeys = Object.keys(groups).sort((a, b) => sortDir === 'desc' ? new Date(b) - new Date(a) : new Date(a) - new Date(b));

  let html = '';
  dateKeys.forEach(dk => {
    html += `<div class="txn-date-group">${labelDate(dk)}</div>`;
    groups[dk].forEach(t => {
      const cat = CATS[t.cat] || CATS.other;
      const isInc = t.type === 'income';
      html += `<div class="txn-item">
        <div class="txn-ico" style="background:${cat.color}22;color:${cat.color}">${cat.icon}</div>
        <div class="txn-info">
          <div class="txn-title">${esc(t.title)}</div>
          <div class="txn-meta">
            <span class="txn-tag" style="background:${cat.color}22;color:${cat.color}">${cat.label}</span>
            <span class="txn-date-lbl">${fmtDate(t.date)}</span>
            ${t.note ? `<span class="txn-note">${esc(t.note)}</span>` : ''}
          </div>
        </div>
        <div class="txn-amt ${isInc ? 'pos' : 'neg'}">${isInc ? '+' : '-'}${curr}${fmt(t.amount)}</div>
        <div class="txn-acts">
          <button class="txn-btn edit" onclick="editTxn('${t.id}')" title="Edit">✏️</button>
          <button class="txn-btn del" onclick="deleteTxn('${t.id}')" title="Delete">🗑️</button>
        </div>
      </div>`;
    });
  });
  el.innerHTML = html;
}

function labelDate(d) {
  const t = today();
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yy = y.toISOString().split('T')[0];
  if (d === t)  return 'Today';
  if (d === yy) return 'Yesterday';
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}

function fmtDate(d) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

/* ──────────────────────────────────────────
   RENDER SUMMARY
────────────────────────────────────────── */
function renderSummary() {
  const expenses = txns.filter(t => t.type === 'expense');
  const incomes  = txns.filter(t => t.type === 'income');
  const spent    = expenses.reduce((s, t) => s + t.amount, 0);
  const income   = incomes.reduce((s, t)  => s + t.amount, 0);
  const pct      = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const remaining = budget > 0 ? Math.max(budget - spent, 0) : income - spent;

  document.getElementById('s-budget').textContent    = `${curr}${fmt(budget)}`;
  document.getElementById('s-spent').textContent     = `${curr}${fmt(spent)}`;
  document.getElementById('s-income').textContent    = `${curr}${fmt(income)}`;
  document.getElementById('s-remaining').textContent = `${curr}${fmt(remaining)}`;
  document.getElementById('s-spent-sub').textContent   = `${expenses.length} expense${expenses.length !== 1 ? 's' : ''} logged`;
  document.getElementById('s-income-sub').textContent  = `${incomes.length} income entr${incomes.length !== 1 ? 'ies' : 'y'}`;
  document.getElementById('s-remaining-sub').textContent = budget > 0
    ? (spent > budget ? '⚠️ Over budget!' : `${Math.round(100 - pct)}% of budget left`)
    : 'Net balance (income - spent)';

  document.getElementById('bm-spent').textContent  = `${curr}${fmt(spent)}`;
  document.getElementById('bm-budget').textContent = `${curr}${fmt(budget)}`;
  document.getElementById('bm-left').textContent   = `${curr}${fmt(Math.max(budget - spent, 0))}`;
  const bar = document.getElementById('budget-bar');
  bar.style.width = pct + '%';
  bar.className = 'bar-fill' + (pct >= 90 ? ' danger' : pct >= 75 ? ' warn' : '');
  document.getElementById('bar-pct').textContent = budget > 0
    ? `${Math.round(pct)}% of budget used — ${curr}${fmt(Math.max(budget - spent, 0))} remaining`
    : 'Set a budget above to track your spending progress';

  document.getElementById('bdb-value').textContent = `${curr}${fmt(budget)}`;
  document.getElementById('b-in').value  = budget || '';
  document.getElementById('b2-in').value = budget || '';

  const b2b = document.getElementById('b2-bar');
  if (b2b) { b2b.style.width = pct + '%'; b2b.className = 'bar-fill' + (pct >= 90 ? ' danger' : pct >= 75 ? ' warn' : ''); }
  const b2s = document.getElementById('b2-spent');   if (b2s) b2s.textContent = `${curr}${fmt(spent)}`;
  const b2bu = document.getElementById('b2-budget'); if (b2bu) b2bu.textContent = `${curr}${fmt(budget)}`;
  const b2p = document.getElementById('b2-pct');     if (b2p) b2p.textContent = budget > 0 ? Math.round(pct) + '%' : '—';

  renderCatBars(expenses);
}

function renderCatBars(expenses) {
  const el = document.getElementById('cat-bar-list');
  if (!el) return;
  const totals = {};
  expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
  const max = Math.max(...Object.values(totals), 1);
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  if (!sorted.length) { el.innerHTML = '<p style="font-size:.83rem;color:var(--text3)">No expense data yet.</p>'; return; }
  el.innerHTML = sorted.map(([k, v]) => {
    const cat = CATS[k] || CATS.other;
    const pct = Math.round((v / max) * 100);
    return `<div class="cat-bar-item">
      <span class="cbi-icon">${cat.icon}</span>
      <span class="cbi-name" style="color:${cat.color}">${cat.label}</span>
      <div class="cbi-track"><div class="cbi-fill" style="width:${pct}%;background:${cat.color}"></div></div>
      <span class="cbi-amt">${curr}${fmt(v)}</span>
    </div>`;
  }).join('');
}

/* ──────────────────────────────────────────
   CHARTS
────────────────────────────────────────── */
function ctTheme() {
  const light = theme === 'light';
  return { grid: light ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)', text: '#64748b', bg: light ? '#fff' : '#111827' };
}

function killChart(k) { if (charts[k]) { charts[k].destroy(); delete charts[k]; } }

function buildMiniDonut() {
  killChart('mini');
  const expenses = txns.filter(t => t.type === 'expense');
  const totals = {};
  expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
  const keys = Object.keys(totals);
  const ctx = document.getElementById('mini-donut');
  if (!ctx) return;
  if (!keys.length) {
    const c = ctx.getContext('2d');
    c.clearRect(0, 0, ctx.width, ctx.height);
    c.fillStyle = '#64748b'; c.font = '13px Plus Jakarta Sans'; c.textAlign = 'center';
    c.fillText('Add expenses to see breakdown', ctx.width / 2, ctx.height / 2);
    return;
  }
  charts['mini'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: keys.map(k => CATS[k]?.label || k),
      datasets: [{ data: Object.values(totals), backgroundColor: keys.map(k => CATS[k]?.color || '#64748b'), borderWidth: 2, borderColor: ctTheme().bg, hoverOffset: 5 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom', labels: { color: ctTheme().text, font: { family: 'Plus Jakarta Sans', size: 10 }, padding: 7, boxWidth: 10 } } } }
  });
}

function buildDonut() {
  killChart('donut');
  const expenses = txns.filter(t => t.type === 'expense');
  const totals = {};
  expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; });
  const keys = Object.keys(totals);
  const ctx = document.getElementById('donut-chart');
  if (!ctx) return;
  if (!keys.length) return;
  charts['donut'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: keys.map(k => CATS[k]?.label || k),
      datasets: [{ data: Object.values(totals), backgroundColor: keys.map(k => CATS[k]?.color || '#64748b'), borderWidth: 2, borderColor: ctTheme().bg, hoverOffset: 8 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: ctTheme().text, font: { family: 'Plus Jakarta Sans', size: 11 }, padding: 10, boxWidth: 11 } } } }
  });
}

function buildBar() {
  killChart('bar');
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  const totals = {};
  days.forEach(d => { totals[d] = 0; });
  txns.filter(t => t.type === 'expense').forEach(t => { if (totals[t.date] !== undefined) totals[t.date] += t.amount; });
  const labels = days.map(d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }));
  const ctx = document.getElementById('bar-chart');
  if (!ctx) return;
  const ct = ctTheme();
  const g = ctx.getContext('2d').createLinearGradient(0, 0, 0, 230);
  g.addColorStop(0, 'rgba(244,63,94,0.85)'); g.addColorStop(1, 'rgba(244,63,94,0.1)');
  charts['bar'] = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label: `Spent (${curr})`, data: Object.values(totals), backgroundColor: g, borderRadius: 7, borderSkipped: false }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 } } },
        y: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 }, callback: v => curr + fmt(v) }, beginAtZero: true }
      }
    }
  });
}

function buildLine() {
  killChart('line');
  const months = {};
  txns.filter(t => t.type === 'expense').forEach(t => {
    const m = t.date.slice(0, 7);
    months[m] = (months[m] || 0) + t.amount;
  });
  const keys = Object.keys(months).sort().slice(-6);
  const labels = keys.map(k => { const [y, m] = k.split('-'); return new Date(y, m - 1).toLocaleString('default', { month: 'short', year: '2-digit' }); });
  const data = keys.map(k => months[k]);
  const ctx = document.getElementById('line-chart');
  if (!ctx) return;
  const ct = ctTheme();
  const g = ctx.getContext('2d').createLinearGradient(0, 0, 0, 260);
  g.addColorStop(0, 'rgba(59,130,246,0.35)'); g.addColorStop(1, 'rgba(59,130,246,0.02)');
  charts['line'] = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets: [{ label: `Monthly Spend (${curr})`, data, borderColor: '#3b82f6', backgroundColor: g, borderWidth: 2.5, pointBackgroundColor: '#3b82f6', pointRadius: 5, pointHoverRadius: 7, tension: .4, fill: true }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 } } },
        y: { grid: { color: ct.grid }, ticks: { color: ct.text, font: { family: 'Plus Jakarta Sans', size: 11 }, callback: v => curr + fmt(v) }, beginAtZero: true }
      }
    }
  });
}

function buildCatGrid() {
  const el = document.getElementById('cat-grid');
  if (!el) return;
  const expenses = txns.filter(t => t.type === 'expense');
  const totals = {}; const counts = {};
  expenses.forEach(t => { totals[t.cat] = (totals[t.cat] || 0) + t.amount; counts[t.cat] = (counts[t.cat] || 0) + 1; });
  if (!Object.keys(totals).length) { el.innerHTML = '<p style="font-size:.83rem;color:var(--text3)">No expense data yet.</p>'; return; }
  el.innerHTML = Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([k, v]) => {
    const cat = CATS[k] || CATS.other;
    return `<div class="cat-card">
      <div class="cat-card-top"><div class="cat-card-icon" style="background:${cat.color}22;color:${cat.color}">${cat.icon}</div><div class="cat-card-name">${cat.label}</div></div>
      <div class="cat-card-amt" style="color:${cat.color}">${curr}${fmt(v)}</div>
      <div class="cat-card-cnt">${counts[k]} transaction${counts[k] !== 1 ? 's' : ''}</div>
    </div>`;
  }).join('');
}

function rebuildCharts() {
  buildMiniDonut();
  buildDonut(); buildBar(); buildLine(); buildCatGrid();
}

/* ──────────────────────────────────────────
   EXPORT
────────────────────────────────────────── */
function exportCSV() {
  if (!txns.length) { toast('⚠️', 'No transactions to export.'); return; }
  const rows = [['Title', 'Amount', 'Type', 'Category', 'Date', 'Note']];
  txns.forEach(t => rows.push([`"${t.title}"`, t.amount, t.type, CATS[t.cat]?.label || t.cat, t.date, `"${t.note || ''}"`]));
  dl('fintrack_' + today() + '.csv', rows.map(r => r.join(',')).join('\n'), 'text/csv');
  toast('📤', 'Exported as CSV!');
}

function exportJSON() {
  if (!txns.length) { toast('⚠️', 'No transactions to export.'); return; }
  dl('fintrack_' + today() + '.json', JSON.stringify({ budget, currency: curr, transactions: txns }, null, 2), 'application/json');
  toast('📤', 'Exported as JSON!');
}

function dl(name, data, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name; a.click();
}

/* ──────────────────────────────────────────
   CLEAR ALL
────────────────────────────────────────── */
function clearAll() {
  if (confirm('Delete ALL transactions? Cannot be undone!')) {
    txns = []; save(); refresh(); toast('🗑️', 'All data cleared.');
  }
}

/* ──────────────────────────────────────────
   TOAST
────────────────────────────────────────── */
let toastTimer;
function toast(icon, msg) {
  clearTimeout(toastTimer);
  document.getElementById('toast-ico').textContent = icon;
  document.getElementById('toast-txt').textContent = msg;
  document.getElementById('toast').classList.add('show');
  toastTimer = setTimeout(hideToast, 3500);
}

function hideToast() { document.getElementById('toast').classList.remove('show'); }

/* ──────────────────────────────────────────
   REFRESH
────────────────────────────────────────── */
function refresh() {
  renderSummary();
  renderList();
  buildMiniDonut();
  if (document.getElementById('page-analytics').classList.contains('active')) {
    buildDonut(); buildBar(); buildLine(); buildCatGrid();
  }
}