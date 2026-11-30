import React from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { LINKS, PAST_EDITION } from "../data";
import { Eyebrow, GithubIcon, InstagramIcon, isPlaceholder, Ph, Reveal, SpotCard } from "./Primitives";

/* ───────────────────────── CONTACTO Y ALIANZAS ───────────────────────── */

export function Contacto() {
  const channels = [
    { href: LINKS.instagram, icon: InstagramIcon, label: "Instagram", hint: "@joingexclub" },
    { href: LINKS.github, icon: GithubIcon, label: "GitHub", hint: "GexStudio-Team" },
    { href: LINKS.email, icon: Mail, label: "Correo", hint: "gexstudioteam@gmail.com" },
    {
      href: LINKS.discord,
      icon: MessageCircle,
      label: "Servidor de Discord",
      hint: isPlaceholder(LINKS.discord) ? "Pendiente de enlace real" : "Canales, voz y eventos",
      pending: isPlaceholder(LINKS.discord),
    },
  ];

  return (
    <section id="contacto" className="relative overflow-hidden px-6 py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0078FF]/[.06] blur-[120px]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal><div className="flex justify-center"><Eyebrow index="06">Contacto y alianzas</Eyebrow></div></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-8 text-5xl font-extrabold leading-[.95] tracking-[-.05em] text-white sm:text-7xl">
            Construimos GexClub <span className="bg-gradient-to-r from-[#0078FF] to-[#6018F0] bg-clip-text text-transparent">con aliados.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/55">
            Estamos abiertos a jóvenes, mentores, instituciones y aliados que creen en el talento tecnológico.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ href, icon: Icon, label, hint, pending }, i) => (
            <Reveal key={label} delay={200 + i * 80}>
              <a
                href={pending ? undefined : href}
                target={!pending && href && href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-disabled={pending || undefined}
                className={`block h-full ${pending ? "cursor-not-allowed" : ""}`}
              >
                <SpotCard className="group flex h-full items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white/80">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-white">{label}</div>
                      <div className={`text-xs ${pending ? "text-amber-300/70" : "text-white/40"}`}>{hint}</div>
                    </div>
                  </div>
                  {pending ? (
                    <span className="mono text-[10px] uppercase tracking-widest text-amber-300/70">Pendiente</span>
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  )}
                </SpotCard>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={520}>
          <p className="mt-10 text-sm text-white/45">
            <span className="text-white/60">Mentores, jurado y aliados:</span> <Ph>{PAST_EDITION.partners}</Ph>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
