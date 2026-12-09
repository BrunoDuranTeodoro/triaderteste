import { Eyebrow, Reveal } from "../components/ui";
import { differentials } from "../lib/content";

/*
 * Diferenciais como comparação: para cada um, como costuma ser no mercado (apagado)
 * e como a Tríader faz (na coluna destacada em azul).
 * No celular cada linha vira um bloco com os dois textos rotulados.
 */
export function Differentials({ index = "03" }: { index?: string }) {
  const last = differentials.length - 1;
  return (
    <section className="section-y relative border-t border-white/8">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow index={index}>Diferenciais</Eyebrow>
            <h2 className="display mt-8 max-w-[14ch] text-[clamp(36px,5vw,64px)]">Mais do que desenvolver, a gente resolve.</h2>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-relaxed text-snow/60">
            Trabalhamos lado a lado com você, do primeiro contato à manutenção contínua. Sem promessas vazias, só execução.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-16">
          {/* cabeçalho das colunas (só no desktop; no celular cada texto tem o próprio rótulo) */}
          <div aria-hidden="true" className="hidden grid-cols-[3fr_4fr_5fr] items-end lg:grid">
            <span />
            <span className="px-8 pb-5 text-[14px] text-snow/40">Como costuma ser</span>
            <span className="rounded-t-[20px] bg-accent/[0.08] px-8 pb-5 pt-6 text-[14px] font-medium text-accent-soft">
              Com a Tríader
            </span>
          </div>

          <ul className="border-t border-white/8">
            {differentials.map((d, i) => (
              <li key={d.title} className="grid border-b border-white/8 lg:grid-cols-[3fr_4fr_5fr]">
                <h3 className="pt-8 text-[22px] font-medium leading-tight tracking-[-0.03em] lg:py-9 lg:pr-8">{d.title}</h3>

                <div className="pt-5 lg:px-8 lg:py-9">
                  <p className="text-[13px] text-snow/35 lg:sr-only">Como costuma ser</p>
                  <p className="mt-1 max-w-[42ch] text-[15px] leading-relaxed text-snow/40 lg:mt-0">{d.usual}</p>
                </div>

                <div
                  className={`my-5 rounded-[16px] bg-accent/[0.08] p-5 lg:my-0 lg:rounded-none lg:px-8 lg:py-9 ${
                    i === last ? "lg:rounded-b-[20px]" : ""
                  }`}
                >
                  <p className="text-[13px] font-medium text-accent-soft lg:sr-only">Com a Tríader</p>
                  <p className="mt-1 max-w-[46ch] text-[16px] leading-relaxed text-snow lg:mt-0">{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
