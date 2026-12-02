import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "../components/Primitives";

/* ───────────────────────── PLANTILLA DE VISTA OCULTA ─────────────────────────
 * Las vistas que no forman parte del landing (proyectos, GEX_OS, nosotros, FAQ) comparten
 * este marco: enlace de regreso, etiqueta de sección, título y entrada desde arriba.
 */

export function SubPage({ title, docTitle, back, backLabel, index, eyebrow, lead, children, wide = false }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = `${docTitle || title} · GexClub`;
    return () => { document.title = prev; };
  }, [title, docTitle]);

  return (
    <main className="relative px-6 pb-24 pt-32 sm:pt-36">
      <div className={`mx-auto ${wide ? "max-w-7xl" : "max-w-6xl"}`}>
        <div className="flex items-center justify-between gap-4">
          <a href={back} className="mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[.2em] text-[#9DB8FF] transition hover:-translate-x-1 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {backLabel}
          </a>
          {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        </div>
        {title && (
          <header className="mt-10 max-w-4xl">
            <h1 className="gx-fade text-5xl font-extrabold uppercase leading-[.9] tracking-[-.05em] text-white sm:text-7xl">{title}</h1>
            {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </main>
  );
}

/** Botón discreto que abre una vista oculta desde una tarjeta del landing. */
export function ViewLink({ href, children, icon: Icon }) {
  return (
    <a href={href}
      className="group mono inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[10.5px] uppercase tracking-[.18em] text-white/70 transition hover:border-[#0078FF]/60 hover:bg-[#0078FF]/10 hover:text-white">
      {Icon && <Icon className="h-3.5 w-3.5 text-[#0078FF]" />}
      {children}
      <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
    </a>
  );
}
