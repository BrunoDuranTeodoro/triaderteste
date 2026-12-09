import { Link } from "react-router";
import { ArrowRight, Code2, LayoutTemplate, ShieldCheck } from "lucide-react";
import { Eyebrow, Reveal } from "../components/ui";
import { services } from "../lib/content";

export const serviceIcons = { wordpress: ShieldCheck, sites: LayoutTemplate, sistemas: Code2 };

/* Três frentes em cards limpos: ícone, título, texto, itens e link */
export function Services() {
  return (
    <section id="servicos" className="section-y relative scroll-mt-20 border-t border-white/8">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index="02">O que fazemos</Eyebrow>
            <h2 className="display mt-8 max-w-[16ch] text-[clamp(36px,5vw,64px)]">A Tríader resolve isso para você.</h2>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-snow/60">
            Três frentes que cuidamos para que você foque no que realmente importa: o seu negócio.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id];
            return (
              <Reveal key={s.id} delay={i * 0.08} className="h-full">
                <Link
                  to={`/servicos/${s.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-white/8 bg-ink-2 p-8 transition-colors duration-300 hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl border border-white/10 text-snow/70 transition-colors group-hover:border-accent/60 group-hover:text-accent">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-snow/30">0{i + 1}</span>
                  </div>
                  <p className="eyebrow mt-10 text-snow/45">{s.tag}</p>
                  <h3 className="mt-3 text-[28px] font-medium leading-tight tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-snow/55">{s.text}</p>
                  <ul className="mt-8 flex-1 border-t border-white/8">
                    {s.bullets.map((b) => (
                      <li key={b} className="border-b border-white/8 py-3 text-[14px] text-snow/70">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-snow">
                    Conhecer
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Mídia de cada serviço nas páginas internas: foto real ou um painel tipográfico */
const media: Record<string, { src: string; alt: string; pos: string } | undefined> = {
  wordpress: { src: "/images/team-support.jpg", alt: "Atendimento humano do time Tríader com cliente", pos: "object-[62%_center]" },
  sites: { src: "/images/team-developer.jpg", alt: "Desenvolvedor da Tríader trabalhando em um site", pos: "object-[70%_center]" },
};

export function ServiceMedia({ id }: { id: string }) {
  const m = media[id];
  if (m) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
        <img src={m.src} alt={m.alt} loading="lazy" className={`absolute inset-0 size-full object-cover ${m.pos}`} />
      </div>
    );
  }
  return (
    <div className="flex aspect-[4/3] flex-col justify-between rounded-[24px] border border-white/8 bg-ink-2 p-8 sm:p-10">
      <p className="eyebrow text-snow/40">Em produção</p>
      <div>
        <p className="display text-[clamp(64px,8vw,112px)]">14</p>
        <p className="mt-2 text-[17px] text-snow/70">sistemas sob medida rodando todos os dias</p>
      </div>
      <p className="text-[14px] leading-relaxed text-snow/45">UFSCar · UNICAMP · USP · Prefeitura de São Carlos · Cultura Inglesa · Tecumseh</p>
    </div>
  );
}
