// Build 3 video carousel (MP4, 1080x1350) tentang Claude AI untuk pemula.
// Pakai: node 2026-12-02-claude-pemula-build.mjs
// Foto profil: taruh file foto-profil.jpg di folder ini. Jika tidak ada, dipakai inisial "RN".
import { createRequire } from 'module';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { execFileSync } from 'child_process';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); // dari npm i playwright, atau NODE_PATH
const DIR = dirname(fileURLToPath(import.meta.url));
const TMP = process.env.SCRATCH || '/tmp/claude-0/pemula-build';
mkdirSync(TMP, { recursive: true });
const HANDLE = '@rudynugroho2026';
const PHOTO = join(DIR, 'foto-profil.jpg');
const HAS_PHOTO = existsSync(PHOTO);
const PHOTO_URL = pathToFileURL(PHOTO).href;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hl = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');

const VIDEOS = [
  {
    out: '2026-12-03-claude-pemula-1-kenalan.mp4',
    date: 'Kamis, 3 Des 2026',
    tag: 'Claude AI',
    slides: [
      { cover: true, kick: 'Untuk pemula', title: 'Kenalan dengan [[Claude AI]]', body: 'Panduan singkat dari nol. Simpan untuk nanti.' },
      { kick: 'Pengertian', title: 'Claude itu apa?', body: 'Asisten AI buatan Anthropic. Kamu bisa bertanya, minta ditulis, diringkas, atau diajak diskusi dengan bahasa sehari-hari.' },
      { kick: 'Langkah 1', title: 'Buat akun', body: 'Buka claude.ai lalu daftar memakai email atau akun Google. Paket gratis sudah cukup untuk mencoba.' },
      { kick: 'Langkah 2', title: 'Kenali layarnya', body: 'Tiga bagian utama yang perlu kamu tahu:', ex: ['Kotak ketik di bawah: tempat menulis pertanyaan', 'Riwayat di kiri: semua obrolan tersimpan', 'Lampiran: unggah dokumen atau gambar'], exLabel: 'Bagian penting' },
      { kick: 'Langkah 3', title: 'Mulai dengan bahasa biasa', body: 'Tidak perlu kata kunci rumit. Tulis seperti bertanya ke teman. Contoh pertanyaan pertama:', ex: ['Jelaskan inflasi dengan contoh warung kopi.'], exLabel: 'Contoh' },
      { kick: 'Hati-hati', title: 'Cek lagi hasilnya', body: 'Claude bisa keliru. Periksa angka, nama, dan tanggal penting sebelum kamu pakai. Minta sumber bila perlu.' },
      { kick: 'Privasi', title: 'Jaga data pribadimu', body: 'Jangan memasukkan password, nomor rekening, atau data pribadi orang lain ke dalam chat.' },
      { kick: 'Coba hari ini', title: 'Tulis satu pertanyaan', body: 'Mulai dari hal kecil yang kamu butuhkan hari ini. Ikuti akun ini untuk seri berikutnya.', last: true },
    ],
  },
  {
    out: '2026-12-04-claude-pemula-2-prompt.mp4',
    date: 'Jumat, 4 Des 2026',
    tag: 'Tips prompt',
    slides: [
      { cover: true, kick: 'Untuk pemula', title: 'Prompt jelas, hasil [[tepat]]', body: 'Empat bagian sederhana untuk menulis perintah ke Claude.' },
      { kick: 'Dasar', title: 'Apa itu prompt?', body: 'Prompt adalah perintah atau pertanyaan yang kamu tulis. Makin jelas prompt, makin pas jawabannya.' },
      { kick: 'Bagian 1', title: 'Peran', body: 'Minta Claude berperan sebagai sesuatu.', ex: ['Kamu adalah guru SMP yang sabar.'], exLabel: 'Contoh' },
      { kick: 'Bagian 2', title: 'Konteks', body: 'Ceritakan latar belakangmu agar jawabannya sesuai kondisi.', ex: ['Saya penjual kopi kekinian dengan modal kecil.'], exLabel: 'Contoh' },
      { kick: 'Bagian 3', title: 'Tugas', body: 'Tulis apa yang kamu mau, dan buat spesifik.', ex: ['Buatkan 5 ide promo akhir tahun.'], exLabel: 'Contoh' },
      { kick: 'Bagian 4', title: 'Format', body: 'Atur bentuk jawabannya supaya mudah dibaca.', ex: ['Jawab dalam tabel: ide, biaya, dan alasan.'], exLabel: 'Contoh' },
      { kick: 'Bandingkan', title: 'Sebelum dan sesudah', body: 'Prompt pertama terlalu umum. Prompt kedua memberi peran, konteks, tugas, dan format.', ex: ['Sebelum: "Buatkan caption kopi."', 'Sesudah: "Kamu copywriter UMKM. Buat 3 caption Instagram promo kopi susu 20%. Gaya santai, maksimal 40 kata."'], exLabel: 'Perbandingan' },
      { kick: 'Rumusnya', title: 'Peran + Konteks + Tugas + Format', body: 'Pakai rumus ini setiap kali mulai chat baru. Simpan slide ini sebagai pengingat.', last: true },
    ],
  },
  {
    out: '2026-12-05-claude-pemula-3-kerja-harian.mp4',
    date: 'Sabtu, 5 Des 2026',
    tag: 'Kerja harian',
    slides: [
      { cover: true, kick: 'Untuk pemula', title: '5 cara pakai Claude untuk [[kerja harian]]', body: 'Dari menulis email sampai merangkum dokumen panjang.' },
      { kick: '1. Menulis', title: 'Rapikan email', body: 'Tulis poin-poinnya saja. Minta Claude menyusunnya dengan nada sopan untuk atasan atau klien.' },
      { kick: '2. Merangkum', title: 'Ringkas dokumen panjang', body: 'Unggah PDF atau tempel teksnya. Minta ringkasan 5 poin dan daftar hal yang perlu ditindaklanjuti.' },
      { kick: '3. Ide', title: 'Cari ide konten', body: 'Minta 10 ide untuk satu topik. Pilih yang paling cocok, lalu minta versi yang lebih matang.' },
      { kick: '4. Belajar', title: 'Pahami hal baru', body: 'Minta penjelasan seperti untuk anak 12 tahun. Lalu tanya lagi bagian yang belum kamu mengerti.' },
      { kick: '5. Merapikan', title: 'Perbaiki draf', body: 'Tempel tulisanmu dan minta perbaikan tata bahasa tanpa mengubah makna. Bandingkan dua versinya.' },
      { kick: 'Ingat', title: 'Keputusan tetap di tanganmu', body: 'Claude membantu menyusun. Kamu yang menentukan dan bertanggung jawab. Selalu cek ulang hasilnya.' },
      { kick: 'Mulai sekarang', title: 'Pilih satu, coba hari ini', body: 'Mulai dari satu tugas kecil. Simpan slide ini dan ikuti seri berikutnya.', last: true },
    ],
  },
];

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#F0F4FB;font-family:Inter,sans-serif;color:#1E2A4A;position:relative;overflow:hidden}
.blob{position:absolute;border-radius:50%;background:#D6E2FA}
.pill{position:absolute;left:84px;top:84px;background:#3B82F6;color:#fff;font-weight:700;font-size:36px;padding:16px 34px;border-radius:999px}
.date{position:absolute;right:84px;top:98px;font-size:32px;color:#5B6785;font-weight:500}
.main{position:absolute;left:84px;right:84px;top:262px}
.cover.main{top:500px;right:84px}
.kick{font-size:40px;font-weight:700;color:#3B82F6}
.title{font-size:100px;font-weight:900;letter-spacing:-3px;line-height:1.04;margin:26px 0 40px}
.cover .title{font-size:120px;letter-spacing:-4px;line-height:1.0}
.hl{color:#FF6B5B}
.body{font-size:42px;color:#5B6785;line-height:1.42;max-width:900px}
.card{margin-top:40px;background:#fff;border-radius:36px;padding:44px 52px;box-shadow:0 10px 40px rgba(30,42,74,.08)}
.card .lbl{font-size:30px;font-weight:700;color:#3B82F6;margin-bottom:18px;text-transform:uppercase;letter-spacing:1px}
.card .it{font-size:40px;line-height:1.4;padding:10px 0 10px 0;border-bottom:2px solid #EEF2F9}
.card .it:last-child{border-bottom:none}
.card .ex{font-size:38px;line-height:1.4;margin-top:12px}
.card .ex+.ex{margin-top:26px;padding-top:26px;border-top:2px solid #EEF2F9}
.foot{position:absolute;left:84px;right:84px;bottom:66px;display:flex;align-items:center;justify-content:space-between}
.who{display:flex;align-items:center;gap:22px}
.av{width:104px;height:104px;border-radius:50%;object-fit:cover;border:5px solid #fff;box-shadow:0 6px 18px rgba(30,42,74,.15)}
.ph{background:#3B82F6;color:#fff;font-weight:800;font-size:40px;display:flex;align-items:center;justify-content:center}
.handle{font-size:38px;font-weight:700}
.dots{position:absolute;left:84px;top:176px;display:flex;gap:12px}
.dots i{width:14px;height:14px;border-radius:7px;background:#C9D3E6;display:block}
.dots i.on{width:44px;background:#3B82F6}
.next{font-size:38px;font-weight:700;color:#FF6B5B}
.bigav{position:absolute;right:84px;top:160px;width:300px;height:300px;border-radius:50%;object-fit:cover;border:12px solid #fff;box-shadow:0 20px 50px rgba(30,42,74,.18)}
.bigph{font-size:120px}
`;

function slideHtml(v, s, i) {
  const n = v.slides.length;
  const photo = HAS_PHOTO
    ? `<img class="av" src="${PHOTO_URL}">`
    : `<div class="av ph">RN</div>`;
  const bigPhoto = HAS_PHOTO
    ? `<img class="bigav" src="${PHOTO_URL}">`
    : `<div class="bigav ph bigph">RN</div>`;
  const dots = Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  let card = '';
  if (s.ex) {
    const items = s.ex.map((t) => `<div class="ex">${hl(t)}</div>`).join('');
    card = `<div class="card"><div class="lbl">${esc(s.exLabel || 'Contoh')}</div>${items}</div>`;
  }
  if (s.cover) {
    return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="blob" style="width:900px;height:900px;left:430px;top:-260px"></div>
<div class="blob" style="width:520px;height:520px;left:-200px;bottom:-200px;background:#FFC845;opacity:.35"></div>
<div class="pill">● ${esc(v.tag)}</div>
<div class="date">${esc(v.date)}</div>
<div class="main cover"><div class="kick">${esc(s.kick)}</div><div class="title">${hl(s.title)}</div><div class="body">${esc(s.body)}</div></div>
${bigPhoto}
<div class="foot"><div class="who">${photo}<div class="handle">${HANDLE}</div></div><div class="dots">${dots}</div><div class="next">Geser →</div></div>
</body></html>`;
  }
  const nextLabel = s.last ? 'Simpan ♥' : 'Geser →';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="blob" style="width:620px;height:620px;right:-220px;bottom:-240px"></div>
<div class="pill">● ${esc(v.tag)}</div>
<div class="date">${i + 1}/${n}</div>
<div class="main"><div class="kick">${esc(s.kick)}</div><div class="title">${hl(s.title)}</div><div class="body">${hl(s.body)}</div>${card}</div>
<div class="foot"><div class="who">${photo}<div class="handle">${HANDLE}</div></div><div class="dots">${dots}</div><div class="next">${nextLabel}</div></div>
</body></html>`;
}

const SEC = 3.6; // detik per slide
const FADE = 0.4; // detik transisi

// Musik: pakai musik.mp3 di folder ini jika ada, jika tidak pakai nada lembut yang dibuat ffmpeg.
const MUSIC = join(DIR, 'musik.mp3');
const AMBIENT = ['-f', 'lavfi', '-i', 'aevalsrc=0.04*(sin(2*PI*262*t)+sin(2*PI*330*t)+sin(2*PI*392*t)):s=44100'];

function encode(pngs, out) {
  const total = pngs.length * SEC - (pngs.length - 1) * FADE;
  const ins = pngs.flatMap((p) => ['-loop', '1', '-t', String(SEC), '-framerate', '30', '-i', p]);
  let f = '';
  let prev = '[0:v]';
  for (let k = 1; k < pngs.length; k++) {
    const off = (k * (SEC - FADE)).toFixed(2);
    const lab = k === pngs.length - 1 ? 'vout' : `v${k}`;
    f += `${prev}[${k}:v]xfade=transition=fade:duration=${FADE}:offset=${off}[${lab}];`;
    prev = `[${lab}]`;
  }
  f += `[vout]format=yuv420p[final]`;
  const aIn = existsSync(MUSIC) ? ['-stream_loop', '-1', '-i', MUSIC] : AMBIENT;
  const aIdx = pngs.length; // indeks input audio setelah semua gambar
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...ins, ...aIn, '-filter_complex', f,
    '-map', '[final]', '-map', `${aIdx}:a`, '-t', total.toFixed(2),
    '-af', `afade=t=in:d=1,afade=t=out:st=${(total - 1).toFixed(2)}:d=1`,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-r', '30', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', join(DIR, out)]);
}

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });

for (const v of VIDEOS) {
  const pngs = [];
  for (let i = 0; i < v.slides.length; i++) {
    const html = join(TMP, `${v.out}-${i + 1}.html`);
    writeFileSync(html, slideHtml(v, v.slides[i], i));
    await page.goto(pathToFileURL(html).href);
    await page.evaluate(() => document.fonts.ready);
    const png = join(TMP, `${v.out}-${i + 1}.png`);
    await page.screenshot({ path: png });
    const bottom = await page.evaluate(() => document.querySelector('.main').getBoundingClientRect().bottom);
    if (bottom > 1170) throw new Error(`teks melewati footer: ${v.out} slide ${i + 1}`);
    pngs.push(png);
  }
  encode(pngs, v.out);
  console.log('OK', v.out);
}
await browser.close();
