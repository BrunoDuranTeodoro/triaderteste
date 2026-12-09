import type { CSSProperties } from "react";
import { Eyebrow, Reveal } from "../components/ui";
import { problems } from "../lib/content";

/*
 * O problema: o título com a frase datilografada, a lista do que costuma dar errado
 * e, no lugar de uma foto, a página de erro que o cliente da empresa vê quando o site cai.
 */
export function Problem() {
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
                <Reveal delay={i * 0.05} className="py-4 text-[17px] text-snow/80">
                  {p.text}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <figure>
            <BrokenSite />
            <figcaption className="mt-5 text-[15px] text-snow/55">É isso que o seu cliente vê quando o site cai.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* Janela de navegador com a página de erro 503, desenhada em HTML (não é uma imagem) */
function BrokenSite() {
  return (
    <div
      role="img"
      aria-label="Janela de navegador mostrando a página de erro 503, serviço indisponível"
      className="overflow-hidden rounded-[18px] border border-white/10 bg-ink-3 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.8)]"
    >
      <div aria-hidden="true">
        {/* barra do navegador */}
        <div className="flex items-center gap-4 border-b border-white/8 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-4 py-1.5 text-[13px] text-snow/50">
            <span className="size-3 shrink-0 animate-spin rounded-full border-[1.5px] border-snow/25 border-t-snow/70 motion-reduce:animate-none" />
            <span className="truncate">www.suaempresa.com.br</span>
          </span>
        </div>

        {/* página de erro */}
        <div className="grid place-items-center bg-[#fbfbf9] px-6 py-14 text-center sm:aspect-[4/3] sm:px-8 sm:py-0 text-[#1d1f23]">
          <div>
            <p className="text-[clamp(72px,10vw,132px)] font-semibold leading-none tracking-[-0.06em]">503</p>
            <p className="mt-4 text-[clamp(18px,1.8vw,24px)] font-medium tracking-[-0.02em]">Serviço indisponível</p>
            <p className="mx-auto mt-3 max-w-[34ch] text-[14px] leading-relaxed text-[#1d1f23]/55">
              O servidor não consegue atender à sua solicitação no momento. Tente novamente mais tarde.
            </p>
            <span className="mt-8 inline-block rounded-md border border-[#1d1f23]/15 px-4 py-2 text-[13px] text-[#1d1f23]/60">
              Tentar novamente
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
