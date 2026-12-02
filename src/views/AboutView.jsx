import React, { useEffect } from "react";
import { ArrowUpRight, Compass, Eye, HeartHandshake, Plus, Rocket, ShieldCheck, Sparkles, Target, Users, Wrench } from "lucide-react";
import { ABOUT, FAQS, PROJECTS, TEAM } from "../data";
import { Reveal, SpotCard } from "../components/Primitives";
import { SubPage } from "./SubPage";

/* ───────────────────────── NOSOTROS ─────────────────────────
 * Quiénes somos, misión, visión, filosofía, valores, manifiesto y la comunidad en detalle.
 * Equivale a /about y /community del sitio oficial. Se abre con #nosotros.
 */

const VALUE_ICONS = [Target, HeartHandshake, Wrench, ShieldCheck];

function Label({ children }) {
  return <span className="mono text-[11px] uppercase tracking-[.2em] text-[#0078FF]">&lt;{children} /&gt;</span>;
}

export function AboutView({ focus = null }) {
  useEffect(() => {
    if (!focus) return;
    requestAnimationFrame(() => document.getElementById(focus)?.scrollIntoView({ block: "start" }));
  }, [focus]);

  const stats = [
    ["Comunidad", "En crecimiento"],
    [String(PROJECTS.length).padStart(2, "0"), "Proyectos en el vault"],
    ["01", "Hackatón realizado"],
    [String(TEAM.length).padStart(2, "0"), "Fundadores"],
  ];

  return (
    <SubPage title="Sobre nosotros" docTitle="Sobre nosotros" back="#ecosistema" backLabel="Volver al ecosistema" index="P.04" eyebrow="Nosotros" lead={ABOUT.lead}>
      {/* Quiénes somos + cifras */}
      <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Reveal>
          <SpotCard className="h-full p-7 sm:p-10">
            <Label>quienes_somos</Label>
            {ABOUT.who.map((p) => <p key={p} className="mt-5 text-[17px] leading-relaxed text-white/70">{p}</p>)}
          </SpotCard>
        </Reveal>
        <Reveal delay={80}>
          <div className="grid h-full grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[.07] bg-white/[.07]">
            {stats.map(([v, k]) => (
              <div key={k} className="flex flex-col justify-end bg-[#04060f] p-6">
                <div className="text-3xl font-bold tracking-tight text-white">{v}</div>
                <div className="mono mt-1 text-[10px] uppercase tracking-[.15em] text-white/40">{k}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Misión, visión y filosofía */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {[[Compass, "mision", ABOUT.mission], [Eye, "vision", ABOUT.vision], [Sparkles, "filosofia", ABOUT.philosophy]].map(([Icon, tag, text], i) => (
          <Reveal key={tag} delay={i * 80}>
            <SpotCard className="h-full p-7 sm:p-8">
              <div className="flex items-center justify-between"><Label>{tag}</Label><Icon className="h-5 w-5 text-[#9DB8FF]" /></div>
              <p className="mt-5 text-[15px] leading-relaxed text-white/70">{text}</p>
            </SpotCard>
          </Reveal>
        ))}
      </div>

      {/* Valores */}
      <h2 className="mt-24 text-3xl font-bold tracking-[-.03em] text-white sm:text-5xl">Nuestra filosofía <span className="text-white/35">en cuatro reglas.</span></h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT.values.map(([title, text], i) => {
          const Icon = VALUE_ICONS[i];
          return (
            <Reveal key={title} delay={i * 60}>
              <SpotCard className="h-full p-7">
                <Icon className="h-6 w-6 text-[#0078FF]" strokeWidth={1.6} />
                <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{text}</p>
              </SpotCard>
            </Reveal>
          );
        })}
      </div>

      {/* Manifiesto */}
      <Reveal>
        <div className="relative mt-4 overflow-hidden rounded-3xl border border-[#0078FF]/30 p-8 sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(0,120,255,.30),transparent_50%),radial-gradient(ellipse_at_85%_90%,rgba(96,24,240,.28),transparent_50%)]" />
          <div className="relative">
            <Label>manifiesto</Label>
            <p className="mt-6 text-3xl font-extrabold uppercase leading-[.95] tracking-[-.04em] text-white sm:text-5xl">{ABOUT.manifesto}</p>
            <p className="mt-6 max-w-xl text-white/60">{ABOUT.manifestoNote}</p>
          </div>
        </div>
      </Reveal>

      {/* Comunidad en detalle */}
      <h2 id="comunidad-detalle" className="mt-24 text-3xl font-bold tracking-[-.03em] text-white sm:text-5xl">Una comunidad <span className="text-white/35">para crear.</span></h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/55">{ABOUT.invitation}</p>
      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Reveal>
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-3xl border border-white/[.08] bg-black">
            <video src="/brand/video-comunidad.mp4" poster="/brand/red-de-pares.jpg" autoPlay loop muted playsInline
              className="absolute inset-0 h-full w-full object-cover" aria-label="Video de la comunidad Gex Club" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#01020A] to-transparent" />
            <span className="mono absolute bottom-5 left-5 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[.22em] text-white/70">
              <span className="blink h-1.5 w-1.5 rounded-full bg-[#0078FF]" /> Gex Club · comunidad
            </span>
          </div>
        </Reveal>
        <div className="grid gap-4">
          {ABOUT.community.map(([title, text], i) => (
            <Reveal key={title} delay={i * 70}>
              <SpotCard className="flex items-start gap-5 p-6">
                <span className="mono text-2xl font-bold text-[#0078FF]/70">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-1 text-sm text-white/55">{text}</p></div>
              </SpotCard>
            </Reveal>
          ))}
          <Reveal delay={240}>
            <SpotCard className="overflow-hidden">
              <div className="grid sm:grid-cols-[140px_1fr]">
                <img src="/brand/red-de-pares.jpg" alt="Jóvenes de la comunidad trabajando juntos" className="h-full max-h-48 w-full object-cover sm:max-h-none" />
                <div className="p-6">
                  <div className="flex items-center gap-2"><Users className="h-4 w-4 text-[#0078FF]" /><Label>red_de_pares</Label></div>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{ABOUT.peers}</p>
                </div>
              </div>
            </SpotCard>
          </Reveal>
        </div>
      </div>

      {/* Preguntas frecuentes */}
      <h2 id="faq" className="mt-24 scroll-mt-28 text-3xl font-bold tracking-[-.03em] text-white sm:text-5xl">Preguntas <span className="text-white/35">frecuentes.</span></h2>
      <div className="mt-10 divide-y divide-white/[.07] overflow-hidden rounded-3xl border border-white/[.07]">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group bg-white/[.01] px-6 py-5 open:bg-white/[.025] sm:px-8">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium text-white [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="h-4 w-4 shrink-0 text-[#0078FF] transition group-open:rotate-45" />
            </summary>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/60">{a}</p>
          </details>
        ))}
      </div>

      {/* Cierre */}
      <div className="mt-16 flex flex-wrap gap-3">
        <a href="#comunidad" className="inline-flex items-center gap-2 rounded-full bg-[#0078FF] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2f9bff]">
          <Rocket className="h-4 w-4" /> Súmate a la comunidad
        </a>
        <a href="#proyectos" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/30">
          Ver el vault de proyectos <ArrowUpRight className="h-4 w-4" />
        </a>
        <a href="#contacto" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/30">
          ¿Otra pregunta? Contáctanos <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </SubPage>
  );
}
