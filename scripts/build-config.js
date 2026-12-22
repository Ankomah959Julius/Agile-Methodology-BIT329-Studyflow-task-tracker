const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname);
fs.mkdirSync(outDir, { recursive: true });

const config = {
  url: process.env.SUPABASE_URL || "",
  anonKey: process.env.SUPABASE_ANON_KEY || ""
};

fs.writeFileSync(
  path.join(outDir, "supabase-config.js"),
  `window.CLASSMATE_SUPABASE_CONFIG = ${JSON.stringify(config, null, 2)};\n`,
  "utf8"
);
