import { Eyebrow, Reveal } from "../components/ui";
import { testimonials } from "../lib/content";

export function Testimonials({ limit, index = "05" }: { limit?: number; index?: string }) {
  return (
    <section className="bg-paper text-ink">
      <div className="container-x section-y !pt-8">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index={index}>Prova social</Eyebrow>
            <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">O que falam da gente.</h2>
          </div>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-ink/60">
            Mais de uma década construindo parcerias duradouras. Veja o que dizem quem confia na Tríader.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {testimonials.slice(0, limit).map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-ink/8 bg-white/60 p-8 sm:p-10">
                <span aria-hidden className="font-serif text-7xl leading-[0.6] text-accent">“</span>
                <blockquote className="mt-6 text-[19px] leading-[1.55] tracking-[-0.01em] text-ink/80">{t.quote}</blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-ink/8 pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-sm font-medium text-snow">
                    {t.name
                      .split(" ")
                      .filter((_, idx, arr) => idx === 0 || idx === arr.length - 1)
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="eyebrow mt-1 block text-ink/45">{t.company}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
