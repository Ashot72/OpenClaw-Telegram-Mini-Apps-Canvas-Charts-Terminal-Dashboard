/**
 * Fetch the QuickChart image and save as PNG.
 * Usage:
 *   node lib/fetch-quickchart.js --url "https://quickchart.io/..." charts/chart.png
 *   node lib/fetch-quickchart.js --url-file charts/chart-url.txt charts/chart.png
 *   node lib/fetch-quickchart.js [charts/chart.html] [charts/chart.png]  (reads URL from HTML)
 */
const fs = require("fs");
const https = require("https");
const path = require("path");

const args = process.argv.slice(2);
let url;
let outPath;

if (args[0] === "--url" && args[1]) {
  url = args[1];
  outPath = args[2] || path.join(__dirname, "..", "charts", "chart.png");
} else if (args[0] === "--url-file" && args[1]) {
  url = fs.readFileSync(args[1], "utf8").trim();
  outPath = args[2] || path.join(__dirname, "..", "charts", "chart.png");
} else {
  const htmlPath = args[0] || path.join(__dirname, "..", "charts", "chart.html");
  outPath = args[1] || path.join(__dirname, "..", "charts", "chart.png");
  const html = fs.readFileSync(htmlPath, "utf8");
  const match = html.match(/src="(https:\/\/quickchart\.io\/chart\?[^"]+)"/);
  if (!match) {
    console.error("No QuickChart URL found in", htmlPath, "(use --url <url> for Chart.js canvas)");
    process.exit(1);
  }
  url = match[1];
}

https
  .get(url, (r) => {
    const chunks = [];
    r.on("data", (c) => chunks.push(c));
    r.on("end", () => {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, Buffer.concat(chunks));
      console.log("Saved to", outPath);
    });
  })
  .on("error", (e) => {
    console.error(e);
    process.exit(1);
  });
