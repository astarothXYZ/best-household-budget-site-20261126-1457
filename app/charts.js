// Grafik SVG buatan sendiri (tanpa pustaka): donat pengeluaran & batang bulanan.
import { fmtShort } from './data.js';

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, r, startDeg, endDeg) {
  const [sx, sy] = polar(cx, cy, r, startDeg);
  const [ex, ey] = polar(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

// Donat: slices = [{label, value, color}]. Tengah menampilkan total.
export function donut(slices, total, size = 220) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const thick = 34;
  let acc = 0;
  let paths = '';
  const usable = slices.filter((s) => s.value > 0);
  if (usable.length === 0) {
    return `<svg viewBox="0 0 ${size} ${size}" class="chart" role="img" aria-label="Belum ada pengeluaran">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8e2d5" stroke-width="${thick}"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">Rp 0</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">belum ada pengeluaran</text>
    </svg>`;
  }
  for (const s of usable) {
    const frac = s.value / total;
    const start = acc * 360;
    const end = (acc + frac) * 360;
    acc += frac;
    // Celah kecil antar irisan supaya terbaca.
    const gap = 1.2;
    const a0 = start + gap / 2;
    const a1 = Math.max(a0 + 0.5, end - gap / 2);
    if (frac >= 0.999) {
      paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${thick}"/>`;
    } else {
      paths += `<path d="${arcPath(cx, cy, r, a0, a1)}" fill="none" stroke="${s.color}" stroke-width="${thick}" stroke-linecap="butt"><title>${s.label}: ${fmtShort(s.value)}</title></path>`;
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" class="chart" role="img" aria-label="Donat pengeluaran per kategori">
    ${paths}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${fmtShort(total)}</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">pengeluaran bulan ini</text>
  </svg>`;
}

// Batang: months = [{month, income, spent}]. Dua batang per bulan.
export function bars(months, width = 640, height = 260) {
  const padL = 52;
  const padB = 28;
  const padT = 14;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / months.length;
  const barW = Math.min(26, slot / 3);
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = (max * i) / 4;
    const y = padT + plotH - (plotH * i) / 4;
    grid += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="grid-line"/>
      <text x="${padL - 6}" y="${y + 4}" text-anchor="end" class="axis-label">${fmtShort(v)}</text>`;
  }
  let rects = '';
  months.forEach((m, i) => {
    const x0 = padL + slot * i + (slot - barW * 2 - 6) / 2;
    const hIn = (m.income / max) * plotH;
    const hSp = (m.spent / max) * plotH;
    rects += `<rect x="${x0.toFixed(1)}" y="${(padT + plotH - hIn).toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="3" fill="#2f7d4f"><title>${m.month} pemasukan: ${fmtShort(m.income)}</title></rect>`;
    rects += `<rect x="${(x0 + barW + 6).toFixed(1)}" y="${(padT + plotH - hSp).toFixed(1)}" width="${barW}" height="${hSp.toFixed(1)}" rx="3" fill="#d95f4b"><title>${m.month} pengeluaran: ${fmtShort(m.spent)}</title></rect>`;
    rects += `<text x="${(padL + slot * i + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${m.month}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" class="chart chart-bars" role="img" aria-label="Grafik pemasukan dan pengeluaran 6 bulan">
    ${grid}${rects}
  </svg>`;
}

// Batang horizontal sederhana untuk perbandingan kategori (dipakai di Laporan).
export function hbars(rows, width = 640) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const rowH = 34;
  const height = rows.length * rowH + 8;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(4, ((width - 220) * r.value) / max);
    out += `<text x="0" y="${y + 15}" class="axis-label">${r.label}</text>
      <rect x="150" y="${y}" width="${w.toFixed(1)}" height="18" rx="4" fill="${r.color}"/>
      <text x="${156 + w}" y="${y + 15}" class="axis-label">${r.text}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Perbandingan pengeluaran per kategori">${out}</svg>`;
}
