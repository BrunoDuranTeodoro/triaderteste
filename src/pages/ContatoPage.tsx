import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { Crumbs, PageHero, Reveal } from "../components/ui";
import { EMAIL, PHONE, WHATSAPP, WHATSAPP_NUMBER, services } from "../lib/content";
import { usePageTitle } from "../lib/usePageTitle";

const channels = [
  { icon: MessageCircle, label: "WhatsApp", value: PHONE, note: "Atendimento direto e ágil", href: WHATSAPP, external: true },
  { icon: Mail, label: "E-mail", value: EMAIL, note: "Para propostas e documentos", href: `mailto:${EMAIL}` },
  { icon: Phone, label: "Telefone", value: PHONE, note: "Atendimento humano de segunda a sexta", href: `tel:+55${PHONE.replace(/\D/g, "")}` },
];

const topics = [...services.map((s) => s.tag), "Outro assunto"];

export function ContatoPage() {
  usePageTitle("Contato");
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Olá! Meu nome é ${data.get("nome")}.`,
      `Assunto: ${topic}`,
      "",
      String(data.get("mensagem")),
      "",
      `E-mail para retorno: ${data.get("email")}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow={<Crumbs items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />}
        title="Vamos"
        highlight="conversar."
        lead="Conte sobre seu desafio. Respondemos rápido e indicamos o melhor caminho."
      />

      <section className="border-t border-white/8">
        <div className="container-x section-y grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Canais */}
          <Reveal className="min-w-0">
            <p className="eyebrow text-snow/40">Canais diretos</p>
            <ul className="mt-6 space-y-3">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex items-center gap-5 rounded-[var(--radius-card)] border border-white/8 bg-ink-2 p-5 transition-colors hover:border-white/20"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 text-snow/70 transition-colors group-hover:border-accent/50 group-hover:text-accent">
                      <c.icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow block text-snow/40">{c.label}</span>
                      <span className="mt-2 block truncate text-[18px] font-medium tracking-[-0.02em]">{c.value}</span>
                      <span className="mt-1 block text-[13px] text-snow/45">{c.note}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-snow/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-snow" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[40ch] text-[15px] leading-relaxed text-snow/50">
              Atendimento humano. Toda mensagem é lida por gente que entende do assunto.
            </p>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={0.1} className="min-w-0">
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-ink-2 p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent/15 blur-3xl" />
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative flex min-h-[480px] flex-col items-start justify-center"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-accent/15 text-accent">
                      <Send className="size-6" />
                    </span>
                    <h2 className="display mt-8 text-[44px]">Mensagem pronta.</h2>
                    <p className="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-snow/60">
                      Abrimos o WhatsApp com o seu texto preenchido. É só tocar em enviar que a gente responde em
                      minutos.
                    </p>
                    <button onClick={() => setSent(false)} className="mt-8 text-[15px] text-snow/60 underline underline-offset-4 hover:text-snow">
                      Escrever outra mensagem
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={onSubmit} className="relative space-y-8">
                    <fieldset>
                      <legend className="eyebrow text-snow/40">Sobre o que você quer falar?</legend>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {topics.map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setTopic(t)}
                            aria-pressed={topic === t}
                            className={`h-10 rounded-full border px-4 text-sm transition-colors ${
                              topic === t ? "border-accent bg-accent text-white" : "border-white/10 text-snow/65 hover:border-white/25 hover:text-snow"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid gap-8 sm:grid-cols-2">
                      <Field name="nome" label="Nome" placeholder="Como podemos te chamar?" />
                      <Field name="email" type="email" label="E-mail" placeholder="voce@empresa.com.br" />
                    </div>
                    <Field name="mensagem" label="Mensagem" placeholder="Conte o que está acontecendo ou o que você precisa." textarea />

                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[13px] text-snow/40">Ao enviar, abrimos o WhatsApp com sua mensagem pronta.</p>
                      <button
                        type="submit"
                        className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-colors hover:bg-accent-soft"
                      >
                        Enviar mensagem
                        <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  textarea = false,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "mt-3 w-full border-b border-white/15 bg-transparent pb-3 text-[17px] text-snow outline-none transition-colors placeholder:text-snow/25 focus:border-accent";
  return (
    <label className="block">
      <span className="eyebrow text-snow/40">{label}</span>
      {textarea ? (
        <textarea name={name} required rows={4} placeholder={placeholder} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={placeholder} className={cls} />
      )}
    </label>
  );
}
