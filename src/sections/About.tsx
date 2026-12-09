import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Button, Eyebrow, Reveal } from "../components/ui";
import { clients } from "../lib/content";

const promise = "Você não precisa se preocupar com tecnologia. A gente cuida disso para você.";

/*
 * Sobre, em fundo claro para quebrar o ritmo escuro do site.
 * A promessa é o título e acende palavra por palavra com a rolagem;
 * os clientes aparecem como uma frase corrida, legível de uma vez.
 */
export function About() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 40%"] });
  const words = promise.split(" ");

  return (
    <section id="sobre" className="relative scroll-mt-20 rounded-t-[32px] bg-paper text-ink">
      <div className="container-x section-y">
        <Eyebrow index="05">Sobre a Tríader</Eyebrow>
        <h2
          ref={ref}
          aria-label={promise}
          className="display mt-10 max-w-[20ch] text-[clamp(40px,6.2vw,88px)]"
        >
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </h2>

        <div className="mt-24 grid gap-14 border-t border-ink/10 pt-14 sm:mt-32 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <h3 className="text-[22px] font-medium tracking-[-0.03em]">Tecnologia com alma de parceria.</h3>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-ink/65">
              <p>
                Somos uma empresa de tecnologia focada em resolver desafios digitais reais. Atuamos como parceiros dos
                nossos clientes, com experiência técnica, atendimento próximo e foco em resultado.
              </p>
              <p>
                Do suporte WordPress ao desenvolvimento de sistemas web sob medida, entregamos soluções que crescem com
                o seu negócio.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/sobre" variant="dark">
                Conheça nossa história
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div id="clientes" className="scroll-mt-28">
              <h3 className="text-[15px] text-ink/50">Quem já confia na Tríader</h3>
              <p className="mt-5 text-[clamp(26px,3.1vw,42px)] font-semibold leading-[1.18] tracking-[-0.035em]">
                {clients.map((c, i) => (
                  <Fragment key={c}>
                    {i === clients.length - 1 && <span className="font-normal text-ink/30">e </span>}
                    <span className="whitespace-nowrap">{c}</span>
                    {i < clients.length - 2 && <span className="text-ink/25">, </span>}
                    {i === clients.length - 2 && " "}
                  </Fragment>
                ))}
                <span className="text-ink/25">.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}
