# GEMINI.md — Ailin TikTok Shop Remotion Factory Rules

Arahan teras operasi kilang render & QA video affiliate TikTok Shop **Ailin** dalam workspace `ailin-sync` / `ailin-studio` (`https://github.com/hassanopie/ailin-sync`).

## 1. Skop & Platform Lock
- **Platform:** **TikTok-only** (format menegak 9:16, `1080x1920`, `30fps`).
- **Akaun / Fokus:** Fokus khusus kepada katalog & kandungan affiliate fesyen sopan (*modest fashion*) **Ailin** sahaja. Jangan campurkan konten/aset daripada akaun lain dalam pipeline ini.
- **Format Kreatif:** **Silent Cinematic (zero-VO)** — tiada suara latar / *voice-over*, semua penceritaan dan penukaran (*conversion*) disampaikan melalui visual produk + *On-Screen Text* (OST) yang ringkas, elegan, dan jelas.

## 2. Pematuhan TikTok Shop Affiliate (Strict Compliance Lock)
Terpakai kepada **semua OST, subtitle, callout, PiP label, dan kapsyen**:
- **Zero Fixed Price:** Dilarang sama sekali menulis harga tetap atau angka RM (cth. `RM12.99`, `Bawah RM15`). Gunakan frasa selamat seperti `"harga mampu milik"` atau `"cek harga terkini di beg kuning"`.
- **Zero Fake Urgency:** Dilarang menggunakan gesaan palsu (cth. `sebelum sold out`, `paling laju habis`, `stok terhad`, `Restock`). Gunakan frasa neutral seperti `"pilihan warna ada di beg kuning"`.
- **Zero Absolute Overclaim:** Dilarang membuat dakwaan mutlak (cth. `tak panas langsung`, `tak jarang langsung`, `paling selesa`). Gunakan penerangan realistik & berfakta (cth. `"kain ringan & flowy"`, `"potongan longgar, kemas & sopan"`).

## 3. Visual, Typography & Safe-Zone Lock
- **Zero Pill Box / Card Behind OST:** Dilarang meletakkan kotak *pill* atau kad latar di belakang teks OST. Gunakan *invisible soft dark radial glow* dan `textShadow` sahaja.
- **Zero Progress Bar:** Dilarang menambah sebarang *progress bar* pada video.
- **Simbol Boutique Monokrom Sahaja:** Gunakan simbol Unicode monokrom `✧`, `⟡`, `✦`, `·` sahaja. **Dilarang sama sekali** menggunakan emoji berwarna (cth. 💗 ✨ 🛍️ 🔥).
- **Safe-Zone Typography:**
  - Margin selamat kiri & kanan: `left: 165`, `right: 165`.
  - Kedudukan menegak OST: `textTopPercent <= 50` (ideal `40–48%`, lalai `46%` di kawasan torso pakaian; elakkan menutup dagu, mulut, atau mata model).
  - Gunakan `textWrap: "balance"`, nisbah fon tajuk `58–62px` / sub-tajuk `34px`.
  - Putar tema merentasi `modest-chic` (`textEffect: "blur-in"`), `soft-minimal` (`textEffect: "fade-up"`), dan `boutique-drop` (`textEffect: "pop"`).
- **Transisi OST:** Pastikan OST *fade out* sepenuhnya sebelum *cross-fade* transisi (`exitEnd` menolak `transitionFrames` pada beat bukan terakhir) supaya tajuk berturutan tidak bertindih.

## 4. Seni Bina GitHub + Google Drive
- **GitHub Remote:** `https://github.com/hassanopie/ailin-sync.git`
- **Jejak dalam GitHub (folder lokal):** `src/`, `batches/`, `.agents/skills/`, `render-batch.mjs`, `package.json`, `remotion.config.ts`, `GEMINI.md`, `ailin_production_log.txt`, `ailin_render_vault.txt`.
- **Sync melalui Google Drive (Windows Directory Junction):** HANYA `public/` (`G:\My Drive\ailin-sync\public`) dan `out/` (`G:\My Drive\ailin-sync\out`).
- **Larangan Video di Git:** Semua `.mp4` (termasuk `public/**/*.mp4`, `out/`, dan folder sementara `qa_frames/`) wajib kekal diabaikan dalam `.gitignore`.

## 5. SOP Render, G3 QA & Log Pengeluaran
1. Sentiasa imbas struktur sebenar folder `public/` sebelum menulis JSON batch; guna path relatif tepat dengan *forward slash* (`/`) untuk mengelakkan ralat `404 MediaPlaybackError`.
2. Render batch melalui: `node render-batch.mjs batches/<nama-batch>.json` (composition `AilinVideo`).
3. Jalankan **G3 Frame-by-Frame QA** menggunakan FFmpeg lokal (`fps=2`) ke folder sementara `qa_frames/` untuk menyemak posisi teks, *callouts*, *clip framing*, dan pematuhan visual sebelum muat naik.
4. Rekod setiap pengeluaran/QA dalam `ailin_production_log.txt` dan salin ke `G:\My Drive\ailin-sync\ailin_production_log.txt` mengikut format kolum:
   `YYYY-MM-DD | Hari | SKU | Angle | Format | Status | Nota QA / Filter`
5. Rekod klip bersih & trim window dalam `ailin_render_vault.txt` dan salin ke `G:\My Drive\ailin-sync\ailin_render_vault.txt`.
6. Rujuk skill terperinci di `.agents/skills/ailin-tiktok-remotion/SKILL.md`.
