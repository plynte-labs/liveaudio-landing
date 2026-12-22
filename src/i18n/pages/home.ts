/**
 * Home page copy — bilingual marketing content for the conversion funnel.
 *
 * Single source for every Home sub-section (Hero, Trust strip, objection cards,
 * live demo, pipeline, WebSocket panel, feature bento, vs teaser, FAQ teaser,
 * closing Download module). Chrome strings (nav/footer/common CTAs) live in
 * ui.ts; this file holds ONLY page-specific Home copy.
 *
 * Spanish is neutral/professional (no regional slang or Spanglish leaks).
 */

import type { Locale } from "../routes";
import type { FaqItem } from "../jsonld";
import { LIVEAUDIO_TAG } from "../../config/release";

export interface ObjectionCard {
  /** mono `// kicker` */
  kicker: string;
  /** answer-first H3 */
  title: string;
  /** 2-line substantiation */
  body: string;
  /** mono micro-spec line under the body */
  spec: string;
}

export interface PipelineStage {
  /** real two-digit ordinal — order is genuine (capture → broadcast) */
  n: string;
  /** lucide concept name (rendered inline in the sub-section) */
  icon: "mic" | "audio-waveform" | "cpu" | "share-2";
  title: string;
  body: string;
  /** Extra technical context shown on demand. */
  artifact: string;
}

export interface BentoTile {
  id: string;
  title: string;
  headline: string;
  body: string;
  example: string;
}

export interface VsTeaserRow {
  label: string;
  /** glyph state for the LiveAudio column: yes | no | cond */
  self: "yes" | "no" | "cond";
  /** plain comparison cell for the "cloud / plugins" column */
  other: string;
  /** amber conditional note — optional */
  note?: string;
}

export interface HomeCopy {
  /** <head> title + meta description (per-locale) */
  meta: { title: string; description: string };

  hero: {
    title: string;
    accent: string;
    subtitle: string;
    download: string;
    how: string;
    platforms: string;
    proofAlt: string;
  };

  demo: {
    /** mono eyebrow */
    eyebrow: string;
    /** ".pill" "real capture" badge text (sits next to a neon live-dot) */
    badge: string;
    /** answer-first H2 */
    heading: string;
    /** one-line lead caption above the demo figures */
    lead: string;
    /** alt text for the native Rust + Tauri 2 setup home capture */
    setupAlt: string;
    /** honest caption under the setup home capture */
    setupCaption: string;
    /** alt text for the native Rust + Tauri 2 style editor capture */
    styleAlt: string;
    /** honest caption under the style editor capture */
    styleCaption: string;
    /** short localized titles & lightbox labels */
    setupTitle: string;
    styleTitle: string;
    expandLabel: string;
    dialogLabel: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
  };

  objections: {
    eyebrow: string;
    heading: string;
    cards: ObjectionCard[];
    /** amber operator note rendered on the Linux card */
    linuxNoteFlag: string;
  };

  pipeline: {
    eyebrow: string;
    heading: string;
    intro: string;
    stages: PipelineStage[];
    docsLabel: string;
  };

  paths: {
    eyebrow: string;
    heading: string;
    lead: string;
    tour: { title: string; body: string; cta: string };
    start: { title: string; body: string; cta: string };
    obs: { title: string; body: string; cta: string; docs: string };
  };

  ws: {
    eyebrow: string;
    title: string;
    body: string;
    codeTab: string;
    codeLines: string[];
    diagram: { source: string; signal: string; obs: string; anyClient: string };
  };

  bento: {
    heading: string;
    tiles: BentoTile[];
  };

  cost: {
    eyebrow: string;
    heading: string;
    intro: string;
  };

  features: {
    eyebrow: string;
    heading: string;
  };

  vsTeaser: {
    eyebrow: string;
    heading: string;
    columns: [string, string, string];
    rows: VsTeaserRow[];
    srState: Record<VsTeaserRow["self"], string>;
    cta: string;
  };

  faqTeaser: {
    eyebrow: string;
    heading: string;
    items: FaqItem[];
    cta: string;
  };

  closing: {
    eyebrow: string;
    heading: string;
    body: string;
    download: string;
    secondary: string;
  };
}

const en: HomeCopy = {
  meta: {
    title: "Free Local Live Captions for OBS — LiveAudio (Windows & Linux)",
    description:
      "Add free local live captions to OBS on Windows and Linux. Native Rust app with NVIDIA Parakeet-TDT and Whisper, zero Python, no API key, zero app data.",
  },

  hero: {
    title: "Caption your",
    accent: "OBS stream.",
    subtitle: "Transcribe your mic or desktop audio locally. No subscription or API key.",
    download: "Download free",
    how: "How it works",
    platforms: "Windows & Linux · Open source",
    proofAlt: "LiveAudio setup with audio source, live captions and the OBS Browser Source URL.",
  },

  demo: {
    eyebrow: "LIVE INTERFACE",
    badge: "real desktop captures",
    heading: "See the native Rust + Tauri 2 workspace.",
    lead: "Real desktop captures of the native Rust + Tauri 2 app showing local setup with OBS Browser Source wiring and the live 7-theme subtitle style editor.",
    setupAlt:
      "LiveAudio native Rust and Tauri 2 main window showing the Setup tab (audio source, spoken language, Balanced profile), Live Subtitles Feed, OBS Studio Browser Source URL with Copy URL button, and Event Log.",
    setupCaption:
      "Native Rust + Tauri 2 desktop capture (v1.6.0 baseline UI) — Setup tab, live subtitle feed, and one-click Copy URL for OBS Browser Source.",
    styleAlt:
      "LiveAudio native Rust and Tauri 2 Style tab showing the built-in style selector, custom preset controls (Save, Delete, Reset), and live subtitle preview.",
    styleCaption:
      "Live Style Editor capture (v1.6.0 baseline UI) — switch live across 7 built-in OBS themes (default, karaoke, neon, minimal, bold, rgb, typewriter) and custom presets.",
    setupTitle: "Setup Home & Live Subtitles",
    styleTitle: "7-Theme Live Style Editor",
    expandLabel: "Expand",
    dialogLabel: "Expanded LiveAudio desktop capture",
    closeLabel: "Close",
    previousLabel: "Previous",
    nextLabel: "Next",
  },

  objections: {
    eyebrow: "// why LiveAudio",
    heading: "Straight answers to the real objections.",
    cards: [
      {
        kicker: "// zero app data",
        title: "Is it really 100% local?",
        body: "Yes. Running 100% locally is the core benefit: the desktop app collects zero data and retains zero data. Audio and transcripts never leave your machine — outbound requests are limited to on-demand SHA-256 model downloads, an optional 24 h update check (zero telemetry, toggleable), and opt-in CUDA runtime downloads. Only this website uses Microsoft Clarity for web analytics.",
        spec: "zero app data · zero telemetry · 100% native Rust · zero Python",
      },
      {
        kicker: "// windows & linux",
        title: "Does it work on Linux?",
        body: "Yes. LiveAudio ships a Windows 10/11 x64 NSIS installer and prebuilt Linux x86_64 .AppImage and .deb packages. System-audio loopback works on both Windows (WASAPI) and Linux (PipeWire/PulseAudio monitor capture with ALSA fallback). Signed Minisign Ed25519 in-app updates work on Windows and Linux .AppImage.",
        spec: "windows wasapi + linux pipewire/pulseaudio loopback · appimage + deb",
      },
      {
        kicker: "// cpu & gpu",
        title: "Do I need a GPU?",
        body: "No. NVIDIA Parakeet-TDT 0.6B v3 (int8 on CPU) is ~2× faster on CPU than Whisper small, emits blank on silence for near-zero hallucinations, and runs smoothly on 4-thread CPU-only laptops with automatic CPU threads. DirectML (DirectX 12 GPU) and optional CTranslate2 CUDA 12.8 acceleration are also built in.",
        spec: "parakeet-tdt int8 cpu · directml dx12 · optional cuda 12.8 (ct2)",
      },
    ],
    linuxNoteFlag: "Linux .deb updates via GitHub Releases",
  },

  pipeline: {
    eyebrow: "How it works",
    heading: "From voice to captions",
    intro: "Your audio stays on your computer.",
    docsLabel: "Read the docs",
    stages: [
      {
        n: "01",
        icon: "mic",
        title: "Capture",
        body: "Choose your microphone or the sound playing on your computer.",
        artifact: "Windows: WASAPI. Linux: PipeWire or PulseAudio, with ALSA as a fallback.",
      },
      {
        n: "02",
        icon: "audio-waveform",
        title: "Detect speech",
        body: "LiveAudio skips silence and sends only speech to the model.",
        artifact: "Adjust the Silero VAD threshold and pre-roll, or enable RNNoise to reduce background noise.",
      },
      {
        n: "03",
        icon: "cpu",
        title: "Transcribe",
        body: "Parakeet or Whisper turns speech into text on your computer.",
        artifact: "NVIDIA Parakeet-TDT and Whisper run locally with ONNX Runtime. DirectML and optional CUDA acceleration are available on compatible hardware.",
      },
      {
        n: "04",
        icon: "share-2",
        title: "Show in OBS",
        body: "A Browser Source displays your captions over the scene.",
        artifact: "The overlay receives JSON over a local WebSocket. The default address is ws://127.0.0.1:8765.",
      },
    ],
  },

  paths: {
    eyebrow: "// choose a path",
    heading: "See the product, install it, or wire it into OBS.",
    lead: "The home page gives you the decision. These routes carry the details without making you scroll through every possible configuration.",
    tour: {
      title: "Product Tour",
      body: "Walk through real released-app states, from local setup to the style editor and diagnostics.",
      cta: "Open the tour",
    },
    start: {
      title: "Getting Started",
      body: "Install on Windows or Linux, pick Parakeet-TDT or Whisper, and start the local caption engine.",
      cta: "Start setup",
    },
    obs: {
      title: "OBS Setup & Docs",
      body: "Connect the local subtitle output to OBS with 7 live themes, then keep the technical reference nearby.",
      cta: "Set up OBS",
      docs: "Browse docs",
    },
  },

  ws: {
    eyebrow: "// integration",
    title: "Works with OBS — or any WebSocket client.",
    body: "LiveAudio broadcasts clean subtitle JSON over a local WebSocket (ws://127.0.0.1:8765). OBS connects through the built-in /overlay Browser Source with 7 live themes and anti-burst reconnection, protected by a loopback-only listener and configurable Origin allowlist against Cross-Site WebSocket Hijacking (CSWSH).",
    codeTab: "ws://127.0.0.1:8765",
    codeLines: [
      "{",
      '  "id": "utt_42",',
      '  "text": "real-time local captions",',
      '  "style": "karaoke",',
      '  "latency": 0.5,',
      '  "total_delay": 0.7,',
      '  "is_replay": false',
      "}",
    ],
    diagram: {
      source: "LiveAudio",
      signal: "subtitle JSON",
      obs: "OBS Browser Source",
      anyClient: "any localhost client",
    },
  },

  bento: {
    heading: "Make it yours.",
    tiles: [
      {
        id: "styles",
        title: "OBS styles",
        headline: "Style captions live",
        body: "Switch between seven caption styles without leaving OBS.",
        example: "Hello, chat!",
      },
      {
        id: "recordings",
        title: "Recordings",
        headline: "Keep a transcript",
        body: "Save subtitles locally as SRT or VTT for editing, or use JSONL for structured transcripts.",
        example: "session.srt   /   session.vtt   /   session.jsonl",
      },
      {
        id: "filters",
        title: "Word filters",
        headline: "Keep the sentence intact",
        body: "Filter unwanted phrases at the start or end of a caption without losing the rest.",
        example: "[noise] Good morning → Good morning",
      },
      {
        id: "performance",
        title: "Performance",
        headline: "Choose how to run the model",
        body: "Start with NVIDIA Parakeet-TDT on your CPU or enable GPU acceleration on compatible hardware.",
        example: "CPU   /   DirectML   /   CUDA",
      },
      {
        id: "updates",
        title: "Updates",
        headline: "Update after the stream",
        body: "Updates wait until your stream ends and OBS disconnects.",
        example: "Live → Update on hold",
      },
      {
        id: "integrations",
        title: "Integrations",
        headline: "Connect a local assistant",
        body: "Sync your language with OpenCohost or let a local AI assistant adjust caption styles.",
        example: "liveaudio-cli mcp",
      },
    ],
  },

  cost: {
    eyebrow: "// the math",
    heading: "Local beats per-minute pricing.",
    intro:
      "Cloud ASR APIs bill per minute; LiveAudio bills you nothing. Compare what cloud transcription would cost against your own electricity — hardware not included.",
  },

  features: {
    eyebrow: "// capabilities",
    heading: "Built for real streaming sessions.",
  },

  vsTeaser: {
    eyebrow: "// the short version",
    heading: "How LiveAudio compares at a glance.",
    columns: ["", "LiveAudio", "Cloud ASR / plugins"],
    rows: [
      { label: "100% local · zero app data", self: "yes", other: "cloud-dependent" },
      { label: "$0 per-minute cost", self: "yes", other: "billed per minute" },
      { label: "No API key required", self: "yes", other: "usually required" },
      {
        label: "System-audio loopback",
        self: "yes",
        other: "varies",
        note: "Windows WASAPI + Linux PipeWire/PulseAudio",
      },
    ],
    srState: { yes: "Yes", no: "No", cond: "Conditional" },
    cta: "See the full comparison",
  },

  faqTeaser: {
    eyebrow: "// answers",
    heading: "The questions people ask first.",
    items: [
      {
        question: "Is it really 100% local?",
        answer:
          `Yes. LiveAudio ${LIVEAUDIO_TAG} runs NVIDIA Parakeet-TDT and Whisper 100% locally in native Rust + ONNX Runtime with zero Python and zero data collected or retained by the desktop app (only this website uses Microsoft Clarity for web analytics).`,
      },
      {
        question: "Does it work on Linux?",
        answer:
          `Yes. LiveAudio ${LIVEAUDIO_TAG} ships a Windows 10/11 x64 installer and Linux x86_64 .AppImage and .deb packages, with system-audio loopback on both Windows (WASAPI) and Linux (PipeWire/PulseAudio monitor capture + ALSA fallback) and signed Minisign in-app updates on Windows and Linux .AppImage.`,
      },
      {
        question: "Do I need a GPU?",
        answer:
          "No. NVIDIA Parakeet-TDT 0.6B v3 int8 is ~2× faster on CPU than Whisper small and runs smoothly on 4-thread CPU-only laptops, with DirectML (DirectX 12 GPU) and optional CTranslate2 CUDA 12.8 acceleration also built in.",
      },
      {
        question: "Is it free and open-source?",
        answer:
          "Yes. LiveAudio is free and open-source under the MIT license, with no subscription and no API key — audio and transcripts never leave your machine.",
      },
    ],
    cta: "Read the full FAQ",
  },

  closing: {
    eyebrow: "// download",
    heading: "Local captions in your OBS in minutes.",
    body: "Free & open-source (MIT) for Windows x64 & Linux x86_64. NVIDIA Parakeet-TDT + Whisper, zero Python, no API key, and zero data collected or retained by the desktop app.",
    download: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
    secondary: "How it works",
  },
};

const es: HomeCopy = {
  meta: {
    title: "Subtítulos en vivo gratis y locales para OBS — LiveAudio",
    description:
      "Subtítulos en vivo gratis y locales para OBS en Windows y Linux. App nativa en Rust con NVIDIA Parakeet-TDT y Whisper, cero Python y sin clave API.",
  },

  hero: {
    title: "Subtítulos en vivo",
    accent: "para OBS.",
    subtitle: "Transcribe el audio de tu micrófono o de tu PC en tu equipo. Sin suscripción ni clave API.",
    download: "Descargar gratis",
    how: "Cómo funciona",
    platforms: "Windows y Linux · Código abierto",
    proofAlt: "Configuración de LiveAudio con fuente de audio, subtítulos y URL para OBS.",
  },

  demo: {
    eyebrow: "INTERFAZ EN VIVO",
    badge: "capturas reales de escritorio",
    heading: "Conoce el espacio nativo en Rust + Tauri 2.",
    lead: "Capturas reales de la aplicación nativa en Rust + Tauri 2 mostrando la configuración local con integración de OBS Studio y el editor en vivo de 7 temas.",
    setupAlt:
      "Ventana principal de LiveAudio en Rust nativo y Tauri 2 mostrando la pestaña Setup (fuente de audio, idioma hablado, perfil Balanced), feed de subtítulos en vivo, URL de fuente de navegador de OBS Studio con botón Copiar URL y registro de eventos.",
    setupCaption:
      "Captura de escritorio Rust + Tauri 2 (interfaz base v1.6.0) — pestaña de configuración, feed de subtítulos en vivo y botón Copiar URL para OBS Studio.",
    styleAlt:
      "Pestaña Style de LiveAudio en Rust nativo y Tauri 2 mostrando el selector de estilos integrados, gestión de presets (Guardar, Eliminar, Restablecer) y vista previa en vivo.",
    styleCaption:
      "Captura del editor de estilos en vivo (interfaz base v1.6.0) — cambia al instante entre 7 temas integrados para OBS (default, karaoke, neon, minimal, bold, rgb, typewriter) y presets propios.",
    setupTitle: "Inicio de configuración y subtítulos en vivo",
    styleTitle: "Editor de estilos en vivo (7 temas)",
    expandLabel: "Ampliar",
    dialogLabel: "Captura ampliada de escritorio de LiveAudio",
    closeLabel: "Cerrar",
    previousLabel: "Anterior",
    nextLabel: "Siguiente",
  },

  objections: {
    eyebrow: "// por qué LiveAudio",
    heading: "Respuestas directas a las objeciones reales.",
    cards: [
      {
        kicker: "// cero datos en la app",
        title: "¿De verdad es 100% local?",
        body: "Sí. Ejecutarse 100% en tu equipo es el beneficio principal: la app de escritorio no recopila ni retiene ningún dato. El audio y las transcripciones nunca salen de tu equipo; la red saliente se limita a descargas de modelos verificadas por SHA-256 bajo demanda, comprobación opcional de actualizaciones cada 24 h (cero telemetría, desactivable) y descarga voluntaria de CUDA. Solo este sitio web usa Microsoft Clarity para analítica web.",
        spec: "cero datos en la app · cero telemetría · 100% Rust nativo · cero Python",
      },
      {
        kicker: "// windows y linux",
        title: "¿Funciona en Linux?",
        body: "Sí. LiveAudio incluye un instalador NSIS para Windows 10/11 x64 y paquetes precompilados .AppImage y .deb para Linux x86_64. El loopback de audio del sistema funciona tanto en Windows (WASAPI) como en Linux (captura de monitor PipeWire/PulseAudio con respaldo ALSA). Las actualizaciones firmadas con Minisign Ed25519 dentro de la app funcionan en Windows y en Linux .AppImage.",
        spec: "loopback windows wasapi + linux pipewire/pulseaudio · appimage + deb",
      },
      {
        kicker: "// cpu y gpu",
        title: "¿Necesito una GPU?",
        body: "No. NVIDIA Parakeet-TDT 0.6B v3 (int8 en CPU) es ~2× más rápido en CPU que Whisper small, emite blanco en silencio para eliminar casi por completo las alucinaciones y corre con fluidez en portátiles solo con CPU de 4 hilos gracias al selector automático de hilos. También incluye DirectML (GPU DirectX 12) y soporte opcional CTranslate2 CUDA 12.8.",
        spec: "parakeet-tdt int8 cpu · directml dx12 · cuda 12.8 opcional (ct2)",
      },
    ],
    linuxNoteFlag: "Linux .deb se actualiza vía GitHub Releases",
  },

  pipeline: {
    eyebrow: "Cómo funciona",
    heading: "De la voz a los subtítulos",
    intro: "El audio se queda en tu equipo.",
    docsLabel: "Ver documentación",
    stages: [
      {
        n: "01",
        icon: "mic",
        title: "Captura",
        body: "Elige el micrófono o el sonido que reproduce tu equipo.",
        artifact: "Windows: WASAPI. Linux: PipeWire o PulseAudio, con ALSA como alternativa.",
      },
      {
        n: "02",
        icon: "audio-waveform",
        title: "Detección de voz",
        body: "LiveAudio omite los silencios y envía solo la voz al modelo.",
        artifact: "Ajusta el umbral y el tiempo de captura previa de Silero VAD o activa RNNoise para reducir el ruido de fondo.",
      },
      {
        n: "03",
        icon: "cpu",
        title: "Transcripción",
        body: "Parakeet o Whisper convierte la voz en texto en tu equipo.",
        artifact: "NVIDIA Parakeet-TDT y Whisper se ejecutan en local con ONNX Runtime. Puedes usar DirectML o CUDA en equipos compatibles.",
      },
      {
        n: "04",
        icon: "share-2",
        title: "Subtítulos en OBS",
        body: "Una fuente de navegador muestra los subtítulos sobre tu escena.",
        artifact: "El overlay recibe JSON por un WebSocket local. La dirección predeterminada es ws://127.0.0.1:8765.",
      },
    ],
  },

  paths: {
    eyebrow: "// elige un camino",
    heading: "Conoce el producto, instálalo o conéctalo a OBS.",
    lead: "La página de inicio te ayuda a decidir. Estas rutas llevan los detalles sin obligarte a recorrer cada configuración posible.",
    tour: {
      title: "Tour del producto",
      body: "Recorre estados reales de la app publicada, desde la configuración local hasta el editor de estilos y diagnóstico.",
      cta: "Abrir el tour",
    },
    start: {
      title: "Primeros pasos",
      body: "Instala en Windows o Linux, elige Parakeet-TDT o Whisper e inicia el motor local de subtítulos.",
      cta: "Empezar la configuración",
    },
    obs: {
      title: "Configuración de OBS y documentación",
      body: "Conecta la salida local de subtítulos a OBS con 7 temas en vivo y conserva la referencia técnica cerca.",
      cta: "Configurar OBS",
      docs: "Ver documentación",
    },
  },

  ws: {
    eyebrow: "// integración",
    title: "Funciona con OBS — o cualquier cliente WebSocket.",
    body: "LiveAudio emite subtítulos en JSON limpio por un WebSocket local (ws://127.0.0.1:8765). OBS se conecta mediante el overlay integrado /overlay con 7 temas en vivo y reconexión anti-ráfagas, protegido por un listener solo loopback y lista blanca de orígenes contra secuestro de WebSocket (CSWSH).",
    codeTab: "ws://127.0.0.1:8765",
    codeLines: [
      "{",
      '  "id": "utt_42",',
      '  "text": "subtítulos locales en tiempo real",',
      '  "style": "karaoke",',
      '  "latency": 0.5,',
      '  "total_delay": 0.7,',
      '  "is_replay": false',
      "}",
    ],
    diagram: {
      source: "LiveAudio",
      signal: "subtítulos JSON",
      obs: "Fuente de navegador OBS",
      anyClient: "cualquier cliente en localhost",
    },
  },

  bento: {
    heading: "A tu manera.",
    tiles: [
      {
        id: "styles",
        title: "Estilos de OBS",
        headline: "Cambia el estilo en directo",
        body: "Cambia entre siete estilos de subtítulos sin salir de OBS.",
        example: "¡Hola, chat!",
      },
      {
        id: "recordings",
        title: "Grabaciones",
        headline: "Conserva la transcripción",
        body: "Guarda los subtítulos en SRT o VTT para editarlos, o en JSONL para procesar la transcripción.",
        example: "sesión.srt   /   sesión.vtt   /   sesión.jsonl",
      },
      {
        id: "filters",
        title: "Filtros de palabras",
        headline: "Conserva el resto de la frase",
        body: "Filtra frases al inicio o al final de un subtítulo sin perder el resto.",
        example: "[ruido] Buenos días → Buenos días",
      },
      {
        id: "performance",
        title: "Rendimiento",
        headline: "Elige cómo ejecutar el modelo",
        body: "Usa NVIDIA Parakeet-TDT con tu CPU o activa la aceleración por GPU en equipos compatibles.",
        example: "CPU   /   DirectML   /   CUDA",
      },
      {
        id: "updates",
        title: "Actualizaciones",
        headline: "Actualiza después del directo",
        body: "Las actualizaciones esperan a que termine el directo y se desconecte OBS.",
        example: "En directo → Actualización en espera",
      },
      {
        id: "integrations",
        title: "Integraciones",
        headline: "Conecta un asistente local",
        body: "Sincroniza el idioma con OpenCohost o permite que un asistente local ajuste el estilo de los subtítulos.",
        example: "liveaudio-cli mcp",
      },
    ],
  },

  cost: {
    eyebrow: "// las cuentas",
    heading: "Lo local le gana al pago por minuto.",
    intro:
      "Las APIs de ASR en la nube cobran por minuto; LiveAudio no te cobra nada. Compara lo que costaría la transcripción en la nube frente a tu propia electricidad — el hardware no está incluido.",
  },

  features: {
    eyebrow: "// capacidades",
    heading: "Pensado para sesiones de streaming reales.",
  },

  vsTeaser: {
    eyebrow: "// la versión corta",
    heading: "Cómo se compara LiveAudio de un vistazo.",
    columns: ["", "LiveAudio", "ASR en la nube / plugins"],
    rows: [
      { label: "100% local · cero datos en la app", self: "yes", other: "depende de la nube" },
      { label: "$0 de costo por minuto", self: "yes", other: "se cobra por minuto" },
      { label: "Sin clave API", self: "yes", other: "normalmente sí" },
      {
        label: "Loopback de audio del sistema",
        self: "yes",
        other: "varía",
        note: "Windows WASAPI + Linux PipeWire/PulseAudio",
      },
    ],
    srState: { yes: "Sí", no: "No", cond: "Condicional" },
    cta: "Ver la comparativa completa",
  },

  faqTeaser: {
    eyebrow: "// respuestas",
    heading: "Las preguntas que aparecen primero.",
    items: [
      {
        question: "¿De verdad es 100% local?",
        answer:
          `Sí. LiveAudio ${LIVEAUDIO_TAG} ejecuta NVIDIA Parakeet-TDT y Whisper 100% en tu equipo en Rust nativo + ONNX Runtime con cero Python y sin recopilar ni retener ningún dato en la app de escritorio (solo este sitio web usa Microsoft Clarity para analítica web).`,
      },
      {
        question: "¿Funciona en Linux?",
        answer:
          `Sí. LiveAudio ${LIVEAUDIO_TAG} ofrece instalador para Windows 10/11 x64 y paquetes .AppImage y .deb para Linux x86_64, con loopback de audio del sistema en Windows (WASAPI) y Linux (monitor PipeWire/PulseAudio + respaldo ALSA) y actualizaciones firmadas con Minisign en Windows y Linux .AppImage.`,
      },
      {
        question: "¿Necesito una GPU?",
        answer:
          "No. NVIDIA Parakeet-TDT 0.6B v3 int8 es ~2× más rápido en CPU que Whisper small y corre con fluidez en portátiles solo con CPU de 4 hilos, además de incluir aceleración DirectML (GPU DirectX 12) y CTranslate2 CUDA 12.8 opcional.",
      },
      {
        question: "¿Es gratis y de código abierto?",
        answer:
          "Sí. LiveAudio es gratuito y de código abierto bajo licencia MIT, sin suscripción y sin clave API: el audio y las transcripciones nunca salen de tu equipo.",
      },
    ],
    cta: "Leer las preguntas frecuentes",
  },

  closing: {
    eyebrow: "// descargar",
    heading: "Subtítulos locales en tu OBS en minutos.",
    body: "Gratis y de código abierto (MIT) para Windows x64 y Linux x86_64. NVIDIA Parakeet-TDT + Whisper, cero Python, sin clave API y sin recolección ni retención de datos en la aplicación de escritorio.",
    download: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
    secondary: "Cómo funciona",
  },
};

const HOME_COPY: Record<Locale, HomeCopy> = { en, es };

/** Returns the Home copy table for the given locale. */
export function homeCopy(lang: Locale): HomeCopy {
  return HOME_COPY[lang];
}
