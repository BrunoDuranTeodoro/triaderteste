import { MessageCircle } from "lucide-react";
import { Button, Logo, Reveal, SmartLink } from "../components/ui";
import { EMAIL, PHONE, WHATSAPP, nav, services } from "../lib/content";

/* CTA final, reaproveitado no fim das páginas */
export function CtaBlock() {
  return (
    <section className="relative overflow-hidden border-t border-white/8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      <div className="container-x section-y relative text-center">
        <Reveal>
          <p className="eyebrow text-snow/50">Vamos conversar</p>
          <h2 className="display mx-auto mt-8 max-w-[14ch] text-[clamp(44px,7vw,96px)]">Vamos resolver isso juntos?</h2>
          <p className="mx-auto mt-6 max-w-[44ch] text-[17px] leading-relaxed text-snow/60">
            Fale com a Tríader e tenha um parceiro de tecnologia que realmente acompanha o seu negócio.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href={WHATSAPP} target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </Button>
            <Button href="/contato" variant="ghost">
              Outras formas de contato
            </Button>
          </div>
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
