import React, { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Code2, Crown, Link2, Mail, Terminal } from "lucide-react";
import { TEAM } from "../data";
import { Eyebrow, GithubIcon, InstagramIcon, Reveal, SpotCard } from "./Primitives";

/* ───────────────────────── PERFIL DE FUNDADOR ─────────────────────────
 * Vista propia de cada integrante del equipo fundador. Se abre con el hash #<slug>
 * (por ejemplo #duvan-altamar) y vuelve a la página principal con #equipo.
 */

export const founderBySlug = (slug) => TEAM.find((m) => m.slug === slug);

const LINK_ICONS = { instagram: InstagramIcon, github: GithubIcon, linkedin: Link2, email: Mail };

function BackLink() {
  return (
    <a href="#equipo" className="mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[.2em] text-[#9DB8FF] transition hover:-translate-x-1 hover:text-white">
      <ArrowLeft className="h-4 w-4" /> Volver al equipo
    </a>
  );
}

function Badge({ icon: Icon, children }) {
  return (
    <span className="mono inline-flex items-center gap-2 rounded-full border border-[#0078FF]/40 bg-[#0078FF]/10 px-3 py-1.5 text-[10.5px] uppercase tracking-[.2em] text-[#9DB8FF]">
      <Icon className="h-3.5 w-3.5 text-[#0078FF]" /> {children}
    </span>
  );
}

function Tag({ children }) {
  return <span className="mono text-[11px] uppercase tracking-[.2em] text-[#0078FF]">&lt;{children} /&gt;</span>;
}

function Links({ links }) {
  return (
    <div className="flex flex-col gap-2">
      {links.map(({ type, label, href }) => {
        const Icon = LINK_ICONS[type] || ArrowUpRight;
        const external = href.startsWith("http");
        return (
          <a key={href} href={href} target={external ? "_blank" : undefined} rel="noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-white/[.07] px-4 py-3 text-[15px] text-white/80 transition hover:border-[#0078FF]/50 hover:text-white">
            <Icon className="h-4 w-4 text-[#0078FF]" />
            <span className="min-w-0 flex-1 truncate">{label}</span>
            <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
        );
      })}
    </div>
  );
}

function Hero({ member, badge }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/[.07] bg-white/[.015] p-7 sm:p-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_15%,rgba(0,120,255,.35),transparent_45%),radial-gradient(ellipse_at_88%_10%,rgba(96,24,240,.32),transparent_45%),radial-gradient(ellipse_at_60%_100%,rgba(157,184,255,.12),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0078FF]/70 to-transparent" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          {badge}
          <h1 className="gx-fade mt-6 text-5xl font-extrabold uppercase leading-[.9] tracking-[-.05em] text-white sm:text-7xl">{member.name}</h1>
          <p className="mono mt-5 text-[12px] uppercase tracking-[.22em] text-[#9DB8FF]">{member.role}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">{member.intro}</p>
        </div>
        {member.photo && (
          <div className="relative mx-auto h-48 w-48 shrink-0 sm:h-60 sm:w-60">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-[#0078FF] to-[#6018F0] opacity-40 blur-2xl" />
            <img src={member.photo} alt={`Foto de ${member.name}`} className="relative h-full w-full rounded-full border border-white/15 object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

function ListCard({ tag, items, marker }) {
  return (
    <SpotCard className="h-full p-7 sm:p-8">
      <Tag>{tag}</Tag>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/75">
            <span className="mono shrink-0 select-none text-[#0078FF]">{marker}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </SpotCard>
  );
}

function FounderProfile({ member }) {
  return (
    <>
      <Hero member={member} badge={<Badge icon={Crown}>Fundador</Badge>} />

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Reveal><ListCard tag="quien_es" items={member.roles} marker=">_" /></Reveal>
          <Reveal delay={80}><ListCard tag="liderazgo" items={member.leadership} marker="◆" /></Reveal>
          <Reveal delay={120} className="sm:col-span-2"><ListCard tag="tecnologia" items={member.tech} marker="//" /></Reveal>
          <Reveal delay={160}>
            <SpotCard className="h-full p-7 sm:p-8">
              <Tag>showcase</Tag>
              <div className="mt-6 flex flex-wrap gap-2">
                {member.showcase.map((s, i) => (
                  <span key={s} className={`mono rounded-full border px-3 py-1.5 text-[10.5px] uppercase tracking-wider ${i === 0 ? "border-[#0078FF]/50 bg-[#0078FF]/10 text-[#9DB8FF]" : "border-white/10 text-white/50"}`}>{s}</span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/50">Autor de la terminal interactiva GEX_OS, desarrollada a mano y embebida en la web oficial.</p>
            </SpotCard>
          </Reveal>
          <Reveal delay={200}>
            <SpotCard className="h-full p-7 sm:p-8">
              <Tag>redes</Tag>
              <div className="mt-6"><Links links={member.links} /></div>
            </SpotCard>
          </Reveal>
          <Reveal delay={240} className="sm:col-span-2">
            <SpotCard className="p-7 sm:p-8">
              <Tag>acerca</Tag>
              <p className="mt-6 text-[17px] leading-relaxed text-white/65">{member.about}</p>
            </SpotCard>
          </Reveal>
        </div>

        <Reveal delay={120} className="h-full">
          <div className="relative h-full min-h-[480px] overflow-hidden rounded-3xl border border-[#0078FF]/40 bg-black shadow-[0_0_60px_-10px_rgba(0,120,255,.45)]">
            <video
              src={member.video}
              poster={member.photo}
              autoPlay loop muted playsInline
              className="absolute inset-0 h-full w-full object-cover"
              aria-label={`Video de presentación de ${member.name}`}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#01020A] to-transparent" />
            <span className="mono absolute bottom-5 left-5 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[.22em] text-white/70">
              <span className="blink h-1.5 w-1.5 rounded-full bg-[#0078FF]" /> Presentación del fundador
            </span>
          </div>
        </Reveal>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <a href="https://gexclub.novatechdevelopment.com/gexos/" target="_blank" rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-[#0078FF] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2f9bff]">
          <Terminal className="h-4 w-4" /> Abrir GEX_OS <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a href="https://gexclub.novatechdevelopment.com/projects/" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/30">
          Ver el vault de proyectos <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </>
  );
}

function CofounderProfile({ member }) {
  return (
    <>
      <Hero member={member} badge={<Badge icon={Code2}>Co-fundador</Badge>} />

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]">
        <Reveal>
          <SpotCard className="h-full p-7 sm:p-10">
            <div className="mono flex items-center gap-2 text-[11px] uppercase tracking-[.2em] text-[#0078FF]">
              <Terminal className="h-4 w-4" /> Actividad pública en GitHub
            </div>
            <ol className="mt-8 space-y-9 border-l border-[#0078FF]/40 pl-6">
              {member.timeline.map((item) => (
                <li key={item.url} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#01020A] bg-[#0078FF] shadow-[0_0_12px_rgba(0,120,255,.8)]" />
                  <p className="mono text-[10.5px] uppercase tracking-[.2em] text-[#9DB8FF]">{item.date}</p>
                  <h2 className="mt-2 text-xl font-bold uppercase tracking-[-.01em] text-white">{item.title}</h2>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/55">{item.detail}</p>
                  <a href={item.url} target="_blank" rel="noreferrer" className="mono mt-3 inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#0078FF] hover:underline">
                    Ver commit <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ol>
          </SpotCard>
        </Reveal>
        <Reveal delay={100}>
          <SpotCard className="h-full p-7 sm:p-8">
            <Tag>conectar</Tag>
            <div className="mt-6"><Links links={member.links} /></div>
          </SpotCard>
        </Reveal>
      </div>
    </>
  );
}

export function FounderPage({ member }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = `${member.name} · GexClub`;
    return () => { document.title = prev; };
  }, [member]);

  const others = TEAM.filter((m) => m.slug !== member.slug);
  return (
    <main className="relative px-6 pb-24 pt-32 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <BackLink />
          <Eyebrow index="05">Equipo fundador</Eyebrow>
        </div>
        <div className="mt-8">
          {member.kind === "founder" ? <FounderProfile member={member} /> : <CofounderProfile member={member} />}
        </div>

        {others.length > 0 && (
          <div className="mt-16 border-t border-white/[.07] pt-10">
            <p className="mono text-[11px] uppercase tracking-[.2em] text-white/40">También en el equipo</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {others.map((m) => (
                <a key={m.slug} href={`#${m.slug}`} className="group inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-white/80 transition hover:border-[#0078FF]/60 hover:text-white">
                  {m.name} <span className="text-white/35">· {m.role}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
