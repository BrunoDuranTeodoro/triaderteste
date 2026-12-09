import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button, Crumbs, PageHero, Reveal } from "../components/ui";
import { ServiceMedia } from "../sections/Services";
import { CtaBlock } from "../sections/Footer";
import { WHATSAPP, services } from "../lib/content";
import { usePageTitle } from "../lib/usePageTitle";

export function ServicosPage() {
  usePageTitle("Serviços");
  return (
    <>
      <PageHero
        eyebrow={<Crumbs items={[{ label: "Início", href: "/" }, { label: "Serviços" }]} />}
        title="Tecnologia"
        highlight="ponta a ponta."
        lead="Do suporte contínuo a projetos sob medida, entregamos soluções digitais completas com qualidade e proximidade."
      >
        <Button href={WHATSAPP} target="_blank" rel="noreferrer">
          Falar com especialista
        </Button>
      </PageHero>

      <section className="border-t border-white/8">
        {services.map((s, i) => (
          <article key={s.id} className="border-b border-white/8 last:border-b-0">
            <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <p className="eyebrow flex items-center gap-3 text-snow/50">
                  <span className="text-accent">0{i + 1}</span>
                  <span className="h-px w-6 bg-snow/30" />
                  {s.tag}
                </p>
                <h2 className="display mt-8 text-[clamp(36px,4.6vw,60px)]">{s.title}</h2>
                <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-snow/60">{s.text}</p>
                <ul className="mt-8 divide-y divide-white/8 border-y border-white/8">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 py-4 text-[15px] text-snow/85">
                      <Check className="size-4 text-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/servicos/${s.slug}`}
                  className="group mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-snow"
                >
                  Conhecer detalhes
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
              <Reveal delay={0.1} className={i % 2 ? "lg:order-1" : ""}>
                <ServiceMedia id={s.id} />
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <CtaBlock />
    </>
  );
}
