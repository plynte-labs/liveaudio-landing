/**
 * /obs-setup/ page copy — bilingual, fact-checked.
 *
 * Every step mirrors the real OBS Browser Source flow:
 *   1. OBS → Sources → + → Browser
 *   2. Start the system, copy the overlay URL (http://127.0.0.1:<port>/overlay),
 *      leave Local File unchecked, size 1920×1080
 *   3. Disable "Shut down source when not visible"
 *   4. Match active port (default 8765; fallback up to ws_port + 9)
 *   5. Check captions, pick from 7 live themes, record .srt/.vtt/.jsonl locally
 *
 * Spanish is neutral/professional (no regional slang or Spanglish leaks).
 */

import type { Locale } from "../routes";
import { localizedPath } from "../routes";
import { LIVEAUDIO_TAG } from "../../config/release";

/** One numbered step in the OBS setup HowTo. */
export interface ObsStep {
  name: string;
  text: string;
  see: string;
}

/** One row of the WebSocket payload field reference table. */
export interface PayloadField {
  field: string;
  desc: string;
  timing?: boolean;
}

export interface ObsSetupCopy {
  title: string;
  description: string;

  eyebrow: string;
  h1: string;
  intro: string;
  introPlain: string;
  url: { label: string; value: string; hint: string; copy: string; copied: string };
  seeLabel: string;
  techEyebrow: string;
  techHeading: string;

  stepsHeading: string;
  steps: ObsStep[];

  diagramEyebrow: string;
  diagramHeading: string;
  diagramBody: string;

  payloadEyebrow: string;
  payloadHeading: string;
  payloadIntro: string;
  payloadColField: string;
  payloadColDesc: string;
  payloadFields: PayloadField[];
  payloadNote: string;

  closingEyebrow: string;
  closingHeading: string;
  closingBody: string;
  download: string;
  downloadHref: string;

  howToName: string;

  diagram: {
    liveaudio: string;
    obs: string;
    client: string;
    signal: string;
    caption: string;
  };
}

const en: ObsSetupCopy = {
  title: "How to Add Live Captions to OBS (Free, Local) — LiveAudio",
  description:
    "Learn how to add free local live captions to OBS Studio in 5 steps using a Browser Source (Local File unchecked), 7 live themes, and local .srt export.",

  eyebrow: "// obs setup",
  h1: "Live captions in OBS",
  intro:
    `Start the system in LiveAudio, then copy its overlay URL into an OBS Browser Source. The /overlay page connects over a local WebSocket with anti-burst reconnection, 7 live themes (default, karaoke, neon, minimal, bold, rgb, typewriter), a loopback-only listener, and an Origin allowlist — while every session records .srt (DaVinci Resolve-ready), .vtt, and .jsonl locally and the stream-safe updater blocks updates while OBS is connected. Windows x64 & Linux x86_64 (${LIVEAUDIO_TAG}).`,

  introPlain: "Start the system in LiveAudio, then copy the overlay URL into a Browser Source in OBS.",
  url: {
    label: "Default overlay URL",
    value: "http://127.0.0.1:8765/overlay",
    hint: "Using a different port? Copy the URL shown in LiveAudio instead.",
    copy: "Copy link",
    copied: "Copied",
  },
  seeLabel: "You should see",
  techEyebrow: "// for the curious",
  techHeading: "How the captions reach OBS.",

  stepsHeading: "Connect your scene in five steps",
  steps: [
    {
      name: "Add a Browser source",
      text: "In OBS, select your scene. Under Sources, click + → Browser, give the source a name and confirm.",
      see: "A new Browser source in your Sources list.",
    },
    {
      name: "Connect LiveAudio to OBS",
      text: "In LiveAudio, choose your audio source, profile and engine, then save. Start the system before copying the overlay URL with Copy URL. In OBS, leave Local File unchecked, paste the URL and set the width to 1920 and height to 1080.",
      see: "A 1920 × 1080 source covering the canvas.",
    },
    {
      name: "Keep captions connected across scenes",
      text: "In the Browser source properties, turn off “Shut down source when not visible” and “Refresh browser when scene becomes active”.",
      see: "Both options unchecked.",
    },
    {
      name: "Verify the port",
      text: "Use the full http:// address from LiveAudio, not the ws:// address. If port 8765 is busy, LiveAudio tries ports up to 8774. Copy and paste the URL again if the port changes.",
      see: "The same port in OBS and LiveAudio, with /overlay in the URL.",
    },
    {
      name: "Test your captions",
      text: "Speak into your microphone or play audio from the selected source. Pick one of seven themes in Style. If captions appear in a browser but not in OBS, open the source properties and click “Refresh cache of current page”.",
      see: "Captions in your chosen style in the OBS preview.",
    },
  ],

  diagramEyebrow: "// the signal path",
  diagramHeading: "How the caption signal reaches OBS.",
  diagramBody:
    "LiveAudio transcribes locally and broadcasts subtitle JSON over a local WebSocket. OBS connects through the built-in /overlay page with anti-burst reconnection and 7 live themes, and any HTML or WebSocket client on localhost can receive the same broadcast. The server listens on 127.0.0.1 only, drops non-loopback peers, and filters browser pages by Origin (HTTP 403 otherwise): OBS Browser Source and /overlay are already allowed. Other local browser tools on a different port can be authorized in Advanced > Allowed local connections.",

  payloadEyebrow: "// websocket payload",
  payloadHeading: "What each caption frame contains.",
  payloadIntro:
    "Every caption is a small JSON frame broadcast on the local WebSocket. Besides caption frames, the server sends a hello frame first on each connection, theme frames, and optional subtitle_partial frames; these carry a type field and no caption text, so skip them when you only want final captions.",
  payloadColField: "field",
  payloadColDesc: "description",
  payloadFields: [
    { field: "id", desc: "Opaque per-session caption id, such as utt_42. Not monotonic; do not use it for ordering." },
    { field: "text", desc: "The transcribed caption text." },
    { field: "style", desc: "Active live theme: default, karaoke, neon, minimal, bold, rgb, or typewriter." },
    { field: "created_at", desc: "When the audio segment was captured." },
    { field: "processed_at", desc: "When transcription finished." },
    { field: "queue_delay", desc: "Seconds spent waiting in the queue.", timing: true },
    { field: "total_delay", desc: "End-to-end delay, capture to broadcast.", timing: true },
    { field: "latency", desc: "Transcription latency in seconds.", timing: true },
    { field: "is_replay", desc: "True when the frame is a backlog replay." },
    { field: "catchup_interval_sec", desc: "Spacing used when replaying backlog.", timing: true },
  ],
  payloadNote:
    "Latency depends on speech segmentation, model, hardware, and system load. Timing fields are measured in seconds. Every session also saves .srt, .vtt, and .jsonl locally.",

  closingEyebrow: "// download",
  closingHeading: "Get LiveAudio and wire up OBS today.",
  closingBody:
    `Free & open-source (MIT) for Windows x64 & Linux x86_64 (${LIVEAUDIO_TAG}). No subscription, no API key, and zero data collected or retained by the desktop app.`,
  download: `Download LiveAudio ${LIVEAUDIO_TAG} (free)`,
  downloadHref: localizedPath("en", "download"),

  howToName: "Add LiveAudio captions to OBS",

  diagram: {
    liveaudio: "LiveAudio",
    obs: "OBS Browser source",
    client: "Any localhost client",
    signal: "ws://127.0.0.1:8765",
    caption: "subtitle JSON",
  },
};

const es: ObsSetupCopy = {
  title: "Cómo poner subtítulos en vivo en OBS (gratis) — LiveAudio",
  description:
    "Aprende cómo poner subtítulos en vivo en OBS Studio en 5 pasos con Fuente de navegador (Archivo local desmarcado), 7 temas en vivo y exportación .srt.",

  eyebrow: "// configurar obs",
  h1: "Subtítulos en vivo en OBS",
  intro:
    `Inicia el sistema en LiveAudio y después copia la URL del overlay en una fuente de navegador de OBS. La página /overlay se conecta por un WebSocket local con reconexión anti-ráfagas, 7 temas en vivo (default, karaoke, neon, minimal, bold, rgb, typewriter), listener solo loopback y lista de orígenes permitidos, mientras cada sesión guarda .srt (listo para DaVinci Resolve), .vtt y .jsonl en local y el actualizador seguro bloquea actualizaciones mientras OBS está conectado. Windows x64 y Linux x86_64 (${LIVEAUDIO_TAG}).`,

  introPlain: "Inicia el sistema en LiveAudio y copia la URL del overlay en una fuente de navegador de OBS.",
  url: {
    label: "URL predeterminada del overlay",
    value: "http://127.0.0.1:8765/overlay",
    hint: "¿Usas otro puerto? Copia la URL que aparece en LiveAudio.",
    copy: "Copiar enlace",
    copied: "Copiado",
  },
  seeLabel: "Deberías ver",
  techEyebrow: "// para los curiosos",
  techHeading: "Cómo llegan los subtítulos a OBS.",

  stepsHeading: "Conecta tu escena en cinco pasos",
  steps: [
    {
      name: "Agrega una fuente de navegador",
      text: "Selecciona tu escena en OBS. En Fuentes, pulsa + → Navegador, asigna un nombre a la fuente y confirma.",
      see: "Una nueva fuente de navegador en la lista de Fuentes.",
    },
    {
      name: "Conecta LiveAudio con OBS",
      text: "En LiveAudio, elige la fuente de audio, el perfil y el motor. Guarda los cambios e inicia el sistema antes de copiar la URL con «Copiar URL». En OBS, deja «Archivo local» desmarcado, pega la URL y ajusta el ancho a 1920 y el alto a 1080.",
      see: "Una fuente de 1920 × 1080 que cubre el lienzo.",
    },
    {
      name: "Mantén la conexión al cambiar de escena",
      text: "En las propiedades de la fuente de navegador, desactiva «Apagar la fuente cuando no está visible» y «Actualizar el navegador cuando la escena se activa».",
      see: "Las dos casillas desmarcadas.",
    },
    {
      name: "Comprueba el puerto",
      text: "Usa la dirección http:// completa de LiveAudio, no la de ws://. Si el puerto 8765 está ocupado, LiveAudio prueba otros hasta el 8774. Si cambia el puerto, vuelve a copiar y pegar la URL.",
      see: "El mismo puerto en OBS y LiveAudio, con /overlay en la URL.",
    },
    {
      name: "Prueba los subtítulos",
      text: "Habla por el micrófono o reproduce audio en la fuente elegida. Elige uno de los siete temas en Estilo. Si ves subtítulos en el navegador pero no en OBS, abre las propiedades de la fuente y pulsa «Actualizar la caché de la página actual».",
      see: "Subtítulos con el estilo elegido en la vista previa de OBS.",
    },
  ],

  diagramEyebrow: "// el camino de la señal",
  diagramHeading: "Cómo llega la señal de subtítulos a OBS.",
  diagramBody:
    "LiveAudio transcribe localmente y emite subtítulos en JSON por un WebSocket local. OBS se conecta mediante la página integrada /overlay con reconexión anti-ráfagas y 7 temas en vivo, y cualquier cliente HTML o WebSocket en localhost puede recibir la misma transmisión. El servidor escucha solo en 127.0.0.1, descarta pares que no sean loopback y filtra páginas de navegador por Origin (HTTP 403 en caso contrario): la fuente de navegador de OBS y /overlay ya están permitidos. Otras herramientas locales en otro puerto pueden autorizarse en Avanzado > Conexiones locales permitidas.",

  payloadEyebrow: "// payload del websocket",
  payloadHeading: "Qué contiene cada frame de subtítulo.",
  payloadIntro:
    "Cada subtítulo es un pequeño frame JSON emitido por el WebSocket local. Además de los frames de subtítulo, el servidor envía primero un frame hello en cada conexión, frames theme y, opcionalmente, frames subtitle_partial; llevan un campo type y no tienen texto de subtítulo, así que omítelos si solo quieres subtítulos finales.",
  payloadColField: "campo",
  payloadColDesc: "descripción",
  payloadFields: [
    { field: "id", desc: "Id opaco del subtítulo por sesión, como utt_42. No es monotónico; no lo uses para ordenar." },
    { field: "text", desc: "El texto transcrito del subtítulo." },
    { field: "style", desc: "Tema en vivo activo: default, karaoke, neon, minimal, bold, rgb o typewriter." },
    { field: "created_at", desc: "Cuándo se capturó el segmento de audio." },
    { field: "processed_at", desc: "Cuándo terminó la transcripción." },
    { field: "queue_delay", desc: "Segundos de espera en la cola.", timing: true },
    { field: "total_delay", desc: "Retardo de extremo a extremo, de captura a emisión.", timing: true },
    { field: "latency", desc: "Latencia de transcripción en segundos.", timing: true },
    { field: "is_replay", desc: "Verdadero cuando el frame es una repetición del backlog." },
    { field: "catchup_interval_sec", desc: "Espaciado usado al repetir el backlog.", timing: true },
  ],
  payloadNote:
    "La latencia depende de la segmentación, el modelo, el hardware y la carga. Los campos de tiempo se miden en segundos. Cada sesión guarda además .srt, .vtt y .jsonl en local.",

  closingEyebrow: "// descargar",
  closingHeading: "Descarga LiveAudio y configura OBS hoy.",
  closingBody:
    `Gratis y de código abierto (MIT) para Windows x64 y Linux x86_64 (${LIVEAUDIO_TAG}). Sin suscripción, sin clave API y sin recolección ni retención de datos en la aplicación de escritorio.`,
  download: `Descargar LiveAudio ${LIVEAUDIO_TAG} (gratis)`,
  downloadHref: localizedPath("es", "download"),

  howToName: "Agregar subtítulos de LiveAudio a OBS",

  diagram: {
    liveaudio: "LiveAudio",
    obs: "Fuente de navegador OBS",
    client: "Cualquier cliente en localhost",
    signal: "ws://127.0.0.1:8765",
    caption: "subtítulos JSON",
  },
};

const TABLE: Record<Locale, ObsSetupCopy> = { en, es };

/** Resolve the /obs-setup/ copy bundle for a locale. */
export function obsSetupCopy(lang: Locale): ObsSetupCopy {
  return TABLE[lang] ?? en;
}
