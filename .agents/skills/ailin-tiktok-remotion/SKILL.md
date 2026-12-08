---
name: ailin-tiktok-remotion
description: Production rules for Ailin's 9:16 TikTok Shop silent cinematic modest-fashion affiliate videos using Remotion in ailin-studio / ailin-sync.
---

# Ailin TikTok Shop Remotion Rules

## 1. Visual, Layout & Safe-Zone Typography Locks
- **Format:** 9:16 vertical video (`1080x1920`, `30fps`) for TikTok Shop Affiliate (`AilinVideo`).
- **Themes:** Rotate across `modest-chic`, `soft-minimal`, and `boutique-drop` with subtle editorial color grading:
  - `modest-chic`: `Cormorant Garamond` (italic 600–700) + `Plus Jakarta Sans`, default `textEffect: "blur-in"`, `#FFFDF9` title / `#F3E5D0` accent.
  - `soft-minimal`: `DM Sans` (600–700) + `Inter`, default `textEffect: "fade-up"`, `#FAF8F5` title / `#E7E2DA` accent.
  - `boutique-drop`: `Outfit` (600–700) + `Plus Jakarta Sans`, default `textEffect: "pop"`, `#D8E2DC` title / `#FFFFFF` subtitle.
- **Safe-Zone Typography & Contrast:**
  - Keep `textTopPercent <= 50` (default `46`, ideally 40–48% over the garment torso, never covering the model's chin/mouth/eyes).
  - Left/right safe margins: `165px`.
  - Font size ratio: `58–62px` (title) / `34px` (subtitle).
  - Use `textWrap: "balance"`.
  - Contrast: invisible soft dark radial glow behind OST only — **zero pill boxes/cards behind text** and **zero progress bar**.
- **Symbols:** Strictly BAN color emojis (💗 ✨ 🛍️ 🔥). Use clean boutique monochrome Unicode symbols only (`✧`, `⟡`, `✦`, `·`).
- **Transitions:** Fade OST out before cross-fade transitions (`exitEnd` subtracts `transitionFrames` on non-last beats) so consecutive beat titles never overlap.

## 2. TikTok Shop Affiliate Compliance Lock (Strict — All OST & Captions)
- **NO fixed prices:** Ban `"RM12.99"`, `"bawah RM15"`, or any hardcoded price. Use `"harga mampu milik"` or `"cek harga terkini di beg kuning"`.
- **NO fake urgency:** Ban `"sebelum sold out"`, `"stok laju habis"`, `"Restock"`, etc. Use `"pilihan warna ada di beg kuning"`.
- **NO absolute overclaims:** Ban `"tak panas langsung"`, `"paling selesa"`, etc. Use grounded phrasing (`"kain ringan & flowy"`, `"potongan longgar, selesa bergerak"`).

## 3. Remotion VFX Toolkit (`src/AilinTemplate.tsx`)
- **`playbackRate`:** Use `1.15` for fast hooks and `0.8` for micro slow-mo fabric/drape shots.
- **`textEffect`:** Match theme default — `"blur-in"` for `modest-chic`, `"fade-up"` for `soft-minimal`, and `"pop"` for `boutique-drop`.
- **`splitSrc`:** Top/bottom Split-Screen (A vs B) with `splitStartSec`, `splitLabelA`, and `splitLabelB` for color/silhouette comparison days.
- **`callouts[]` (G3 Frame-Accurate Physics Lock):** Staggered 1–3 callouts on the left edge (`pointRight: true`) whose `topPercent` and `startSec`/`endSec` coordinates are read directly from the actual video frames during QA.
- **`pip`:** Picture-in-Picture detail card with matching theme styling.

## 4. Asset, Sync & Batch JSON Rules
- **Google Drive Sync:** `public/` -> `G:\My Drive\ailin-sync\public`, `out/` -> `G:\My Drive\ailin-sync\out`.
- **GitHub Repo:** `https://github.com/hassanopie/ailin-sync.git`.
- **Logs & Vault:** Track outputs in `ailin_production_log.txt` and `ailin_render_vault.txt` (synced to `G:\My Drive\ailin-sync\`).
- Always scan `public/` first and use exact relative paths from `public/` with forward slashes.
- Match `src/AilinTemplate.tsx` and `render-batch.mjs` schema strictly.
- Render via `node render-batch.mjs batches/<filename>.json`.
