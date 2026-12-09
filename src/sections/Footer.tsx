import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Logo, Reveal, SmartLink } from "../components/ui";
import { EMAIL, PHONE, WHATSAPP, nav, services } from "../lib/content";

/* Os três caminhos de contato, do mais rápido ao mais completo */
const channels = [
  { label: "WhatsApp", value: PHONE, href: WHATSAPP, external: true },
  { label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}`, external: true },
  { label: "Pelo site", value: "Formulário de contato", href: "/contato", external: false },
];

/*
 * Convite final, no fim das páginas: os próprios contatos em letra grande.
 * Cada linha é um link inteiro; ao passar o mouse o contato fica azul e a seta se move.
 */
export function CtaBlock() {
  return (
    <section className="relative border-t border-white/8">
      <div className="container-x section-y">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="display max-w-[12ch] text-[clamp(44px,6.4vw,88px)]">Vamos resolver isso juntos?</h2>
          <p className="max-w-[38ch] text-[16px] leading-relaxed text-snow/60">
            Fale com a Tríader e tenha um parceiro de tecnologia que realmente acompanha o seu negócio.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-16 border-t border-white/10">
            {channels.map((c) => {
              const Icon = c.external ? ArrowUpRight : ArrowRight;
              return (
                <li key={c.label} className="border-b border-white/10">
                  <SmartLink
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 outline-offset-4 sm:grid-cols-[180px_1fr_auto] sm:py-9"
                  >
                    <span className="col-span-2 text-[14px] text-snow/45 sm:col-span-1">{c.label}</span>
                    <span className="min-w-0 break-words text-[clamp(22px,4.2vw,56px)] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent-soft group-focus-visible:text-accent-soft">
                      {c.value}
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-snow/70 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:size-14">
                      <Icon className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </SmartLink>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-[14px] text-snow/45">Tempo médio de resposta abaixo de 30 minutos.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* Rodapé com wordmark gigante cortado (ref. footer1 / footer2) */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8">
      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[30ch] text-[15px] leading-relaxed text-snow/50">
            Sites, sistemas e suporte contínuo para empresas que precisam de estabilidade.
          </p>
        </div>
        <FooterCol
          title="Serviços"
          items={[...services.map((s) => ({ label: s.tag, href: `/servicos/${s.slug}` })), { label: "Todos os serviços", href: "/servicos" }]}
        />
        <FooterCol title="Empresa" items={nav} />
        <FooterCol
          title="Contato"
          items={[
            { label: "WhatsApp", href: WHATSAPP },
            { label: EMAIL, href: `mailto:${EMAIL}` },
            { label: PHONE, href: `tel:+55${PHONE.replace(/\D/g, "")}` },
          ]}
        />
      </div>

      <div className="container-x relative flex flex-col justify-between gap-2 pb-6 font-mono text-xs uppercase tracking-[0.06em] text-snow/35 sm:flex-row">
        <span>© {new Date().getFullYear()} Tríader Soluções Tecnológicas</span>
        <span>Desde 2010 · São Carlos, SP</span>
      </div>

      <div aria-hidden className="relative -mb-[0.22em] select-none text-center text-[23vw] font-bold leading-[0.8] tracking-[-0.07em]">
        <span className="bg-gradient-to-b from-white/12 to-white/0 bg-clip-text text-transparent">tríader</span>
      </div>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_10px_40px_-10px] shadow-accent transition-transform hover:scale-105"
      >
        <MessageCircle className="size-6" />
      </a>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-snow/40">{title}</p>
      <ul className="mt-5 space-y-3 text-[15px]">
        {items.map((i) => (
          <li key={i.label}>
            <SmartLink
              href={i.href}
              {...(i.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="text-snow/70 transition-colors hover:text-snow"
            >
              {i.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
