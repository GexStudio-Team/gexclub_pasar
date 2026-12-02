import React, { useEffect, useState } from "react";
import { BajaNotice } from "./components/BajaNotice";
import { Comunidad } from "./components/Comunidad";
import { Contacto } from "./components/Contacto";
import { Ecosistema } from "./components/Ecosistema";
import { Equipo } from "./components/Equipo";
import { Footer } from "./components/Footer";
import { FounderPage, founderBySlug } from "./components/FounderPage";
import { GiantWord } from "./components/Primitives";
import { Hackatones } from "./components/Hackatones";
import { Hero } from "./components/Hero";
import { LiquidForge } from "./components/LiquidForge";
import { Navbar } from "./components/Navbar";
import { AboutView } from "./views/AboutView";
import { GexOSView } from "./views/GexOSView";
import { ProjectView, ProjectsView, projectBySlug } from "./views/ProjectsView";

/* ───────────────────────── RUTAS POR HASH ─────────────────────────
 * Vistas ocultas (no son secciones del landing; se abren desde botones en las tarjetas):
 *   #duvan-altamar, #brandon-carranza   perfil del fundador
 *   #proyectos, #proyecto-<slug>        vault de proyectos y ficha de cada uno
 *   #gexos                              terminal GEX_OS
 *   #nosotros, #faq                     sobre nosotros, comunidad y preguntas frecuentes
 * Cualquier otro hash (#equipo, #hackatones…) muestra el landing y baja a esa sección.
 */
const readHash = () => decodeURIComponent(window.location.hash.replace(/^#/, ""));

function useHash() {
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const on = () => setHash(readHash());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function resolveView(hash) {
  const member = founderBySlug(hash);
  if (member) return <FounderPage member={member} />;
  if (hash === "proyectos") return <ProjectsView />;
  if (hash.startsWith("proyecto-")) {
    const project = projectBySlug(hash.slice("proyecto-".length));
    if (project) return <ProjectView key={project.slug} project={project} />;
  }
  if (hash === "gexos") return <GexOSView />;
  if (hash === "nosotros" || hash === "faq") return <AboutView key={hash} focus={hash === "faq" ? "faq" : null} />;
  return null;
}

/* ───────────────────────── APP ───────────────────────── */

export default function GexClubV2() {
  const hash = useHash();
  const view = resolveView(hash);
  const isView = Boolean(view);

  // Al volver de una vista oculta, la sección del hash aún no existía: se baja a ella después de montar.
  const [wasView, setWasView] = useState(isView);
  useEffect(() => {
    if (isView) { setWasView(true); return; }
    if (!wasView) return;
    setWasView(false);
    requestAnimationFrame(() => {
      const el = hash && document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo(0, 0);
    });
  }, [isView, hash, wasView]);

  return (
    <div className="gx relative min-h-screen overflow-x-clip bg-[#01020A] text-white antialiased">
      {/* iluminación ambiental */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#0078FF]/[.08] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-[#9DB8FF]/[.025] blur-[140px]" />
      </div>

      <Navbar key={isView ? "vista" : "inicio"} />
      {isView ? view : (
        <main className="relative">
          <Hero />
          <GiantWord text="GEXCLUB" speed={0.28} className="-mt-[4vw]" />
          <Ecosistema />
          <LiquidForge />
          <Hackatones />
          <Comunidad />
          <Equipo />
          <Contacto />
        </main>
      )}
      <Footer />
      <BajaNotice />
    </div>
  );
}
