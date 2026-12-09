import type { CSSProperties } from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Eyebrow, Reveal } from "../components/ui";
import { problems } from "../lib/content";

/* Seção "O problema": texto limpo com efeito teletype + foto real */
export function Problem() {
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photo, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const phrase = "o negócio trava.";

  return (
    <section className="section-y relative">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <Eyebrow index="01">O problema</Eyebrow>
            <h2 className="display mt-8 text-[clamp(36px,4.6vw,60px)]">
              Quando a tecnologia não acompanha,
              <br />
              <span
                aria-label={phrase}
                className="fx-typewriter mt-2 !text-[0.8em] !font-normal"
                style={{ "--chars": phrase.length, "--ink": "rgb(244 245 247 / 0.45)" } as CSSProperties}
              >
                {phrase}
              </span>
            </h2>
            <p className="mt-8 max-w-[44ch] text-[16px] leading-relaxed text-snow/60">
              Esses problemas não deveriam fazer parte da sua rotina, mas fazem.
            </p>
          </Reveal>

          <ul className="mt-10 border-t border-white/8">
            {problems.map((p, i) => (
              <li key={p.code} className="border-b border-white/8">
                <Reveal delay={i * 0.05} className="flex items-center gap-6 py-4">
                  <span className="font-mono text-[12px] text-snow/30">0{i + 1}</span>
                  <span className="text-[15px] text-snow/75">{p.text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div ref={photo} className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
            <motion.img
              src="/images/team-developer.jpg"
              alt="Desenvolvedor da Tríader trabalhando em um sistema web"
              loading="lazy"
              style={{ y }}
              className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[15px] leading-snug text-snow/90">
              A Tríader cuida da tecnologia
              <br />
              para você cuidar do negócio.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
