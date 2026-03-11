#!/usr/bin/env node
/**
 * Build chart.html (Chart.js) and chart-url.txt (QuickChart) from chart-data.json.
 * Usage: node lib/build-charts.js charts/chart-data.json [--push]
 * --push: also push chart.html to tg-canvas (ensures canvas shows new chart)
 */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { chartHtml, quickchartUrl } = require("./chart-html.js");

const args = process.argv.slice(2);
const pushFlag = args.includes("--push");
const dataPath = args.find((a) => !a.startsWith("-")) || path.join(__dirname, "..", "charts", "chart-data.json");
const chartsDir = path.dirname(dataPath);

const raw = fs.readFileSync(dataPath, "utf8");
let parsed;
try {
  parsed = JSON.parse(raw);
} catch (e) {
  console.error(`chart-data.json parse error: ${e.message}`);
  process.exit(1);
}

let title, labels, data, type = "bar", datasetLabel = "Value";

// Support flat format: { title, labels, data, type?, datasetLabel? }
if (Array.isArray(parsed.labels) && Array.isArray(parsed.data)) {
  title = parsed.title;
  labels = parsed.labels;
  data = parsed.data;
  type = parsed.type ?? type;
  datasetLabel = parsed.datasetLabel ?? datasetLabel;
}
// Auto-convert from raw Chart.js format: { data: { labels, datasets: [{ label, data }] } }
else if (parsed.data && typeof parsed.data === "object" && Array.isArray(parsed.data.labels) && Array.isArray(parsed.data.datasets) && parsed.data.datasets.length > 0) {
  const ds = parsed.data.datasets[0];
  title = parsed.title ?? ds.label ?? "Chart";
  labels = parsed.data.labels;
  data = ds.data;
  type = parsed.type ?? ds.type ?? type;
  datasetLabel = ds.label ?? datasetLabel;
  console.warn("chart-data.json: converted from Chart.js format to flat format.");
}
else {
  console.error(
    "chart-data.json: expects flat format with 'labels' (string[]) and 'data' (number[]). " +
    "Example: {\"title\":\"My Chart\",\"labels\":[\"A\",\"B\",\"C\"],\"data\":[1,2,3]}"
  );
  process.exit(1);
}
if (labels.length !== data.length) {
  console.error(
    `chart-data.json: labels.length (${labels.length}) must equal data.length (${data.length}).`
  );
  process.exit(1);
}
if (typeof title !== "string" || !title.trim()) {
  console.error("chart-data.json: 'title' must be a non-empty string.");
  process.exit(1);
}

const html = chartHtml(title, labels, data, type, datasetLabel);
const url = quickchartUrl(title, labels, data, type, datasetLabel);

fs.mkdirSync(chartsDir, { recursive: true });
fs.writeFileSync(path.join(chartsDir, "chart.html"), html);
fs.writeFileSync(path.join(chartsDir, "chart-url.txt"), url);

console.log("chart.html and chart-url.txt written");

if (pushFlag) {
  const htmlFile = path.join(chartsDir, "chart.html");
  const pushScript = path.join(__dirname, "..", "skills", "tg-canvas-push", "index.js");
  const r = spawnSync("node", [pushScript, "--html-file", htmlFile], {
    cwd: path.join(__dirname, ".."),
    stdio: "inherit",
  });
  if (r.status !== 0) process.exit(r.status || 1);
  console.log("Pushed to tg-canvas");
}
