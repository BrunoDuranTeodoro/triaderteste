import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button, Eyebrow, Reveal } from "../components/ui";
import { services } from "../lib/content";

/* Clientes reais mostrados no painel de cada frente (nomes do portfólio em content.ts) */
const featured: Record<string, string[]> = {
  wordpress: ["Safest", "Tracking Trade", "Tríplos Tecnologia", "Betim Futebol"],
  sites: ["Abra Cadabra", "Luminem", "GTPlan", "CCS Advocacia Digital"],
  sistemas: ["ERPós", "EUF — IFSC/USP", "Prefeitura de São Carlos", "SGE — Cultura Inglesa"],
};

type Svc = (typeof services)[number];

/* Painel do serviço escolhido: a promessa, clientes reais e o caminho para a página */
function Panel({ s, id }: { s: Svc; id: string }) {
  const projects = s.portfolio.items.filter((p) => featured[s.id]?.includes(p.name));
  return (
    <div id={id} role="tabpanel" aria-labelledby={`svc-tab-${s.id}`} className="flex h-full flex-col">
      <h3 className="text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.03em]">{s.title}</h3>
      <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-snow/60">{s.text}</p>

      <p className="mt-10 text-[14px] text-snow/45">{s.portfolio.title}</p>
      <ul className="mt-4 grid grid-cols-1 gap-x-8 border-t border-white/8 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.name} className="border-b border-white/8 py-4">
            <p className="text-[16px] font-medium text-snow">{p.name}</p>
            <p className="mt-1 text-[13px] text-snow/45">{p.category}</p>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-10">
        <Button href={`/servicos/${s.slug}`} open>
          Conhecer o serviço
        </Button>
      </div>
    </div>
  );
}

/*
 * Índice das três frentes: os nomes dos serviços em tipografia grande, um embaixo do outro.
 * Passar o mouse, focar ou tocar em um nome mostra ao lado (no celular, logo abaixo)
 * o que ele resolve e para quem já fazemos. A barra azul acompanha o serviço escolhido.
 */
export function Services() {
  const [active, setActive] = useState(services[0].id);
  const reduce = useReducedMotion();
  const current = services.find((s) => s.id === active) ?? services[0];
  const fade = reduce
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] as const },
      };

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

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div role="tablist" aria-label="Serviços da Tríader" className="border-b border-white/8 lg:col-span-7">
            {services.map((s) => {
              const on = s.id === active;
              return (
                <div key={s.id}>
                  <button
                    id={`svc-tab-${s.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="svc-panel svc-panel-mobile"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)}
                    onFocus={() => setActive(s.id)}
                    onClick={() => setActive(s.id)}
                    className="relative block w-full border-t border-white/8 py-7 pl-6 text-left outline-offset-4 sm:py-9 sm:pl-8"
                  >
                    {on && (
                      <motion.span
                        layoutId="svc-bar"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                        className="absolute inset-y-0 left-0 w-[3px] bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`block text-[clamp(32px,4.4vw,60px)] font-semibold leading-[1.02] tracking-[-0.045em] transition-colors duration-300 ${
                        on ? "text-snow" : "text-snow/25 hover:text-snow/55"
                      }`}
                    >
                      {s.tag}
                    </span>
                    <span
                      className={`mt-3 block text-[15px] transition-colors duration-300 ${on ? "text-snow/60" : "text-snow/30"}`}
                    >
                      {s.menu}
                    </span>
                  </button>

                  {/* celular / tablet: o painel abre logo abaixo do serviço tocado */}
                  {on && (
                    <div className="pb-10 pl-6 sm:pl-8 lg:hidden">
                      <Panel s={s} id="svc-panel-mobile" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* desktop: painel fixo ao lado da lista */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 min-h-[520px] rounded-[24px] border border-white/8 bg-ink-2 p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={current.id} className="h-full min-h-[440px]" {...fade}>
                  <Panel s={current} id="svc-panel" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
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
