import React, { useState } from "react";
import { ArrowUpRight, Terminal, UserRound } from "lucide-react";
import { PROJECTS, TEAM } from "../data";
import { GithubIcon, Reveal, SpotCard } from "../components/Primitives";
import { SubPage } from "./SubPage";

/* ───────────────────────── VAULT DE PROYECTOS ─────────────────────────
 * #proyectos → listado con filtros. #proyecto-<slug> → ficha del proyecto.
 */

const FILTERS = [
  ["todos", "Todos"],
  ["software", "Software"],
  ["videojuego", "Videojuegos"],
];

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);

function Cover({ project, tall = false }) {
  const [a, b] = project.accent;
  return (
    <div className={`relative overflow-hidden ${tall ? "min-h-[260px] sm:min-h-[320px]" : "h-40"}`}
      style={{ background: `radial-gradient(120% 120% at 10% 0%, ${a}55, transparent 55%), radial-gradient(100% 100% at 100% 100%, ${b}40, transparent 55%), #050713` }}>
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(157,184,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(157,184,255,.12)_1px,transparent_1px)] [background-size:28px_28px]" />
      <img src="/brand/gex-mark-dark-square.png" alt="" aria-hidden
        className={`absolute mix-blend-screen opacity-70 ${tall ? "-bottom-10 -right-6 h-72 w-72" : "-bottom-6 -right-4 h-32 w-32"}`} />
      <span className="mono absolute left-5 top-5 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[10px] uppercase tracking-[.2em] text-white/70 backdrop-blur">
        {project.category === "videojuego" ? "Videojuego" : "Software"}
      </span>
    </div>
  );
}

export function ProjectsView() {
  const [filter, setFilter] = useState("todos");
  const list = filter === "todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <SubPage title="Proyectos" docTitle="Vault de proyectos" back="#ecosistema" backLabel="Volver al ecosistema"
      index="P.02" eyebrow="El vault"
      lead="La prueba de que la excelencia no es una promesa: es un repositorio. Software y videojuegos construidos por GexStudio Team.">
      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
        {FILTERS.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={filter === key} onClick={() => setFilter(key)}
            className={`mono rounded-full border px-4 py-2 text-[11px] uppercase tracking-wider transition ${
              filter === key ? "border-[#0078FF] bg-[#0078FF]/15 text-white" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60}>
            <a href={`#proyecto-${p.slug}`} className="group block h-full">
              <SpotCard className="flex h-full flex-col overflow-hidden">
                <Cover project={p} />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h2 className="text-lg font-semibold leading-tight tracking-[-.01em] text-white">{p.name}</h2>
                  <p className="text-sm leading-relaxed text-white/55">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="mono rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/45">{t}</span>
                    ))}
                  </div>
                  <span className="mono inline-flex items-center gap-1.5 pt-2 text-[11px] uppercase tracking-wider text-[#9DB8FF] group-hover:text-white">
                    Ver proyecto <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </SpotCard>
            </a>
          </Reveal>
        ))}
      </div>
    </SubPage>
  );
}

export function ProjectView({ project }) {
  const dev = TEAM.find((m) => m.slug === project.developer);
  return (
    <SubPage docTitle={project.name} back="#proyectos" backLabel="Volver a proyectos" index="P.02" eyebrow="El vault">
      <section className="mt-8 overflow-hidden rounded-[2rem] border border-white/[.07]">
        <div className="relative">
          <Cover project={project} tall />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-12">
            <h1 className="gx-fade max-w-3xl text-4xl font-extrabold uppercase leading-[.92] tracking-[-.04em] text-white sm:text-6xl">{project.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">{project.description}</p>
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,.6fr)]">
        <SpotCard className="p-7 sm:p-10">
          <span className="mono text-[11px] uppercase tracking-[.2em] text-[#0078FF]">&lt;sobre_el_proyecto /&gt;</span>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/75">{project.longDescription}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="mono rounded-full border border-white/10 px-3 py-1.5 text-[10.5px] uppercase tracking-wider text-white/55">{t}</span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={project.repoUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0078FF] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2f9bff]">
              <GithubIcon className="h-4 w-4" /> Ver repositorio
            </a>
            {project.internal === "gexos" && (
              <a href="#gexos" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/30">
                <Terminal className="h-4 w-4" /> Probar GEX_OS aquí
              </a>
            )}
          </div>
        </SpotCard>

        {dev && (
          <SpotCard className="p-7 sm:p-8">
            <UserRound className="h-7 w-7 text-[#0078FF]" />
            <p className="mono mt-5 text-[10.5px] uppercase tracking-[.2em] text-white/40">Desarrollador</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-.02em] text-white">{dev.name}</h2>
            <p className="mt-1 text-sm text-white/50">{dev.role}</p>
            <a href={`#${dev.slug}`} className="mono mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#9DB8FF] hover:text-white">
              Ver perfil <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </SpotCard>
        )}
      </div>
    </SubPage>
  );
}
