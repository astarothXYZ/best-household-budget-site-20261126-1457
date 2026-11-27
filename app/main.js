// Anggaran Rumah Tangga — router hash + semua halaman, tanpa pustaka.
import {
  FAMILY, CATEGORIES, categoryById, DEFAULT_BUDGETS, INCOME, HISTORY,
  loadState, saveState, resetState, allTransactions, totalIncome,
  totalSpent, totalSaved, spentByCategory, fmt, fmtShort, fmtDate,
} from './data.js';
import { donut, bars, hbars } from './charts.js';

const state = loadState();
const app = document.getElementById('view');

function moneyInput(value) {
  return `<input type="number" min="0" step="1000" value="${value}" class="money-input" aria-label="Jumlah rupiah">`;
}

function txRow(t) {
  const cat = categoryById(t.cat);
  const isSaving = t.cat === 'tabungan';
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${escapeHtml(t.note)}</td>
    <td><span class="chip" style="--chip:${cat.color}">${cat.icon} ${cat.label}</span></td>
    <td class="num ${isSaving ? 'saving' : ''}">${isSaving ? '+' : '−'} ${fmt(t.amount)}</td>
    <td>${t.id.startsWith('base-') ? '' : `<button class="btn-small" data-del="${t.id}" type="button">Hapus</button>`}</td>
  </tr>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function budgetBar(spent, budget) {
  const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
  const over = spent > budget;
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100">
    <div class="bar-fill ${over ? 'over' : ''}" style="width:${pct}%"></div>
  </div>`;
}

// ---------- Halaman: Beranda ----------
function pageHome() {
  const txs = allTransactions(state);
  const income = totalIncome();
  const spent = totalSpent(txs);
  const saved = totalSaved(txs);
  const left = income - spent - saved;
  const byCat = spentByCategory(txs);
  const slices = CATEGORIES.filter((c) => c.id !== 'tabungan').map((c) => ({
    label: c.label, value: byCat[c.id] || 0, color: c.color,
  }));
  const recent = [...txs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const topBudgets = CATEGORIES.filter((c) => c.id !== 'tabungan')
    .map((c) => ({ c, spent: byCat[c.id] || 0, budget: state.budgets[c.id] }))
    .sort((a, b) => b.spent / b.budget - a.spent / a.budget)
    .slice(0, 3);
  const saveRate = income > 0 ? Math.round((saved / income) * 100) : 0;

  app.innerHTML = `
  <section class="hero">
    <div>
      <p class="eyebrow">${FAMILY.city} · ${FAMILY.month}</p>
      <h1>Anggaran ${FAMILY.name} sehat bulan ini.</h1>
      <p class="lede">Sisa <strong>${fmt(left)}</strong> dari pemasukan ${fmt(income)} setelah belanja dan tabungan.
      Tingkat tabungan ${saveRate}% — hampir mencapai patokan 20%.</p>
      <p><a class="btn" href="#/transaksi">+ Catat pengeluaran</a>
      <a class="btn btn-ghost" href="#/anggaran">Lihat anggaran</a></p>
    </div>
    <div class="hero-chart">${donut(slices, spent)}
      <ul class="legend">${slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<b>${fmtShort(s.value)}</b></li>`).join('')}</ul>
    </div>
  </section>
  <section class="cards">
    <article class="stat"><span>Pemasukan</span><strong class="in">${fmt(income)}</strong><small>2 sumber: gaji + jualan online</small></article>
    <article class="stat"><span>Pengeluaran</span><strong class="out">${fmt(spent)}</strong><small>${txs.filter((t) => t.kind === 'out' && t.cat !== 'tabungan').length} transaksi tercatat</small></article>
    <article class="stat"><span>Tabungan</span><strong class="saving">${fmt(saved)}</strong><small>${saveRate}% dari pemasukan</small></article>
    <article class="stat"><span>Sisa bulan ini</span><strong>${fmt(left)}</strong><small>aman sampai akhir bulan</small></article>
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>Anggaran paling cepat habis</h2>
      ${topBudgets.map(({ c, spent: s, budget: b }) => `
        <div class="budget-row">
          <div class="budget-head"><span>${c.icon} ${c.label}</span><span>${fmt(s)} / ${fmt(b)}</span></div>
          ${budgetBar(s, b)}
        </div>`).join('')}
      <p><a href="#/anggaran">Atur semua anggaran →</a></p>
    </article>
    <article class="panel">
      <h2>Transaksi terakhir</h2>
      <table class="tx-table"><tbody>${recent.map(txRow).join('')}</tbody></table>
      <p><a href="#/transaksi">Semua transaksi →</a></p>
    </article>
  </section>`;
}

// ---------- Halaman: Anggaran ----------
function pageBudget() {
  const txs = allTransactions(state);
  const byCat = spentByCategory(txs);
  const income = totalIncome();
  const need = ['kebutuhan', 'tagihan', 'transportasi', 'kesehatan'];
  const want = ['makanan', 'hiburan'];
  const save = ['pendidikan', 'tabungan'];
  const sum = (ids) => ids.reduce((s, id) => s + (state.budgets[id] || 0), 0);
  const pct = (v) => (income > 0 ? Math.round((v / income) * 100) : 0);

  app.innerHTML = `
  <section class="page-head">
    <h1>Anggaran bulan ini</h1>
    <p>Ubah angka anggaran di bawah — halaman lain langsung ikut berubah. Total anggaran harus sama dengan pemasukan ${fmt(income)}.</p>
  </section>
  <section class="rule-503020">
    <article><span>Kebutuhan · target 50%</span><strong>${pct(sum(need))}% · ${fmt(sum(need))}</strong><small>harian, tagihan, transportasi, kesehatan</small></article>
    <article><span>Keinginan · target 30%</span><strong>${pct(sum(want))}% · ${fmt(sum(want))}</strong><small>makan di luar, hiburan</small></article>
    <article><span>Masa depan · target 20%</span><strong>${pct(sum(save))}% · ${fmt(sum(save))}</strong><small>pendidikan anak, tabungan</small></article>
  </section>
  <section class="budget-grid">
    ${CATEGORIES.map((c) => {
      const spent = c.id === 'tabungan' ? totalSaved(txs) : byCat[c.id] || 0;
      const budget = state.budgets[c.id];
      const left = budget - spent;
      return `<article class="panel budget-card">
        <h2>${c.icon} ${c.label}</h2>
        <p class="budget-nums"><strong>${fmt(spent)}</strong> dari ${fmt(budget)}</p>
        ${budgetBar(spent, budget)}
        <p class="${left < 0 ? 'over-text' : 'left-text'}">${left < 0 ? `Lewat ${fmt(-left)}` : `Sisa ${fmt(left)}`}</p>
        <label>Ubah anggaran (Rp)
          <span class="budget-edit">${moneyInput(budget)}
          <button class="btn-small" data-budget="${c.id}" type="button">Simpan</button></span>
        </label>
      </article>`;
    }).join('')}
  </section>
  <p class="muted">Tips: kalau satu kategori lewat anggaran, potong dari kategori keinginan dulu — bukan dari tabungan.</p>`;

  app.querySelectorAll('[data-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.budget;
      const input = btn.parentElement.querySelector('input');
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      state.budgets[id] = value;
      saveState(state);
      render();
    });
  });
}

// ---------- Halaman: Transaksi ----------
let txFilter = 'semua';
let txSearch = '';

function pageTransactions() {
  const txs = allTransactions(state);
  const filtered = txs
    .filter((t) => (txFilter === 'semua' ? true : t.cat === txFilter))
    .filter((t) => t.note.toLowerCase().includes(txSearch.toLowerCase()))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  app.innerHTML = `
  <section class="page-head">
    <h1>Transaksi</h1>
    <p>${txs.length} transaksi bulan ini. Tambahanmu tersimpan di browser ini saja.</p>
  </section>
  <section class="two-col">
    <form id="tx-form" class="panel form-panel">
      <h2>Catat baru</h2>
      <label>Tanggal <input type="date" name="date" value="2026-11-27" required></label>
      <label>Keterangan <input type="text" name="note" placeholder="cth. Belanja sayur" required maxlength="80"></label>
      <label>Kategori
        <select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${c.label}</option>`).join('')}</select>
      </label>
      <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>
      <button class="btn" type="submit">Simpan transaksi</button>
      <p class="form-msg" id="form-msg" role="status"></p>
    </form>
    <article class="panel">
      <h2>Daftar</h2>
      <div class="filters">
        <select id="tx-filter" aria-label="Saring kategori">
          <option value="semua">Semua kategori</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${txFilter === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
        </select>
        <input type="search" id="tx-search" placeholder="Cari keterangan…" value="${escapeHtml(txSearch)}" aria-label="Cari transaksi">
      </div>
      <div class="table-wrap"><table class="tx-table">
        <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Jumlah</th><th></th></tr></thead>
        <tbody>${filtered.map(txRow).join('') || '<tr><td colspan="5">Tidak ada transaksi yang cocok.</td></tr>'}</tbody>
      </table></div>
    </article>
  </section>`;

  document.getElementById('tx-filter').addEventListener('change', (e) => {
    txFilter = e.target.value;
    render();
  });
  document.getElementById('tx-search').addEventListener('input', (e) => {
    txSearch = e.target.value;
    const tbody = app.querySelector('tbody');
    const rows = allTransactions(state)
      .filter((t) => (txFilter === 'semua' ? true : t.cat === txFilter))
      .filter((t) => t.note.toLowerCase().includes(txSearch.toLowerCase()))
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    tbody.innerHTML = rows.map(txRow).join('') || '<tr><td colspan="5">Tidak ada transaksi yang cocok.</td></tr>';
    bindDeletes();
  });
  document.getElementById('tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = Math.round(Number(fd.get('amount')));
    if (!amount || amount <= 0) return;
    state.extra.push({
      id: `user-${Date.now()}`,
      date: fd.get('date'),
      note: String(fd.get('note')).trim(),
      cat: fd.get('cat'),
      amount,
      kind: 'out',
    });
    saveState(state);
    document.getElementById('form-msg').textContent = 'Tersimpan. Dashboard dan laporan ikut berubah.';
    e.target.reset();
    e.target.date.value = '2026-11-27';
    render();
  });
  bindDeletes();
}

function bindDeletes() {
  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.deleted.push(btn.dataset.del);
      saveState(state);
      render();
    });
  });
}

// ---------- Halaman: Laporan ----------
function pageReport() {
  const txs = allTransactions(state);
  const byCat = spentByCategory(txs);
  const spent = totalSpent(txs);
  const income = totalIncome();
  const saved = totalSaved(txs);
  const rows = CATEGORIES.filter((c) => c.id !== 'tabungan')
    .map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color, text: fmtShort(byCat[c.id] || 0) }))
    .sort((a, b) => b.value - a.value);
  const biggest = [...txs]
    .filter((t) => t.kind === 'out' && t.cat !== 'tabungan')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const saveRate = income > 0 ? Math.round((saved / income) * 100) : 0;
  const history = HISTORY.map((h) => (h.month === 'Nov 26' ? { ...h, spent } : h));
  const done = history.slice(0, -1); // November masih berjalan, jangan ikut hitungan rata-rata
  const avgSpent = Math.round(done.reduce((s, h) => s + h.spent, 0) / done.length);
  const cheapest = done.reduce((a, b) => (b.spent < a.spent ? b : a));

  app.innerHTML = `
  <section class="page-head">
    <h1>Laporan 6 bulan terakhir</h1>
    <p>Pemasukan hijau, pengeluaran merah. November masih berjalan — angkanya sampai 26 November.</p>
  </section>
  <section class="cards">
    <article class="stat"><span>Rata-rata belanja / bulan</span><strong>${fmt(avgSpent)}</strong><small>5 bulan penuh terakhir</small></article>
    <article class="stat"><span>Bulan paling hemat</span><strong>${cheapest.month === 'Sep 26' ? 'Sep 2026' : cheapest.month}</strong><small>belanja ${fmt(cheapest.spent)}</small></article>
    <article class="stat"><span>Tingkat tabungan</span><strong>${saveRate}%</strong><small>target minimal 20%</small></article>
    <article class="stat"><span>Sisa bulan ini</span><strong>${fmt(income - spent - saved)}</strong><small>dari ${fmt(income)}</small></article>
  </section>
  <section class="panel">
    <h2>Pemasukan vs pengeluaran</h2>
    ${bars(history)}
    <p class="legend-inline"><span class="dot" style="background:#2f7d4f"></span> Pemasukan <span class="dot" style="background:#d95f4b"></span> Pengeluaran</p>
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>Pengeluaran per kategori</h2>
      ${hbars(rows)}
    </article>
    <article class="panel">
      <h2>Pengeluaran terbesar bulan ini</h2>
      <table class="tx-table"><tbody>${biggest.map(txRow).join('')}</tbody></table>
      <p class="muted">SPP sekolah dan belanja bulanan selalu jadi dua pos terbesar — keduanya sudah dianggarkan.</p>
    </article>
  </section>`;
}

// ---------- Halaman: Kalkulator ----------
function pageCalc() {
  app.innerHTML = `
  <section class="page-head">
    <h1>Kalkulator anggaran</h1>
    <p>Dua hitungan yang paling sering dipakai keluarga: aturan 50/30/20 dan dana darurat.</p>
  </section>
  <section class="two-col">
    <form id="calc-503020" class="panel form-panel">
      <h2>Aturan 50 / 30 / 20</h2>
      <p>Bagi pemasukan: 50% kebutuhan, 30% keinginan, 20% tabungan &amp; utang.</p>
      <label>Pemasukan per bulan (Rp) <input type="number" id="inc-503020" min="0" step="100000" value="12500000"></label>
      <div class="calc-out" id="out-503020"></div>
    </form>
    <form id="calc-emg" class="panel form-panel">
      <h2>Dana darurat</h2>
      <p>Siapkan 3–6 bulan pengeluaran wajib, supaya PHK atau sakit tidak langsung menguras tabungan.</p>
      <label>Pengeluaran wajib per bulan (Rp) <input type="number" id="exp-emg" min="0" step="100000" value="7300000"></label>
      <label>Berapa bulan? <input type="number" id="months-emg" min="1" max="12" value="6"></label>
      <div class="calc-out" id="out-emg"></div>
      <p class="muted">Keluarga Prasetyo sudah punya ${fmt(14800000)} — cukup untuk 2 bulan. Target 6 bulan: ${fmt(43800000)}.</p>
    </form>
  </section>`;

  const calc503020 = () => {
    const inc = Math.max(0, Number(document.getElementById('inc-503020').value) || 0);
    document.getElementById('out-503020').innerHTML = `
      <div class="calc-row"><span>Kebutuhan · 50%</span><strong>${fmt(inc * 0.5)}</strong></div>
      <div class="calc-row"><span>Keinginan · 30%</span><strong>${fmt(inc * 0.3)}</strong></div>
      <div class="calc-row"><span>Tabungan · 20%</span><strong>${fmt(inc * 0.2)}</strong></div>`;
  };
  const calcEmg = () => {
    const exp = Math.max(0, Number(document.getElementById('exp-emg').value) || 0);
    const months = Math.min(12, Math.max(1, Number(document.getElementById('months-emg').value) || 6));
    document.getElementById('out-emg').innerHTML = `
      <div class="calc-row"><span>Target dana darurat</span><strong>${fmt(exp * months)}</strong></div>
      <div class="calc-row"><span>Menabung ${fmt(2400000)} / bulan</span><strong>${exp * months > 0 ? Math.ceil((exp * months) / 2400000) + ' bulan lagi' : '—'}</strong></div>`;
  };
  document.getElementById('inc-503020').addEventListener('input', calc503020);
  document.getElementById('exp-emg').addEventListener('input', calcEmg);
  document.getElementById('months-emg').addEventListener('input', calcEmg);
  calc503020();
  calcEmg();
}

// ---------- Halaman: Tips ----------
const TIPS = [
  { title: 'Belanja mingguan, bukan harian', body: 'Belanja ke pasar sekali seminggu dengan daftar yang ditulis dulu memangkas belanja impulsif. Keluarga Prasetyo menghemat sekitar Rp 400.000 per bulan sejak beralih dari belanja harian.' },
  { title: 'Masak bekal 4 hari seminggu', body: 'Satu kali makan di luar untuk empat orang rata-rata Rp 185.000. Bekal dari rumah biayanya sekitar Rp 60.000 untuk porsi yang sama — selisihnya cukup untuk menutup iuran les anak.' },
  { title: 'Pisahkan rekening tabungan', body: 'Begitu gajian masuk, pindahkan jatah tabungan ke rekening lain di hari yang sama. Uang yang tidak terlihat tidak terasa seperti bisa dibelanjakan.' },
  { title: 'Langganan dihitung setahun', body: 'Satu langganan streaming Rp 149.000 sebulan berarti Rp 1.788.000 setahun. Tulis semua langganan di satu tempat dan pertahankan hanya yang benar-benar ditonton tiap minggu.' },
  { title: 'Dana darurat sebelum liburan', body: 'Liburan bisa ditunda, keadaan darurat tidak. Lengkapi dana darurat 3 bulan dulu, baru anggarkan liburan dari sisa — bukan sebaliknya.' },
  { title: 'Bandingkan harga 3 tempat', body: 'Untuk belanja bulanan di atas Rp 500.000, cek harga di pasar, supermarket, dan toko online. Selisih 10% saja sudah Rp 50.000 per bulan.' },
];

function pageTips() {
  app.innerHTML = `
  <section class="page-head">
    <h1>Tips hemat keluarga</h1>
    <p>Enam kebiasaan yang benar-benar dipakai Keluarga Prasetyo — lengkap dengan hitungannya.</p>
  </section>
  <section class="tips-grid">
    ${TIPS.map((t, i) => `<article class="panel tip-card"><span class="tip-num">${String(i + 1).padStart(2, '0')}</span><h2>${t.title}</h2><p>${t.body}</p></article>`).join('')}
  </section>`;
}

// ---------- Router ----------
const ROUTES = {
  '/': pageHome,
  '/anggaran': pageBudget,
  '/transaksi': pageTransactions,
  '/laporan': pageReport,
  '/kalkulator': pageCalc,
  '/tips': pageTips,
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (route === '/' && a.getAttribute('href') === '#/') a.classList.add('active');
  });
  ROUTES[route]();
  window.scrollTo(0, 0);
}

document.getElementById('reset-data').addEventListener('click', () => {
  resetState();
  location.hash = '#/';
  location.reload();
});

window.addEventListener('hashchange', render);
render();
