import { Eyebrow, Reveal } from "../components/ui";
import { testimonials } from "../lib/content";

/*
 * Depoimentos como linhas, não cartões: à esquerda o trecho mais forte em letra grande
 * (copiado palavra por palavra da fala), à direita o depoimento completo e quem disse.
 */
export function Testimonials({ limit, index = "05" }: { limit?: number; index?: string }) {
  return (
    <section className="bg-paper text-ink">
      <div className="container-x section-y !pt-8">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index={index}>Depoimentos</Eyebrow>
            <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">O que falam da gente.</h2>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-ink/60">
            Mais de uma década construindo parcerias duradouras. Veja o que diz quem confia na Tríader.
          </p>
        </Reveal>

        <ul className="mt-16 border-t border-ink/12">
          {testimonials.slice(0, limit).map((t) => (
            <li key={t.name} className="border-b border-ink/12">
              <Reveal>
                <figure className="grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-16">
                  <p
                    aria-hidden="true"
                    className="pl-[0.42em] -indent-[0.42em] text-[clamp(28px,3.3vw,46px)] font-semibold leading-[1.1] tracking-[-0.035em] lg:col-span-7"
                  >
                    “{t.pull.replace(/\.$/, "")}”
                  </p>
                  <div className="lg:col-span-5 lg:pt-2">
                    <blockquote className="max-w-[52ch] text-[16px] leading-relaxed text-ink/65">{t.quote}</blockquote>
                    <figcaption className="mt-6 text-[15px]">
                      <span className="block font-medium text-ink">{t.name}</span>
                      <span className="mt-0.5 block text-ink/50">{t.role ? `${t.role}, ${t.company}` : t.company}</span>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
