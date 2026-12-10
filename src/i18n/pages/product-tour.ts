import type { Locale } from "../routes";
import { LIVEAUDIO_TAG } from "../../config/release";

export interface ProductTourChapter {
  id: "setup" | "style" | "rust";
  eyebrow: string;
  title: string;
  body: string;
  alt: string;
  layout: "wide" | "split";
}

export interface ProductTourCopy {
  meta: { title: string; description: string };
  eyebrow: string;
  heading: string;
  lead: string;
  authenticity: string;
  setupNote: string;
  open: string;
  close: string;
  previous: string;
  next: string;
  dialogLabel: string;
  chapters: ProductTourChapter[];
  closingEyebrow: string;
  closingHeading: string;
  closingBody: string;
  download: string;
}

const en: ProductTourCopy = {
  meta: {
    title: "OBS Live Caption Workspace & 7-Theme Style Editor — LiveAudio",
    description:
      "Explore the LiveAudio desktop workspace for OBS live captions: local setup, Browser Source URL copy, 7 live subtitle themes, and native Rust controls.",
  },
  eyebrow: "// product tour",
  heading: "Local OBS live captions workspace and 7-theme style editor.",
  lead: "Preview the local OBS live captions workspace state by state, from audio source setup and Browser Source URL copy to the 7-theme subtitle style editor.",
  authenticity: "Authentic product captures",
  setupNote: `The first two captures show the native Rust + Tauri 2 interface (v1.6.0 baseline; ${LIVEAUDIO_TAG} adds NVIDIA Parakeet-TDT 0.6B v3, Linux PipeWire/PulseAudio loopback, and the redesigned Advanced tab). The last chapter keeps a historical v1.5.0 (Tauri 2) capture.`,
  open: "Open full-resolution image",
  close: "Close image",
  previous: "Previous image",
  next: "Next image",
  dialogLabel: "Product capture viewer",
  chapters: [
    {
      id: "setup",
      eyebrow: "// rust + tauri 2 · setup",
      title: "Start from a local setup, not an account.",
      body: "The main window keeps the Start Transcription button, the Setup, Subtitles, Style, Advanced and Files tabs, and the audio source, spoken language and recommended profile in one place. On the right, the live subtitles feed, the OBS Studio Browser Source URL with a Copy URL button, and the event log sit beside the controls.",
      alt: "LiveAudio native Rust and Tauri 2 main window in English. On the left, the Start Transcription button, the Setup, Subtitles, Style, Advanced and Files tabs, and the Setup tab with audio source, spoken language English (en), recommended profile Balanced and a Save button. On the right, the Live Subtitles Feed marked Idle with Test and Clear buttons, an OBS Studio Integration card with the Browser Source URL http://127.0.0.1:8765/overlay?port=8765 and a Copy URL button, and the Event Log.",
      layout: "wide",
    },
    {
      id: "style",
      eyebrow: "// rust + tauri 2 · style",
      title: "Shape the subtitle style and see it live.",
      body: "The Style tab offers 7 built-in OBS themes (default, karaoke, neon, minimal, bold, rgb, typewriter), a preset name field with Save, Delete and Reset style actions, and a live preview of how your subtitles will look. Here a saved preset named Plynte is selected.",
      alt: "LiveAudio Style tab with the built-in style selector showing a saved preset named Plynte, a preset name field, Save, Delete and Reset style buttons, and a Preview with pixel-font green subtitles reading This is how your subtitles will.",
      layout: "split",
    },
    {
      id: "rust",
      eyebrow: "// v1.5.0 · rust + tauri 2",
      title: "A local transcription workspace.",
      body: `LiveAudio ${LIVEAUDIO_TAG} runs 100% native Rust with a Tauri 2 desktop and ONNX Runtime worker for NVIDIA Parakeet-TDT 0.6B v3 and Whisper (zero Python, zero app data collected). This v1.5.0 capture shows the historical interface foundation.`,
      alt: "LiveAudio v1.5.0 Advanced tab with Whisper model, compute device selector, voice-activity sliders, RNNoise suppression, live subtitle feed, OBS Studio integration and event log.",
      layout: "wide",
    },
  ],
  closingEyebrow: "// download",
  closingHeading: "Try the local OBS caption workspace yourself.",
  closingBody:
    "Free & open-source (MIT) for Windows x64 & Linux x86_64. NVIDIA Parakeet-TDT + Whisper, zero Python, no API key, and zero data collected or retained by the desktop app.",
  download: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
};

const es: ProductTourCopy = {
  meta: {
    title: "Interfaz de subtítulos para OBS y editor de temas — LiveAudio",
    description:
      "Recorre la interfaz local de LiveAudio para subtítulos en OBS: configuración de audio, URL de Fuente de navegador y editor en vivo de 7 temas.",
  },
  eyebrow: "// tour del producto",
  heading: "Interfaz local de subtítulos para OBS y editor de 7 temas.",
  lead: "Explora la interfaz local de subtítulos para OBS paso a paso, desde la fuente de audio y la URL de Fuente de navegador hasta el editor de 7 temas.",
  authenticity: "Capturas reales del producto",
  setupNote: `Las dos primeras capturas muestran la interfaz nativa Rust + Tauri 2 (base v1.6.0; ${LIVEAUDIO_TAG} suma NVIDIA Parakeet-TDT 0.6B v3, loopback PipeWire/PulseAudio en Linux y la pestaña Avanzado rediseñada). El último capítulo conserva una captura histórica de la v1.5.0 (Tauri 2).`,
  open: "Abrir imagen en resolución completa",
  close: "Cerrar imagen",
  previous: "Imagen anterior",
  next: "Imagen siguiente",
  dialogLabel: "Visor de capturas del producto",
  chapters: [
    {
      id: "setup",
      eyebrow: "// rust + tauri 2 · configuración",
      title: "Empieza con una configuración local, no con una cuenta.",
      body: "La ventana principal reúne el botón Start Transcription, las pestañas Setup, Subtitles, Style, Advanced y Files, y la fuente de audio, el idioma hablado y el perfil recomendado en un solo lugar. A la derecha, el feed de subtítulos en vivo, la URL de Browser Source para OBS Studio con botón Copy URL y el registro de eventos acompañan a los controles.",
      alt: "Ventana principal de LiveAudio en Rust nativo y Tauri 2 con interfaz en inglés. A la izquierda, el botón Start Transcription, las pestañas Setup, Subtitles, Style, Advanced y Files, y la pestaña Setup con fuente de audio, idioma hablado English (en), perfil recomendado Balanced y botón Save. A la derecha, el Live Subtitles Feed en estado Idle con botones Test y Clear, una tarjeta OBS Studio Integration con la URL de Browser Source http://127.0.0.1:8765/overlay?port=8765 y botón Copy URL, y el Event Log.",
      layout: "wide",
    },
    {
      id: "style",
      eyebrow: "// rust + tauri 2 · estilo",
      title: "Da forma al estilo de los subtítulos y míralo al instante.",
      body: "La pestaña Style ofrece 7 temas integrados para OBS (default, karaoke, neon, minimal, bold, rgb, typewriter), un campo de nombre de preset con las acciones Save, Delete y Reset style, y una vista previa en vivo de cómo se verán tus subtítulos. Aquí está seleccionado un preset guardado llamado Plynte.",
      alt: "Pestaña Style de LiveAudio con el selector de estilos integrados mostrando un preset guardado llamado Plynte, un campo de nombre de preset, los botones Save, Delete y Reset style, y una vista previa con subtítulos verdes en fuente pixelada que dicen This is how your subtitles will.",
      layout: "split",
    },
    {
      id: "rust",
      eyebrow: "// v1.5.0 · rust + tauri 2",
      title: "Un espacio de transcripción local.",
      body: `LiveAudio ${LIVEAUDIO_TAG} corre 100% en Rust nativo con escritorio Tauri 2 y worker ONNX Runtime para NVIDIA Parakeet-TDT 0.6B v3 y Whisper (cero Python y cero datos recopilados en la app). Esta captura de la v1.5.0 muestra la base histórica de la interfaz.`,
      alt: "Pestaña Avanzado de LiveAudio v1.5.0 con modelo Whisper, selector de dispositivo de cómputo, actividad de voz, supresión RNNoise, feed de subtítulos en vivo, integración con OBS Studio y registro.",
      layout: "wide",
    },
  ],
  closingEyebrow: "// descargar",
  closingHeading: "Prueba el espacio local de subtítulos para OBS.",
  closingBody:
    "Gratis y de código abierto (MIT) para Windows x64 y Linux x86_64. NVIDIA Parakeet-TDT + Whisper, cero Python, sin clave API y sin recolección ni retención de datos en la app.",
  download: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
};

const PRODUCT_TOUR_COPY: Record<Locale, ProductTourCopy> = { en, es };

export function productTourCopy(lang: Locale): ProductTourCopy {
  return PRODUCT_TOUR_COPY[lang];
}
