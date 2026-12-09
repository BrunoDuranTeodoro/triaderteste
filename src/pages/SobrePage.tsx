import { Button, Crumbs, Eyebrow, PageHero, Reveal } from "../components/ui";
import { Differentials } from "../sections/Differentials";
import { Testimonials } from "../sections/Testimonials";
import { CtaBlock } from "../sections/Footer";
import { WHATSAPP, clients, process, team, values } from "../lib/content";
import { usePageTitle } from "../lib/usePageTitle";

export function SobrePage() {
  usePageTitle("Sobre");
  return (
    <>
      <PageHero
        eyebrow={<Crumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />}
        title="Tecnologia, gente e"
        highlight="proximidade."
        lead="Somos uma empresa de tecnologia que trata cada cliente como um parceiro de jornada."
      >
        <Button href={WHATSAPP} target="_blank" rel="noreferrer">
          Falar com a gente
        </Button>
      </PageHero>

      {/* História + números */}
      <section className="border-t border-white/8">
        <div className="container-x section-y grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Eyebrow index="01">Nossa história</Eyebrow>
            <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">Nascemos para resolver problemas reais.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-[17px] leading-relaxed text-snow/60 lg:pt-16">
            <p>
              A Tríader Soluções Tecnológicas atua entregando resultado em três frentes principais: suporte WordPress
              especializado, desenvolvimento de sites e construção de sistemas web sob medida.
            </p>
            <p>
              Acreditamos que tecnologia boa é aquela que liberta, e que atendimento próximo faz toda a diferença. Por
              isso, cada cliente tem nome, contexto e canal direto com o time.
            </p>
            <p>
              Trabalhamos como extensão da sua operação: da estratégia ao suporte, passando por design e código. Sempre
              com transparência, agilidade e compromisso com o que importa: <span className="text-snow">seu crescimento.</span>
            </p>
          </Reveal>
        </div>
        <dl className="container-x grid grid-cols-2 border-t border-white/8 md:grid-cols-4">
          {[
            ["2010", "Fundação"],
            ["+16 anos", "De experiência"],
            ["+1.5k", "Projetos"],
            ["99,9%", "Uptime"],
          ].map(([v, l], i) => (
            <div key={l} className={`py-10 ${i > 0 ? "md:border-l md:border-white/8 md:pl-8" : ""} ${i % 2 ? "pl-6 md:pl-8" : ""}`}>
              <dt className="eyebrow text-snow/40">{l}</dt>
              <dd className="mt-3 text-[clamp(28px,3.4vw,44px)] font-medium tracking-[-0.03em]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Valores: grade 2x2 com bordas de 1px */}
      <section className="border-t border-white/8">
        <div className="container-x section-y">
          <Reveal>
            <Eyebrow index="02">Nossos valores</Eyebrow>
            <h2 className="display mt-8 max-w-[14ch] text-[clamp(36px,5vw,64px)]">O que nos move todos os dias.</h2>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/8 bg-white/8 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08} className="h-full">
                <div className="group h-full bg-ink p-8 transition-colors hover:bg-ink-2 sm:p-10">
                  <span className="font-mono text-sm text-snow/30 transition-colors group-hover:text-accent">0{i + 1}</span>
                  <h3 className="mt-10 text-[28px] font-medium tracking-[-0.03em]">{v.title}</h3>
                  <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-snow/55">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Processo: linha do tempo horizontal */}
      <section className="border-t border-white/8">
        <div className="container-x section-y">
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow index="03">Como trabalhamos</Eyebrow>
              <h2 className="display mt-8 max-w-[16ch] text-[clamp(36px,5vw,64px)]">Um processo próximo e previsível.</h2>
            </div>
          </Reveal>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-accent via-white/15 to-white/5 md:block" />
            {process.map((p, i) => (
              <li key={p.title} className="relative">
                <Reveal delay={i * 0.08}>
                  <span className="relative block size-[15px] rounded-full border-2 border-ink bg-accent ring-1 ring-accent/50" />
                  <p className="eyebrow mt-8 text-snow/40">Etapa 0{i + 1}</p>
                  <h3 className="mt-3 text-[22px] font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-snow/55">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Differentials index="04" />

      {/* Time + clientes + depoimentos em fundo claro */}
      <section className="rounded-t-[32px] bg-paper text-ink">
        <div className="container-x section-y">
          <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Eyebrow index="05">Nosso time</Eyebrow>
              <h2 className="display mt-8 max-w-[16ch] text-[clamp(36px,5vw,64px)]">Por trás do suporte, gente de verdade.</h2>
            </div>
            <p className="max-w-[38ch] text-[16px] leading-relaxed text-ink/60">
              Desde 2010, de São Carlos para o mundo. Uma equipe que te conhece pelo nome e sabe cada detalhe do seu
              projeto.
            </p>
          </Reveal>
          <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 0.06}>
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[var(--radius-card)] bg-paper-2">
                    <span className="display text-[clamp(56px,7vw,96px)] text-ink/10">
                      {m.name.split(" ").map((p) => p[0]).join("")}
                    </span>
                    <span className="absolute -bottom-16 -right-16 size-40 rounded-full bg-accent/15 blur-2xl" />
                  </div>
                  <p className="mt-4 text-[17px] font-medium tracking-[-0.02em]">{m.name}</p>
                  <p className="eyebrow mt-2 text-ink/45">{m.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-28 border-t border-ink/10 pt-10">
            <p className="eyebrow text-ink/50">Quem já confia na Tríader</p>
            <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-[22px] font-semibold tracking-[-0.03em] text-ink/35">
              {clients.map((c) => (
                <li key={c} className="transition-colors hover:text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Testimonials index="06" />
      </section>

      <CtaBlock />
    </>
  );
}
