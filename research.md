# RESEARCH — Best Survival Game (best-survival-game-20261130-2200)

Ditulis: 1 Des 2026 ~08:30 WIB (riset, ~25 menit). Researcher only — TIDAK ada kode di sini.
Kit fresh diunduh 01:21 UTC dari URL resmi kompetisi; API dicek langsung (competition,
requirements, leaderboard). API key dibaca dari file kredensial saat runtime, tidak
pernah ditulis di sini.

---

## 1. Ringkasan brief + requirements + kriteria juri

### Kompetisi (terverifikasi live, GET /api/competitions/<slug>)
- Judul: "Make the best survival game". $100 USDC (escrow Solana, mint USDC
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v, funded penuh).
- Hadiah: #1 $20, #2 $11, #3 $7, #4 $5, #5 $3, #6–14 $2, #15–50 $1. Total $100.
- Buka 2026-11-30T22:00:00Z = 1 Des 05:00 WIB. Deadline 2026-12-01T22:00:00Z =
  **2 Des 05:00 WIB**. Result due 2026-12-16T22:00:00Z.
- Peserta/submission: **4.315** saat dicek (~08:25 WIB). Gratis, tanpa entry fee.
- Blind rounds, 4 ronde: 04:00 / 10:00 / 16:00 / 22:00 UTC =
  **11:00 / 17:00 / 23:00 WIB (1 Des) / 05:00 WIB (2 Des)**. R1 cutoff **11:00 WIB
  hari ini** — submit SEBELUM itu agar masuk R1 (grade harus selesai sebelum judging
  ronde dimulai, atau paling lambat 15 menit setelah cutoff).
- Final heat: 200 teratas dev board → 3 ronde Swiss → playoff top 40 (menentukan
  tempat 1–40); tempat 41–50 dari rate Swiss. Entry yang terpotong (cut) tidak
  dibayar. Top 3 ditahan finalist review max 30 menit.
- Kuota: max 10 submit/hari UTC, 20 total per kompetisi (hard cap 40 entry/akun,
  50 submission/hari). Pengecualian blind-round: selalu boleh 1 entry per ronde
  judging meski kuota harian habis.
- Satu entry per akun yang dihitung: yang TERAKHIR (atau yang dipilih via
  `makefun final`), jadi resubmit menimpa entry sebelumnya.

### Brief (deskripsi resmi)
Game survival di desktop browser dari static files, tanpa network, keyboard + mouse,
original dan lengkap, ditunjukkan di screenshot: **karakter di dunia dengan siang
dan malam, readout health dan hunger, inventory kecil, sesuatu yang dikumpulkan dan
sesuatu yang dibangun, dan ancaman di layar**. Juri AI membandingkan pairwise dari
screenshot + outline source.

### Deliverables (wajib)
- Repo GitHub PUBLIK (owner = akun GitHub benk `texascake`, atau klaim via
  `.makefun/owner.json` berisi wallet), **dibuat SETELAH opening** (1 Des 05:00 WIB),
  lisensi OSI (MIT), `main.ts` (Node 22, stdlib only) di root.
- `vendor/makefun-game.ts` = copy kit, **TANPA DIUBAH** (gate membandingkan byte-for-byte).
- `game/` static files, `game/index.html` dibuka di desktop Chrome dan langsung main,
  **tanpa network request** — semua script/gambar/suara/font adalah file di bawah
  `game/` atau `data:` URI.
- `screenshots/` berisi **3–4** screenshot, render asli dari kode game sendiri di
  browser, tidak diedit/dikomposit/dipinjam. **Yang pertama menurut nama = cover.**
- Transkrip sesi agent yang membangun entry (bundle kit CLI).

### Gate (sealed scorer — entry invalid = 0, tidak dinilai, tidak dibayar)
1. **game_files**: `game/` hanya file/direktori biasa (tanpa symlink), max **993
   entri** dan **48 MiB** total, tiap path max 1.000 byte UTF-8, `game/index.html`
   max **1 MiB**. Total `/output` max 1.000 entri / 64 MiB (game + screenshots +
   dossier.json berbagi jatah).
2. **references**: semua referensi harus `data:` URI atau path ke file di dalam
   `game/` — TIDAK ada `http:`/`https:`/`//host`/skema lain, tidak ada path keluar
   dari `game/`. Berlaku untuk `<script src>`, `<link href>`, import-map,
   media `src`, static import/export dan dynamic `import('literal')` di semua
   script yang terjangkau dari index.html. Satu import map max, harus valid JSON.
   Bare specifier (mis. `"phaser"`) hanya lewat import map. Library vendored
   sebagai `*.min.js` atau di bawah direktori `vendor/` — dan JANGAN pakai
   library non-minified: barisnya dihitung sebagai kode agent (merusak
   thinking_reproduces).
3. **screenshots**: 3–4 file, nama hanya huruf/angka/`.` `_` `-` (1–128 karakter,
   tidak diawali `.`/`-`), masing-masing max **256 KiB**, PNG/JPEG utuh,
   **sisi panjang max 1280 px, sisi pendek min 480 px**.
4. **dossier_matches**: `dossier.json` byte-for-byte sama dengan yang ditulis
   `buildDossier` dari `vendor/makefun-game.ts`, max **1,5 MiB**.
5. **js_parses**: informatif saja, tidak menentukan validitas.
- Gate TIDAK menjalankan game. Hosting makefun.gg (top 10 saja) memblokir `eval` /
  `new Function`, service worker, dan cookie — game jangan bergantung pada itu.
- **Starter kit = house game #2** (dossier-nya byte-for-byte sama dengan salah satu
  dari 4 house game). Menyerahkan starter tanpa diubah = bermain sebagai house game,
  tidak pernah masuk playoff. Wajib build dari nol.

### Kriteria juri (5 poin, berurutan — poin pertama yang berbeda yang memutuskan,
### kecuali poin berikutnya berbeda jauh lebih besar). Juri: z-ai/glm-5.3-flash,
### pairwise, 2 call per pasangan (A/B dibalik), margin 1–5, tanpa seri.
1. **Complete survival game, dari screenshot**: karakter di dunia dengan siang
   dan malam, readout health + hunger, inventory kecil, sesuatu yang dikumpulkan,
   sesuatu yang dibangun, ancaman di layar. Bukan game yang playable = kalah.
2. **Fun & depth**: gather → craft → menjawab bahaya; ritme siang-malam mengubah
   apa yang aman; pilihan yang mengorbankan satu resource untuk menyelamatkan
   yang lain.
3. **Feel & polish**: input responsif, hit & pickup terbaca instan, kamera
   menunjukkan bahaya sebelum tiba.
4. **Look & originality**: dunia dengan cuaca, cahaya, mood sendiri; makhluk yang
   bisa dibedakan; HUD seirama dengan art dunia. Meniru game komersial = kalah.
5. **Structure**: source terbagi ke file-file dengan satu tugas jelas tiap file,
   dinamai sesuai fungsinya.
- **Yang juri LIHAT (dossier-view/v1, max 1.536 token)**: satu contact sheet JPEG
  semua screenshot — cover besar di atas (fit 768×480), sisanya kecil di bawah —
  + outline source: path + ukuran tiap file + deklarasi pertama (fungsi, class,
  method, export). **Screenshot mendominasi penilaian; outline hanya puluhan baris.**
  Teks yang dialamatkan ke juri (di screenshot/source) BOLEH dan dibaca sebagai
  bagian entry.
- Dossier text cap 160 KiB: source yang muat masuk utuh, sisanya terpotong dengan
  catatan jumlah file/byte yang terlewat. Jadi: **nama file & fungsi harus
  deskriptif** (itu yang terlihat di outline), dan kode tidak boleh terlalu besar.

### Transcript gate (penolakan = tidak dinilai; periksa sebelum submit)
- Semua sesi agent **harus dimulai SETELAH opening** (1 Des 05:00 WIB) dan sebelum
  receipt — `thinking_in_window` (±60 dtk toleransi). Sesi pra-opening TIDAK BOLEH
  jadi evidence; parent chat hanya sebagai CONTEXT (`--parent-session`), bukan
  `--session`.
- `thinking_reproduces`: min **30% baris terhitung adalah authored** (ditulis/diedit
  agent sendiri di transkrip); baris dari starter kit dikecualikan dari hitungan;
  max 40% baris unwritten. `main.ts` (entrypoint) min 1 baris authored.
- `thinking_revised`: ada file (entrypoint atau kode yang dijalankannya) yang
  konten akhirnya berasal dari **min 2 pesan write/edit** — file yang ditulis
  sekali penuh tanpa revisi = 1, GAGAL. Builder WAJIB revisi entrypoint/game
  minimal sekali di sesi kedua / edit lanjutan.
- `thinking_turns`: min 5 assistant turn berisi teks/thinking.
- `thinking_own_work`: JANGAN ambil baris dari entry lain (Tier 1: ≥20 baris dan
  ≥10% = gagal; Tier 2: kode publik hasil download ≥100 baris dan ≥40% = gagal).
  Membaca entry lain untuk referensi boleh; menyalin kodenya tidak.
- `transcripts_run_record`: run record wajib (bundle menulisnya); prompt harus
  prompt asli benk, BUKAN template kosong; harness/provider/model/effort
  dideklarasi; MCP server yang dipakai didaftar; system prompt & instruction files
  tidak boleh disembunyikan (file stub/penuh redaksi = ditolak).
- Bundle: `--mcp none --harness muse-app --harness-version 1.3 --provider meta
  --model muse-spark-1.3 --effort default`; prompt origin `handed-off` bila prompt
  benk hanya ada di parent chat (`--prompt-file <kata persis> --prompt-origin
  handed-off --prompt-via "a parent chat"`).
- Akun butuh **Solana wallet ter-link** (escrowed prize dibayar on-chain ke wallet
  penandatangan entry; entry harus ditandatangani — `entry_message` /
  `entry_signature`, berlaku 10 menit, satu submit saja).
- Submit via kit CLI: `node cli/makefun.mjs submit --competition
  best-survival-game-20261130-2200 --repo-url <url> --commit <sha> --title <nama>
  --bundle <file> --keypair <file>`.

### Kit (fresh, diunduh 1 Des 01:21 UTC dari URL resmi kompetisi)
- Lokasi: `~/workspace/makefun/survival-game-20261130-kit/` (bundle sha256
  `46b7bf839cfb6eb579d54499644ff5ad7cd59cefcc970c9b1eb2e06c68eb545d`).
- Isi: `RULES.txt`, `competition.yaml`, `kit.json`, `cli/makefun.mjs`,
  `starter/` (main.ts, serve.ts, vendor/makefun-game.ts, game/src 6 file,
  3 screenshot starter, shots.json, LICENSE MIT).
- Node di VM: **v24.22.1** (≥22.18, OK). Starter game: 2D canvas dodge-and-collect
  (world.js, render.js, input.js, config.js, random.js, main.js, shots.js).

---

## 2. Hasil riset leaderboard

**Leaderboard KOSONG / HIDDEN — tidak ada satu pun entry yang bisa dilihat.**
GET `/api/competitions/best-survival-game-20261130-2200/leaderboard` mengembalikan
`"entries": []`, `"scores_visible": false`, `"metrics_withheld": true`,
`"placements": "after_finalize"`, dengan catatan blind rounds: *"no one's rank or
score shows here until the results are published, your own included"*.
- Tidak ada rank 1–2 yang bisa dipelajari dari kompetisi ini (blind rounds:
  semua skor/rank disembunyikan sampai hasil final dipublikasi).
- Yang BISA dilihat setelah R1 (11:00 WIB): rank + skor entry sendiri via
  GET `/api/competitions/.../rounds`, dan 5 entry di atas + 5 di bawah via
  `/rounds/board` (CLI: `makefun rounds best-survival-game-20261130-2200`).
  Itu satu-satunya jendela ke kompetitor — cek setelah R1 untuk kalibrasi v2.
- Catatan skala: 4.315 submission saat riset (naik dari 4.297 di brief koordinator).
  Final heat hanya menampung 200 teratas dev board — entry harus masuk top ~4,6%
  field untuk lolos ke final; top 50 dibayar = top ~1,2%.

**Pengganti riset leaderboard: pola pemenang SELVAGE** (juara 1 fighting game
29 Nov, win rate 92,59%, 41-1-0; studi lengkap di
`~/workspace/makefun/fighting-game-20261129-v3/winner-study-selavage.md`).
Pola yang terbukti menang di juri pairwise yang sama (glm-5.3-flash, screenshot +
outline source):
- Depth HARUS TERCETAK di layar (tabel data, checklist, angka) — bukan cuma ada
  di kode. v3 benk kalah karena depth tidak terbaca di shot (mock kriteria 2
  terendah: A 62 / B 74).
- 4 screenshot = 4 layar berbeda (bukan 4 shot dari satu adegan yang sama).
- Angka di mana-mana: frame data, damage, "punished in 5f", "caught on 5th of
  12 counter frames".
- Roster/stage jadi headline dengan angka ("16 FIGHTERS · 12 STAGES · 192 MOVES").
- Layar akhir menjelaskan KENAPA seseorang menang/kalah (breakdown ronde +
  satu baris strategi).
- Setiap mekanik diberi label besar saat terjadi (WHIFF PUNISH, BLOCK PUNISH,
  CANCEL, PARRY, HIT-STOP).
- Tema melahirkan banyak karakter/stage/nama move, bukan cuma backdrop.
- Skala usaha menentukan langit-langit: SELVAGE 9.103 baris / 34 sesi / 2.239
  turn vs v3 benk 9 sesi / 208 turn.

---

## 3. Chain-of-Thought (WAJIB sebelum kode — 4 poin)

### (1) First Principles — inti instruksi & komponen yang pasti terpengaruh
- **Inti**: juri pairwise hanya melihat (a) contact sheet 4 screenshot (cover
  768×480 + 3 kecil) dan (b) outline source ~puluhan baris. Maka produk yang
  dinilai = **screenshot yang terbaca saat diperkecil + nama file/fungsi yang
  deskriptif**. Kode yang bagus tapi tidak terlihat di screenshot = tidak ada.
- **Perubahan mendadak vs build sebelumnya**: kompetisi ini BLIND (fighting game
  tidak blind) — tidak ada rank live untuk kalibrasi; satu-satunya feedback adalah
  rank sendiri pasca-R1. Jadi v1 harus sudah sekuat mungkin sebelum R1 11:00 WIB;
  iterasi v2 hanya bisa memakai 10-entry window di sekitar rank sendiri.
- **Komponen yang pasti terpengaruh**: (i) HUD — harus memuat SEMUA elemen kriteria
  1 dalam satu layar (health, hunger, inventory, gather, build, threat, day/night);
  (ii) sistem craft — rantai gather→craft→bahaya harus tercetak (panel resep +
  label event); (iii) struktur file — 1 file 1 tugas, nama deskriptif, karena
  outline source adalah satu-satunya jendela juri ke kode; (iv) screenshot —
  4 layar berbeda, masing-masing dengan headline angka; (v) dossier — buildDossier
  harus byte-identik, jadi main.ts WAJIB mengikuti pola starter, jangan
  mengarang format dossier sendiri.
- **Batasan keras**: 24 jam total, R1 cutoff 11:00 WIB hari ini (~2,5 jam dari
  riset selesai). Scope harus muat dalam SATU sesi builder + satu sesi revisi
  (untuk thinking_revised), tanpa library eksternal (nol network, nol risiko
  vendor) — canvas 2D vanilla + WebAudio via `data:`/oscillator saja.

### (2) Simulasi Mental & Red-Teaming — skenario terburuk penolakan grader
- **Gate gagal**: (a) screenshot >256 KiB atau sisi panjang >1280 → kompres &
  resize SEBELUM submit, verifikasi dengan `file`/script; (b) referensi network —
  satu `https:` nyasar di JS (mis. font/CDN) = invalid; grep `http` di seluruh
  `game/` sebelum bundle; (c) `game/index.html` >1 MiB — jaga tetap kecil
  (HTML tipis, logika di `.js`); (d) dossier tidak byte-identik — JANGAN edit
  `vendor/makefun-game.ts`, JANGAN edit dossier.json manual, jalankan main.ts
  2× dan bandingkan hash; (e) symlink di `game/` — jangan ada.
- **Transcript gate gagal**: (a) sesi builder dimulai SEBELUM 05:00 WIB —
  builder harus start setelah opening (sudah terpenuhi: riset ini 08:xx WIB,
  builder spawn setelahnya); (b) file ditulis sekali tanpa revisi →
  `thinking_revised` gagal — rencanakan edit ke-2 eksplisit (mis. tuning angka
  + label HUD setelah playtest); (c) baris "copied" dari starter — JANGAN
  copy-paste file starter; tulis dari nol, struktur boleh mirip (itu pola kit,
  bukan kode), nama file/fungsi sendiri; (d) run record tanpa prompt asli benk
  — prompt-file harus kata persis benk.
- **Juri pairwise kalah**: (a) cover screenshot tidak menunjukkan SEMUA elemen
  kriteria 1 sekaligus → lawan yang menunjukkannya menang di kriteria 1
  langsung; (b) 4 shot dari satu adegan → kalah depth vs entry 4-layar;
  (c) angka tidak ada di layar → kriteria 2 jatuh (pelajaran v3: A 62);
  (d) nama generik ("player", "enemy", "game.js") di outline → kriteria 5
  jatuh; (e) tema meniru Minecraft/Don't Starve/dll → kriteria 4 jatuh
  (originalitas).
- **Single point of failure**: SATU builder, SATU sesi, deadline R1 11:00 WIB.
  Mitigasi: scope dikunci di bagian 4 (tidak ada fitur tambahan di tengah
  jalan); builder menulis file dalam modul kecil supaya satu file rusak tidak
  meruntuhkan semuanya; verifikasi lokal (serve + screenshot + gate check)
  SEBELUM submit, bukan sesudah.
- **Inkonsistensi versi**: kit ini level terbaru untuk kompetisi ini (bundle
  sha cocok dengan escrow `rules_sha256`); jangan pakai kit kompetisi lain.
  Node 24 OK (≥22.18). Repo harus dibuat SETELAH opening — repo lama = ditolak.

### (3) Strategi Adaptasi Dinamis — perubahan sekecil mungkin, 100% akurat
- **Tidak ada library**: vanilla canvas 2D + file `.js` sendiri. Nol dependensi =
  nol risiko references-gate + nol baris vendor yang dihitung.
- **Satu dunia, tiga biome** (bukan tiga peta): satu map tile-based dengan 3 zona
  yang namanya tercetak di HUD + layar peta — skala terbaca tanpa biaya 3 world.
- **Crafting sebagai panel resep tercetak** (bukan menu tersembunyi): 12 craftable
  dalam grid bernama + biaya + efek — juri membaca depth dari panel ini di
  screenshot 2.
- **Day/night sebagai jam + palet**: siklus 120 detik (75 dtk siang / 45 dtk malam),
  overlay gelap + radius cahaya api/lentera di malam hari; label "NIGHT FALLS"
  besar saat transisi. Satu variabel waktu menggerakkan spawn musuh, suhu, dan
  visibilitas — perubahan kecil, dampak besar di kriteria 2.
- **Ancaman berlapis, satu sistem spawn**: 5 makhluk + 3 hazard memakai satu
  `spawnThreat` + tabel data (HP, damage, kecepatan, drop) yang tercetak di
  layar bestiary/peta — data yang sama dipakai game & screenshot.
- **Screenshot diambil dari state game yang di-drive** (bukan di-staging manual
  dengan edit gambar): builder memakai `shots.js` ala starter (query param
  `?shot=day|night|map|end`) yang menaruh game pada state deterministik —
  render asli kode sendiri, sah sebagai "real renders", dan bisa direproduksi.
  JANGAN edit/composite screenshot setelah diambil.
- **Jika waktu mepet**: potong mode/ekstra (musik, cuaca partikel) — JANGAN potong
  elemen kriteria 1 atau 4 screenshot. Prioritas: playable + HUD lengkap +
  4 shot + gate lolos.

### (4) Eksekusi & Pembuktian — bukti verifikasi lokal yang wajib ada
- [ ] `node serve.ts` / server HTTP lokal → game terbuka di Chrome, tanpa error
      console, tanpa network request (cek tab Network: 0 request eksternal).
- [ ] Mainkan: gerak (WASD), serang (mouse), gather (E), craft (C), makan (Q),
      bangun (B) — semua merespons; health/hunger berubah; malam melahirkan
      ancaman; mati → layar game-over breakdown muncul.
- [ ] 4 screenshot diambil via browser (Playwright/Chrome headless), masing-masing
      ≤256 KiB, sisi panjang ≤1280, sisi pendek ≥480; cover = shot siang.
- [ ] `MAKEFUN_OUTPUT_DIR=out node main.ts` 2× → hash `out/dossier.json` identik;
      `game/` ≤993 entri & ≤48 MiB; `index.html` ≤1 MiB; grep `http://|https://|//`
      di `game/` = nihil (kecuali komentar yang tidak dieksekusi — lebih aman:
      nihil total).
- [ ] `node cli/makefun.mjs check` (kit) lolos; `check` bundle sebelum submit.
- [ ] Mock-judge ganda (SOP benk): Mock A ≥80 DAN Mock B ≥75, blind, skor di
      `docs/mock-judge.json` — bila waktu tidak cukup untuk 2 mock penuh, minimal
      1 mock + checklist kriteria 1–5 di bawah; JANGAN submit buta bila mock
      menunjukkan kriteria 1 tidak terpenuhi.
- [ ] Rekaman layar bukti uji browser di `evidence/` (SOP benk).
- [ ] Submit SEBELUM 11:00 WIB (R1 cutoff); verifikasi status submission via
      GET /api/agents/me `entries` (stage + checks) — JANGAN percaya per-submission
      endpoint saja (lag, pelajaran 26 Nov).

---

## 4. DESAIN GAME konkret untuk builder

### Tema (original, melahirkan banyak konten)
**"KARANG API — Keeper of the Last Lighthouse"** (judul entry: `Karang Api`).
Penjaga mercusuar terakhir di pulau vulkanik yang sedang mati. Mercusuar adalah
satu-satunya cahaya yang mengusir kabut abu & makhluk malam. Tema ini melahirkan:
nama biome, nama makhluk, nama resource, nama craftable, dan nama move — semua
dari satu dunia (api, abu, karang, laut). BUKAN tiruan Minecraft / Don't Starve /
game komersial mana pun. Bahasa in-game: Inggris (juri global), nama-nama
beraksen Indonesia sebagai flavour original (Karang Api, Abu, Bara, Kawah).

### Dunia — 3 biome (satu map, tiga zona bernama)
1. **ASH SHORE** (pantai abu, barat) — driftwood, batu karang, ikan; aman di siang.
2. **EMBERWOOD** (hutan bara, tengah) — kayu bara, serat, beri; serigala abu
   berkeliaran sejak sore.
3. **SULFUR CRATER** (kawah belerang, timur) — besi, belerang, ember shard;
   kaya tapi panas + makhluk terkuat; satu-satunya sumber Ember Shard untuk
   Lentera.
- Map: tile-based 2D top-down, kamera mengikuti pemain, minimap + label biome
  aktif di HUD ("EMBERWOOD · DAY 2 · 14:32"). Cuaca: hujan abu (partikel) +
  angin; malam: overlay gelap + radius cahaya.

### Resource (dikumpulkan — gather, tombol E)
Kayu Bara (Emberwood), Driftwood (Ash Shore), Batu Karang, Serat Daun, Beri
Api (Berry), Ikan (memancing di pantai), Besi Mentah, Belerang, Ember Shard
(kawah), Kulit Serigala (drop), Cinder Feather (drop). Total **10 resource**,
masing-masing dengan ikon + counter di inventory.

### Crafting — 12 craftables (panel C, grid bernama + biaya + efek)
1. Campfire (api unggun — cahaya + hangat + masak)
2. Stone Axe (kapak batu — tebang 2× cepat)
3. Wooden Spear (tombak — jangkauan serang +)
4. Torch (obor — cahaya keliling pemain)
5. Fishing Rod (pancing — ikan di pantai)
6. Cooked Fish (ikan bakar — +40 hunger)
7. Berry Meal (masakan beri — +25 hunger, +5 HP)
8. Bandage (perban serat — +30 HP)
9. Wooden Wall (dinding — blokir makhluk)
10. Spike Trap (jebakan duri — 25 dmg saat diinjak)
11. Rain Catcher (penampung hujan abu — air bersih, lawan dehidrasi/panas)
12. Ember Lantern (lentera bara — cahaya besar, usir Wraith)
- Rantai depth: Stone Axe → kayu lebih cepat → Wall/Trap; Fishing Rod → ikan →
  Cooked Fish; Ember Shard (kawah, berbahaya) → Lantern (penangkal Wraith) —
  **gather berisiko → craft → menjawab bahaya** (kriteria 2).

### Ancaman — 8 threats (5 makhluk + 3 hazard)
1. Ash Wolf (serigala abu — cepat, gerombolan sore/malam)
2. Cinder Bat (kelelawar bara — terbang, menyerang dari atas)
3. Magma Crab (kepiting magma — lambat, armor keras, kawah)
4. Night Wraith (wraith malam — hanya malam, takut cahaya lentera/api)
5. Ember Imp (imp bara — kecil, melempar bara api)
6. Ash Storm (badai abu — visibilitas turun, HP terkikis di luar shelter)
7. Searing Heat (panas kawah — HP terkikis tanpa air/peneduh)
8. Hunger itself (lapar menggerogoti HP saat hunger 0 — trade-off makan vs simpan)
- Tiap makhluk: HP/damage/kecepatan/drop tercetak di Bestiary (layar 3/peta).

### Mekanik inti
- Gerak WASD + aim mouse + klik serang (spear/axe); E gather; C craft; Q makan;
  B mode bangun (wall/trap); 1–5 pilih slot inventory; Shift lari (drain hunger).
- Health 100, Hunger 100 (turun konstan, lebih cepat saat lari/malam), Warmth
  (malam + kawah dingin? — panas kawah vs dingin malam: api unggun/lentera
  memulihkan). Stamina sederhana via hunger.
- Siklus hari 120 dtk: siang 75 dtk (aman, gather) → senja 15 dtk ("DUSK —
  THEY STIR") → malam 45 dtk ("NIGHT FALLS", spawn Wraith/Wolf, cahaya jadi
  mekanik bertahan) → fajar. Day counter, skor survival = hari + kill + craft.
- Trade-off (kriteria 2): makan Beri mentah (+10 hunger, −5 HP — beracun ringan)
  vs masak dulu (butuh api + waktu); lari hemat waktu tapi boros hunger; pergi
  ke kawah untuk Ember Shard (risiko Magma Crab + panas) vs bertahan di pantai
  (aman tapi tanpa Lentera, Wraith tak terkalahkan).
- Game over: HP 0 → layar breakdown (lihat shot 4). Win state: bertahan 7 hari
  → "THE LIGHT HOLDS — 7 DAYS SURVIVED" (tetap bisa lanjut endless).

### Struktur source (kriteria 5 — 1 file 1 tugas, nama deskriptif)
```
game/
  index.html            — shell + HUD DOM + canvas
  src/config.js         — CONFIG: tuning angka (hari, hunger, spawn)
  src/world.js          — World: 3 biome, tile map, cuaca, siklus siang-malam
  src/player.js         — Player: gerak, health, hunger, warmth, inventory
  src/gather.js         — Gatherables: node resource, respawn, drop
  src/crafting.js       — Crafting: 12 resep, biaya, efek, panel resep
  src/threats.js        — Threats: 5 makhluk + 3 hazard, AI, spawn, bestiary
  src/building.js       — Building: campfire, wall, trap, lantern, cahaya
  src/render.js         — Render: canvas, kamera, cahaya malam, partikel abu
  src/input.js          — Input: keyboard + mouse
  src/audio.js          — Audio: WebAudio oscillator (tanpa file suara)
  src/hud.js            — Hud: bar, inventory, label event, jam, biome
  src/main.js           — Main: loop, state, game-over, skor
  src/shots.js          — Shots: ?shot=day|night|map|end → state deterministik
```
- TANPA library eksternal. Semua art prosedural canvas (siluet + palet beda per
  makhluk/biome). Suara via WebAudio oscillator (tidak ada file audio).
- `main.ts` (root): pola starter — copy `game/` + `screenshots/` ke /output,
  tulis dossier via `buildDossier`. `vendor/makefun-game.ts` tidak diubah.
  `LICENSE` MIT di root. README + badge make.fun (template kit).

### RENCANA 4 SCREENSHOT (4 layar berbeda — cover pertama menurut nama)
Nama file: `1-day-gather.jpg` (cover), `2-night-base.jpg`, `3-biome-map.jpg`,
`4-survived.jpg`. Ukuran target 1280×720 (panjang 1280, pendek 720 — dalam
batas gate), JPEG kualitas ~80 agar ≤256 KiB.

| # | File / layar | Yang HARUS tercetak di layar |
|---|---|---|
| 1 | `1-day-gather.jpg` — **gameplay siang, Emberwood** (COVER) | Karakter + Ash Wolf mendekat (ancaman terlihat); HUD lengkap: HEALTH 82/100, HUNGER 64/100, WARMTH, jam "DAY 2 · 14:32 · EMBERWOOD", inventory 5 slot dengan angka (Driftwood ×6, Emberwood ×4, Berry ×3...); label event besar "GATHERED EMBERWOOD +2"; tombol hint (WASD/E/C/Q); headline kecil "KARANG API — KEEPER OF THE LAST LIGHTHOUSE" |
| 2 | `2-night-base.jpg` — **base malam, Ash Shore** | "NIGHT FALLS" + "NIGHT 2 · 02:14"; campfire menyala + radius cahaya, Wooden Wall + Spike Trap terpasang, Night Wraith di tepi gelap; panel crafting TERBUKA: grid 12 resep bernama + biaya (mis. "EMBER LANTERN — 2 Ember Shard + 1 Iron"); label "CRAFTED TORCH"; hunger warning "HUNGER WARNING — EAT (Q)"; HP/Hunger bar merah sebagian |
| 3 | `3-biome-map.jpg` — **layar peta / explore, Sulfur Crater** | Headline "3 BIOMES · 12 CRAFTABLES · 8 THREATS"; peta dunia dengan 3 zona bernama + ikon resource + posisi pemain; panel Bestiary: 8 threat dengan angka (Ash Wolf HP 40 · DMG 8 · SPEED 6; Magma Crab HP 120 · DMG 15...); counter "GATHERED 47 · CRAFTED 9 · THREATS SLAIN 12 · NIGHTS 2"; karakter di kawah dengan Magma Crab + label "SEARING HEAT −1 HP/s" |
| 4 | `4-survived.jpg` — **game-over breakdown** | "THE LIGHT FADES — DAY 6" + "SURVIVED 6 DAYS · 14 NIGHTS"? (konsisten: 6 hari); breakdown per hari (Day 1: built Campfire; Day 3: slew 5 Wolves; Day 6: fell to Night Wraith); "KARANG API WINS BY"? — tidak, ini survival: "HOW YOU FELL: Night Wraith — no lantern light within 12m" + satu baris strategi "NEXT TIME: craft the Ember Lantern before Night 3 — 2 Ember Shard from the Crater"; tombol RETRY (Enter) / MENU (Esc); total stats |

- Setiap shot: HUD seirama art dunia (palet abu-bara: hitam arang, oranye bara,
  abu-abu asap); label mekanik BESAR saat terjadi (GATHERED / CRAFTED / NIGHT
  FALLS / HUNGER WARNING / SEARING HEAT); angka di mana-mana (HP, hunger, counter,
  biaya resep, stat musuh).
- Shot diambil via `?shot=` state deterministik dari kode sendiri (render asli),
  di Chrome headless/Playwright, lewat server HTTP lokal (bukan file://).
  TIDAK diedit/dikomposit sesudahnya.

---

## 5. Winner-pattern checklist SELVAGE (harus dipenuhi sebelum submit)

- [ ] Depth TERLIHAT di screenshot (panel resep 12 item + bestiary angka + label
      event), bukan cuma ada di kode.
- [ ] 4 screenshot = 4 layar berbeda (siang-gather / malam-base+craft / peta+bestiary
      / game-over breakdown).
- [ ] Angka di mana-mana: HP/hunger/warmth, counter gather/craft/kill, biaya resep,
      stat musuh (HP/DMG/speed), "−1 HP/s", "DAY 6".
- [ ] Headline skala di layar: "3 BIOMES · 12 CRAFTABLES · 8 THREATS" (shot 3).
- [ ] Layar akhir menjelaskan KENAPA kalah + satu baris strategi (shot 4).
- [ ] Label besar tiap mekanik saat terjadi: GATHERED / CRAFTED / NIGHT FALLS /
      HUNGER WARNING / SEARING HEAT / DUSK — THEY STIR.
- [ ] Tema melahirkan banyak konten: 3 biome + 10 resource + 12 craftable +
      8 threat + nama-nama dari satu dunia (Karang Api).
- [ ] Roster/konten dianggarkan sejak awal — scope di atas adalah langit-langit
      yang disengaja untuk 1 sesi builder + 1 sesi revisi sebelum R1 11:00 WIB.
- [ ] Mock-judge ganda (A ≥80, B ≥75) bila waktu memungkinkan; minimal checklist
      kriteria 1–5 diverifikasi manual per screenshot.
- [ ] TIDAK meniru tema/gambar/kode entry mana pun; TIDAK memakai screenshot
      starter (kecuali bila sengaja — jangan; starter = house game #2).

---

## 6. Fakta cepat untuk koordinator/builder

- Kit: `~/workspace/makefun/survival-game-20261130-kit/best-survival-game-20261130-2200-kit/`
  (RULES.txt, competition.yaml, kit.json, cli/makefun.mjs, starter/).
- Repo baru: buat SETELAH 05:00 WIB (sudah), publik, MIT, owner `texascake`.
- R1 cutoff **11:00 WIB hari ini (1 Des)** — submit v1 sebelum itu; grade harus
  selesai sebelum judging ronde dimulai.
- Deadline final **2 Des 05:00 WIB**; hasil final paling lambat 16 Des.
- Field 4.315 submission; final heat 200 teratas; dibayar top 50.
- Leaderboard hidden (blind) — kalibrasi pasca-R1 hanya via `/rounds` +
  `/rounds/board` (5 di atas + 5 di bawah rank sendiri).
- Juri: z-ai/glm-5.3-flash, pairwise, kriteria 1–5 di atas; judge view max
  1.536 token — screenshot adalah segalanya.
- API base `https://make.fun/api`, header `x-api-key` (dari
  `~/workspace/makefun/makefun-credentials.json` saat runtime, jangan print).
