import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (relPath) => readFileSync(resolve(ROOT, relPath), "utf8");

test("Wave 4 moat components exist, use zero React/client directives, and are mounted on target pages", () => {
  const components = [
    "src/components/BenchmarkMatrix.astro",
    "src/components/OverlayBuilder.astro",
    "src/components/HardwareAdvisor.astro",
  ];

  for (const rel of components) {
    assert.equal(existsSync(resolve(ROOT, rel)), true, `Missing component: ${rel}`);
    const src = read(rel);
    assert.equal(/\bclient:(?:load|idle|visible|media|only)\b/.test(src), false, `${rel} must not use client: directives`);
    assert.equal(/from\s+["']react["']|@astrojs\/react/.test(src), false, `${rel} must not import React`);
  }

  const comparison = read("src/components/ComparisonPage.astro");
  assert.match(comparison, /import BenchmarkMatrix from "\.\/BenchmarkMatrix\.astro"/);
  assert.match(comparison, /<BenchmarkMatrix\b/);

  const bofu = read("src/components/BofuLandingPage.astro");
  assert.match(bofu, /import BenchmarkMatrix from "\.\/BenchmarkMatrix\.astro"/);
  assert.match(bofu, /nvidia-parakeet-obs-captions/);
  assert.match(bofu, /<BenchmarkMatrix\b/);

  const obsSetup = read("src/components/ObsSetupPage.astro");
  assert.match(obsSetup, /import OverlayBuilder from "\.\/OverlayBuilder\.astro"/);
  assert.match(obsSetup, /<OverlayBuilder\b/);
  assert.match(obsSetup, /href="#overlay-builder"/);

  const download = read("src/components/DownloadPage.astro");
  assert.match(download, /import HardwareAdvisor from "\.\/HardwareAdvisor\.astro"/);
  assert.match(download, /<HardwareAdvisor\b/);
});

test("BenchmarkMatrix.astro uses verified es_media measurements, explicit variance caveats, and bilingual copy", () => {
  const src = read("src/components/BenchmarkMatrix.astro");

  for (const expected of [
    "es_media",
    "501 ms",
    "1390 ms",
    "2877 ms",
    "0.189",
    "4 GB",
    "~500 MB–1.5 GB",
    "NVIDIA Parakeet-TDT 0.6B v3",
    "Whisper",
  ]) {
    assert.ok(src.includes(expected), `BenchmarkMatrix.astro missing verified fact: ${expected}`);
  }

  // Must hedge real-world latency in both EN and ES and avoid prohibited claims
  assert.match(src, /Real-world caption latency depends on/i);
  assert.match(src, /La latencia real de los subtítulos depende de/i);
  assert.equal(/well under a second|sub-second to about one second|Vulkan|GGML|GGUF/i.test(src), false);
});

test("OverlayBuilder.astro supports all 7 documented themes, backdrops, Ribbon order, and v1.6.6 ?cps/?min/?max overrides", () => {
  const src = read("src/components/OverlayBuilder.astro");

  const themes = ["default", "karaoke", "neon", "minimal", "bold", "rgb", "typewriter"];
  for (const theme of themes) {
    assert.match(src, new RegExp(`id:\\s*"${theme}"`), `Missing theme option: ${theme}`);
    assert.match(src, new RegExp(`data-theme="${theme}"`), `Missing CSS theme rule: ${theme}`);
  }

  // v1.6.6 URL query overrides & default port
  assert.match(src, /http:\/\/127\.0\.0\.1:\$\{[^}]*port[^}]*\}\/overlay/);
  assert.match(src, /params\.set\("cps"/);
  assert.match(src, /params\.set\("min"/);
  assert.match(src, /params\.set\("max"/);
  assert.match(src, /\?cps=/);
  assert.match(src, /\?min=/);
  assert.match(src, /\?max=/);
  assert.match(src, /port:\s*8765/);

  // Ribbon stack order, backdrops, clipboard fallback, and accessibility
  assert.match(src, /data-ob-order="top"/);
  assert.match(src, /data-ob-order="bottom"/);
  assert.match(src, /data-backdrop=/);
  assert.match(src, /execCommand\("copy"\)/);
  assert.match(src, /aria-live="polite"/);
  assert.match(src, /prefers-reduced-motion:\s*reduce/);
});

test("HardwareAdvisor.astro emits only verified docs.ts config.json keys and avoids unsupported OS or banned terms", () => {
  const advisor = read("src/components/HardwareAdvisor.astro");
  const docs = read("src/i18n/pages/docs.ts");

  // Banned terms and unsupported OS must never appear in HardwareAdvisor
  assert.equal(/\b(?:Vulkan|GGML|GGUF|macOS)\b/i.test(advisor), false, "HardwareAdvisor.astro must not mention Vulkan, GGML, GGUF, or macOS");

  // Exact documented config paths for Windows & Linux
  assert.ok(advisor.includes("%APPDATA%\\\\LiveAudio\\\\config.json"), "Missing Windows config.json path");
  assert.ok(advisor.includes("~/.config/LiveAudio/config.json"), "Missing Linux config.json path");

  // Download Blob + clipboard fallback + accessibility
  assert.match(advisor, /new Blob\(/);
  assert.match(advisor, /link\.download\s*=\s*"config\.json"/);
  assert.match(advisor, /execCommand\("copy"\)/);
  assert.match(advisor, /aria-live="polite"/);

  // Extract every key emitted in initialConfigObj & jsonObj and verify each is documented in docs.ts
  const emittedKeys = [
    "device",
    "auto_cpu_threads",
    "cpu_threads",
    "asr_engine",
    "model_size",
    "profile_mode",
    "selected_profile_id",
    "asr_language",
    "blacklist_enabled",
    "context_prompt_enabled",
    "rnnoise_enabled",
    "subtitle_style",
    "subtitle_display_mode",
    "subtitle_backlog_policy",
    "silence_timeout",
    "max_chunk_duration",
    "ws_port",
    "obs_enabled",
    "continuous_session",
    "check_updates_enabled",
  ];

  for (const key of emittedKeys) {
    assert.ok(advisor.includes(key), `Expected HardwareAdvisor.astro to reference documented key: ${key}`);
    assert.ok(
      docs.includes(`<code>${key}</code>`) || docs.includes(`"${key}":`),
      `Config key "${key}" emitted by HardwareAdvisor.astro is not documented in src/i18n/pages/docs.ts`,
    );
  }
});

test("FAQ latency answer includes measured es_media numbers in EN & ES with honest hardware caveats", () => {
  const faq = read("src/i18n/pages/faq.ts");

  for (const token of ["es_media", "1390 ms", "501 ms", "2877 ms", "0.189"]) {
    const matches = faq.match(new RegExp(token.replace(".", "\\."), "g")) ?? [];
    assert.ok(matches.length >= 2, `Expected "${token}" in both EN and ES FAQ latency answers`);
  }
  assert.equal(/well under a second|sub-second to about one second/i.test(faq), false);
});
