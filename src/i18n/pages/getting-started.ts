/**
 * Getting-started page copy — bilingual (EN default + ES mirror).
 *
 * The /getting-started/ page is a numbered "signal timeline": the real
 * activation sequence for LiveAudio on Windows x64 and Linux x86_64.
 *
 * Spanish is neutral/professional (no regional slang or Spanglish leaks).
 */

import { LIVEAUDIO_TAG, WINDOWS_INSTALLER_FILENAME } from "../../config/release";

export type Lang = "en" | "es";

/** A line in a code block, tinted in-palette via `kind`. */
export interface CodeLine {
  kind: "comment" | "command" | "value";
  text: string;
}

export interface CodeBlock {
  tab: string;
  lines: CodeLine[];
}

/** One path inside step 01 (installer track vs source/Rust track). */
export interface InstallTrack {
  title: string;
  body: string;
  ctaLabel?: string;
  code?: CodeBlock;
  flag?: string;
}

/** One rung of the compute auto-detect ladder. */
export interface DetectRung {
  label: string;
  detail: string;
  tone: "go" | "warn" | "info";
}

/** One profile chip in step 04. */
export interface ProfileChip {
  name: string;
  note: string;
  recommended?: boolean;
}

/** A numbered step on the signal timeline. */
export interface TimelineStep {
  num: string;
  title: string;
  lede: string;
  tracks?: InstallTrack[];
  code?: CodeBlock;
  rungs?: DetectRung[];
  profiles?: ProfileChip[];
  modelHelp?: { question: string; answer: string };
  flag?: string;
  note?: string;
}

export interface GettingStartedCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  steps: TimelineStep[];
  howToName: string;
  timelineLabel: string;
  detectLabel: string;
  profilesLabel: string;
}

const EN: GettingStartedCopy = {
  title: "Set Up Local OBS Captions (Windows & Linux) — LiveAudio",
  description:
    "Set up local OBS captions on Windows x64 (.exe) or Linux x86_64 (.AppImage/.deb) with NVIDIA Parakeet-TDT or Whisper, zero Python, and zero app data.",
  eyebrow: "// getting-started",
  h1: "Start captioning with LiveAudio",
  intro: "Four steps from your microphone to OBS on Windows and Linux.",
  steps: [
    {
      num: "01",
      title: "Install LiveAudio",
      lede: "Choose the installer for your system. Only developers need the source code.",
      tracks: [
        {
          title: "Windows (.exe) & Linux (.AppImage / .deb)",
          body: `Windows x64: download ${WINDOWS_INSTALLER_FILENAME} (VC++ runtime bundled). Linux x86_64: download the .AppImage or .deb from GitHub Releases.`,
          ctaLabel: `Download LiveAudio ${LIVEAUDIO_TAG}`,
          flag: "Windows: SmartScreen (not code-signed yet)",
        },
        {
          title: "Build from source (Rust + Tauri 2)",
          body: "Follow the repository README to install Rust and the Tauri 2 prerequisites.",
          code: {
            tab: "git · developers",
            lines: [
              {
                kind: "command",
                text: "git clone https://github.com/plynte-labs/LiveAudio.git",
              },
              { kind: "command", text: "cd LiveAudio" },
            ],
          },
        },
      ],
      note: `Using v1.5.1 or earlier? Install ${LIVEAUDIO_TAG} manually once.`,
      flag: "Linux .deb: update via GitHub Releases",
    },
    {
      num: "02",
      title: "Choose a speech model",
      lede: "Use NVIDIA Parakeet-TDT for English or Spanish. Choose Whisper for other languages or translation into English.",
      modelHelp: {
        question: "How does the model download and how much space does it need?",
        answer: "LiveAudio downloads the model on first use and checks it with SHA-256. Parakeet takes about 500 MB to 1.5 GB, and Whisper Small about 480 MB. After that you can transcribe offline.",
      },
    },
    {
      num: "03",
      title: "Check performance",
      lede: "Keep the default CPU profile to start. If captions lag, check the GPU options in Advanced.",
      rungs: [
        {
          label: "CPU (int8)",
          detail: "Automatic CPU threads switch — Parakeet-TDT int8 is ~2× faster on CPU than Whisper small and smooth on 4-thread laptops.",
          tone: "go",
        },
        {
          label: "DirectML",
          detail: "Native DirectX 12 GPU acceleration via ONNX Runtime (NVIDIA, AMD, Intel) with automatic CPU fallback.",
          tone: "go",
        },
        {
          label: "CUDA 12.8 (opt)",
          detail: "Opt-in NVIDIA CUDA acceleration via CTranslate2 (cuBLAS 12.8 / cuDNN 9) with automatic fallback to ONNX Runtime.",
          tone: "warn",
        },
      ],
    },
    {
      num: "04",
      title: "Start transcription",
      lede: "Select your microphone or desktop audio and save. Start the system before copying the overlay URL into OBS.",
      profiles: [
        { name: "Parakeet (Recommended)", note: "default · CPU-first", recommended: true },
        { name: "Fast", note: "low latency" },
        { name: "Balanced", note: "general Whisper preset" },
        { name: "Quality", note: "higher accuracy, more VRAM" },
        { name: "Stable Streaming", note: "reduces GPU load while gaming" },
      ],
    },
  ],
  howToName: `Get started with LiveAudio ${LIVEAUDIO_TAG}`,
  timelineLabel: "Activation steps",
  detectLabel: "Compute acceleration options",
  profilesLabel: "Profiles",
};

const ES: GettingStartedCopy = {
  title: "Configurar subtítulos locales para OBS (Windows y Linux)",
  description:
    "Configura subtítulos locales para OBS en Windows x64 (.exe) o Linux (.AppImage/.deb) con NVIDIA Parakeet-TDT o Whisper, cero Python y sin recolección.",
  eyebrow: "// primeros-pasos",
  h1: "Primeros pasos con LiveAudio",
  intro: "Cuatro pasos para pasar del micrófono a OBS en Windows y Linux.",
  steps: [
    {
      num: "01",
      title: "Instala LiveAudio",
      lede: "Elige el instalador para tu sistema. Solo necesitas el código fuente si vas a compilar la app.",
      tracks: [
        {
          title: "Windows (.exe) y Linux (.AppImage / .deb)",
          body: `Windows x64: descarga ${WINDOWS_INSTALLER_FILENAME} (runtime VC++ incluido). Linux x86_64: descarga el .AppImage o .deb desde GitHub Releases.`,
          ctaLabel: `Descargar LiveAudio ${LIVEAUDIO_TAG}`,
          flag: "Windows: SmartScreen (sin firma comercial)",
        },
        {
          title: "Compilar desde el código (Rust + Tauri 2)",
          body: "Sigue el README del repositorio para instalar Rust y los requisitos de Tauri 2.",
          code: {
            tab: "git · desarrolladores",
            lines: [
              {
                kind: "command",
                text: "git clone https://github.com/plynte-labs/LiveAudio.git",
              },
              { kind: "command", text: "cd LiveAudio" },
            ],
          },
        },
      ],
      note: `¿Usas la v1.5.1 o anterior? Instala ${LIVEAUDIO_TAG} manualmente una vez.`,
      flag: "Linux .deb: actualizar vía GitHub Releases",
    },
    {
      num: "02",
      title: "Elige el modelo de voz",
      lede: "Usa NVIDIA Parakeet-TDT para español o inglés. Elige Whisper para otros idiomas o para traducir al inglés.",
      modelHelp: {
        question: "¿Cómo se descarga el modelo y cuánto espacio ocupa?",
        answer: "LiveAudio descarga el modelo al usarlo por primera vez y verifica el archivo con SHA-256. Parakeet ocupa entre 500 MB y 1,5 GB, y Whisper Small unos 480 MB. Después puedes transcribir sin conexión.",
      },
    },
    {
      num: "03",
      title: "Ajusta el rendimiento",
      lede: "Empieza con el perfil de CPU predeterminado. Si los subtítulos se retrasan, revisa las opciones de GPU en Avanzado.",
      rungs: [
        {
          label: "CPU (int8)",
          detail: "Hilos de CPU automáticos — Parakeet-TDT int8 es ~2× más rápido en CPU que Whisper small y fluido en equipos de 4 hilos.",
          tone: "go",
        },
        {
          label: "DirectML",
          detail: "Aceleración nativa por GPU DirectX 12 mediante ONNX Runtime (NVIDIA, AMD, Intel) con respaldo automático en CPU.",
          tone: "go",
        },
        {
          label: "CUDA 12.8 (opt)",
          detail: "Aceleración voluntaria NVIDIA CUDA con CTranslate2 (cuBLAS 12.8 / cuDNN 9) y respaldo automático a ONNX Runtime.",
          tone: "warn",
        },
      ],
    },
    {
      num: "04",
      title: "Inicia la transcripción",
      lede: "Elige tu micrófono o el audio del sistema y guarda los cambios. Inicia el sistema antes de copiar la URL del overlay en OBS.",
      profiles: [
        { name: "Parakeet (Recomendado)", note: "predeterminado · CPU primero", recommended: true },
        { name: "Fast", note: "baja latencia" },
        { name: "Balanced", note: "preset general de Whisper" },
        { name: "Quality", note: "más precisión, más VRAM" },
        { name: "Stable Streaming", note: "reduce carga de GPU al jugar" },
      ],
    },
  ],
  howToName: `Empieza con LiveAudio ${LIVEAUDIO_TAG}`,
  timelineLabel: "Pasos de activación",
  detectLabel: "Opciones de aceleración de cómputo",
  profilesLabel: "Perfiles",
};

/** Return the page copy bound to a locale (EN default). */
export function gettingStartedCopy(lang: Lang): GettingStartedCopy {
  return lang === "es" ? ES : EN;
}

/**
 * Build the HowTo step list from the timeline (name + plain-text instruction).
 * The JSON-LD steps mirror the on-page numbered timeline 1:1.
 */
export function gettingStartedHowToSteps(
  copy: GettingStartedCopy,
): { name: string; text: string }[] {
  return copy.steps.map((step) => ({
    name: step.title,
    text: step.lede,
  }));
}
