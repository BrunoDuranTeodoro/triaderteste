import { Eyebrow, Reveal } from "../components/ui";
import { differentials } from "../lib/content";

export function Differentials({ index = "03" }: { index?: string }) {
  return (
    <section className="section-y relative border-t border-white/8">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow index={index}>Diferenciais</Eyebrow>
          <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">Mais do que desenvolver, a gente resolve.</h2>
          <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-snow/60">
            Trabalhamos lado a lado com você, do primeiro contato à manutenção contínua. Sem promessas vazias, só
            execução.
          </p>
          <div className="mt-12 flex items-end gap-4">
            <span className="display bg-gradient-to-b from-snow to-snow/30 bg-clip-text text-[clamp(88px,12vw,160px)] text-transparent">
              16
            </span>
            <span className="eyebrow mb-5 leading-relaxed text-snow/50">
              anos de
              <br />
              experiência prática
            </span>
          </div>
        </Reveal>

        <ol className="border-t border-white/8">
          {differentials.map((d, i) => (
            <li key={d.title} className="border-b border-white/8">
              <Reveal delay={i * 0.05} className="group grid grid-cols-[48px_1fr] gap-4 py-10 sm:grid-cols-[80px_1fr]">
                <span className="font-mono text-sm text-snow/30 transition-colors group-hover:text-accent">0{i + 1}</span>
                <div>
                  <h3 className="text-[24px] font-medium tracking-[-0.03em]">{d.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-snow/55">{d.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
