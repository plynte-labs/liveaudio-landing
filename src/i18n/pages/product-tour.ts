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
    title: "OBS Live Caption Workspace & 7-Theme Style Editor | LiveAudio",
    description:
      "Explore the LiveAudio desktop workspace for OBS live captions: local setup, Browser Source URL copy, 7 live subtitle themes, and native Rust controls.",
  },
  eyebrow: "// product tour",
  heading: "Inside LiveAudio",
  lead: "See how to set up audio, customize captions and connect to OBS.",
  open: "Open full-resolution image",
  close: "Close image",
  previous: "Previous image",
  next: "Next image",
  dialogLabel: "Product capture viewer",
  chapters: [
    {
      id: "setup",
      eyebrow: "// v1.6.0 · setup",
      title: "Choose your audio source",
      body: "Select your microphone or desktop audio and set the spoken language. Start transcription, then copy the URL into an OBS Browser Source.",
      alt: "LiveAudio native Rust and Tauri 2 main window in English. On the left, the Start Transcription button, the Setup, Subtitles, Style, Advanced and Files tabs, and the Setup tab with audio source, spoken language English (en), recommended profile Balanced and a Save button. On the right, the Live Subtitles Feed marked Idle with Test and Clear buttons, an OBS Studio Integration card with the Browser Source URL http://127.0.0.1:8765/overlay?port=8765 and a Copy URL button, and the Event Log.",
      layout: "wide",
    },
    {
      id: "style",
      eyebrow: "// v1.6.0 · style",
      title: "Preview your captions",
      body: "Try seven themes in the live preview and save your favorite as a preset.",
      alt: "LiveAudio Style tab with the built-in style selector showing a saved preset named Plynte, a preset name field, Save, Delete and Reset style buttons, and a Preview with pixel-font green subtitles reading This is how your subtitles will.",
      layout: "split",
    },
    {
      id: "rust",
      eyebrow: "// v1.5.0 · rust + tauri 2",
      title: "The original workspace",
      body: "This earlier version shows the transcription controls and live captions side by side.",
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
    title: "Interfaz de subtítulos para OBS y editor de temas | LiveAudio",
    description:
      "Recorre la interfaz local de LiveAudio para subtítulos en OBS: configuración de audio, URL de Fuente de navegador y editor en vivo de 7 temas.",
  },
  eyebrow: "// tour del producto",
  heading: "LiveAudio por dentro",
  lead: "Descubre cómo configurar el audio, personalizar los subtítulos y conectar LiveAudio con OBS.",
  open: "Abrir imagen en resolución completa",
  close: "Cerrar imagen",
  previous: "Imagen anterior",
  next: "Imagen siguiente",
  dialogLabel: "Visor de capturas del producto",
  chapters: [
    {
      id: "setup",
      eyebrow: "// v1.6.0 · configuración",
      title: "Elige la fuente de audio",
      body: "Selecciona el micrófono o el audio del sistema y elige el idioma. Inicia la transcripción y copia la URL en una fuente de navegador de OBS.",
      alt: "Ventana principal de LiveAudio en Rust nativo y Tauri 2 con interfaz en inglés. A la izquierda, el botón Start Transcription, las pestañas Setup, Subtitles, Style, Advanced y Files, y la pestaña Setup con fuente de audio, idioma hablado English (en), perfil recomendado Balanced y botón Save. A la derecha, el Live Subtitles Feed en estado Idle con botones Test y Clear, una tarjeta OBS Studio Integration con la URL de Browser Source http://127.0.0.1:8765/overlay?port=8765 y botón Copy URL, y el Event Log.",
      layout: "wide",
    },
    {
      id: "style",
      eyebrow: "// v1.6.0 · estilo",
      title: "Prueba el estilo de tus subtítulos",
      body: "Compara los siete temas en la vista previa y guarda tu favorito como preajuste.",
      alt: "Pestaña Style de LiveAudio con el selector de estilos integrados mostrando un preset guardado llamado Plynte, un campo de nombre de preset, los botones Save, Delete y Reset style, y una vista previa con subtítulos verdes en fuente pixelada que dicen This is how your subtitles will.",
      layout: "split",
    },
    {
      id: "rust",
      eyebrow: "// v1.5.0 · rust + tauri 2",
      title: "La interfaz original",
      body: "Esta versión anterior muestra los controles de transcripción junto a los subtítulos en vivo.",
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
