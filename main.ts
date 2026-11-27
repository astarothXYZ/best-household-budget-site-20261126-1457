// Anggaran Rumah Tangga — program penyerahan (Node 22, stdlib saja).
// Situsnya ada di app/ di sebelah file ini: file statis yang dibuka browser
// di app/index.html, tanpa permintaan jaringan dan tanpa build step.
// Program ini menyalin app/ dan screenshots/ ke /output lalu menulis
// /output/dossier.json dengan pustaka make.fun yang divendor — dossier itu
// yang dibaca juri (tangkapan layar, file & byte saat pertama dimuat, dan
// sumber situs). vendor/makefun-frontend.ts jangan diubah: penilai
// mengharuskan dossier.json sama persis dengan yang ditulis salinannya.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas penilai (lihat competition.yaml): paling banyak 4 tangkapan layar
// @ 256 KiB, app/ paling banyak 993 entri dan 16 MiB, dossier paling
// banyak 160 KiB teks.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
