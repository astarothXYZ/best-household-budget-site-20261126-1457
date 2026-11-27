// Data contoh "Keluarga Prasetyo" — satu rumah tangga di Jakarta, November 2026.
// Semua angka dalam Rupiah. Data ini contoh yang bisa diedit: tambah transaksi,
// ubah anggaran, dan semuanya tersimpan di localStorage browser sendiri.
export const FAMILY = {
  name: 'Keluarga Prasetyo',
  members: 4,
  city: 'Jakarta',
  month: 'November 2026',
  monthShort: 'Nov 2026',
};

export const CATEGORIES = [
  { id: 'kebutuhan', label: 'Kebutuhan Harian', color: '#2f7d4f', icon: '🛒' },
  { id: 'makanan', label: 'Makan & Jajan', color: '#e8a13a', icon: '🍜' },
  { id: 'transportasi', label: 'Transportasi', color: '#3a7bd5', icon: '🛵' },
  { id: 'tagihan', label: 'Tagihan Rumah', color: '#7b5ea7', icon: '💡' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#d95f4b', icon: '📚' },
  { id: 'hiburan', label: 'Hiburan', color: '#e06fa8', icon: '🎬' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#3aa79a', icon: '💊' },
  { id: 'tabungan', label: 'Tabungan', color: '#4a9e6a', icon: '💰' },
];

export const categoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#888888', icon: '•' };

// Anggaran bulanan per kategori (Rp). Totalnya sama dengan pemasukan bulanan.
export const DEFAULT_BUDGETS = {
  kebutuhan: 3000000,
  makanan: 1200000,
  transportasi: 1500000,
  tagihan: 1800000,
  pendidikan: 1500000,
  hiburan: 600000,
  kesehatan: 500000,
  tabungan: 2400000,
};

// Pemasukan bulan ini.
export const INCOME = [
  { date: '2026-11-01', note: 'Gaji bulanan (Ayah)', amount: 10000000 },
  { date: '2026-11-01', note: 'Jualan online (Ibu)', amount: 2500000 },
];

// Pengeluaran + tabungan bulan ini (tanggal, keterangan, kategori, jumlah).
export const TRANSACTIONS = [
  { date: '2026-11-02', note: 'Belanja pasar pagi', cat: 'kebutuhan', amount: 385000 },
  { date: '2026-11-02', note: 'Bensin motor', cat: 'transportasi', amount: 50000 },
  { date: '2026-11-03', note: 'Listrik PLN', cat: 'tagihan', amount: 425000 },
  { date: '2026-11-03', note: 'Makan siang keluarga', cat: 'makanan', amount: 185000 },
  { date: '2026-11-04', note: 'SPP sekolah anak', cat: 'pendidikan', amount: 750000 },
  { date: '2026-11-05', note: 'Belanja mingguan supermarket', cat: 'kebutuhan', amount: 612000 },
  { date: '2026-11-06', note: 'Internet rumah', cat: 'tagihan', amount: 350000 },
  { date: '2026-11-07', note: 'Ojek online', cat: 'transportasi', amount: 78000 },
  { date: '2026-11-08', note: 'Nonton bioskop berempat', cat: 'hiburan', amount: 210000 },
  { date: '2026-11-09', note: 'Belanja pasar pagi', cat: 'kebutuhan', amount: 298000 },
  { date: '2026-11-10', note: 'Air PDAM', cat: 'tagihan', amount: 165000 },
  { date: '2026-11-11', note: 'Buku & alat tulis anak', cat: 'pendidikan', amount: 240000 },
  { date: '2026-11-12', note: 'Jajan anak sekolah', cat: 'makanan', amount: 95000 },
  { date: '2026-11-13', note: 'Bensin motor', cat: 'transportasi', amount: 60000 },
  { date: '2026-11-14', note: 'Makan malam di luar', cat: 'makanan', amount: 320000 },
  { date: '2026-11-15', note: 'Belanja bulanan', cat: 'kebutuhan', amount: 745000 },
  { date: '2026-11-16', note: 'BPJS Kesehatan keluarga', cat: 'tagihan', amount: 350000 },
  { date: '2026-11-17', note: 'Les renang anak', cat: 'pendidikan', amount: 300000 },
  { date: '2026-11-18', note: 'Kopi & camilan', cat: 'makanan', amount: 120000 },
  { date: '2026-11-19', note: 'Servis motor', cat: 'transportasi', amount: 185000 },
  { date: '2026-11-20', note: 'Belanja pasar pagi', cat: 'kebutuhan', amount: 264000 },
  { date: '2026-11-21', note: 'Langganan streaming film', cat: 'hiburan', amount: 149000 },
  { date: '2026-11-22', note: 'Obat & vitamin', cat: 'kesehatan', amount: 175000 },
  { date: '2026-11-23', note: 'Makan siang', cat: 'makanan', amount: 145000 },
  { date: '2026-11-24', note: 'Parkir & tol', cat: 'transportasi', amount: 95000 },
  { date: '2026-11-25', note: 'Belanja mingguan supermarket', cat: 'kebutuhan', amount: 530000 },
  { date: '2026-11-26', note: 'Pindah ke tabungan', cat: 'tabungan', amount: 2400000 },
];

// Riwayat 6 bulan terakhir (pemasukan & pengeluaran) untuk grafik laporan.
export const HISTORY = [
  { month: 'Jun 26', income: 12200000, spent: 8950000 },
  { month: 'Jul 26', income: 12500000, spent: 9420000 },
  { month: 'Agu 26', income: 12800000, spent: 9100000 },
  { month: 'Sep 26', income: 12500000, spent: 8760000 },
  { month: 'Okt 26', income: 12600000, spent: 9380000 },
  { month: 'Nov 26', income: 12500000, spent: 7281000 },
];

// ---- State: contoh di atas + perubahan pengguna (localStorage) ----
const KEY = 'krt-state-v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { extra: [], deleted: [], budgets: { ...DEFAULT_BUDGETS } };
    const parsed = JSON.parse(raw);
    return {
      extra: Array.isArray(parsed.extra) ? parsed.extra : [],
      deleted: Array.isArray(parsed.deleted) ? parsed.deleted : [],
      budgets: { ...DEFAULT_BUDGETS, ...(parsed.budgets || {}) },
    };
  } catch {
    return { extra: [], deleted: [], budgets: { ...DEFAULT_BUDGETS } };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: perubahan berlaku sampai halaman ditutup.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Abaikan.
  }
}

// Semua transaksi bulan ini: contoh + tambahan pengguna, minus yang dihapus.
export function allTransactions(state) {
  const base = TRANSACTIONS.map((t, i) => ({ ...t, id: `base-${i}`, kind: 'out' }));
  const extra = state.extra.map((t) => ({ ...t, kind: t.kind || 'out' }));
  const deleted = new Set(state.deleted);
  return [...base, ...extra].filter((t) => !deleted.has(t.id));
}

export function totalIncome() {
  return INCOME.reduce((s, x) => s + x.amount, 0);
}

// Pengeluaran tanpa tabungan (tabungan dihitung terpisah sebagai simpanan).
export function totalSpent(transactions) {
  return transactions
    .filter((t) => t.kind === 'out' && t.cat !== 'tabungan')
    .reduce((s, t) => s + t.amount, 0);
}

export function totalSaved(transactions) {
  return transactions
    .filter((t) => t.cat === 'tabungan')
    .reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(transactions) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of transactions) {
    if (t.kind === 'out' && t.cat !== 'tabungan') out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}

// Format Rupiah: 12500000 -> "Rp 12.500.000"
export function fmt(n) {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Format singkat: 2400000 -> "Rp 2,4 jt"
export function fmtShort(n) {
  if (n >= 1000000) {
    const v = n / 1000000;
    return 'Rp ' + (Number.isInteger(v) ? v : v.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + Math.round(n);
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}
