import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Button, Eyebrow, Reveal } from "../components/ui";

const guarantees = [
  { title: "Monitoramento 24/7", text: "Avisamos antes do seu cliente perceber qualquer problema." },
  { title: "Atendimento humano", text: "Sem chatbot. Você fala com gente que entende do assunto." },
  { title: "Backup diário", text: "Cópias automáticas e restauração com um clique." },
  { title: "Resposta rápida", text: "Tempo médio de resposta abaixo de 30 minutos." },
];

type Who = "monitor" | "team" | "client";
const author: Record<Who, string> = { monitor: "Monitoramento", team: "Plantão Tríader", client: "Cliente" };
const dot: Record<Who, string> = {
  monitor: "border border-snow/50 bg-ink-2",
  team: "bg-accent",
  client: "bg-snow",
};

/* Chamado ilustrativo: cada passo mostra uma das quatro garantias em ação */
const ticket: { time: string; who: Who; text: string; shows?: string }[] = [
  { time: "03:12", who: "monitor", text: "A loja passou a responder em 6,4 segundos. Alerta enviado para o plantão.", shows: "Monitoramento 24/7" },
  { time: "03:15", who: "team", text: "Uma atualização automática de plugin travou o carrinho. Já estamos revertendo.", shows: "Atendimento humano" },
  { time: "03:19", who: "team", text: "Plugin restaurado a partir do backup de ontem. A loja voltou a abrir em 0,9 segundo.", shows: "Backup diário" },
  { time: "08:02", who: "client", text: "Vi o relatório agora. Ninguém aqui percebeu nada, obrigado!" },
  { time: "08:06", who: "team", text: "Por nada! Esse plugin agora só atualiza depois de testarmos em uma cópia do site.", shows: "Resposta rápida" },
];
const RESOLVED_AT = 2; // o site volta no terceiro passo

/* Painel do chamado: os passos aparecem em sequência quando o painel entra na tela */
function Ticket() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [resolved, setResolved] = useState(false);
  const done = reduce || resolved;

  return (
    <div className="rounded-[24px] border border-white/8 bg-ink-2 p-6 sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-6">
        <div>
          <p className="text-[13px] text-snow/45">Exemplo de chamado</p>
          <p className="mt-1 text-[20px] font-medium tracking-[-0.02em]">Loja virtual lenta de madrugada</p>
        </div>
        <span
          role="status"
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] transition-colors duration-500 ${
            done ? "border-ok/30 text-ok" : "border-white/12 text-snow/55"
          }`}
        >
          <span className={`size-1.5 rounded-full ${done ? "bg-ok" : "animate-pulse bg-snow/55"}`} aria-hidden="true" />
          {done ? "Resolvido em 7 min" : "Em andamento"}
        </span>
      </div>

      <ol ref={ref} className="mt-8">
        {ticket.map((e, i) => {
          const last = i === ticket.length - 1;
          return (
            <motion.li
              key={e.time}
              className="grid grid-cols-[44px_1fr] gap-3 sm:grid-cols-[56px_1fr] sm:gap-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={reduce || inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.45, delay: reduce ? 0 : 0.2 + i * 0.6, ease: [0.16, 1, 0.3, 1] }}
              onAnimationComplete={() => i === RESOLVED_AT && setResolved(true)}
            >
              <time className="pt-px text-[13px] tabular-nums text-snow/40">{e.time}</time>
              <div
                className={`relative pl-6 ${last ? "" : "pb-7"} ${
                  last ? "" : i === RESOLVED_AT ? "border-l border-dashed border-white/15" : "border-l border-white/10"
                }`}
              >
                <span className={`absolute -left-[4.5px] top-[5px] size-[9px] rounded-full ${dot[e.who]}`} aria-hidden="true" />
                <p className="text-[13px] text-snow/45">{author[e.who]}</p>
                <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-snow/85">{e.text}</p>
                {e.shows && (
                  <span className="mt-3 inline-flex rounded-full border border-accent/30 px-2.5 py-1 text-[12.5px] text-accent-soft">
                    {e.shows}
                  </span>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/* Suporte ao cliente: um chamado de exemplo mostra as quatro garantias funcionando */
export function Support() {
  return (
    <section className="section-y border-t border-white/8">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:order-2 lg:col-span-5">
          <Eyebrow index="03">Suporte ao cliente</Eyebrow>
          <h2 className="display mt-8 text-[clamp(36px,5vw,64px)]">O suporte que você sempre quis ter.</h2>
          <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-snow/60">
            Combinamos a velocidade de uma equipe técnica com o cuidado de quem trata o seu site como se fosse o nosso.
          </p>

          <ul className="mt-10 border-t border-white/8">
            {guarantees.map((g) => (
              <li key={g.title} className="border-b border-white/8 py-4">
                <h3 className="text-[15px] font-medium tracking-[-0.01em]">{g.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-snow/55">{g.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/servicos/suporte-wordpress">Conhecer o suporte</Button>
            <Button href="/servicos/suporte-wordpress#planos" variant="ghost">
              Ver planos
            </Button>
          </div>
        </Reveal>

        <div className="lg:order-1 lg:col-span-7">
          <Ticket />
        </div>
      </div>
    </section>
  );
}
