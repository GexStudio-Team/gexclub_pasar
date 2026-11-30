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

/* ───────────────────────── RUTAS POR HASH ─────────────────────────
 * #duvan-altamar o #brandon-carranza abren el perfil del fundador.
 * Cualquier otro hash (#equipo, #hackatones…) muestra la página principal y baja a esa sección.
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

/* ───────────────────────── APP ───────────────────────── */

export default function GexClubV2() {
  const hash = useHash();
  const member = founderBySlug(hash);

  // Al volver de un perfil, la sección del hash aún no existía: se baja a ella después de montar.
  const [wasProfile, setWasProfile] = useState(Boolean(member));
  useEffect(() => {
    if (member) { setWasProfile(true); return; }
    if (!wasProfile) return;
    setWasProfile(false);
    requestAnimationFrame(() => {
      const el = hash && document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo(0, 0);
    });
  }, [member, hash, wasProfile]);

  return (
    <div className="gx relative min-h-screen overflow-x-clip bg-[#01020A] text-white antialiased">
      {/* iluminación ambiental */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#0078FF]/[.08] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-[#9DB8FF]/[.025] blur-[140px]" />
      </div>

      <Navbar key={member ? "perfil" : "inicio"} />
      {member ? (
        <FounderPage member={member} />
      ) : (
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
