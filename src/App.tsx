import { useEffect, useState, useRef, type CSSProperties } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";

const portraitImage = new URL("./imports/IMG_1997_2.JPG", import.meta.url).href;
const brenda350Image = new URL("./imports/brenda350.jpeg", import.meta.url).href;
const morningImage = new URL("./imports/20240921_083106.jpeg", import.meta.url).href;
const mg5870Image = new URL("./imports/_MG_5870.jpeg", import.meta.url).href;
const img2112Image = new URL("./imports/IMG_2112.jpeg", import.meta.url).href;
const yogaPortraitImage = new URL("./imports/IMG_2112-1.jpeg", import.meta.url).href;
const mg5567Image = new URL("./imports/_MG_5567.jpeg", import.meta.url).href;
const brenda363Image = new URL("./imports/brenda363.jpeg", import.meta.url).href;
const aboutPortraitImage = new URL("./imports/IMG_1191-1.jpeg", import.meta.url).href;
const petsProjectImage = new URL("./imports/IMG_6308.jpeg", import.meta.url).href;
const dharmaProjectImage = new URL("./imports/_MG_5824.jpeg", import.meta.url).href;
const yogaProjectImage = new URL("./imports/IMG_2257.jpeg", import.meta.url).href;
const puntaPiedraProjectImage = new URL("./imports/_MG_5850.jpeg", import.meta.url).href;
const puntaPiedraDishImage = new URL("./imports/_MG_5854-1.jpeg", import.meta.url).href;
const puntaPiedraFruitImage = new URL("./imports/IMG_2218-1.jpeg", import.meta.url).href;
const puntaPiedraEventImage = new URL("./imports/punta-piedra-evento-01.jpg", import.meta.url).href;
const puntaPiedraPreparationImage = new URL("./imports/punta-piedra-evento-02.jpg", import.meta.url).href;
const alicanteImage = new URL("./imports/ALICANTE_-_7.jpeg", import.meta.url).href;
const marketImage = new URL("./imports/20240915_154816.jpeg", import.meta.url).href;
const coastImage = new URL("./imports/20240918_123201.jpeg", import.meta.url).href;
const yogaCollageImage = new URL("./imports/IMG_2262.jpeg", import.meta.url).href;
const yogaRestImage = new URL("./imports/IMG_2103.jpeg", import.meta.url).href;
const yogaGroupImage = new URL("./imports/IMG_2105.jpeg", import.meta.url).href;
const yogaHandsImage = new URL("./imports/IMG_2214-1.jpeg", import.meta.url).href;
const yogaSilhouetteImage = new URL("./imports/IMG_2258.jpeg", import.meta.url).href;
const petForestImage = new URL("./imports/IMG_4889.jpeg", import.meta.url).href;
const petFieldImage = new URL("./imports/IMG_4898.jpeg", import.meta.url).href;
const petGroupImage = new URL("./imports/IMG_6274.jpeg", import.meta.url).href;
const yogaStudioImage = new URL("./imports/IMG_2106.jpeg", import.meta.url).href;
const petBeachImage = new URL("./imports/P1011824.jpeg", import.meta.url).href;
const petLowKeyImage = new URL("./imports/P1012142.jpeg", import.meta.url).href;
const streetPortraitImage = new URL("./imports/P1013054.jpeg", import.meta.url).href;
const stairsImage = new URL("./imports/P1013114.jpeg", import.meta.url).href;
const puntaPiedraPeopleImage = new URL("./imports/_MG_5473.jpeg", import.meta.url).href;
const dharmaWineImage = new URL("./imports/_MG_5851.jpeg", import.meta.url).href;
const dharmaTableImage = new URL("./imports/_MG_5854.jpeg", import.meta.url).href;
const dharmaServiceImage = new URL("./imports/_MG_5898.jpeg", import.meta.url).href;
const brenda349Image = new URL("./imports/brenda349.jpeg", import.meta.url).href;
const brenda357Image = new URL("./imports/brenda357.jpeg", import.meta.url).href;
const brenda358Image = new URL("./imports/brenda358.jpeg", import.meta.url).href;
const odinImage = new URL("./imports/odin-2.jpeg", import.meta.url).href;
const eventImage = new URL("./imports/ss.jpeg", import.meta.url).href;
const reportajeInfantilCardImage = new URL("./imports/IMG_9426.jpeg", import.meta.url).href;
const hogarMobiliarioImages = [
  new URL("./imports/hogar-mobiliario-01.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-02.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-03.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-04.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-05.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-06.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-07.jpg", import.meta.url).href,
  new URL("./imports/hogar-mobiliario-08.jpg", import.meta.url).href,
];
const reportajeInfantilImages = [
  new URL("./imports/reportaje-infantil-01.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-02.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-03.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-04.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-05.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-06.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-07.jpg", import.meta.url).href,
  new URL("./imports/reportaje-infantil-08.jpg", import.meta.url).href,
];

const ABOUT_IMG = aboutPortraitImage;
const PETS_IMG = petsProjectImage;

const PROJECTS = [
  {
    id: "punta-piedra",
    title: "PUNTA PIEDRA",
    sub: "Gastronomía",
    img: puntaPiedraProjectImage,
    description:
      "\u00A0".repeat(15) +
      "Jornada completa de yoga y bienestar celebrada en Puntapiedra Coast Club, en Alicante, junto al Mediterráneo. Una cobertura visual de las actividades y los momentos compartidos durante el encuentro.",
    gallery: [
      puntaPiedraDishImage,
      puntaPiedraPeopleImage,
      mg5567Image,
      puntaPiedraFruitImage,
      puntaPiedraEventImage,
      puntaPiedraPreparationImage,
    ],
  },
  {
    id: "vi-yoga",
    title: "VI YOGA",
    sub: "Bienestar · Punta Piedra Casino Alicante",
    img: yogaProjectImage,
    description:
      "Movimiento, respiración y comunidad retratados durante una sesión de bienestar frente al Mediterráneo.",
    gallery: [
      yogaProjectImage,
      yogaSilhouetteImage,
      yogaPortraitImage,
      yogaRestImage,
      yogaGroupImage,
      yogaHandsImage,
      yogaStudioImage,
      yogaCollageImage,
    ],
  },
  {
    id: "hogar",
    title: "HOGAR MOBILIARIO",
    sub: "Interiorismo",
    img: hogarMobiliarioImages[2],
    description:
      "Geometría, textura y luz para documentar espacios concebidos desde la calma y la funcionalidad.",
    gallery: hogarMobiliarioImages,
  },
  {
    id: "dharma",
    title: "DHARMA WINE BAR",
    sub: "Eventos",
    img: dharmaProjectImage,
    description:
      "Una crónica nocturna entre vino, gastronomía y encuentros, capturada con una mirada íntima y documental.",
    gallery: [
      dharmaProjectImage,
      dharmaWineImage,
      dharmaTableImage,
      mg5870Image,
      dharmaServiceImage,
    ],
  },
  {
    id: "reportaje-infantil",
    title: "REPORTAJE INFANTIL",
    sub: "Infantil · Familia",
    img: reportajeInfantilImages[5],
    cardImg: reportajeInfantilCardImage,
    description:
      "Un reportaje íntimo construido desde los pequeños gestos, la curiosidad y la luz natural de los primeros meses.",
    gallery: reportajeInfantilImages,
  },
];

const SERIES = [
  {
    id: "soledad",
    title: "SOLEDAD",
    labelTitle: "LINEAS AMARILLAS",
    year: "2023",
    img: brenda349Image,
    frames: "01–12",
  },
  {
    id: "fugacidad",
    title: "FUGACIDAD",
    labelTitle: "COLMENA",
    year: "2023",
    img: brenda350Image,
    frames: "13–24",
  },
  {
    id: "inmutabilidad",
    title: "INMUTABILIDAD",
    labelTitle: "INMUTABILIDAD",
    year: "2024",
    img: brenda357Image,
    frames: "25–36",
  },
  {
    id: "dualidad",
    title: "DUALIDAD",
    labelTitle: "TRUFAS",
    year: "2024",
    img: brenda358Image,
    frames: "37–48",
  },
  {
    id: "latencia",
    title: "LATENCIA",
    labelTitle: "LINEAS ROJAS",
    year: "2024",
    img: brenda363Image,
    frames: "49–60",
  },
];

// ── POLAROID CAMERA SCROLL SECTION ──
const CAMERA_SCROLL_PHOTOS = [
  {
    src: portraitImage,
    label: "conóceme",
  },
  {
    src: morningImage,
    label: "Venecia al amanecer",
  },
  {
    src: mg5870Image,
    label: "brindis en Dharma",
  },
  {
    src: img2112Image,
    label: "yoga al atardecer",
    imageBorder: true,
  },
  {
    src: mg5567Image,
    label: "encuentro al sol",
  },
  {
    src: brenda363Image,
    label: "casa en el campo",
  },
  {
    src: coastImage,
    label: "rumbo al horizonte",
  },
  {
    src: marketImage,
    label: "mercado de muñecas",
  },
  {
    src: alicanteImage,
    label: "entre calles",
  },
  {
    src: brenda350Image,
    label: "miradas del campo",
  },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ALBUM_PAGES = [
  {
    category: "Analógica",
    note: "grano, luz y memoria",
    destination: "#series",
    images: [
      alicanteImage,
      coastImage,
    ],
  },
  {
    category: "Bodas",
    note: "una historia para siempre",
    destination: "/proyecto/punta-piedra",
    images: [
      puntaPiedraPeopleImage,
      mg5567Image,
    ],
  },
  {
    category: "Sesiones Privadas",
    note: "retratos con intimidad",
    destination: "/proyecto/reportaje-infantil",
    images: [
      reportajeInfantilImages[5],
      stairsImage,
    ],
  },
  {
    category: "Mascotas",
    note: "compañeros de vida",
    destination: "https://guau-estudio.figma.site",
    images: [
      petForestImage,
      petFieldImage,
    ],
  },
  {
    category: "Eventos",
    note: "instantes compartidos",
    destination: "/proyecto/dharma",
    images: [
      eventImage,
      dharmaWineImage,
    ],
  },
];

const PHONE_GALLERY = [
  alicanteImage,
  coastImage,
  morningImage,
  petBeachImage,
  petLowKeyImage,
  odinImage,
];

const SCATTERED_PRINTS = [
  {
    img: streetPortraitImage,
    label: "",
    rotate: "-11deg",
    style: { top: "4%", left: "3%" },
  },
  {
    img: petGroupImage,
    label: "untitled",
    rotate: "7deg",
    style: { top: "8%", right: "2%" },
  },
  {
    img: puntaPiedraPeopleImage,
    label: "punta piedra",
    rotate: "-6deg",
    style: { bottom: "5%", left: "6%" },
  },
  {
    img: dharmaWineImage,
    label: "dharma ♡",
    rotate: "9deg",
    style: { bottom: "10%", right: "3%" },
  },
];

// ── NOISE SVG DATA URI ──
const NOISE_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

function Sprockets({ count = 28 }: { count?: number }) {
  return (
    <div className="flex items-center gap-3 px-6 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex-shrink-0 border border-zinc-700 rounded-[3px]"
          style={{ width: "18px", height: "12px" }}
        />
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  hovered,
  onEnter,
  onLeave,
  onOpen,
  style,
}: {
  project: (typeof PROJECTS)[0];
  hovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onOpen: () => void;
  style?: CSSProperties;
}) {
  return (
    <div
      className="relative overflow-hidden cursor-pointer bg-zinc-900"
      style={style}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <img
        src={project.cardImg ?? project.img}
        alt={project.title}
        className="w-full h-full object-cover transition-all duration-700"
        style={{
          transform: hovered ? "scale(1.06)" : "scale(1)",
          filter: hovered ? "brightness(0.35)" : "brightness(0.7)",
        }}
      />

      {/* Default label */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-400"
        style={{ opacity: hovered ? 0 : 1, transform: hovered ? "translateY(6px)" : "translateY(0)" }}
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display font-black text-white uppercase leading-none" style={{ fontSize: "clamp(1.1rem, 2.5vw, 2.2rem)" }}>
            {project.title}
          </h3>
          <span className="font-editorial italic text-zinc-400 text-sm whitespace-nowrap">{project.sub}</span>
        </div>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-400"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        <h3
          className="font-display font-black text-white uppercase leading-none"
          style={{ fontSize: "clamp(2rem, 4vw, 4.5rem)" }}
        >
          {project.title}
        </h3>
        <p className="font-editorial italic text-zinc-300 mt-3 tracking-widest text-sm">{project.sub}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-8 border border-white px-8 py-3 font-display font-black text-xs tracking-[0.3em] uppercase text-white hover:bg-white hover:text-black transition-colors duration-200"
        >
          VER PROYECTO →
        </button>
      </div>

      {/* Left red accent on hover */}
      <div
        className="absolute top-0 left-0 w-1 h-full bg-film-red transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0 }}
      />
    </div>
  );
}

function ProjectDetailPage({
  project,
  onBack,
}: {
  project: (typeof PROJECTS)[number];
  onBack: () => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/85 px-5 py-5 backdrop-blur-md md:px-10">
        <button
          type="button"
          onClick={onBack}
          className="font-display text-lg font-black uppercase tracking-[0.2em]"
        >
          vero PHOTO
        </button>
        <button
          type="button"
          onClick={onBack}
          className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-400 transition-colors hover:text-white md:text-xs"
        >
          ← Volver a proyectos
        </button>
      </nav>

      <header className="relative flex min-h-screen items-end overflow-hidden border-b border-zinc-900">
        <img
          src={project.img}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />
        <motion.div
          className="relative z-10 w-full px-5 pb-12 pt-32 md:px-10 md:pb-16"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.42em] text-[#FF0000] md:text-xs">
            — Proyecto comercial
          </span>
          <h1
            className="mt-5 max-w-6xl font-display font-black uppercase leading-[0.84] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 12vw, 11rem)" }}
          >
            {project.title}
          </h1>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-300 md:text-xs">
            {project.sub}
          </p>
        </motion.div>
      </header>

      <section className="border-b border-zinc-900 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-zinc-800 pb-16 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-zinc-600">
              Archivo / {String(project.gallery.length).padStart(2, "0")} imágenes
            </span>
          </div>
          <p className="max-w-3xl font-display text-2xl leading-tight text-zinc-300 md:text-4xl">
            {project.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
          {project.gallery.map((image, index) => {
            const isWide =
              project.gallery.length === 2 || index === 0 || index === project.gallery.length - 1;

            return (
              <motion.figure
                key={`${project.id}-${index}`}
                className={`relative overflow-hidden bg-zinc-950 ${
                  isWide ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/5]"
                }`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.18) }}
              >
                <img
                  src={image}
                  alt={`${project.title}, fotografía ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <figcaption className="absolute bottom-3 right-3 bg-black/70 px-3 py-2 font-mono text-[8px] tracking-[0.25em] text-zinc-400 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </section>

      <footer className="flex flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-end md:px-10 md:py-20">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-zinc-600">
            Fin del proyecto
          </span>
          <p className="mt-3 font-display text-3xl font-black uppercase md:text-6xl">
            {project.title}
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="border border-white px-8 py-4 font-display text-xs font-black uppercase tracking-[0.3em] transition-colors hover:bg-white hover:text-black"
        >
          Volver a proyectos
        </button>
      </footer>
    </main>
  );
}

// ── FILM STRIP ──
// ── CSS POLAROID CAMERA BODY ──
function PolaroidCameraBody() {
  return (
    <div
      style={{
        width: "290px",
        background: "#F2EDE3",
        borderRadius: "14px 14px 8px 8px",
        boxShadow:
          "0 50px 140px rgba(0,0,0,0.95), 0 0 0 1px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.7)",
        userSelect: "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── TOP BAR: viewfinder + brand ── */}
      <div
        style={{
          height: "56px",
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          background: "linear-gradient(to bottom, #F6F0E6, #EDE8DE)",
        }}
      >
        <div
          style={{
            width: "40px", height: "26px",
            background: "#0d0f20",
            borderRadius: "4px",
            border: "2px solid #4a4a5a",
            boxShadow: "inset 0 1px 4px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.25)",
            flexShrink: 0,
          }}
        />
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#C8C0B0", border: "1px solid #B0A898" }} />
        <div style={{ flex: 1 }} />
        <div style={{ fontFamily: "'Big Shoulders Display', sans-serif", fontWeight: 900, fontSize: "13px", color: "#4a4848", letterSpacing: "0.18em" }}>
          POLAROID
        </div>
      </div>

      {/* ── RAINBOW STRIPE ── */}
      <div
        style={{
          height: "8px",
          background: "linear-gradient(to right, #FF3B30 0%, #FF9500 20%, #FFCC00 38%, #34C759 55%, #007AFF 75%, #5856D6 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.18)",
        }}
      />

      {/* ── MAIN BODY ── */}
      <div
        style={{
          height: "138px",
          padding: "18px 20px",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(to bottom, #EDE8DE, #E8E2D8)",
        }}
      >
        {/* Flash unit */}
        <div style={{ flexShrink: 0, marginRight: "14px" }}>
          <div
            style={{
              width: "54px", height: "54px",
              background: "linear-gradient(145deg, #EAE2D2, #D8D0C0)",
              border: "1.5px solid #CAC1B2",
              borderRadius: "7px",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.55)",
            }}
          >
            <div
              style={{
                width: "38px", height: "28px",
                background: "linear-gradient(145deg, #F8F6F2, #E0D9CA)",
                borderRadius: "5px",
                border: "1px solid #CEC6B6",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08)",
              }}
            />
          </div>
        </div>

        {/* Lens assembly */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              width: "100px", height: "100px",
              borderRadius: "50%",
              background: "linear-gradient(145deg, #606060, #202020)",
              border: "3px solid #555",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 28px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.07), inset 0 1px 0 rgba(255,255,255,0.14)",
            }}
          >
            <div
              style={{
                width: "76px", height: "76px",
                borderRadius: "50%",
                background: "linear-gradient(145deg, #3a3a3a, #0f0f0f)",
                border: "2px solid #383838",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "58px", height: "58px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 30% 27%, #1e3a6a 0%, #0f1a3a 45%, #030510 100%)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", width: "19px", height: "11px", background: "rgba(255,255,255,0.34)", borderRadius: "50%", top: "11px", left: "11px", transform: "rotate(-25deg)" }} />
                <div style={{ position: "absolute", width: "7px", height: "4px", background: "rgba(255,255,255,0.16)", borderRadius: "50%", bottom: "12px", right: "12px" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Shutter button */}
        <div style={{ flexShrink: 0, marginLeft: "10px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "30px", height: "30px",
              borderRadius: "50%",
              background: "linear-gradient(145deg, #FF5555, #CC0000)",
              boxShadow: "0 3px 10px rgba(200,0,0,0.55), inset 0 1px 0 rgba(255,180,180,0.5)",
              cursor: "pointer",
            }}
          />
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "7px", color: "#9a9280", letterSpacing: "0.1em" }}>
            OneStep
          </div>
        </div>
      </div>

      {/* ── SEPARATOR ── */}
      <div style={{ height: "2px", background: "linear-gradient(to right, #D5D0C5, #C5C0B5, #D5D0C5)" }} />

      {/* ── FILM DOOR ── */}
      <div
        style={{
          height: "76px",
          padding: "12px 20px 14px",
          background: "linear-gradient(to bottom, #E8E3D8, #DDD8CC)",
          borderRadius: "0 0 8px 8px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Frame counter dots */}
        <div style={{ display: "flex", gap: "7px", alignItems: "center" }}>
          {[true, false, false, false, false, false, false, false].map((active, i) => (
            <div
              key={i}
              style={{
                width: "7px", height: "7px",
                borderRadius: "50%",
                background: active ? "#FF3B30" : "#C8C4BA",
                boxShadow: active ? "0 0 6px rgba(255,59,48,0.75)" : "none",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>

        {/* Film ejection slot */}
        <div
          style={{
            width: "176px",
            height: "9px",
            background: "#070707",
            borderRadius: "2px",
            border: "1px solid #1e1e1e",
            boxShadow: "inset 0 3px 8px rgba(0,0,0,0.96), 0 1px 0 rgba(255,255,255,0.06)",
          }}
        />
      </div>
    </div>
  );
}

// ── POLAROID PHOTO CARD (generic, receives src + label) ──
function PolaroidPhotoCard({
  src,
  label,
  modernCaption = false,
  imageBorder = false,
}: {
  src: string;
  label: string;
  modernCaption?: boolean;
  imageBorder?: boolean;
}) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "9px 9px 42px",
        width: "210px",
        boxShadow: "0 24px 80px rgba(0,0,0,0.92), 0 6px 20px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.06)",
        pointerEvents: "none",
      }}
    >
      <img
        src={src}
        alt="Portfolio photograph"
        style={{
          width: "100%",
          height: "192px",
          objectFit: "cover",
          display: "block",
          borderStyle: imageBorder ? "solid" : undefined,
          borderWidth: imageBorder ? "1px" : undefined,
          borderColor: imageBorder ? "rgb(0, 0, 0)" : undefined,
        }}
      />
      <div style={{ paddingTop: "10px", display: "flex", justifyContent: "center" }}>
        <span
          className={modernCaption ? "font-sans font-black uppercase" : "font-script"}
          style={{
            fontSize: modernCaption ? "17px" : "19px",
            color: "#111111",
            letterSpacing: modernCaption ? "0.12em" : "0.02em",
            display: modernCaption ? "inline-block" : undefined,
            transform: modernCaption ? "scaleX(1.12)" : undefined,
            transformOrigin: modernCaption ? "center" : undefined,
            backgroundColor: modernCaption ? "rgb(255, 255, 255)" : undefined,
            borderStyle: modernCaption ? "none" : undefined,
            borderColor: modernCaption ? "rgba(0, 0, 0, 0)" : undefined,
            boxShadow: modernCaption ? "none" : undefined,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

// ── POLAROID CAMERA SECTION ──
function PolaroidCameraSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Phase 1: the portrait exits the slot, returns to the exact center and stays there.
  const portraitTransform = useTransform(
    scrollYProgress,
    [0, 0.06, 0.17, 0.28, 1],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 110px, 0px) rotate(-2deg) scale(0.35)",
      "translate3d(0px, 250px, 0px) rotate(-4deg) scale(0.72)",
      "translate3d(0px, 0px, 0px) rotate(0deg) scale(1.12)",
      "translate3d(0px, 0px, 0px) rotate(0deg) scale(1.12)",
    ],
  );
  const portraitOpacity = useTransform(
    scrollYProgress,
    [0, 0.035, 0.08, 1],
    [0, 0, 1, 1],
  );
  const portraitZIndex = useTransform(
    scrollYProgress,
    [0, 0.17, 0.171, 1],
    [40, 40, 60, 60],
  );

  // Phase 2: nine background prints eject in sequence and avoid the center.
  const photo2Transform = useTransform(
    scrollYProgress,
    [0.28, 0.32, 0.48],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(-620px, -300px, 0px) rotate(-35deg) scale(1)",
    ],
  );
  const photo2Opacity = useTransform(scrollYProgress, [0.28, 0.3, 0.48], [0, 1, 1]);
  const photo3Transform = useTransform(
    scrollYProgress,
    [0.34, 0.38, 0.54],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(620px, -260px, 0px) rotate(28deg) scale(1.05)",
    ],
  );
  const photo3Opacity = useTransform(scrollYProgress, [0.34, 0.36, 0.54], [0, 1, 1]);
  const photo4Transform = useTransform(
    scrollYProgress,
    [0.4, 0.44, 0.6],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(-560px, 320px, 0px) rotate(18deg) scale(0.94)",
    ],
  );
  const photo4Opacity = useTransform(scrollYProgress, [0.4, 0.42, 0.6], [0, 1, 1]);
  const photo5Transform = useTransform(
    scrollYProgress,
    [0.46, 0.5, 0.66],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(570px, 360px, 0px) rotate(-31deg) scale(1.08)",
    ],
  );
  const photo5Opacity = useTransform(scrollYProgress, [0.46, 0.48, 0.66], [0, 1, 1]);
  const photo6Transform = useTransform(
    scrollYProgress,
    [0.52, 0.56, 0.72],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(-420px, -480px, 0px) rotate(39deg) scale(1.02)",
    ],
  );
  const photo6Opacity = useTransform(scrollYProgress, [0.52, 0.54, 0.72], [0, 1, 1]);
  const photo7Transform = useTransform(
    scrollYProgress,
    [0.58, 0.62, 0.78],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(430px, -450px, 0px) rotate(-24deg) scale(0.96)",
    ],
  );
  const photo7Opacity = useTransform(scrollYProgress, [0.58, 0.6, 0.78], [0, 1, 1]);
  const photo8Transform = useTransform(
    scrollYProgress,
    [0.64, 0.68, 0.84],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(-680px, 80px, 0px) rotate(-18deg) scale(1.1)",
    ],
  );
  const photo8Opacity = useTransform(scrollYProgress, [0.64, 0.66, 0.84], [0, 1, 1]);
  const photo9Transform = useTransform(
    scrollYProgress,
    [0.7, 0.74, 0.9],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(680px, 60px, 0px) rotate(35deg) scale(0.92)",
    ],
  );
  const photo9Opacity = useTransform(scrollYProgress, [0.7, 0.72, 0.9], [0, 1, 1]);
  const photo10Transform = useTransform(
    scrollYProgress,
    [0.76, 0.8, 0.98],
    [
      "translate3d(0px, 70px, 0px) rotate(0deg) scale(0.18)",
      "translate3d(0px, 120px, 0px) rotate(0deg) scale(0.38)",
      "translate3d(-320px, 500px, 0px) rotate(12deg) scale(1.06)",
    ],
  );
  const photo10Opacity = useTransform(scrollYProgress, [0.76, 0.78, 0.98], [0, 1, 1]);

  const photoTransforms = [
    { transform: portraitTransform, opacity: portraitOpacity, zIndex: portraitZIndex },
    { transform: photo2Transform, opacity: photo2Opacity, zIndex: 40 },
    { transform: photo3Transform, opacity: photo3Opacity, zIndex: 40 },
    { transform: photo4Transform, opacity: photo4Opacity, zIndex: 40 },
    { transform: photo5Transform, opacity: photo5Opacity, zIndex: 40 },
    { transform: photo6Transform, opacity: photo6Opacity, zIndex: 40 },
    { transform: photo7Transform, opacity: photo7Opacity, zIndex: 40 },
    { transform: photo8Transform, opacity: photo8Opacity, zIndex: 40 },
    { transform: photo9Transform, opacity: photo9Opacity, zIndex: 40 },
    { transform: photo10Transform, opacity: photo10Opacity, zIndex: 40 },
  ];

  return (
    <div
      ref={sectionRef}
      id="portfolio"
      className="relative w-full h-[300vh] bg-black"
    >
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-visible">
        <h1
          className="absolute top-10 font-display font-black text-[15vw] text-white opacity-90 tracking-tighter uppercase"
          style={{ zIndex: 10 }}
        >
          PORTFOLIO
        </h1>

        {CAMERA_SCROLL_PHOTOS.map((photo, index) => {
          const transform = photoTransforms[index];

          return (
            <motion.div
              key={photo.src}
              className="absolute left-1/2 top-1/2 -ml-[105px] -mt-[121px]"
              style={{
                transform: transform.transform,
                opacity: transform.opacity,
                zIndex: transform.zIndex,
                willChange: "transform, opacity",
              }}
            >
              {index === 0 ? (
                <a
                  href="#about"
                  className="block cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
                  aria-label="Conóceme: ir a la sección sobre mí"
                >
                  <PolaroidPhotoCard
                    src={photo.src}
                    label={photo.label}
                    modernCaption
                  />
                </a>
              ) : (
                <PolaroidPhotoCard
                  src={photo.src}
                  label={photo.label}
                  imageBorder={"imageBorder" in photo && photo.imageBorder}
                />
              )}
            </motion.div>
          );
        })}

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ zIndex: 50 }}
        >
          <PolaroidCameraBody />
        </div>
      </div>
    </div>
  );
}

type AlbumPage = (typeof ALBUM_PAGES)[number];

function TurningAlbumPage({
  page,
  index,
  progress,
  onNavigate,
}: {
  page: AlbumPage;
  index: number;
  progress: MotionValue<number>;
  onNavigate: (destination: string) => void;
}) {
  const segment = 1 / ALBUM_PAGES.length;
  const start = index * segment;
  const end = Math.min(start + segment, 1);
  const rotateY = useTransform(progress, [start, end], [0, -180]);
  const pageShadow = useTransform(
    progress,
    [start, start + segment * 0.5, end],
    [
      "0 14px 32px rgba(0,0,0,0.28)",
      "18px 18px 42px rgba(0,0,0,0.52)",
      "0 10px 24px rgba(0,0,0,0.22)",
    ],
  );

  return (
    <motion.div
      className="absolute bottom-[2%] left-1/2 top-[2%] w-[48.5%] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0000]"
      role="link"
      tabIndex={0}
      aria-label={`Abrir el archivo de ${page.category}`}
      onClick={() => onNavigate(page.destination)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onNavigate(page.destination);
        }
      }}
      style={{
        rotateY,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        zIndex: ALBUM_PAGES.length - index + 10,
        boxShadow: pageShadow,
        willChange: "transform",
      }}
    >
      {/* Sheet front */}
      <div
        className="absolute inset-0 overflow-hidden border border-black/10 bg-[#F3F0E7] p-4 text-black md:p-9"
        style={{
          backfaceVisibility: "hidden",
        }}
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.3em] text-black/35 md:text-[10px]">
            Formato {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-display text-[9px] text-black/25 md:text-xs">
            {String(index * 2 + 1).padStart(2, "0")}
          </span>
        </div>

        <h3
          className={`mt-5 font-display text-xl font-bold leading-none md:mt-10 ${
            page.category === "Sesiones Privadas"
              ? "max-w-full md:text-4xl lg:text-[2.75rem]"
              : "max-w-[90%] md:text-5xl"
          }`}
        >
          {page.category}
        </h3>
        <p className="mt-2 font-display text-[9px] text-black/45 md:mt-3 md:text-sm">
          {page.note}
        </p>

        <div className="absolute bottom-[9%] left-[9%] w-[58%] -rotate-2 bg-white p-1.5 pb-6 shadow-[0_14px_30px_rgba(0,0,0,0.28)] md:p-3 md:pb-10">
          <img
            src={page.images[0]}
            alt={`${page.category}, fotografía principal`}
            className="h-24 w-full object-cover md:h-52"
          />
        </div>

        <div className="absolute bottom-[16%] right-[7%] w-[34%] rotate-3 bg-white p-1 pb-5 shadow-[0_12px_25px_rgba(0,0,0,0.25)] md:p-2 md:pb-8">
          <img
            src={page.images[1]}
            alt={`${page.category}, detalle`}
            className="h-16 w-full object-cover md:h-32"
          />
        </div>

        <div className="absolute bottom-0 left-0 top-0 w-5 bg-gradient-to-r from-black/20 via-black/5 to-transparent opacity-70" />
      </div>

      {/* Sheet reverse, visible after the page crosses the spine */}
      <div
        className="absolute inset-0 overflow-hidden border border-black/10 bg-[#ECE8DE]"
        style={{
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
      >
        <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/20 via-black/5 to-transparent" />
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <span className="font-mono text-[7px] uppercase tracking-[0.38em] text-black/25 md:text-[9px]">
            vero photo · archivo editorial
          </span>
          <span className="mt-4 font-display text-sm font-bold text-[#FF0000] md:text-xl">
            hecho para recordar
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ── SCROLL-DRIVEN 3D EDITORIAL PHOTOBOOK ──
function PolaroidTransition({
  onNavigate,
}: {
  onNavigate: (destination: string) => void;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const bookRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [5, 7, 5]);
  const bookRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, -5]);

  return (
    <section className="border-t border-zinc-900 bg-black">
      <div ref={sectionRef} className="relative h-[500vh] w-full">
        <div
          className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-3 md:px-10"
          style={{ perspective: "2000px" }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 68% at 50% 60%, rgba(255,255,255,0.09), transparent 67%)",
            }}
          />

          <div className="absolute left-5 right-5 top-8 z-30 md:left-10 md:right-10 md:top-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.42em] text-[#FF0000] md:text-xs">
              — MIS FORMATOS —
            </span>
            <p className="mt-3 max-w-2xl font-display text-sm leading-relaxed text-zinc-500 md:mt-4 md:text-xl">
              Servicio exclusivo de diseño editorial y maquetación de álbumes fotográficos.
            </p>
            <span className="mt-3 block font-mono text-[8px] uppercase tracking-[0.3em] text-zinc-700 md:text-[9px]">
              Desliza para pasar las páginas · pulsa para abrir el archivo
            </span>
          </div>

          <motion.div
            className="relative mt-20 aspect-[16/10] w-[min(94vw,1120px)] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{
              rotateX: bookRotateX,
              rotateY: bookRotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Heavy album cover visible beneath the paper block */}
            <div className="absolute -inset-[2.5%] translate-y-[2%] rounded-sm border border-white/10 bg-zinc-950 shadow-[0_35px_80px_rgba(0,0,0,0.72)]" />

            {/* Left and right base blocks create the visible paper thickness */}
            <div
              className="absolute bottom-[1%] left-[1.5%] top-[1%] w-[48.5%] border border-black/15 bg-[#E9E5DA] shadow-[inset_-15px_0_25px_rgba(0,0,0,0.12),0_20px_50px_rgba(0,0,0,0.5)]"
              style={{
                transform: "translateZ(1px)",
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="font-display text-2xl font-bold text-black/35 md:text-5xl">
                  Historias impresas
                </span>
                <span className="mt-4 max-w-xs font-mono text-[7px] uppercase leading-relaxed tracking-[0.34em] text-black/25 md:text-[9px]">
                  Diseño, ritmo, materia y memoria
                </span>
              </div>
            </div>
            <div
              className="absolute bottom-[1%] right-[1.5%] top-[1%] w-[48.5%] border border-black/15 bg-[#E9E5DA] shadow-[inset_15px_0_25px_rgba(0,0,0,0.12),0_20px_50px_rgba(0,0,0,0.5)]"
              style={{
                transform: "translateZ(1px)",
              }}
            />

            {/* Layered edge strips simulate a thick physical page block */}
            <div className="absolute bottom-[-1.1%] left-[2%] right-[2%] h-[2.4%] border-y border-black/20 bg-gradient-to-b from-[#F7F4EC] via-[#CFC9BA] to-[#8A8376]" />
            <div className="absolute bottom-[2%] right-[-0.3%] top-[3%] w-[2.3%] border-x border-black/20 bg-gradient-to-r from-[#F7F4EC] via-[#CFC9BA] to-[#817A6D]" />

            {ALBUM_PAGES.map((page, index) => (
              <TurningAlbumPage
                key={page.category}
                page={page}
                index={index}
                progress={scrollYProgress}
                onNavigate={onNavigate}
              />
            ))}

            {/* Volumetric central spine */}
            <div className="pointer-events-none absolute bottom-[-1%] left-1/2 top-[-1%] z-30 w-[3.5%] -translate-x-1/2 bg-gradient-to-r from-transparent via-black/35 to-transparent opacity-80" />
            <div className="pointer-events-none absolute bottom-[1%] left-1/2 top-[1%] z-40 w-px -translate-x-1/2 bg-white/25 shadow-[0_0_18px_rgba(0,0,0,0.75)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── SHOP BLOCK ──
function ShopBlock() {
  const headerRef = useRef<HTMLDivElement>(null);
  const shopScrollRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-4%" });
  const { scrollYProgress } = useScroll({
    target: shopScrollRef,
    offset: ["start start", "end end"],
  });
  const phoneContentY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section id="shop">
      {/* ─────────────────────────────────────────
          THERMAL GRADIENT HEADER
      ───────────────────────────────────────── */}
      <div
        ref={headerRef}
        className="relative overflow-hidden"
        style={{ minHeight: "560px" }}
      >
        {/* Base thermal gradient — deep reds through orange-yellow core */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #8B0000 0%, #CC0000 6%, #FF0000 12%, #FF2200 20%, #FF4400 27%, #FF6600 34%, #FF8800 41%, #FFAA00 48%, #FFCC00 54%, #FFE000 58%, #FFCC00 63%, #FFAA00 69%, #FF7700 76%, #FF3300 83%, #FF0000 90%, #CC0000 96%, #7A0000 100%)",
          }}
        />
        {/* Radial hot-spot: yellow core at ~40% left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 42% 52%, rgba(255,240,80,0.55) 0%, rgba(255,160,0,0.3) 38%, transparent 68%)",
            mixBlendMode: "overlay",
          }}
        />
        {/* Second radial: cool red edges */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 100% 100% at 100% 0%, rgba(80,0,0,0.45) 0%, transparent 55%)",
            mixBlendMode: "multiply",
          }}
        />
        {/* Primary noise grain (coarse) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: NOISE_BG,
            backgroundRepeat: "repeat",
            backgroundSize: "170px 170px",
            mixBlendMode: "multiply",
            opacity: 0.7,
          }}
        />
        {/* Secondary noise grain (fine) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: NOISE_BG,
            backgroundRepeat: "repeat",
            backgroundSize: "80px 80px",
            mixBlendMode: "color-burn",
            opacity: 0.32,
            backgroundPosition: "40px 40px",
          }}
        />
        {/* Scan-line micro-texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.045) 2px, rgba(0,0,0,0.045) 3px)",
            mixBlendMode: "multiply",
          }}
        />
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center h-full min-h-[560px] px-6 md:px-10 py-16">
          {/* Eyebrow label */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center gap-5"
          >
            <div className="h-px w-8 bg-black/35" />
            <span className="font-mono text-[10px] text-black/45 tracking-[0.5em] uppercase">
              verónica·&nbsp;&nbsp;&nbsp;
            </span>
          </motion.div>
          {/* Giant headline */}
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1, type: "spring", stiffness: 70 }}
            className="font-display font-black uppercase leading-[0.88] tracking-tight"
            style={{
              fontSize: "clamp(4.8rem, 15.5vw, 15rem)",
              mixBlendMode: "multiply",
              color: "#000",
            }}
          >
            congelo el instante
          </motion.h2>
          {/* Subline rule */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-10 flex items-center gap-5"
          >
            <div className="h-px flex-1 bg-black/22" />
            <span className="font-mono text-[10px] text-black/42 tracking-[0.4em] uppercase">
              fotografía-diseño
            </span>
            <div className="h-px flex-1 bg-black/22" />
          </motion.div>
        </div>
        {/* Bottom fade to black */}
        <div
          className="absolute bottom-0 left-0 right-0 h-44 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #000)" }}
        />
      </div>
      {/* ─────────────────────────────────────────
          SPLIT SECTION
      ───────────────────────────────────────── */}
      <div ref={shopScrollRef} className="relative h-[300vh] w-full">
        <div className="sticky top-0 h-screen w-full flex items-center">
          <div className="grid h-full w-full grid-cols-1 md:grid-cols-2 bg-black border-t border-zinc-900">
        {/* LEFT — massive stacked typography */}
        <div className="flex flex-col justify-center px-6 md:px-12 py-16 border-r border-zinc-900">
          <div className="font-mono text-[10px] text-zinc-800 tracking-[0.45em] uppercase mb-8">
            — TIENDA · SHOP · BOUTIQUE ·
          </div>
          {[
            { text: "Sesiones privadas", sub: null, accent: false },
            { text: "Eventos", sub: "bodas - comuniones -celebraciones", accent: false },
            { text: "Especial perros", sub: null, accent: false },
            { text: "Series personales", sub: "Edición limitada 2024", accent: true },
            { text: "Diseño de albums", sub: null, accent: false },
            { text: "Diseño de posters", sub: "Disponible por encargo", accent: false },
          ].map(({ text, sub, accent }, i) => (
            <div
              key={i}
              className={`group flex items-baseline gap-4 border-b border-zinc-900 py-3 cursor-pointer ${
                accent ? "text-film-red" : "text-white hover:text-film-red"
              } transition-colors duration-200`}
            >
              <span className="font-mono text-[10px] text-zinc-800 w-4 flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div
                  className="font-display font-black uppercase leading-none"
                  style={{ fontSize: "clamp(2.4rem, 6vw, 5.5rem)" }}
                >
                  {text}
                </div>
                {sub && (
                  <div className="font-editorial italic text-zinc-600 text-sm mt-1 group-hover:text-zinc-300 transition-colors">
                    {sub}
                  </div>
                )}
              </div>
              <span className="font-mono text-xs text-zinc-800 group-hover:text-film-red transition-colors">
                →
              </span>
            </div>
          ))}
          <div className="mt-10 flex flex-wrap gap-4">
            <button className="border border-film-red text-film-red font-display font-black text-xs tracking-[0.35em] uppercase px-10 py-4 hover:bg-film-red hover:text-black transition-all duration-300">
              VER CATÁLOGO →
            </button>
          </div>
        </div>
        {/* RIGHT — phone mockup + scattered prints */}
        <div
          className="relative overflow-hidden bg-zinc-950 flex items-center justify-center"
          style={{ minHeight: "700px" }}
        >
          {/* ── Scattered polaroid prints (below phone) ── */}
          {SCATTERED_PRINTS.map((sp, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                ...sp.style,
                transform: `rotate(${sp.rotate})`,
                zIndex: 1,
                width: i % 2 === 0 ? "124px" : "108px",
              }}
            >
              <div className="bg-white" style={{ padding: "6px 6px 30px 6px" }}>
                <img
                  src={sp.img}
                  alt={sp.label}
                  className="w-full object-cover block"
                  style={{ height: i % 2 === 0 ? "156px" : "130px" }}
                />
                <div
                  className="flex items-center justify-center"
                  style={{ height: "24px" }}
                >
                  <span className="font-script text-[#FF0000] text-sm">
                    {sp.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {/* Extra prints — landscape orientation */}
          <div
            className="absolute"
            style={{
              bottom: "18%",
              left: "12%",
              transform: "rotate(-4deg)",
              zIndex: 2,
              width: "150px",
            }}
          >
            <div className="bg-white" style={{ padding: "6px 6px 28px 6px" }}>
              <img
                src={eventImage}
                alt="extra print"
                className="w-full object-cover block"
                style={{ height: "100px" }}
              />
              <div className="flex items-center justify-center" style={{ height: "22px" }}>
                <span className="font-script text-[#FF0000] text-sm">inmutabilidad</span>
              </div>
            </div>
          </div>
          <div
            className="absolute"
            style={{
              top: "14%",
              right: "6%",
              transform: "rotate(6deg)",
              zIndex: 2,
              width: "118px",
            }}
          >
            <div className="bg-white" style={{ padding: "6px 6px 28px 6px" }}>
              <img
                src={petFieldImage}
                alt="extra print"
                className="w-full object-cover block"
                style={{ height: "148px" }}
              />
              <div className="flex items-center justify-center" style={{ height: "22px" }}>
                <span className="font-script text-[#FF0000] text-sm">mascotas ✦</span>
              </div>
            </div>
          </div>
          {/* ── Phone mockup ── */}
          <div
            className="relative z-10"
            style={{
              transform: "perspective(1100px) rotateY(-6deg) rotateX(2deg)",
            }}
          >
            <div
              className="relative overflow-hidden"
              style={{
                width: "242px",
                height: "500px",
                background: "#080808",
                borderRadius: "46px",
                border: "2.5px solid #1e1e1e",
                boxShadow:
                  "0 0 0 5px #111, 0 0 0 6px #1a1a1a, 0 60px 140px rgba(0,0,0,0.96), -18px 24px 70px rgba(0,0,0,0.7), 0 0 90px rgba(255,30,30,0.07)",
              }}
            >
              {/* Dynamic island */}
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 bg-black z-20 flex items-center justify-center gap-1.5"
                style={{ width: "94px", height: "28px", borderRadius: "14px" }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#1a1a1a",
                    border: "1px solid #333",
                  }}
                />
                <div
                  style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "#222",
                  }}
                />
              </div>
              {/* Screen content */}
              <motion.div
                className="absolute inset-x-0 top-0 flex min-h-[1650px] flex-col px-4 pb-8 pt-16"
                style={{ y: phoneContentY }}
              >
                {/* Status bar */}
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-[8px] text-zinc-500">9:41</span>
                  <div className="flex gap-1.5 items-center">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{
                        background: "#FF1E1E",
                        boxShadow: "0 0 8px #FF1E1E, 0 0 18px #FF1E1E55",
                      }}
                    />
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  </div>
                </div>
                {/* App brand */}
                <div className="mb-3">
                  <div
                    className="font-mono text-[9px] tracking-[0.5em] uppercase mb-1"
                    style={{
                      color: "#FF1E1E",
                      textShadow: "0 0 10px #FF1E1E, 0 0 22px #FF1E1E55",
                    }}
                  >
                    vero PHOTO
                  </div>
                  <div className="font-display font-black text-white text-xl leading-none uppercase tracking-tight">
                    GALLERY
                  </div>
                </div>
                {/* Divider */}
                <div className="h-px bg-zinc-900 mb-3" />
                {/* Photo grid 2×3 */}
                <div className="grid grid-cols-3 gap-0.5 mb-3">
                  {PHONE_GALLERY.map((src, gi) => (
                    <div
                      key={gi}
                      className="aspect-square overflow-hidden bg-zinc-900 relative"
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      {gi === 0 && (
                        <div
                          className="absolute inset-0"
                          style={{ border: "1.5px solid #FF1E1E", boxShadow: "inset 0 0 8px rgba(255,30,30,0.25)" }}
                        />
                      )}
                    </div>
                  ))}
                </div>
                {/* Selected print card */}
                <div
                  className="rounded-sm p-2.5 mb-3"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1a1a1a" }}
                >
                  <div className="font-mono text-[7px] text-zinc-700 tracking-[0.4em] uppercase mb-1">
                    SELECTED PRINT
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-display font-black text-white text-sm uppercase leading-none">
                      PRECIO
                    </div>
                    <div className="font-mono text-[7px] text-zinc-700">50×70 cm</div>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <div
                      className="font-display font-black text-[22px] leading-none"
                      style={{
                        color: "#FF1E1E",
                        textShadow: "0 0 14px #FF1E1E, 0 0 28px #FF1E1E44",
                      }}
                    >
                      CONSULTAR
                    </div>
                    <div className="font-mono text-[7px] text-zinc-700 tracking-widest">
                      Ed. 1/10
                    </div>
                  </div>
                </div>
                {/* Neon CTA button */}
                <button
                  className="w-full font-mono text-[9px] tracking-[0.35em] uppercase py-2.5 font-black"
                  style={{
                    border: "1px solid #FF1E1E",
                    color: "#FF1E1E",
                    textShadow: "0 0 8px #FF1E1E",
                    boxShadow:
                      "0 0 18px rgba(255,30,30,0.18) inset, 0 0 8px rgba(255,30,30,0.08)",
                  }}
                >
                  ADD TO CART →
                </button>
                {/* Tall internal gallery driven by the section scroll */}
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                    <span className="font-display text-sm font-black uppercase text-white">
                      Archive
                    </span>
                    <span className="font-mono text-[7px] uppercase tracking-[0.3em] text-zinc-700">
                      Scroll study
                    </span>
                  </div>
                  {[
                    ...PHONE_GALLERY,
                    PHONE_GALLERY[0],
                    PHONE_GALLERY[3],
                  ].map((src, galleryIndex) => (
                    <div key={`${src}-${galleryIndex}`} className="border-b border-zinc-900 pb-4">
                      <div className="relative h-36 overflow-hidden bg-zinc-900">
                        <img
                          src={src.replace("w=120&h=120", "w=420&h=300")}
                          alt={`Print archive ${galleryIndex + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-2 top-2 bg-black/75 px-2 py-1 font-mono text-[7px] tracking-widest text-white">
                          {String(galleryIndex + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-display text-xs font-black uppercase text-white">
                          PRINT {String(galleryIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[7px] tracking-widest text-[#FF1E1E]">
                          VIEW →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom navigation */}
                <div className="mt-auto flex justify-around pt-3 border-t border-zinc-900">
                  {[
                    { icon: "⌂", active: true },
                    { icon: "◎", active: false },
                    { icon: "♡", active: false },
                    { icon: "▤", active: false },
                  ].map(({ icon, active }, ni) => (
                    <span
                      key={ni}
                      className="text-sm"
                      style={{
                        color: active ? "#FF1E1E" : "#3a3a3a",
                        textShadow: active ? "0 0 10px #FF1E1E88" : "none",
                      }}
                    >
                      {icon}
                    </span>
                  ))}
                </div>
              </motion.div>
              {/* Home indicator */}
              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-zinc-700"
                style={{ width: "80px", height: "3px" }}
              />
            </div>
            {/* Phone floor shadow */}
            <div
              style={{
                position: "absolute",
                bottom: "-28px",
                left: "14px",
                right: "14px",
                height: "28px",
                background:
                  "radial-gradient(ellipse, rgba(0,0,0,0.72) 0%, transparent 80%)",
                filter: "blur(10px)",
                pointerEvents: "none",
              }}
            />
          </div>
          {/* Ambient red glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: "380px",
              height: "380px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(ellipse, rgba(255,30,30,0.09) 0%, transparent 68%)",
              zIndex: 5,
            }}
          />
          {/* Corner watermarks */}
          <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-900 tracking-widest z-20">
            MOCKUP
          </div>
          <div className="absolute bottom-4 right-4 font-mono text-[9px] text-zinc-900 tracking-widest z-20">
            VERO © 2024
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getProjectIdFromPath() {
  if (typeof window === "undefined") return null;
  const match = window.location.pathname.match(/^\/proyecto\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(getProjectIdFromPath);
  const filmRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: "Portfolio", href: "#portfolio" },
    { label: "Mis servicios", href: "#contact" },
    { label: "Sobre mí", href: "#about" },
  ];
  const activeProject = PROJECTS.find((project) => project.id === activeProjectId);

  useEffect(() => {
    const handlePopState = () => {
      setActiveProjectId(getProjectIdFromPath());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openProject = (projectId: string) => {
    window.history.pushState(
      { portfolioProject: true },
      "",
      `/proyecto/${encodeURIComponent(projectId)}`,
    );
    setActiveProjectId(projectId);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openAlbumDestination = (destination: string) => {
    const projectMatch = destination.match(/^\/proyecto\/([^/]+)$/);

    if (projectMatch) {
      openProject(decodeURIComponent(projectMatch[1]));
      return;
    }

    if (destination.startsWith("#")) {
      document.querySelector(destination)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.location.assign(destination);
  };

  const closeProject = () => {
    if (window.history.state?.portfolioProject) {
      window.history.back();
      return;
    }

    window.history.replaceState({}, "", "/#portfolio");
    setActiveProjectId(null);
  };

  if (activeProject) {
    return <ProjectDetailPage project={activeProject} onBack={closeProject} />;
  }

  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 backdrop-blur-md bg-black/85 border-b border-white/8">
        <a href="#" className="font-display font-black text-lg tracking-[0.2em] uppercase">
          vero PHOTO
        </a>
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-xs tracking-[0.22em] uppercase text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-px bg-white" />
          <span className="block w-4 h-px bg-white" />
          <span className="block w-6 h-px bg-white" />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-start justify-center pl-10 gap-8">
          <button
            className="absolute top-6 right-8 text-white font-display font-black text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display font-black uppercase text-6xl leading-none text-white hover:text-film-red transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-6 font-mono text-xs text-zinc-600 tracking-widest">© VERO PHOTO 2024</div>
        </div>
      )}

      {/* ── INTERACTIVE CAMERA HERO ── */}
      <PolaroidCameraSection />

      {/* ── COMMERCIAL PROJECTS ── */}
      <section className="px-4 md:px-10 py-20 border-t border-zinc-900">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-10 gap-2">
          <h2
            className="font-display font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 8vw, 7.5rem)" }}
          >
            PROYECTOS
            <br />
            <span className="text-zinc-700">COMERCIALES</span>
          </h2>
          <span className="font-mono text-xs text-zinc-600 tracking-widest">005 proyectos</span>
        </div>

        {/* Desktop asymmetric grid */}
        <div
          className="hidden md:grid gap-px bg-zinc-900"
          style={{
            gridTemplateColumns: "2fr 1fr",
            gridTemplateRows: "380px 380px 360px 460px",
          }}
        >
          <ProjectCard
            project={PROJECTS[0]}
            hovered={hoveredProject === PROJECTS[0].id}
            onEnter={() => setHoveredProject(PROJECTS[0].id)}
            onLeave={() => setHoveredProject(null)}
            onOpen={() => openProject(PROJECTS[0].id)}
            style={{ gridColumn: "1", gridRow: "1 / 3" }}
          />
          <ProjectCard
            project={PROJECTS[1]}
            hovered={hoveredProject === PROJECTS[1].id}
            onEnter={() => setHoveredProject(PROJECTS[1].id)}
            onLeave={() => setHoveredProject(null)}
            onOpen={() => openProject(PROJECTS[1].id)}
            style={{ gridColumn: "2", gridRow: "1" }}
          />
          <ProjectCard
            project={PROJECTS[2]}
            hovered={hoveredProject === PROJECTS[2].id}
            onEnter={() => setHoveredProject(PROJECTS[2].id)}
            onLeave={() => setHoveredProject(null)}
            onOpen={() => openProject(PROJECTS[2].id)}
            style={{ gridColumn: "2", gridRow: "2" }}
          />
          <ProjectCard
            project={PROJECTS[3]}
            hovered={hoveredProject === PROJECTS[3].id}
            onEnter={() => setHoveredProject(PROJECTS[3].id)}
            onLeave={() => setHoveredProject(null)}
            onOpen={() => openProject(PROJECTS[3].id)}
            style={{ gridColumn: "1 / 3", gridRow: "3" }}
          />
          <ProjectCard
            project={PROJECTS[4]}
            hovered={hoveredProject === PROJECTS[4].id}
            onEnter={() => setHoveredProject(PROJECTS[4].id)}
            onLeave={() => setHoveredProject(null)}
            onOpen={() => openProject(PROJECTS[4].id)}
            style={{ gridColumn: "1 / 3", gridRow: "4" }}
          />
        </div>

        {/* Mobile stacked */}
        <div className="flex flex-col gap-3 md:hidden">
          {PROJECTS.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              hovered={hoveredProject === p.id}
              onEnter={() => setHoveredProject(p.id)}
              onLeave={() => setHoveredProject(null)}
              onOpen={() => openProject(p.id)}
              style={{ height: "280px" }}
            />
          ))}
        </div>
      </section>

      {/* ── FEATURED: MASCOTAS ── */}
      <section className="relative overflow-hidden" style={{ minHeight: "90vh" }}>
        <img
          src={PETS_IMG}
          alt="Pet photography session"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />

        <div className="relative z-10 flex flex-col justify-end h-full min-h-[90vh] p-8 md:p-16 border-t border-white/10">
          <div className="mb-6">
            <span className="font-mono text-xs text-film-red tracking-[0.45em] uppercase">
              — Proyecto Destacado
            </span>
          </div>
          <h2
            className="font-display font-black uppercase text-white leading-none mb-10"
            style={{ fontSize: "clamp(3rem, 13vw, 11rem)" }}
          >
            PROYECTO
            <br />
            MASCOTAS
          </h2>
          <a
            href="https://guau-estudio.figma.site"
            className="self-start border border-white text-white font-display font-black text-xs tracking-[0.35em] uppercase px-10 py-4 hover:bg-white hover:text-black transition-all duration-300"
          >
            VER SESIONES PRIVADAS →
          </a>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="grid grid-cols-1 md:grid-cols-2 border-t border-zinc-900"
        style={{ minHeight: "100vh" }}
      >
        {/* Left: portrait */}
        <div className="relative overflow-hidden bg-zinc-950" style={{ minHeight: "420px" }}>
          <img
            src={ABOUT_IMG}
            alt="Photographer self-portrait"
            className="w-full h-full object-cover"
            style={{ filter: "grayscale(100%) contrast(1.15)" }}
          />
          {/* Scan lines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/25" />

          {/* Film edge label */}
          <div className="absolute bottom-4 left-4 font-mono text-[10px] text-zinc-600 tracking-widest">
            ILFORD HP5 PLUS · ASA 400
          </div>
        </div>

        {/* Right: text */}
        <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20 border-l border-zinc-900">
          <span className="font-mono text-xs text-film-red tracking-[0.4em] uppercase mb-8">
            — Sobre mí
          </span>
          <h2
            className="font-display font-black leading-none mb-8"
            style={{ fontSize: "clamp(2.2rem, 5vw, 5.5rem)" }}
          >
            hola soy
            <br />
            Verónica.
          </h2>
          <p className="font-editorial text-zinc-400 text-lg leading-relaxed mb-5">
            Formada en la Universidad Miguel Hernández de Elche (UMH) con especialización en Bellas Artes y Fotografía, combina una mirada artística profunda con la versatilidad técnica del trabajo comercial.
          </p>
          <p className="font-editorial italic text-zinc-500 leading-relaxed text-base">
            Su práctica transita entre lo documental y lo conceptual, capturando la esencia efímera de cada instante en película analógica. Trabaja con marcas gastronómicas, estudios de bienestar, espacios de interiorismo y particulares en toda la provincia de Alicante y alrededores.
          </p>

          <div className="mt-12 pt-8 border-t border-zinc-900 grid grid-cols-3 gap-6">
            {[
              { stat: "1", label: "años activa" },
              { stat: "¿?", label: "sesiones" },
              { stat: "VERSATIL", label: "formato" },
            ].map(({ stat, label }) => (
              <div key={stat}>
                <div className="font-display font-black text-3xl md:text-4xl text-film-red">{stat}</div>
                <div className="font-editorial italic text-zinc-600 text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PERSONAL WORK / SERIES ── */}
      <section id="series" className="py-20 border-t border-zinc-900 overflow-hidden">
        <div className="px-4 md:px-10 mb-12 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
          <h2
            className="font-display font-black uppercase leading-none"
            style={{ fontSize: "clamp(2.2rem, 7vw, 6.5rem)" }}
          >
            OBRA PERSONAL
            <br />
            <span className="text-zinc-700">/ SERIES</span>
          </h2>
          <span className="font-mono text-xs text-zinc-600 tracking-widest">005 series · analógico</span>
        </div>

        {/* Film strip container */}
        <div className="relative select-none">
          {/* Top sprocket rail */}
          <div className="bg-zinc-950 border-y border-zinc-800 py-2">
            <Sprockets count={32} />
          </div>

          {/* Filmstrip content */}
          <div
            ref={filmRef}
            className="flex overflow-x-auto scrollbar-hide bg-zinc-950 cursor-grab active:cursor-grabbing"
          >
            <div className="w-10 flex-shrink-0" />
            {SERIES.map((series) => (
              <div key={series.id} className="flex-shrink-0 group relative" style={{ width: "268px" }}>
                {/* Frame metadata */}
                <div className="flex items-center gap-3 px-4 py-2 border-r border-zinc-800">
                  <span className="font-mono text-[10px] text-zinc-600">{series.year}</span>
                  <div className="w-px h-3 bg-zinc-700" />
                  <span className="font-mono text-[10px] text-zinc-700 tracking-widest">{series.frames}</span>
                </div>

                {/* Image frame */}
                <div
                  className="relative overflow-hidden border-r border-zinc-800"
                  style={{ height: "380px" }}
                >
                  <img
                    src={series.img}
                    alt={`Serie: ${series.title}`}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 grayscale contrast-110 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:opacity-0 transition-opacity duration-400" />

                  {/* Title on hover */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <h3 className="font-display font-black text-2xl text-white uppercase">
                      {series.title}
                    </h3>
                  </div>
                </div>

                {/* Label */}
                <div className="px-4 py-3 border-r border-t border-zinc-800">
                  <h3 className="font-display font-black text-[11px] tracking-[0.35em] text-zinc-500 uppercase">
                    {series.labelTitle ?? series.title}
                  </h3>
                </div>
              </div>
            ))}
            <div className="w-10 flex-shrink-0" />
          </div>

          {/* Bottom sprocket rail */}
          <div className="bg-zinc-950 border-y border-zinc-800 py-2">
            <Sprockets count={32} />
          </div>
        </div>

        {/* Drag hint */}
        <p className="text-center font-mono text-[10px] text-zinc-700 tracking-widest mt-5">
          ← ARRASTRAR PARA EXPLORAR →
        </p>
      </section>

      {/* ── POLAROID TRANSITION ── */}
      <PolaroidTransition onNavigate={openAlbumDestination} />

      {/* ── SHOP BLOCK (thermal + split) ── */}
      <ShopBlock />

      {/* ── FOOTER ── */}
      <footer
        id="contact"
        className="relative overflow-hidden border-t border-zinc-900"
        style={{
          background: "linear-gradient(to bottom, #3D0000 0%, #1F0000 30%, #0A0000 70%, #000000 100%)",
        }}
      >
        {/* Vertical stripes bg */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,30,30,0.6) 60px, rgba(255,30,30,0.6) 61px)",
          }}
        />

        <div className="relative z-10 px-4 md:px-10 pt-24 pb-14">
          <h2
            className="font-display font-black uppercase leading-none mb-16"
            style={{ fontSize: "clamp(2.8rem, 11vw, 10rem)" }}
          >
            quieres conocer más sobre mi?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 pt-12 border-t border-white/10">
            {[
              {
                num: "01",
                label: "Email",
                value: "holaguauestudio@gmail.com",
                href: "mailto:holaguauestudio@gmail.com",
              },
              {
                num: "02",
                label: "Instagram",
                value: "@guau.estudio",
                href: "https://instagram.com",
              },
              {
                num: "03",
                label: "Telegram",
                value: "+34 694 435 387",
                href: "https://t.me",
              },
            ].map(({ num, label, value, href }) => (
              <a key={num} href={href} className="group flex items-start gap-4">
                <span className="font-mono text-xs text-zinc-700 pt-1 flex-shrink-0">{num}</span>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.35em] uppercase text-zinc-500 mb-2">
                    {label}
                  </div>
                  <div className="font-editorial text-xl group-hover:text-film-red transition-colors duration-200">
                    {value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-t border-white/10 pt-8">
            <div className="font-display font-black text-xl tracking-[0.2em] uppercase">
              VERO PHOTO
            </div>
            <div className="flex flex-col md:items-end gap-1">
              <p className="font-editorial italic text-zinc-600 text-sm">
                Basada en Alicante, España
              </p>
              <p className="font-mono text-[10px] text-zinc-700 tracking-widest">
                © 2024 · TODOS LOS DERECHOS RESERVADOS
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
