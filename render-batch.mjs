import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const batchFile = process.argv[2] || "batches/minggu_1.json";
const jobs = JSON.parse(fs.readFileSync(batchFile, "utf-8").replace(/^\uFEFF/, ""));

if (!fs.existsSync("out")) fs.mkdirSync("out");

console.log(`Mula batch render Ailin: ${jobs.length} video dari ${batchFile}\n`);

for (let i = 0; i < jobs.length; i++) {
  const { outputName, ...props } = jobs[i];
  const outPath = path.join("out", outputName);
  const tempProps = "temp_props.json";

  fs.writeFileSync(tempProps, JSON.stringify(props));
  console.log(`[${i + 1}/${jobs.length}] Rendering -> ${outPath} ...`);

  try {
    execSync(
      `npx remotion render AilinVideo "${outPath}" --props="${tempProps}"`,
      { stdio: "inherit" }
    );
    console.log(`SIAP: ${outPath}\n`);
  } catch (err) {
    console.error(`GAGAL render ${outputName}:`, err.message);
  } finally {
    if (fs.existsSync(tempProps)) fs.unlinkSync(tempProps);
  }
}

console.log("Semua video batch Ailin selesai dirender! Cek folder out/ (sync ke G:\\My Drive\\ailin-sync\\out).");
console.log("Rekod hasil render & QA dalam ailin_production_log.txt dan ailin_render_vault.txt.");
