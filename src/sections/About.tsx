import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button, Eyebrow, Reveal } from "../components/ui";
import { clients } from "../lib/content";

/* Seção clara em off-white (ref. footer2 / menu1): quebra o ritmo do tema escuro */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = "Você não precisa se preocupar com tecnologia.".split(" ");

  return (
    <section id="sobre" className="relative scroll-mt-20 rounded-t-[32px] bg-paper text-ink">
      <div className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Eyebrow index="05">Sobre a Tríader</Eyebrow>
            <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">Tecnologia com alma de parceria.</h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-[17px] leading-relaxed text-ink/65 lg:pt-16">
            <p>
              Somos uma empresa de tecnologia focada em resolver desafios digitais reais. Atuamos como parceiros
              estratégicos dos nossos clientes, combinando experiência técnica, atendimento próximo e foco em
              resultado.
            </p>
            <p>
              Do suporte WordPress ao desenvolvimento de sistemas web sob medida, entregamos soluções que crescem com o
              seu negócio.
            </p>
            <div className="pt-4">
              <Button href="/sobre" variant="dark">
                Conheça nossa história
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Promessa: palavras acendem conforme a rolagem */}
        <div ref={ref} className="mt-32 border-t border-ink/10 pt-16 sm:mt-40">
          <p className="eyebrow text-ink/50">Nossa promessa</p>
          <p className="display mt-8 max-w-[18ch] text-[clamp(40px,7vw,96px)]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
          <p className="mt-6 font-serif text-[clamp(32px,4.5vw,56px)] italic leading-none tracking-[-0.01em] text-accent">
            A gente cuida disso para você.
          </p>
        </div>
      </div>

      {/* Clientes: faixa em marquee, nomes em mono */}
      <div id="clientes" className="scroll-mt-24 border-t border-ink/10 py-16">
        <div className="container-x mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-ink/50">Clientes</p>
            <h3 className="mt-4 text-[28px] font-medium tracking-[-0.03em]">Quem já confia na Tríader</h3>
          </div>
          <p className="max-w-[36ch] text-[15px] text-ink/55">Empresas e instituições que confiam na Tríader para evoluir sua tecnologia.</p>
        </div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <ul className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((c, i) => (
              <li
                key={i}
                aria-hidden={i >= clients.length}
                className="flex h-20 items-center whitespace-nowrap border-r border-ink/10 px-10 text-[22px] font-semibold tracking-[-0.03em] text-ink/35 transition-colors hover:text-ink"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}
