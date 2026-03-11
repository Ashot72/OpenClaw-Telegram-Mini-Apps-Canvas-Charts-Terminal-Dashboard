/**
 * Generate Chart.js HTML for bar/line charts.
 * Colorful palette, interactive (hover, tooltips). Chart.js for canvas, QuickChart for PNG.
 */

const CHART_COLORS = [
  "rgba(255,99,132,0.8)", "rgba(54,162,235,0.8)", "rgba(255,206,86,0.8)",
  "rgba(75,192,192,0.8)", "rgba(153,102,255,0.8)", "rgba(255,159,64,0.8)",
  "rgba(199,199,199,0.8)", "rgba(83,102,255,0.8)", "rgba(255,99,255,0.8)",
  "rgba(99,255,132,0.8)"
];

function getColors(n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(CHART_COLORS[i % CHART_COLORS.length]);
  return out;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Chart.js canvas-based HTML. Use for tg-canvas (browser). Colorful, interactive (hover, tooltips).
 */
function chartHtml(title, labels, data, type = "bar", datasetLabel = "Value") {
  const colors = JSON.stringify(getColors(data.length));
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>html,body{font-family:sans-serif;margin:16px;background:#fff}h2{margin:0 0 12px}</style>
</head>
<body>
  <h2>${escapeHtml(title)}</h2>
  <canvas id="c" width="600" height="300"></canvas>
  <script>
    (function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/chart.js';s.onload=function(){new Chart(document.getElementById('c'),{type:'${type}',data:{labels:${JSON.stringify(labels)},datasets:[{label:${JSON.stringify(datasetLabel)},data:${JSON.stringify(data)},backgroundColor:${colors}}]},options:{responsive:true,plugins:{legend:{display:false},title:{display:true,text:${JSON.stringify(title)},font:{size:16}},tooltip:{enabled:true}},animation:{duration:400}}});};document.head.appendChild(s);})();
  </script>
</body>
</html>`;
}

/**
 * QuickChart.io image-based HTML.
 */
function quickchartHtml(title, labels, data, type = "bar", datasetLabel = "Value") {
  const config = buildChartConfig(title, labels, data, type, datasetLabel);
  const url = "https://quickchart.io/chart?c=" + encodeURIComponent(JSON.stringify(config)) + "&w=600&h=300&bkg=white";
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>html,body{font-family:sans-serif;margin:16px;background:#fff}h2{margin:0 0 12px}</style>
</head>
<body>
  <h2>${escapeHtml(title)}</h2>
  <img src="${url}" width="600" height="300" alt="Chart">
</body>
</html>`;
}

/**
 * QuickChart.io URL only. Use for PNG fetch.
 */
function quickchartUrl(title, labels, data, type = "bar", datasetLabel = "Value") {
  const config = buildChartConfig(title, labels, data, type, datasetLabel);
  return "https://quickchart.io/chart?c=" + encodeURIComponent(JSON.stringify(config)) + "&w=600&h=300&bkg=white";
}

function buildChartConfig(title, labels, data, type, datasetLabel) {
  return {
    type,
    data: {
      labels,
      datasets: [{ label: datasetLabel, data, backgroundColor: getColors(data.length) }]
    },
    options: {
      plugins: {
        legend: { display: false },
        title: { display: true, text: title, font: { size: 16 } }
      }
    }
  };
}

module.exports = { chartHtml, quickchartHtml, quickchartUrl };
