import { Link, Navigate, useParams } from "react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button, Crumbs, Eyebrow, PageHero, Reveal } from "../components/ui";
import { ServiceMedia } from "../sections/Services";
import { CtaBlock } from "../sections/Footer";
import { WHATSAPP, plans, serviceBySlug, services, type Service } from "../lib/content";
import { usePageTitle } from "../lib/usePageTitle";

export function ServicoPage() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  usePageTitle(service?.tag);
  if (!service) return <Navigate to="/pagina-nao-encontrada" replace />;
  const s = service;
  const isWp = s.id === "wordpress";
  let n = 0;
  const idx = () => `0${++n}`;

  return (
    <>
      <PageHero
        eyebrow={<Crumbs items={[{ label: "Início", href: "/" }, { label: "Serviços", href: "/servicos" }, { label: s.tag }]} />}
        title={s.hero.title}
        highlight={s.hero.highlight}
        lead={s.hero.lead}
      >
        <Button href={WHATSAPP} target="_blank" rel="noreferrer">
          Falar com especialista
        </Button>
        <Button href={isWp ? "#planos" : "#portfolio"} variant="ghost">
          {isWp ? "Ver planos" : "Ver portfólio"}
        </Button>
      </PageHero>

      {/* Visão geral + benefícios */}
      <section className="border-t border-white/8">
        <div className="container-x section-y grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <Eyebrow index={idx()}>Visão geral</Eyebrow>
            <p className="mt-8 text-[clamp(22px,2.4vw,30px)] leading-[1.35] tracking-[-0.02em] text-snow/85">{s.intro}</p>
            <div className="mt-12">
              <ServiceMedia id={s.id} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-snow/40">Benefícios objetivos</p>
            <ul className="mt-6 border-t border-white/8">
              {s.benefits.map((b, i) => (
                <li key={b} className="grid grid-cols-[40px_1fr_auto] items-center gap-4 border-b border-white/8 py-6">
                  <span className="font-mono text-sm text-snow/30">0{i + 1}</span>
                  <span className="text-[17px] tracking-[-0.01em] text-snow/85">{b}</span>
                  <Check className="size-4 text-accent" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="border-t border-white/8">
        <div className="container-x section-y">
          <Reveal>
            <Eyebrow index={idx()}>Diferenciais Tríader</Eyebrow>
            <h2 className="display mt-8 max-w-[18ch] text-[clamp(36px,5vw,64px)]">Por que fazer com a gente.</h2>
          </Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {s.differentials.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08} className="h-full">
                <div className="group h-full rounded-[var(--radius-card)] border border-white/8 bg-ink-2 p-8 transition-colors hover:border-white/15">
                  <span className="grid size-10 place-items-center rounded-lg border border-white/10 font-mono text-sm text-snow/50 transition-colors group-hover:border-accent/50 group-hover:text-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-10 text-[24px] font-medium tracking-[-0.03em]">{d.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-snow/55">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {isWp && <Plans index={idx()} />}

      <Portfolio service={s} index={idx()} />

      {/* Outros serviços */}
      <section className="border-t border-white/8">
        <div className="container-x py-16">
          <p className="eyebrow text-snow/40">Outros serviços</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {services
              .filter((o) => o.id !== s.id)
              .map((o) => (
                <Link
                  key={o.id}
                  to={`/servicos/${o.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-[var(--radius-card)] border border-white/8 p-6 transition-colors hover:border-white/20 hover:bg-ink-2 sm:p-8"
                >
                  <span>
                    <span className="eyebrow block text-snow/40">{o.tag}</span>
                    <span className="mt-3 block text-[24px] font-medium tracking-[-0.03em]">{o.title}</span>
                  </span>
                  <ArrowRight className="size-5 shrink-0 text-snow/40 transition-all group-hover:translate-x-1 group-hover:text-snow" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}

function Plans({ index }: { index: string }) {
  const steps = [
    ["Você entra em contato", "Fale com a gente pelo WhatsApp ou formulário. Sem robôs no caminho."],
    ["Analisamos seu site", "Auditoria de segurança, performance e estrutura, tudo gratuito."],
    ["Suporte contínuo", "Equipe dedicada cuidando do seu site todos os dias."],
  ];
  return (
    <section id="planos" className="scroll-mt-24 border-t border-white/8">
      <div className="container-x section-y">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index={index}>Planos</Eyebrow>
            <h2 className="display mt-8 max-w-[18ch] text-[clamp(36px,5vw,64px)]">Escolha o nível de tranquilidade.</h2>
          </div>
          <p className="max-w-[36ch] text-[16px] leading-relaxed text-snow/60">
            Sem fidelidade. Cancele quando quiser. Suporte humano em todos os planos.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-[var(--radius-card)] border p-8 ${
                  p.featured ? "border-accent/60 bg-gradient-to-b from-accent/15 to-ink-2" : "border-white/8 bg-ink-2"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[22px] font-medium tracking-[-0.03em]">{p.name}</h3>
                  {p.featured && <span className="eyebrow rounded-full bg-accent px-3 py-1.5 !text-[10px] text-white">Mais escolhido</span>}
                </div>
                <p className="mt-3 min-h-[3em] text-[15px] leading-relaxed text-snow/55">{p.text}</p>
                <p className="mt-8 flex items-baseline gap-1">
                  <span className="text-[44px] font-semibold tracking-[-0.04em]">{p.price}</span>
                  <span className="text-snow/45">{p.period}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3 border-t border-white/8 pt-8">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-[15px] text-snow/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Button
                  href={`https://wa.me/5516996384501?text=${encodeURIComponent(`Olá! Tenho interesse no plano ${p.name} de suporte WordPress.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  variant={p.featured ? "accent" : "ghost"}
                 
                  open
                  className="mt-10 justify-center"
                >
                  {p.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <p className="eyebrow text-snow/40">Como funciona</p>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/8 bg-white/8 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="bg-ink p-8">
                <span className="display text-[56px] text-snow/15">{i + 1}</span>
                <h3 className="mt-4 text-[20px] font-medium tracking-[-0.02em]">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-snow/55">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Portfolio({ service, index }: { service: Service; index: string }) {
  const { portfolio } = service;
  return (
    <section id="portfolio" className="scroll-mt-24 rounded-t-[32px] bg-paper text-ink">
      <div className="container-x section-y">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index={index}>Portfólio</Eyebrow>
            <h2 className="display mt-8 max-w-[16ch] text-[clamp(36px,5vw,64px)]">{portfolio.title}</h2>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-ink/60">{portfolio.text}</p>
        </Reveal>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.items.map((p, i) => {
            const body = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="eyebrow text-ink/45">{p.category}</span>
                  {p.url && (
                    <ArrowUpRight className="size-4 shrink-0 text-ink/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  )}
                </div>
                <h3 className="mt-12 text-[24px] font-medium leading-tight tracking-[-0.03em]">{p.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/60">{p.text}</p>
                {p.url && <span className="mt-6 block font-mono text-xs text-ink/40">{new URL(p.url).hostname.replace("www.", "")}</span>}
              </>
            );
            const cls = "group block h-full rounded-[var(--radius-card)] border border-ink/8 bg-white/60 p-7 transition-colors";
            return (
              <li key={p.name}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noreferrer" className={`${cls} hover:border-ink/20 hover:bg-white`}>
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
