import { Clock, Headset, HardDriveDownload, Radar } from "lucide-react";
import { Button, Eyebrow, Reveal } from "../components/ui";

const points = [
  { icon: Headset, title: "Atendimento humano", text: "Sem chatbot. Você fala com gente que entende do assunto." },
  { icon: Clock, title: "Resposta rápida", text: "Tempo médio de resposta abaixo de 30 minutos." },
  { icon: Radar, title: "Monitoramento 24/7", text: "Avisamos antes do seu cliente perceber qualquer problema." },
  { icon: HardDriveDownload, title: "Backup diário", text: "Cópias automáticas e restauração com um clique." },
];

/* Destaque do suporte ao cliente: foto real + quatro garantias */
export function Support() {
  return (
    <section className="section-y border-t border-white/8">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className="lg:order-2">
          <Eyebrow index="03">Suporte ao cliente</Eyebrow>
          <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">O suporte que você sempre quis ter.</h2>
          <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-snow/60">
            Combinamos a velocidade de uma equipe técnica com o cuidado de quem trata o seu site como se fosse o nosso.
          </p>

          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p.title}>
                <p.icon className="size-5 text-accent" strokeWidth={1.75} />
                <h3 className="mt-4 text-[17px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-snow/55">{p.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/servicos/suporte-wordpress">
              Conhecer o suporte
            </Button>
            <Button href="/servicos/suporte-wordpress#planos" variant="ghost">
              Ver planos
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:aspect-[5/6]">
            <img
              src="/images/team-support.jpg"
              alt="Atendimento humano e próximo do time Tríader com cliente"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[62%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <dl className="absolute inset-x-6 bottom-6 grid grid-cols-3 gap-4 text-snow">
              {[
                ["+1.5k", "Projetos"],
                ["99,9%", "Uptime"],
                ["< 30 min", "Resposta"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[13px] text-snow/70">{l}</dt>
                  <dd className="text-[clamp(20px,2.4vw,28px)] font-medium tracking-[-0.03em]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
