#!/usr/bin/env node
"use strict";

/**
 * tg-canvas-push - Push HTML, markdown, or text to tg-canvas Mini App
 * Usage: node index.js --html "<content>" | --html-file <path> | --markdown "..." | --text "..."
 */

const fs = require("fs");
const path = require("path");

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { html: null, htmlFile: null, markdown: null, text: null };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--html" && args[i + 1]) out.html = args[++i];
    else if (args[i] === "--html-file" && args[i + 1]) out.htmlFile = args[++i];
    else if (args[i] === "--markdown" && args[i + 1]) out.markdown = args[++i];
    else if (args[i] === "--text" && args[i + 1]) out.text = args[++i];
  }
  return out;
}

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    if (!line || line.trim().startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

async function push(body) {
  const tgCanvasEnv = loadEnv(path.join(__dirname, "../../../tg-canvas/.env"));
  const chartEnv = loadEnv(path.join(__dirname, "../../.env"));
  const baseUrl = process.env.TG_CANVAS_URL || tgCanvasEnv.TG_CANVAS_URL || chartEnv.TG_CANVAS_URL || "http://127.0.0.1:3721";
  const pushToken = process.env.PUSH_TOKEN || tgCanvasEnv.PUSH_TOKEN || chartEnv.PUSH_TOKEN;

  if (!pushToken) {
    throw new Error("PUSH_TOKEN required. Set in tg-canvas/.env or chart-workspace/.env");
  }

  const res = await fetch(`${baseUrl}/push`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Push-Token": pushToken,
    },
    body: JSON.stringify(body),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`tg-canvas push failed: ${res.status} ${text}`);
  }
  return text ? JSON.parse(text) : {};
}

async function main() {
  const { html, htmlFile, markdown, text } = parseArgs();

  let body = null;
  if (html) {
    body = { html };
  } else if (htmlFile) {
    const fullPath = path.isAbsolute(htmlFile) ? htmlFile : path.resolve(process.cwd(), htmlFile);
    if (!fs.existsSync(fullPath)) {
      process.stderr.write(`File not found: ${fullPath}\n`);
      process.exit(1);
    }
    body = { html: fs.readFileSync(fullPath, "utf8") };
  } else if (markdown) {
    body = { markdown };
  } else if (text) {
    body = { text };
  }

  if (!body) {
    process.stderr.write("Usage: node index.js --html \"<content>\" | --html-file <path> | --markdown \"...\" | --text \"...\"\n");
    process.exit(1);
  }

  try {
    const result = await push(body);
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    process.stderr.write(err.message + "\n");
    process.exit(1);
  }
}

main();
