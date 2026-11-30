import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TEAM } from "../data";
import { Eyebrow, Reveal, SpotCard } from "./Primitives";

/* ───────────────────────── EQUIPO FUNDADOR ───────────────────────── */

export function Equipo() {
  return (
    <section id="equipo" className="relative px-6 py-28 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal><Eyebrow index="05">Equipo fundador</Eyebrow></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 max-w-3xl text-4xl font-bold tracking-[-.04em] text-white sm:text-6xl">
            Las personas que están <span className="text-white/35">construyendo GexClub.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/55">
            Gex Club nace de GexStudio Team: un grupo de jóvenes creadores que diseñan, desarrollan y acompañan la comunidad.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={160 + i * 80}>
              <SpotCard className="flex h-full flex-col gap-4 p-7 sm:p-8">
                <span className="mono text-[11px] uppercase tracking-[.2em] text-[#0078FF]">{member.role}</span>
                <h3 className="text-2xl font-semibold tracking-[-.02em] text-white">{member.name}</h3>
                <p className="text-[15px] leading-relaxed text-white/55">{member.desc}</p>
                <a
                  href={`#${member.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#9DB8FF] transition hover:text-white"
                >
                  Ver perfil y proyectos <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </SpotCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320}>
          <p className="mono mt-10 text-[11px] uppercase tracking-[.2em] text-white/35">
            Próximamente: más desarrolladores, mentores y aliados de GexStudio Team.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
