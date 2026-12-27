/**
 * BoFu landing pages copy — 5 bottom-of-funnel routes, bilingual (EN + ES).
 *
 * Slugs (registered in BOFU_ROUTES):
 *   - alternatives/localvocal
 *   - alternatives/caption-ninja
 *   - nvidia-parakeet-obs-captions
 *   - linux-obs-live-captions
 *   - obs-live-captions-no-gpu
 *
 * Constraints:
 *   - Every claim is traceable to src/i18n/pages/docs.ts, vs.ts, faq.ts,
 *     src/config/release.ts, and src/pages/llms*.txt.ts.
 *   - <title> <= 65 chars; meta description <= 155 chars (hard limit).
 *   - <h1> and opening sentence include the target keyword naturally.
 *   - Spanish copy is neutral/professional (no regional slang).
 */

import type { BofuSlug, Locale } from "../routes";
import { LIVEAUDIO_TAG } from "../../config/release";

export interface BofuCard {
  kicker: string;
  title: string;
  body: string;
  spec?: string;
}

export interface BofuStep {
  title: string;
  body: string;
}

export interface BofuTradeoff {
  title: string;
  body: string;
}

export interface BofuRelatedLink {
  label: string;
  route: string;
  desc: string;
}

export interface BofuPageCopy {
  slug: BofuSlug;
  /** Visible breadcrumb label for the active page (1:1 with JSON-LD BreadcrumbList). */
  breadcrumbLabel: string;
  /** <head> <title> (<= 65 chars). */
  title: string;
  /** <head> meta description (<= 155 chars). */
  description: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  downloadCta: string;
  secondaryCta: {
    label: string;
    route: "vs" | "obs-setup";
  };
  heroMedia: {
    image: "setup" | "style";
    alt: string;
    caption: string;
  };
  proof: {
    eyebrow: string;
    heading: string;
    cards: BofuCard[];
  };
  steps: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: [BofuStep, BofuStep, BofuStep];
    obsLinkLabel: string;
  };
  tradeoffs: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: BofuTradeoff[];
  };
  related: {
    eyebrow: string;
    heading: string;
    links: BofuRelatedLink[];
  };
}

const EN: Record<BofuSlug, BofuPageCopy> = {
  "alternatives/localvocal": {
    slug: "alternatives/localvocal",
    breadcrumbLabel: "LocalVocal alternative",
    title: "LocalVocal Alternative for OBS (Native Rust App) | LiveAudio",
    description:
      "Looking for a LocalVocal alternative for OBS? LiveAudio runs as a separate native Rust app with NVIDIA Parakeet-TDT, Whisper, and Browser Source.",
    eyebrow: "// alternative · obs captions",
    h1: "A separate-process LocalVocal alternative for OBS live captions.",
    h1Accent: "LocalVocal",
    intro:
      `Looking for a LocalVocal alternative for OBS live captions? LiveAudio ${LIVEAUDIO_TAG} runs as a separate native Rust desktop app on Windows and Linux with NVIDIA Parakeet-TDT 0.6B v3, Whisper, and a built-in Browser Source overlay.`,
    downloadCta: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondaryCta: {
      label: "Compare all options",
      route: "vs",
    },
    heroMedia: {
      image: "setup",
      alt: "LiveAudio native Rust and Tauri 2 main window showing Setup controls, the Live Subtitles Feed, and the OBS Studio Integration card with the local Browser Source URL.",
      caption: "Separate native Rust + Tauri 2 desktop app feeding OBS via local /overlay",
    },
    proof: {
      eyebrow: "// architectural differences",
      heading: "Separate native desktop app vs in-process OBS plugin.",
      cards: [
        {
          kicker: "// process isolation",
          title: "Runs outside the OBS process",
          body: "Unlike an in-process OBS plugin, LiveAudio runs speech recognition in its own native Rust process and sends captions over localhost WebSocket (127.0.0.1:8765) to an OBS Browser Source with anti-burst reconnection.",
          spec: "http://127.0.0.1:<port>/overlay · 1 s–8 s backoff",
        },
        {
          kicker: "// asr engines",
          title: "NVIDIA Parakeet-TDT + Whisper on ONNX",
          body: "Includes NVIDIA Parakeet-TDT 0.6B v3 (recommended for EN/ES, ~2× faster on CPU than Whisper small and near-zero silence hallucinations) alongside Whisper (tiny, base, small, turbo) and optional CUDA 12.8.",
          spec: "zero Python · CPU int8 / DirectML / opt. CUDA",
        },
        {
          kicker: "// overlay & themes",
          title: "7 live OBS themes & Ribbon mode",
          body: "Switch across default, karaoke, neon, minimal, bold, rgb, and typewriter themes in real time, configure Ribbon stack order, and override reading-speed duration right in the OBS Browser Source URL.",
          spec: "WCAG AA contrast · ?min= / ?max= / ?cps=",
        },
        {
          kicker: "// audio & exports",
          title: "Windows + Linux loopback & .srt files",
          body: "Capture microphones or system-audio loopback on Windows (WASAPI) and Linux (PipeWire/PulseAudio monitor with ALSA fallback), and save local .srt (DaVinci Resolve-ready), .vtt, and .jsonl transcripts.",
          spec: "MIT open-source · zero desktop data collected",
        },
      ],
    },
    steps: {
      eyebrow: "// how it works in 3 steps",
      heading: "Connect LiveAudio to OBS in three steps.",
      intro:
        "Keep your OBS scene clean: LiveAudio handles audio capture and local ASR in one window while OBS renders the local Browser Source.",
      items: [
        {
          title: "Install the native package",
          body: "Download the Windows x64 installer (.exe) or Linux x86_64 package (.AppImage or .deb) and launch with zero Python setup.",
        },
        {
          title: "Pick Parakeet-TDT or Whisper & start",
          body: "Select your microphone or system-audio loopback, keep the CPU-first Parakeet (Recommended) profile or choose Whisper, save, and click Start.",
        },
        {
          title: "Paste the /overlay URL into OBS",
          body: "In OBS, add a Browser Source, keep Local File unchecked, paste the copied http://127.0.0.1:<port>/overlay URL, and disable \"Shut down source when not visible\".",
        },
      ],
      obsLinkLabel: "Follow the full 5-step OBS setup guide",
    },
    tradeoffs: {
      eyebrow: "// honest tradeoffs",
      heading: "When an in-process OBS plugin like LocalVocal may fit better.",
      intro:
        "Different architectures solve different workflows. An in-process OBS plugin can be the better choice in these cases:",
      items: [
        {
          title: "You want everything inside OBS docks only",
          body: "If you prefer configuring caption filters and docks strictly inside the OBS Studio UI without running a second desktop app window.",
        },
        {
          title: "You stream on macOS",
          body: `LiveAudio ${LIVEAUDIO_TAG} supports Windows 10/11 x64 and Linux x86_64 only (no macOS build).`,
        },
        {
          title: "You depend on per-source OBS audio filters",
          body: "An in-process OBS plugin attaches directly to individual OBS audio sources/filters inside the mixer rather than reading system audio or a mic separately.",
        },
      ],
    },
    related: {
      eyebrow: "// related guides",
      heading: "Explore related guides and setup docs.",
      links: [
        {
          label: "Download LiveAudio",
          route: "download",
          desc: "Windows x64 installer (.exe) and Linux x86_64 .AppImage / .deb.",
        },
        {
          label: "Full comparison table",
          route: "vs",
          desc: "Compare LiveAudio, OBS plugins, browser tools, and cloud APIs.",
        },
        {
          label: "OBS Browser Source setup",
          route: "obs-setup",
          desc: "Step-by-step OBS configuration with Local File unchecked.",
        },
        {
          label: "OBS captions FAQ",
          route: "faq",
          desc: "Direct answers on privacy, CPU usage, hallucinations, and latency.",
        },
        {
          label: "NVIDIA Parakeet-TDT for OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "Measured CPU int8 and DirectML numbers plus silence handling.",
        },
        {
          label: "OBS captions without a GPU",
          route: "obs-live-captions-no-gpu",
          desc: "CPU-first Parakeet (Recommended) profile on 4-thread laptops.",
        },
      ],
    },
  },

  "alternatives/caption-ninja": {
    slug: "alternatives/caption-ninja",
    breadcrumbLabel: "Caption.Ninja alternative",
    title: "Offline Caption.Ninja Alternative for OBS | LiveAudio",
    description:
      "Need an offline Caption.Ninja alternative for OBS? LiveAudio transcribes 100% locally in native Rust with Parakeet-TDT & Whisper. No browser tab.",
    eyebrow: "// alternative · offline obs",
    h1: "An offline, local Caption.Ninja alternative for OBS captions.",
    h1Accent: "Caption.Ninja",
    intro:
      `Need an offline Caption.Ninja alternative for OBS live captions? LiveAudio ${LIVEAUDIO_TAG} transcribes speech 100% locally inside a native Rust desktop app using NVIDIA Parakeet-TDT and Whisper, with zero open browser tab dependency and zero cloud transcription.`,
    downloadCta: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondaryCta: {
      label: "Compare all options",
      route: "vs",
    },
    heroMedia: {
      image: "style",
      alt: "LiveAudio Style tab showing 7 built-in OBS themes, preset management, and live subtitle preview.",
      caption: "Built-in Style editor with 7 OBS themes and local WebSocket overlay",
    },
    proof: {
      eyebrow: "// why local desktop",
      heading: "No open browser tab, no cloud audio, no API key.",
      cards: [
        {
          kicker: "// offline once cached",
          title: "Zero browser tab dependency",
          body: "Transcription runs inside a native Rust desktop binary rather than a browser page. Once your chosen SHA-256 verified models are cached on disk, captioning runs 100% offline.",
          spec: "no browser tab · SHA-256 verified models",
        },
        {
          kicker: "// zero app data",
          title: "Audio & transcripts stay on your machine",
          body: "No audio is sent to remote speech servers and no API key or subscription is needed. The desktop app collects zero data and retains zero data; outbound calls are limited to on-demand models, opt-in CUDA, and optional 24 h release checks.",
          spec: "MIT open-source · zero desktop telemetry",
        },
        {
          kicker: "// local obs overlay",
          title: "Built-in /overlay + 7 live themes",
          body: "Broadcasts over localhost (127.0.0.1:8765) to an OBS Browser Source with 7 themes, Ribbon stack order, reading-speed duration, and Origin allowlist protection against CSWSH.",
          spec: "ws://127.0.0.1:8765 · anti-burst reconnect",
        },
        {
          kicker: "// session recording",
          title: "Automatic .srt, .vtt & .jsonl exports",
          body: "Every session writes structured transcripts and DaVinci Resolve-ready .srt subtitles straight to your local disk, regardless of OBS live backlog policy.",
          spec: ".srt · .vtt · .jsonl saved locally",
        },
      ],
    },
    steps: {
      eyebrow: "// how it works in 3 steps",
      heading: "Replace browser captions with local OBS captions.",
      intro:
        "Keep captions running locally on Windows or Linux without leaving a browser speech tab open during your stream.",
      items: [
        {
          title: "Install LiveAudio on Windows or Linux",
          body: "Run the Windows x64 .exe installer or launch the Linux x86_64 .AppImage / .deb package with zero Python runtime setup.",
        },
        {
          title: "Cache your local ASR model once",
          body: "Pick NVIDIA Parakeet-TDT 0.6B v3 (EN/ES) or Whisper; the SHA-256 verified model downloads on demand and runs offline afterward.",
        },
        {
          title: "Add the local /overlay URL in OBS",
          body: "Start the system, copy the local http://127.0.0.1:<port>/overlay link, and paste it into an OBS Browser Source with Local File unchecked.",
        },
      ],
      obsLinkLabel: "See the 5-step OBS Browser Source guide",
    },
    tradeoffs: {
      eyebrow: "// honest tradeoffs",
      heading: "When a browser-based tool like Caption.Ninja may fit better.",
      intro:
        "Browser-hosted caption tools and local desktop apps optimize for different constraints. A browser tool may fit better when:",
      items: [
        {
          title: "You stream from macOS or a browser-only device",
          body: `LiveAudio ${LIVEAUDIO_TAG} runs on Windows 10/11 x64 and Linux x86_64 only; browser tools work on any OS with a supported web browser.`,
        },
        {
          title: "You cannot store ~500 MB–1.5 GB of local models",
          body: "Local ASR requires ~250 MB for the app plus ~500 MB–1.5 GB per cached ONNX model, alongside local CPU or GPU compute.",
        },
        {
          title: "You need zero local compute overhead",
          body: "Running speech recognition in the cloud or browser-delegated services avoids using local CPU threads or GPU memory on a constrained machine.",
        },
      ],
    },
    related: {
      eyebrow: "// related guides",
      heading: "Explore related guides and setup docs.",
      links: [
        {
          label: "Download LiveAudio",
          route: "download",
          desc: `Free MIT installers and Linux packages for ${LIVEAUDIO_TAG}.`,
        },
        {
          label: "Full comparison table",
          route: "vs",
          desc: "Side-by-side matrix vs OBS plugins, browser tools, and cloud APIs.",
        },
        {
          label: "OBS Browser Source setup",
          route: "obs-setup",
          desc: "Configure the local /overlay source and 7 live themes in OBS.",
        },
        {
          label: "OBS captions FAQ",
          route: "faq",
          desc: "Offline model caching, outbound network scope, and privacy details.",
        },
        {
          label: "LocalVocal alternative",
          route: "alternatives/localvocal",
          desc: "Why a separate-process Rust app differs from an in-process plugin.",
        },
        {
          label: "Linux OBS live captions",
          route: "linux-obs-live-captions",
          desc: "Prebuilt .AppImage & .deb builds with PipeWire/PulseAudio loopback.",
        },
      ],
    },
  },

  "nvidia-parakeet-obs-captions": {
    slug: "nvidia-parakeet-obs-captions",
    breadcrumbLabel: "NVIDIA Parakeet-TDT for OBS",
    title: "NVIDIA Parakeet-TDT Live Captions for OBS | LiveAudio",
    description:
      "Run NVIDIA Parakeet-TDT 0.6B v3 live captions for OBS on Windows & Linux: 1390 ms CPU int8 (vs 2877 ms Whisper small), 501 ms DirectML, WER 0.189.",
    eyebrow: "// engine · nvidia parakeet-tdt",
    h1: "NVIDIA Parakeet-TDT live captions for OBS on Windows and Linux.",
    h1Accent: "NVIDIA Parakeet-TDT",
    intro:
      "Run NVIDIA Parakeet-TDT live captions for OBS natively in Rust and ONNX Runtime with zero Python setup. Recommended for English and Spanish, Parakeet-TDT 0.6B v3 cuts silence hallucinations near zero and runs ~2× faster on CPU than Whisper small.",
    downloadCta: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondaryCta: {
      label: "Set up OBS in 5 steps",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "LiveAudio Setup home showing ASR engine selection, live subtitle feed, and OBS Studio Browser Source URL.",
      caption: "Native Rust + ONNX Runtime running Parakeet-TDT 0.6B v3 on CPU int8 or DirectML",
    },
    proof: {
      eyebrow: "// measured benchmark & architecture",
      heading: "Documented Parakeet-TDT 0.6B v3 measurements.",
      cards: [
        {
          kicker: "// cpu speed (es_media)",
          title: "1390 ms CPU int8 vs 2877 ms Whisper small",
          body: "Measured on the es_media benchmark clip: NVIDIA Parakeet-TDT 0.6B v3 int8 on CPU ran in 1390 ms versus 2877 ms for Whisper small on CPU (~2× faster), using automatic CPU thread detection.",
          spec: "es_media clip · CPU int8 · 4-thread laptop ready",
        },
        {
          kicker: "// directml gpu (es_media)",
          title: "501 ms on DirectML GPU (WER 0.189)",
          body: "On DirectX 12 GPUs via ONNX Runtime DirectML, the same es_media clip measured 501 ms with a 0.189 word error rate (WER), with automatic fallback to CPU int8 when needed.",
          spec: "es_media clip · DirectML · WER 0.189",
        },
        {
          kicker: "// silence behavior",
          title: "Near-zero silence hallucinations",
          body: "Parakeet-TDT's transducer decoder emits blank tokens during silence and background noise, avoiding the phantom phrases Whisper can emit between spoken sentences.",
          spec: "Silero VAD + transducer blank-on-silence",
        },
        {
          kicker: "// native onnx runtime",
          title: "Zero Python & SHA-256 verified download",
          body: "Models download on demand (hardware-matched with automatic CPU fallback) and are SHA-256 verified before execution inside LiveAudio's native Rust + ONNX Runtime worker.",
          spec: "Windows x64 & Linux x86_64 · MIT license",
        },
      ],
    },
    steps: {
      eyebrow: "// how it works in 3 steps",
      heading: "Start Parakeet-TDT captions in OBS in three steps.",
      intro:
        "New installs default to the CPU-first Parakeet (Recommended) profile so you do not have to tune Whisper flags first.",
      items: [
        {
          title: "Install and keep the default profile",
          body: "Launch LiveAudio on Windows or Linux. New installs default to Parakeet (Recommended) powered by NVIDIA Parakeet-TDT 0.6B v3.",
        },
        {
          title: "Select audio & cache the ONNX model",
          body: "Pick your mic or system-audio loopback (WASAPI on Windows, PipeWire/PulseAudio on Linux), save, and start the system to fetch the SHA-256 verified model.",
        },
        {
          title: "Connect the /overlay URL to OBS",
          body: "Copy the active http://127.0.0.1:<port>/overlay URL into an OBS Browser Source (Local File unchecked) and pick from 7 live themes.",
        },
      ],
      obsLinkLabel: "Open the 5-step OBS setup walkthrough",
    },
    tradeoffs: {
      eyebrow: "// honest tradeoffs",
      heading: "When Whisper or another option may fit better.",
      intro:
        "LiveAudio ships both Parakeet-TDT and Whisper because each engine fits different broadcast needs:",
      items: [
        {
          title: "You stream in languages beyond English & Spanish",
          body: "Parakeet-TDT 0.6B v3 is LiveAudio's recommended engine for English and Spanish. Switch to Whisper (tiny, base, small, or turbo) in Settings > Advanced for other languages.",
        },
        {
          title: "You need translate-to-English or context prompts",
          body: "LiveAudio's translate-to-English mode and custom vocabulary context prompts (whisper_context_prompt_en / _es) are Whisper features.",
        },
        {
          title: "Actual latency still depends on your setup",
          body: "Benchmark numbers come from the es_media test clip; real-world caption latency depends on speech segmentation, hardware, and system load.",
        },
      ],
    },
    related: {
      eyebrow: "// related guides",
      heading: "Explore related guides and setup docs.",
      links: [
        {
          label: "Download LiveAudio",
          route: "download",
          desc: "Get the Windows installer or Linux .AppImage / .deb.",
        },
        {
          label: "OBS captions without a GPU",
          route: "obs-live-captions-no-gpu",
          desc: "How Parakeet (Recommended) runs on 4-thread CPU-only laptops.",
        },
        {
          label: "OBS Browser Source setup",
          route: "obs-setup",
          desc: "Paste the /overlay URL and configure 7 OBS themes.",
        },
        {
          label: "Compare vs plugins & cloud",
          route: "vs",
          desc: "Compare LiveAudio against LocalVocal, Caption.Ninja, and cloud ASR.",
        },
        {
          label: "OBS captions FAQ",
          route: "faq",
          desc: "How Parakeet-TDT solves silence hallucinations vs Whisper.",
        },
        {
          label: "LocalVocal alternative",
          route: "alternatives/localvocal",
          desc: "Separate native Rust app vs in-process OBS plugin.",
        },
      ],
    },
  },

  "linux-obs-live-captions": {
    slug: "linux-obs-live-captions",
    breadcrumbLabel: "Linux OBS live captions",
    title: "OBS Live Captions on Linux (.AppImage & .deb) | LiveAudio",
    description:
      "Add local OBS live captions on Linux x86_64 with prebuilt .AppImage and .deb packages, PipeWire/PulseAudio loopback, and Parakeet-TDT or Whisper.",
    eyebrow: "// platform · linux x86_64",
    h1: "OBS live captions on Linux with native .AppImage and .deb builds.",
    h1Accent: "Linux",
    intro:
      `Add local OBS live captions on Linux x86_64 with prebuilt .AppImage and .deb packages, with zero Python setup required. LiveAudio ${LIVEAUDIO_TAG} captures microphones or PipeWire/PulseAudio system-audio loopback (with ALSA fallback) and feeds OBS via a local Browser Source.`,
    downloadCta: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondaryCta: {
      label: "Set up OBS in 5 steps",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "LiveAudio Setup home showing audio source selector, spoken language, live subtitle feed, and OBS Browser Source URL.",
      caption: "Prebuilt Linux x86_64 (.AppImage & .deb) and Windows x64 desktop releases",
    },
    proof: {
      eyebrow: "// linux capabilities",
      heading: "Built for Linux x86_64 streaming workflows.",
      cards: [
        {
          kicker: "// prebuilt packages",
          title: ".AppImage and .deb on GitHub Releases",
          body: "Install with the prebuilt Linux x86_64 .AppImage or .deb package: no Python virtual environments, no pip/uv provisioning, and source compilation is optional for developers only.",
          spec: "Linux x86_64 · 100% native Rust + Tauri 2",
        },
        {
          kicker: "// linux audio loopback",
          title: "PipeWire / PulseAudio monitor + ALSA",
          body: "Capture physical microphones or system-audio monitor channels via PipeWire/PulseAudio loopback with ALSA fallback, processed locally through Silero VAD and optional RNNoise.",
          spec: "PipeWire · PulseAudio monitor · ALSA fallback",
        },
        {
          kicker: "// signed updates",
          title: "Minisign Ed25519 updates on .AppImage",
          body: "Linux .AppImage supports stream-safe Minisign Ed25519 in-app updates (blocked while live or OBS is connected). Users on .deb packages update cleanly via GitHub Releases.",
          spec: ".AppImage signed updater · .deb via Releases",
        },
        {
          kicker: "// cpu & optional cuda",
          title: "Parakeet-TDT CPU int8 or opt-in CUDA 12.8",
          body: "Run NVIDIA Parakeet-TDT 0.6B v3 or Whisper on CPU int8 via ONNX Runtime, or opt into the CTranslate2 CUDA 12.8 worker on NVIDIA GPUs with automatic ONNX fallback.",
          spec: "XDG config ~/.config/LiveAudio · MIT",
        },
      ],
    },
    steps: {
      eyebrow: "// how it works in 3 steps",
      heading: "Run Linux OBS captions in three steps.",
      intro:
        "From downloading the .AppImage or .deb package to seeing live captions inside your Linux OBS Studio scene.",
      items: [
        {
          title: "Grab the .AppImage or .deb release",
          body: "Download the Linux x86_64 package from the Download page or GitHub Releases and verify SHA-256 if desired.",
        },
        {
          title: "Pick mic or PipeWire/PulseAudio monitor",
          body: "In Setup, select your microphone or desktop monitor channel, choose Parakeet-TDT (EN/ES) or Whisper, click Save, and start the system.",
        },
        {
          title: "Paste the /overlay URL into OBS Studio",
          body: "Add a Browser Source in OBS with Local File unchecked, paste http://127.0.0.1:<port>/overlay, and save local .srt / .vtt / .jsonl sessions.",
        },
      ],
      obsLinkLabel: "Follow the full 5-step OBS setup guide",
    },
    tradeoffs: {
      eyebrow: "// honest tradeoffs",
      heading: "Platform scope and Linux caveats to know first.",
      intro:
        "Check these documented Linux constraints before installing:",
      items: [
        {
          title: "x86_64 Linux only (no ARM64 or macOS)",
          body: "Prebuilt Linux packages target x86_64 systems (.AppImage and .deb). ARM64 Linux builds and macOS are not provided.",
        },
        {
          title: ".deb updates happen via GitHub Releases",
          body: "In-app Minisign Ed25519 updates work on Linux .AppImage and Windows NSIS; .deb users download newer versions from GitHub Releases.",
        },
        {
          title: "DirectML is Windows-only",
          body: "DirectML GPU acceleration uses DirectX 12 on Windows. On Linux, LiveAudio uses ONNX Runtime on CPU (int8) or the opt-in CTranslate2 CUDA 12.8 worker for NVIDIA GPUs.",
        },
      ],
    },
    related: {
      eyebrow: "// related guides",
      heading: "Explore related guides and setup docs.",
      links: [
        {
          label: "Download Linux packages",
          route: "download",
          desc: "Get the .AppImage, .deb, CLI archive, and SHA-256 checksums.",
        },
        {
          label: "OBS Browser Source setup",
          route: "obs-setup",
          desc: "Paste the local /overlay URL into OBS Studio in 5 steps.",
        },
        {
          label: "OBS captions without a GPU",
          route: "obs-live-captions-no-gpu",
          desc: "CPU-first Parakeet (Recommended) tuning on Linux laptops.",
        },
        {
          label: "NVIDIA Parakeet-TDT for OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "CPU int8 benchmarks and near-zero silence hallucinations.",
        },
        {
          label: "Compare all options",
          route: "vs",
          desc: "LiveAudio vs OBS plugins, browser caption tools, and cloud APIs.",
        },
        {
          label: "OBS captions FAQ",
          route: "faq",
          desc: "Linux loopback, updates, offline caching, and privacy answers.",
        },
      ],
    },
  },

  "obs-live-captions-no-gpu": {
    slug: "obs-live-captions-no-gpu",
    breadcrumbLabel: "OBS captions without a GPU",
    title: "OBS Live Captions Without a GPU (CPU-First) | LiveAudio",
    description:
      "Run OBS live captions without a GPU on 4-thread laptops: CPU-first Parakeet (Recommended) default, auto CPU threads, and Stable Streaming profile.",
    eyebrow: "// hardware · cpu-first",
    h1: "CPU-only live captions for OBS without a dedicated GPU.",
    h1Accent: "CPU-only",
    intro:
      "Run live captions for OBS without a GPU using LiveAudio's CPU-first Parakeet (Recommended) default profile. Powered by NVIDIA Parakeet-TDT 0.6B v3 int8 on ONNX Runtime and automatic CPU thread scaling, it runs smoothly on 4-thread CPU-only laptops.",
    downloadCta: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondaryCta: {
      label: "Set up OBS in 5 steps",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "LiveAudio Setup tab showing recommended profile selection, audio source, and OBS Browser Source URL.",
      caption: "CPU-first Parakeet (Recommended) default profile with explicit Save / Discard",
    },
    proof: {
      eyebrow: "// cpu-first defaults",
      heading: "Engineered to run smoothly without a GPU.",
      cards: [
        {
          kicker: "// default profile",
          title: "CPU-first Parakeet (Recommended)",
          body: "New LiveAudio installs default to the CPU-first Parakeet (Recommended) profile, pairing NVIDIA Parakeet-TDT 0.6B v3 int8 on ONNX Runtime with FPS-aware settings.",
          spec: "default for new installs · zero GPU required",
        },
        {
          kicker: "// 4-thread laptops",
          title: "Automatic CPU threads switch",
          body: "With auto_cpu_threads enabled, Parakeet-TDT 0.6B v3 int8 runs smoothly on modest 4-thread CPU-only laptops, measured at 1390 ms on es_media vs 2877 ms for Whisper small (~2× faster).",
          spec: "auto_cpu_threads · ~2× faster than Whisper small",
        },
        {
          kicker: "// busy pc preset",
          title: "Stable Streaming & light Whisper tiers",
          body: "Switch to the Stable Streaming profile to keep load controlled while gaming or streaming on a busy PC, or pick Whisper tiny (~150 MB) / base (~300 MB) for lighter multilingual fallback.",
          spec: "Stable Streaming · explicit Save / Discard",
        },
        {
          kicker: "// upgrade path",
          title: "Automatic fallback & optional GPU later",
          body: "Runs on CPU today with zero extra drivers, and supports DirectML (DirectX 12 GPU) or opt-in NVIDIA CUDA 12.8 with automatic fallback back to ONNX Runtime if you upgrade later.",
          spec: "CPU int8 · DirectML · opt. CUDA 12.8 fallback",
        },
      ],
    },
    steps: {
      eyebrow: "// how it works in 3 steps",
      heading: "Start CPU-only OBS captions in three steps.",
      intro:
        "No CUDA toolkit, no Python environment, and no manual thread math required out of the box.",
      items: [
        {
          title: "Install and keep Parakeet (Recommended)",
          body: "Install LiveAudio on Windows x64 or Linux x86_64. New installs start on the CPU-first Parakeet (Recommended) profile with auto_cpu_threads enabled.",
        },
        {
          title: "Pick your audio source & start",
          body: "Choose your microphone or system-audio loopback, click Save, and start the system so the SHA-256 verified int8 model caches locally.",
        },
        {
          title: "Add the /overlay URL to OBS",
          body: "Paste http://127.0.0.1:<port>/overlay into an OBS Browser Source (Local File unchecked) and verify live captions in your scene.",
        },
      ],
      obsLinkLabel: "Follow the full 5-step OBS setup guide",
    },
    tradeoffs: {
      eyebrow: "// honest tradeoffs",
      heading: "When a GPU or remote ASR may still fit better.",
      intro:
        "CPU-only transcription is practical for many streams, with clear physical boundaries:",
      items: [
        {
          title: "Heavy Whisper turbo multilingual workloads",
          body: "Large multilingual models like Whisper turbo (~1.5 GB) are intended for DirectML or optional NVIDIA CUDA GPUs rather than CPU-only laptops.",
        },
        {
          title: "Single-PC gaming + software encoding saturation",
          body: "If your CPU is already pinned by a heavy game and software x264 encoding, test the Stable Streaming profile or use hardware video encoding to keep frame pacing steady.",
        },
        {
          title: "Real-world latency varies by CPU & segment length",
          body: "Caption timing depends on speech segmentation (silence_timeout / max_chunk_duration), chosen model, hardware, and overall system load.",
        },
      ],
    },
    related: {
      eyebrow: "// related guides",
      heading: "Explore related guides and setup docs.",
      links: [
        {
          label: "Download LiveAudio",
          route: "download",
          desc: "Windows x64 installer and Linux x86_64 .AppImage / .deb.",
        },
        {
          label: "NVIDIA Parakeet-TDT for OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "See why Parakeet CPU int8 runs ~2× faster than Whisper small.",
        },
        {
          label: "OBS Browser Source setup",
          route: "obs-setup",
          desc: "Connect the local /overlay source and choose from 7 themes.",
        },
        {
          label: "OBS captions FAQ",
          route: "faq",
          desc: "Answers on GPU requirements, CPU threads, and latency.",
        },
        {
          label: "Compare all options",
          route: "vs",
          desc: "Compare LiveAudio vs OBS plugins, browser tools, and cloud APIs.",
        },
        {
          label: "Linux OBS live captions",
          route: "linux-obs-live-captions",
          desc: "Run CPU-first captions on Linux with PipeWire/PulseAudio loopback.",
        },
      ],
    },
  },
};

const ES: Record<BofuSlug, BofuPageCopy> = {
  "alternatives/localvocal": {
    slug: "alternatives/localvocal",
    breadcrumbLabel: "Alternativa a LocalVocal",
    title: "Alternativa a LocalVocal para OBS (App Rust) | LiveAudio",
    description:
      "¿Buscas una alternativa a LocalVocal para OBS? LiveAudio es una app nativa en Rust separada con NVIDIA Parakeet-TDT, Whisper y Browser Source.",
    eyebrow: "// alternativa · subtítulos obs",
    h1: "Alternativa a LocalVocal para subtítulos en OBS en proceso separado.",
    h1Accent: "LocalVocal",
    intro:
      `¿Buscas una alternativa a LocalVocal para subtítulos en OBS? LiveAudio ${LIVEAUDIO_TAG} funciona como una aplicación de escritorio nativa en Rust separada en Windows y Linux, con NVIDIA Parakeet-TDT 0.6B v3, Whisper y un overlay Browser Source integrado.`,
    downloadCta: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondaryCta: {
      label: "Comparar todas las opciones",
      route: "vs",
    },
    heroMedia: {
      image: "setup",
      alt: "Ventana principal de LiveAudio en Rust y Tauri 2 mostrando los controles de Inicio, el feed de subtítulos en vivo y la tarjeta de integración con OBS Studio.",
      caption: "App nativa en Rust + Tauri 2 independiente conectada a OBS vía /overlay local",
    },
    proof: {
      eyebrow: "// diferencias de arquitectura",
      heading: "App nativa separada frente a plugin interno de OBS.",
      cards: [
        {
          kicker: "// aislamiento de proceso",
          title: "Se ejecuta fuera del proceso de OBS",
          body: "A diferencia de un plugin interno de OBS, LiveAudio procesa la voz en su propio proceso nativo en Rust y envía subtítulos por WebSocket local (127.0.0.1:8765) a una Fuente de navegador con reconexión anti-ráfagas.",
          spec: "http://127.0.0.1:<puerto>/overlay · espera 1 s–8 s",
        },
        {
          kicker: "// motores asr",
          title: "NVIDIA Parakeet-TDT + Whisper en ONNX",
          body: "Incluye NVIDIA Parakeet-TDT 0.6B v3 (recomendado para ES/EN, ~2× más rápido en CPU que Whisper small y casi sin alucinaciones en silencio) junto con Whisper (tiny, base, small, turbo) y CUDA 12.8 opcional.",
          spec: "cero Python · CPU int8 / DirectML / CUDA opc.",
        },
        {
          kicker: "// overlay y temas",
          title: "7 temas en vivo para OBS y modo Ribbon",
          body: "Cambia en vivo entre default, karaoke, neon, minimal, bold, rgb y typewriter, elige el orden de apilado Ribbon y ajusta la duración por velocidad de lectura desde la propia URL de OBS.",
          spec: "contraste WCAG AA · ?min= / ?max= / ?cps=",
        },
        {
          kicker: "// audio y exportación",
          title: "Loopback Windows + Linux y archivos .srt",
          body: "Captura micrófono o audio del sistema en Windows (WASAPI) y Linux (monitor PipeWire/PulseAudio con respaldo ALSA), y guarda transcripciones locales en .srt (listo para DaVinci Resolve), .vtt y .jsonl.",
          spec: "código abierto MIT · cero datos en la app",
        },
      ],
    },
    steps: {
      eyebrow: "// cómo funciona en 3 pasos",
      heading: "Conecta LiveAudio a OBS en tres pasos.",
      intro:
        "Mantén tus escenas de OBS ordenadas: LiveAudio gestiona el audio y el ASR en su ventana mientras OBS renderiza la Fuente de navegador local.",
      items: [
        {
          title: "Instala el paquete nativo",
          body: "Descarga el instalador para Windows x64 (.exe) o el paquete para Linux x86_64 (.AppImage o .deb) y abre la app sin configurar Python.",
        },
        {
          title: "Elige Parakeet-TDT o Whisper e inicia",
          body: "Selecciona tu micrófono o loopback del sistema, mantén el perfil Parakeet (Recomendado) o elige Whisper, guarda y pulsa Iniciar.",
        },
        {
          title: "Pega la URL /overlay en OBS",
          body: "En OBS, agrega una Fuente de navegador con Archivo local desmarcado, pega http://127.0.0.1:<puerto>/overlay y desactiva \"Apagar la fuente cuando no esté visible\".",
        },
      ],
      obsLinkLabel: "Ver la guía completa de 5 pasos para OBS",
    },
    tradeoffs: {
      eyebrow: "// compensaciones reales",
      heading: "Cuándo puede encajar mejor un plugin interno como LocalVocal.",
      intro:
        "Cada arquitectura responde a un flujo distinto. Un plugin dentro de OBS puede encajar mejor si:",
      items: [
        {
          title: "Prefieres gestionarlo todo dentro de OBS",
          body: "Si prefieres configurar filtros y paneles de subtítulos únicamente dentro de la interfaz de OBS Studio sin abrir una segunda ventana.",
        },
        {
          title: "Transmiten desde macOS",
          body: `LiveAudio ${LIVEAUDIO_TAG} está disponible únicamente para Windows 10/11 x64 y Linux x86_64 (sin compilación para macOS).`,
        },
        {
          title: "Dependes de filtros por fuente dentro del mezclador de OBS",
          body: "Un plugin interno de OBS se acopla directamente a fuentes y filtros individuales del mezclador en lugar de capturar audio del sistema o micrófono por separado.",
        },
      ],
    },
    related: {
      eyebrow: "// guías relacionadas",
      heading: "Explora guías relacionadas y documentación.",
      links: [
        {
          label: "Descargar LiveAudio",
          route: "download",
          desc: "Instalador Windows x64 (.exe) y paquetes Linux .AppImage / .deb.",
        },
        {
          label: "Tabla comparativa completa",
          route: "vs",
          desc: "LiveAudio frente a plugins de OBS, herramientas web y APIs en la nube.",
        },
        {
          label: "Configurar OBS paso a paso",
          route: "obs-setup",
          desc: "Guía de Fuente de navegador con Archivo local desmarcado.",
        },
        {
          label: "Preguntas frecuentes",
          route: "faq",
          desc: "Respuestas sobre privacidad, CPU, alucinaciones y latencia.",
        },
        {
          label: "NVIDIA Parakeet-TDT en OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "Mediciones en CPU int8 y DirectML y control de silencios.",
        },
        {
          label: "Subtítulos OBS sin GPU",
          route: "obs-live-captions-no-gpu",
          desc: "Perfil Parakeet (Recomendado) en portátiles de 4 hilos.",
        },
      ],
    },
  },

  "alternatives/caption-ninja": {
    slug: "alternatives/caption-ninja",
    breadcrumbLabel: "Alternativa a Caption.Ninja",
    title: "Alternativa offline a Caption.Ninja para OBS | LiveAudio",
    description:
      "¿Buscas una alternativa offline a Caption.Ninja para OBS? LiveAudio transcribe 100% en local con Rust, Parakeet-TDT y Whisper sin pestaña web.",
    eyebrow: "// alternativa · obs sin conexión",
    h1: "Alternativa local y offline a Caption.Ninja para subtítulos en OBS.",
    h1Accent: "Caption.Ninja",
    intro:
      `¿Necesitas una alternativa offline a Caption.Ninja para subtítulos en OBS? LiveAudio ${LIVEAUDIO_TAG} ejecuta el reconocimiento de voz 100% en local dentro de una app nativa en Rust con NVIDIA Parakeet-TDT y Whisper, sin depender de pestañas del navegador ni transcripción en la nube.`,
    downloadCta: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondaryCta: {
      label: "Comparar todas las opciones",
      route: "vs",
    },
    heroMedia: {
      image: "style",
      alt: "Pestaña Estilo de LiveAudio con selector de 7 temas en vivo para OBS, gestión de presets y vista previa de subtítulos.",
      caption: "Editor de estilos integrado con 7 temas para OBS y overlay WebSocket local",
    },
    proof: {
      eyebrow: "// por qué escritorio local",
      heading: "Sin pestaña abierta, sin audio en la nube y sin clave API.",
      cards: [
        {
          kicker: "// offline tras caché",
          title: "Cero dependencia de pestañas web",
          body: "La transcripción corre en un binario de escritorio nativo en Rust en lugar de una página web. Una vez guardados los modelos verificados con SHA-256 en tu disco, funciona 100% sin conexión.",
          spec: "sin pestaña de navegador · modelos SHA-256",
        },
        {
          kicker: "// cero datos en la app",
          title: "El audio y el texto no salen del equipo",
          body: "No se envía audio a servidores externos ni necesitas clave API ni suscripción. La app de escritorio no recopila ni retiene datos; el tráfico saliente se limita a modelos bajo demanda, CUDA opcional y aviso opcional de versión cada 24 h.",
          spec: "licencia MIT · cero telemetría en escritorio",
        },
        {
          kicker: "// overlay local obs",
          title: "/overlay integrado con 7 temas en vivo",
          body: "Emite en localhost (127.0.0.1:8765) hacia una Fuente de navegador de OBS con 7 temas, apilado Ribbon, duración por velocidad de lectura y lista blanca de orígenes contra CSWSH.",
          spec: "ws://127.0.0.1:8765 · reconexión anti-ráfagas",
        },
        {
          kicker: "// grabación de sesión",
          title: "Exportación automática a .srt, .vtt y .jsonl",
          body: "Cada sesión guarda transcripciones estructuradas y subtítulos .srt listos para DaVinci Resolve directamente en tu disco local, sin importar la política de atraso en vivo.",
          spec: ".srt · .vtt · .jsonl guardados en local",
        },
      ],
    },
    steps: {
      eyebrow: "// cómo funciona en 3 pasos",
      heading: "Sustituye los subtítulos web por subtítulos locales en OBS.",
      intro:
        "Mantén tus subtítulos en Windows o Linux sin depender de una pestaña abierta en el navegador durante el directo.",
      items: [
        {
          title: "Instala LiveAudio en Windows o Linux",
          body: "Ejecuta el instalador .exe en Windows x64 o el paquete .AppImage / .deb en Linux x86_64 sin configurar Python.",
        },
        {
          title: "Guarda tu modelo ASR en caché local",
          body: "Elige NVIDIA Parakeet-TDT 0.6B v3 (ES/EN) o Whisper; el modelo verificado con SHA-256 se descarga bajo demanda y luego corre sin conexión.",
        },
        {
          title: "Agrega la URL /overlay local en OBS",
          body: "Inicia el sistema, copia http://127.0.0.1:<puerto>/overlay y pégala en una Fuente de navegador de OBS con Archivo local desmarcado.",
        },
      ],
      obsLinkLabel: "Ver la guía de Fuente de navegador en 5 pasos",
    },
    tradeoffs: {
      eyebrow: "// compensaciones reales",
      heading: "Cuándo puede encajar mejor una herramienta web como Caption.Ninja.",
      intro:
        "Las herramientas web y las aplicaciones de escritorio locales responden a límites distintos. Una opción web puede encajar mejor si:",
      items: [
        {
          title: "Transmiten desde macOS o equipos sin instalador",
          body: `LiveAudio ${LIVEAUDIO_TAG} funciona únicamente en Windows 10/11 x64 y Linux x86_64; una página web funciona en cualquier sistema con navegador compatible.`,
        },
        {
          title: "No puedes guardar ~500 MB–1.5 GB de modelos locales",
          body: "El ASR local requiere ~250 MB para la app más ~500 MB–1.5 GB por modelo ONNX en caché, además de cómputo local en CPU o GPU.",
        },
        {
          title: "Necesitas cero carga local en el equipo",
          body: "Ejecutar el reconocimiento de voz mediante servicios externos evita consumir hilos de CPU o memoria de GPU en un equipo muy justo.",
        },
      ],
    },
    related: {
      eyebrow: "// guías relacionadas",
      heading: "Explora guías relacionadas y documentación.",
      links: [
        {
          label: "Descargar LiveAudio",
          route: "download",
          desc: `Instalador gratis (MIT) y paquetes Linux para la ${LIVEAUDIO_TAG}.`,
        },
        {
          label: "Tabla comparativa completa",
          route: "vs",
          desc: "Comparativa frente a plugins de OBS, herramientas web y nube.",
        },
        {
          label: "Configurar OBS paso a paso",
          route: "obs-setup",
          desc: "Configura la fuente /overlay local y los 7 temas en vivo.",
        },
        {
          label: "Preguntas frecuentes",
          route: "faq",
          desc: "Caché de modelos sin conexión, red saliente y privacidad.",
        },
        {
          label: "Alternativa a LocalVocal",
          route: "alternatives/localvocal",
          desc: "Diferencia entre app nativa en Rust y plugin interno de OBS.",
        },
        {
          label: "Subtítulos OBS en Linux",
          route: "linux-obs-live-captions",
          desc: "Paquetes .AppImage y .deb con loopback PipeWire/PulseAudio.",
        },
      ],
    },
  },

  "nvidia-parakeet-obs-captions": {
    slug: "nvidia-parakeet-obs-captions",
    breadcrumbLabel: "NVIDIA Parakeet-TDT en OBS",
    title: "Subtítulos en vivo con NVIDIA Parakeet-TDT para OBS | LiveAudio",
    description:
      "Usa NVIDIA Parakeet-TDT 0.6B v3 para subtítulos en OBS: 1390 ms en CPU int8 (vs 2877 ms Whisper small), 501 ms en DirectML y WER 0.189.",
    eyebrow: "// motor · nvidia parakeet-tdt",
    h1: "Subtítulos en vivo con NVIDIA Parakeet-TDT para OBS.",
    h1Accent: "NVIDIA Parakeet-TDT",
    intro:
      "Activa subtítulos en vivo con NVIDIA Parakeet-TDT para OBS de forma nativa en Rust y ONNX Runtime, sin configurar Python. Recomendado para español e inglés, Parakeet-TDT 0.6B v3 reduce casi a cero las alucinaciones en silencio y es ~2× más rápido en CPU que Whisper small.",
    downloadCta: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondaryCta: {
      label: "Configurar OBS en 5 pasos",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "Pantalla de Inicio de LiveAudio con selector de motor ASR, feed de subtítulos en vivo y URL de Fuente de navegador para OBS.",
      caption: "Rust nativo + ONNX Runtime ejecutando Parakeet-TDT 0.6B v3 en CPU int8 o DirectML",
    },
    proof: {
      eyebrow: "// mediciones y arquitectura",
      heading: "Rendimiento medido de Parakeet-TDT 0.6B v3.",
      cards: [
        {
          kicker: "// velocidad cpu (es_media)",
          title: "1390 ms CPU int8 vs 2877 ms Whisper small",
          body: "Medido sobre el clip es_media: NVIDIA Parakeet-TDT 0.6B v3 int8 en CPU tardó 1390 ms frente a 2877 ms de Whisper small en CPU (~2× más rápido), con detección automática de hilos.",
          spec: "clip es_media · CPU int8 · apto para 4 hilos",
        },
        {
          kicker: "// gpu directml (es_media)",
          title: "501 ms en GPU DirectML (WER 0.189)",
          body: "En GPUs DirectX 12 mediante ONNX Runtime DirectML, el mismo clip es_media midió 501 ms con una tasa de error de palabra (WER) de 0.189 y respaldo automático en CPU int8.",
          spec: "clip es_media · DirectML · WER 0.189",
        },
        {
          kicker: "// control de silencio",
          title: "Casi cero alucinaciones en silencio",
          body: "El decodificador transductor de Parakeet-TDT emite blanco durante pausas y ruido de fondo, evitando las frases inventadas que Whisper puede generar en silencio.",
          spec: "Silero VAD + blanco en silencio del transductor",
        },
        {
          kicker: "// onnx runtime nativo",
          title: "Cero Python y verificación SHA-256",
          body: "Los modelos se descargan bajo demanda (adaptados al hardware con respaldo automático en CPU) y se verifican por SHA-256 antes de ejecutarse en el worker Rust + ONNX Runtime.",
          spec: "Windows x64 y Linux x86_64 · licencia MIT",
        },
      ],
    },
    steps: {
      eyebrow: "// cómo funciona en 3 pasos",
      heading: "Activa Parakeet-TDT en OBS en tres pasos.",
      intro:
        "Las instalaciones nuevas arrancan en el perfil enfocado en CPU Parakeet (Recomendado) sin necesidad de ajustar filtros de Whisper.",
      items: [
        {
          title: "Instala y conserva el perfil predeterminado",
          body: "Abre LiveAudio en Windows o Linux. Las instalaciones nuevas usan por defecto Parakeet (Recomendado) con NVIDIA Parakeet-TDT 0.6B v3.",
        },
        {
          title: "Elige el audio y guarda el modelo ONNX",
          body: "Selecciona micrófono o loopback (WASAPI en Windows, PipeWire/PulseAudio en Linux), pulsa Guardar e inicia el sistema para descargar el modelo SHA-256.",
        },
        {
          title: "Conecta la URL /overlay en OBS",
          body: "Copia la URL activa http://127.0.0.1:<puerto>/overlay en una Fuente de navegador de OBS (Archivo local desmarcado) y elige entre 7 temas.",
        },
      ],
      obsLinkLabel: "Abrir la guía completa de 5 pasos para OBS",
    },
    tradeoffs: {
      eyebrow: "// compensaciones reales",
      heading: "Cuándo puede encajar mejor Whisper u otro enfoque.",
      intro:
        "LiveAudio incluye tanto Parakeet-TDT como Whisper porque cada motor cubre necesidades distintas:",
      items: [
        {
          title: "Transmites en idiomas distintos al español e inglés",
          body: "Parakeet-TDT 0.6B v3 es el motor recomendado para español e inglés. Cambia a Whisper (tiny, base, small o turbo) en Ajustes > Avanzado para otros idiomas.",
        },
        {
          title: "Necesitas traducción al inglés o prompts de contexto",
          body: "La traducción automática al inglés y los prompts de vocabulario (whisper_context_prompt_en / _es) son funciones exclusivas de Whisper.",
        },
        {
          title: "La latencia real depende de tu equipo y habla",
          body: "Las cifras medidas corresponden al clip es_media; la latencia en directo depende de la segmentación de voz, tu hardware y la carga del sistema.",
        },
      ],
    },
    related: {
      eyebrow: "// guías relacionadas",
      heading: "Explora guías relacionadas y documentación.",
      links: [
        {
          label: "Descargar LiveAudio",
          route: "download",
          desc: "Descarga el instalador para Windows o los paquetes Linux.",
        },
        {
          label: "Subtítulos OBS sin GPU",
          route: "obs-live-captions-no-gpu",
          desc: "Cómo rinde Parakeet (Recomendado) en portátiles de 4 hilos.",
        },
        {
          label: "Configurar OBS paso a paso",
          route: "obs-setup",
          desc: "Pega la URL /overlay y configura los 7 temas de OBS.",
        },
        {
          label: "Comparar con plugins y nube",
          route: "vs",
          desc: "LiveAudio frente a LocalVocal, Caption.Ninja y ASR en la nube.",
        },
        {
          label: "Preguntas frecuentes",
          route: "faq",
          desc: "Cómo reduce Parakeet-TDT las alucinaciones frente a Whisper.",
        },
        {
          label: "Alternativa a LocalVocal",
          route: "alternatives/localvocal",
          desc: "App nativa en Rust separada frente a plugin interno de OBS.",
        },
      ],
    },
  },

  "linux-obs-live-captions": {
    slug: "linux-obs-live-captions",
    breadcrumbLabel: "Subtítulos OBS en Linux",
    title: "Subtítulos en vivo OBS en Linux (.AppImage y .deb) | LiveAudio",
    description:
      "Pon subtítulos locales en OBS en Linux x86_64 con paquetes .AppImage y .deb, loopback PipeWire/PulseAudio y NVIDIA Parakeet-TDT o Whisper.",
    eyebrow: "// plataforma · linux x86_64",
    h1: "Subtítulos en vivo para OBS en Linux (.AppImage y .deb).",
    h1Accent: "Linux",
    intro:
      `Genera subtítulos en vivo para OBS en Linux x86_64 con paquetes .AppImage y .deb precompilados, sin configurar Python. LiveAudio ${LIVEAUDIO_TAG} captura micrófono o loopback de audio del sistema PipeWire/PulseAudio (con respaldo ALSA) hacia una Fuente de navegador de OBS.`,
    downloadCta: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondaryCta: {
      label: "Configurar OBS en 5 pasos",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "Interfaz de Inicio de LiveAudio mostrando el selector de audio, idioma hablado, feed de subtítulos en vivo y URL de Fuente de navegador para OBS.",
      caption: "Paquetes Linux x86_64 (.AppImage y .deb) y Windows x64 precompilados",
    },
    proof: {
      eyebrow: "// capacidades en linux",
      heading: "Diseñado para flujos de OBS en Linux x86_64.",
      cards: [
        {
          kicker: "// paquetes precompilados",
          title: ".AppImage y .deb en GitHub Releases",
          body: "Instala el paquete precompilado .AppImage o .deb para Linux x86_64: sin entornos virtuales de Python ni descargas pip/uv; compilar desde el código es opcional solo para desarrolladores.",
          spec: "Linux x86_64 · 100% Rust nativo + Tauri 2",
        },
        {
          kicker: "// loopback en linux",
          title: "Monitor PipeWire / PulseAudio + ALSA",
          body: "Captura micrófonos físicos o canales monitor de audio del sistema mediante PipeWire/PulseAudio con respaldo ALSA, junto con Silero VAD y RNNoise opcional en local.",
          spec: "PipeWire · monitor PulseAudio · respaldo ALSA",
        },
        {
          kicker: "// actualizaciones firmadas",
          title: "Actualizador Minisign Ed25519 en .AppImage",
          body: "La versión .AppImage admite actualizaciones firmadas con Minisign Ed25519 dentro de la app (bloqueadas en directo o con OBS conectado). En .deb se actualiza vía GitHub Releases.",
          spec: "actualizador .AppImage · .deb vía Releases",
        },
        {
          kicker: "// cpu y cuda opcional",
          title: "Parakeet-TDT CPU int8 o CUDA 12.8 opcional",
          body: "Ejecuta NVIDIA Parakeet-TDT 0.6B v3 o Whisper en CPU int8 sobre ONNX Runtime, o activa voluntariamente el worker CTranslate2 CUDA 12.8 en GPUs NVIDIA con respaldo automático a ONNX.",
          spec: "config XDG ~/.config/LiveAudio · MIT",
        },
      ],
    },
    steps: {
      eyebrow: "// cómo funciona en 3 pasos",
      heading: "Pon subtítulos en OBS en Linux en tres pasos.",
      intro:
        "Desde descargar el .AppImage o .deb hasta ver los subtítulos en vivo dentro de tu escena de OBS Studio en Linux.",
      items: [
        {
          title: "Descarga el paquete .AppImage o .deb",
          body: "Obtén el paquete Linux x86_64 desde la página de Descarga o GitHub Releases y verifica el SHA-256 si lo deseas.",
        },
        {
          title: "Elige micrófono o monitor PipeWire/PulseAudio",
          body: "En Inicio, selecciona tu micrófono o canal monitor de escritorio, elige Parakeet-TDT (ES/EN) o Whisper, pulsa Guardar e inicia el sistema.",
        },
        {
          title: "Pega la URL /overlay en OBS Studio",
          body: "Agrega una Fuente de navegador en OBS con Archivo local desmarcado, pega http://127.0.0.1:<puerto>/overlay y guarda sesiones .srt, .vtt y .jsonl.",
        },
      ],
      obsLinkLabel: "Ver la guía completa de 5 pasos para OBS",
    },
    tradeoffs: {
      eyebrow: "// compensaciones reales",
      heading: "Alcance de plataforma y avisos importantes en Linux.",
      intro:
        "Ten en cuenta estas limitaciones documentadas antes de instalar en Linux:",
      items: [
        {
          title: "Solo Linux x86_64 (sin ARM64 ni macOS)",
          body: "Los paquetes precompilados de Linux están dirigidos a arquitectura x86_64 (.AppImage y .deb). No hay compilaciones para ARM64 ni macOS.",
        },
        {
          title: "Los paquetes .deb se actualizan desde GitHub Releases",
          body: "Las actualizaciones firmadas dentro de la app funcionan en Linux .AppImage y Windows NSIS; en .deb debes descargar la nueva versión desde GitHub Releases.",
        },
        {
          title: "DirectML es exclusivo de Windows",
          body: "La aceleración DirectML usa DirectX 12 en Windows. En Linux, LiveAudio utiliza ONNX Runtime en CPU (int8) o el worker voluntario CTranslate2 CUDA 12.8 para GPUs NVIDIA.",
        },
      ],
    },
    related: {
      eyebrow: "// guías relacionadas",
      heading: "Explora guías relacionadas y documentación.",
      links: [
        {
          label: "Descargar paquetes Linux",
          route: "download",
          desc: "Consigue el .AppImage, el .deb, el archivo CLI y los hashes SHA-256.",
        },
        {
          label: "Configurar OBS paso a paso",
          route: "obs-setup",
          desc: "Pega la URL /overlay local en OBS Studio en 5 pasos.",
        },
        {
          label: "Subtítulos OBS sin GPU",
          route: "obs-live-captions-no-gpu",
          desc: "Ajuste en CPU con Parakeet (Recomendado) en portátiles Linux.",
        },
        {
          label: "NVIDIA Parakeet-TDT en OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "Mediciones en CPU int8 y casi cero alucinaciones en silencio.",
        },
        {
          label: "Comparar todas las opciones",
          route: "vs",
          desc: "LiveAudio frente a plugins de OBS, herramientas web y nube.",
        },
        {
          label: "Preguntas frecuentes",
          route: "faq",
          desc: "Respuestas sobre loopback en Linux, actualizaciones y privacidad.",
        },
      ],
    },
  },

  "obs-live-captions-no-gpu": {
    slug: "obs-live-captions-no-gpu",
    breadcrumbLabel: "Subtítulos OBS sin GPU",
    title: "Subtítulos en vivo para OBS sin GPU (CPU) | LiveAudio",
    description:
      "Genera subtítulos en vivo para OBS sin GPU en portátiles de 4 hilos: perfil Parakeet (Recomendado) en CPU, hilos automáticos y Stable Streaming.",
    eyebrow: "// hardware · prioridad cpu",
    h1: "Subtítulos en vivo para OBS sin GPU dedicada (solo CPU).",
    h1Accent: "sin GPU dedicada",
    intro:
      "Genera subtítulos en vivo para OBS sin GPU usando el perfil predeterminado Parakeet (Recomendado) enfocado en CPU. Con NVIDIA Parakeet-TDT 0.6B v3 int8 sobre ONNX Runtime y ajuste automático de hilos de CPU, funciona con fluidez en portátiles de 4 hilos.",
    downloadCta: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondaryCta: {
      label: "Configurar OBS en 5 pasos",
      route: "obs-setup",
    },
    heroMedia: {
      image: "setup",
      alt: "Pestaña Inicio de LiveAudio mostrando el selector de perfil recomendado, fuente de audio y URL de Fuente de navegador para OBS.",
      caption: "Perfil predeterminado Parakeet (Recomendado) en CPU con Guardar y Descartar explícitos",
    },
    proof: {
      eyebrow: "// ajustes enfocados en cpu",
      heading: "Preparado para funcionar con fluidez sin GPU.",
      cards: [
        {
          kicker: "// perfil predeterminado",
          title: "Parakeet (Recomendado) en CPU",
          body: "Las instalaciones nuevas arrancan en el perfil enfocado en CPU Parakeet (Recomendado), combinando NVIDIA Parakeet-TDT 0.6B v3 int8 en ONNX Runtime con ajustes conscientes de FPS.",
          spec: "predeterminado en instalaciones nuevas · sin GPU",
        },
        {
          kicker: "// portátiles de 4 hilos",
          title: "Interruptor automático de hilos CPU",
          body: "Con auto_cpu_threads activado, Parakeet-TDT 0.6B v3 int8 corre con fluidez en portátiles modestos de 4 hilos, medido en 1390 ms en es_media frente a 2877 ms de Whisper small (~2× más rápido).",
          spec: "auto_cpu_threads · ~2× más rápido que Whisper small",
        },
        {
          kicker: "// pc ocupado",
          title: "Stable Streaming y niveles ligeros Whisper",
          body: "Usa el perfil Stable Streaming para reducir la carga mientras juegas o transmites en un equipo ocupado, o elige Whisper tiny (~150 MB) / base (~300 MB) para respaldo multilingüe ligero.",
          spec: "Stable Streaming · Guardar / Descartar explícito",
        },
        {
          kicker: "// respaldo y futuro",
          title: "Respaldo automático y GPU opcional después",
          body: "Funciona hoy en CPU sin controladores extra y es compatible con DirectML (GPU DirectX 12) o NVIDIA CUDA 12.8 opcional con respaldo automático a ONNX Runtime si mejoras tu equipo.",
          spec: "CPU int8 · DirectML · respaldo CUDA 12.8 opc.",
        },
      ],
    },
    steps: {
      eyebrow: "// cómo funciona en 3 pasos",
      heading: "Activa subtítulos en OBS solo con CPU en tres pasos.",
      intro:
        "Sin instalar el toolkit de CUDA, sin entorno de Python y sin calcular hilos manualmente.",
      items: [
        {
          title: "Instala y mantén Parakeet (Recomendado)",
          body: "Instala LiveAudio en Windows x64 o Linux x86_64. Las instalaciones nuevas usan por defecto el perfil Parakeet (Recomendado) con auto_cpu_threads activado.",
        },
        {
          title: "Elige tu fuente de audio e inicia",
          body: "Selecciona tu micrófono o loopback del sistema, pulsa Guardar e inicia el sistema para guardar en caché local el modelo int8 verificado por SHA-256.",
        },
        {
          title: "Agrega la URL /overlay en OBS",
          body: "Pega http://127.0.0.1:<puerto>/overlay en una Fuente de navegador de OBS (Archivo local desmarcado) y comprueba los subtítulos en tu escena.",
        },
      ],
      obsLinkLabel: "Ver la guía completa de 5 pasos para OBS",
    },
    tradeoffs: {
      eyebrow: "// compensaciones reales",
      heading: "Cuándo puede convenir más una GPU o ASR remoto.",
      intro:
        "Transcribir solo en CPU funciona bien en muchos directos, con límites claros de hardware:",
      items: [
        {
          title: "Cargas pesadas multilingües con Whisper turbo",
          body: "Modelos grandes como Whisper turbo (~1.5 GB) están pensados para ejecutarse con DirectML o GPU NVIDIA CUDA opcional, no en portátiles solo con CPU.",
        },
        {
          title: "Juegos exigentes + codificación por software en un solo PC",
          body: "Si tu CPU ya está saturada por un juego y codificación x264 por software, prueba el perfil Stable Streaming o usa codificación por hardware para mantener los FPS estables.",
        },
        {
          title: "La latencia real varía según la CPU y la pausa",
          body: "El tiempo de respuesta depende de la segmentación (silence_timeout / max_chunk_duration), el modelo elegido, el procesador y la carga del sistema.",
        },
      ],
    },
    related: {
      eyebrow: "// guías relacionadas",
      heading: "Explora guías relacionadas y documentación.",
      links: [
        {
          label: "Descargar LiveAudio",
          route: "download",
          desc: "Instalador Windows x64 y paquetes Linux .AppImage / .deb.",
        },
        {
          label: "NVIDIA Parakeet-TDT en OBS",
          route: "nvidia-parakeet-obs-captions",
          desc: "Por qué Parakeet CPU int8 rinde ~2× más rápido que Whisper small.",
        },
        {
          label: "Configurar OBS paso a paso",
          route: "obs-setup",
          desc: "Conecta la fuente /overlay local y elige entre 7 temas en vivo.",
        },
        {
          label: "Preguntas frecuentes",
          route: "faq",
          desc: "Respuestas sobre requisitos de GPU, hilos de CPU y latencia.",
        },
        {
          label: "Comparar todas las opciones",
          route: "vs",
          desc: "LiveAudio frente a plugins de OBS, herramientas web y nube.",
        },
        {
          label: "Subtítulos OBS en Linux",
          route: "linux-obs-live-captions",
          desc: "Subtítulos en CPU sobre Linux con loopback PipeWire/PulseAudio.",
        },
      ],
    },
  },
};

const TABLE: Record<Locale, Record<BofuSlug, BofuPageCopy>> = {
  en: EN,
  es: ES,
};

/** Return localized BoFu page copy for one slug in BOFU_ROUTES. */
export function bofuCopy(lang: Locale, slug: BofuSlug): BofuPageCopy {
  return TABLE[lang][slug];
}
