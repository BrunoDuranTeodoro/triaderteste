import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Code2, LayoutTemplate, Menu, ShieldCheck, X } from "lucide-react";
import { Button, Logo } from "../components/ui";
import { WHATSAPP, nav, services } from "../lib/content";

const icons = { wordpress: ShieldCheck, sites: LayoutTemplate, sistemas: Code2 };

const linkCls = (active: boolean) =>
  `flex h-9 items-center rounded-full px-4 transition-colors hover:bg-white/5 hover:text-snow ${active ? "text-snow" : ""}`;

/* Navbar em pílula flutuante (ref. home1) com dropdown de serviços (ref. menu1/menu2) */
export function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobile(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [home, ...rest] = nav;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={`relative mx-auto flex h-14 max-w-[1080px] items-center justify-between rounded-full border pl-3 pr-2 transition-all duration-500 ${
          scrolled || mobile ? "border-white/10 bg-ink/75 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-1 text-sm text-snow/60 md:flex">
          <li>
            <NavLink to={home.href} end className={({ isActive }) => linkCls(isActive)}>
              {home.label}
            </NavLink>
          </li>
          <ServicesMenu />
          {rest.map((item) => (
            <li key={item.href}>
              <NavLink to={item.href} end className={({ isActive }) => linkCls(isActive)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button href={WHATSAPP} target="_blank" rel="noreferrer" variant="light" size="sm" className="max-sm:hidden">
            Falar agora
          </Button>
          <button
            className="grid size-10 place-items-center rounded-full text-snow md:hidden"
            onClick={() => setMobile((v) => !v)}
            aria-label={mobile ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobile}
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 rounded-2xl border border-white/10 bg-ink-2/95 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="divide-y divide-white/8">
              {[home, { label: "Serviços", href: "/servicos" }, ...services.map((s) => ({ label: s.tag, href: `/servicos/${s.slug}` })), ...rest].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={`block py-3 text-[15px] ${item.href.startsWith("/servicos/") ? "pl-4 text-snow/55" : "text-snow/85"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <Button href={WHATSAPP} target="_blank" rel="noreferrer" open className="mt-4 w-full justify-center">
              Falar com especialista
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/*
 * Dropdown de serviços
 * - abre ao passar o mouse ou focar com o teclado; fecha com um pequeno atraso,
 *   então dá tempo de levar o mouse até o painel
 * - o painel fica colado ao item, com uma "ponte" invisível no espaço entre os dois
 * - clicar em "Serviços" leva para a página /servicos
 * - Esc ou clicar fora fecha
 */
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const ref = useRef<HTMLLIElement>(null);
  const { pathname } = useLocation();

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = (delay = 180) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), delay);
  };

  useEffect(() => {
    window.clearTimeout(timer.current);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const active = open || pathname.startsWith("/servicos");

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={() => hide()}
      onFocus={show}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hide(0)}
    >
      <Link
        to="/servicos"
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex h-9 items-center gap-1.5 rounded-full px-4 transition-colors hover:text-snow ${active ? "bg-white/6 text-snow" : ""}`}
      >
        Serviços
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 6, x: "-50%", transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            /* pt-4 = ponte invisível entre o botão e o painel */
            className="absolute left-1/2 top-full w-[660px] pt-4"
          >
            <div className="grid grid-cols-[1fr_220px] gap-2 overflow-hidden rounded-2xl border border-white/10 bg-ink-2/95 p-2 shadow-[0_24px_80px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl">
              <div className="p-2">
                <p className="eyebrow px-3 pb-3 pt-2 text-snow/40">Frentes de atuação</p>
                <ul className="grid gap-0.5">
                  {services.map((s) => {
                    const Icon = icons[s.id];
                    const current = pathname === `/servicos/${s.slug}`;
                    return (
                      <li key={s.id}>
                        <Link
                          to={`/servicos/${s.slug}`}
                          className={`group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-white/6 ${current ? "bg-white/5" : ""}`}
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-ink text-snow/70 transition-colors group-hover:border-accent/60 group-hover:text-accent">
                            <Icon className="size-[18px]" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] font-medium text-snow">{s.tag}</span>
                            <span className="block truncate text-[13px] text-snow/50">{s.menu}</span>
                          </span>
                          <ArrowRight className="size-4 -translate-x-1 text-snow/0 transition-all group-hover:translate-x-0 group-hover:text-snow/60" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to="/servicos"
                  className="mt-2 flex items-center gap-2 rounded-xl px-3 py-3 text-[13px] text-snow/55 transition-colors hover:bg-white/5 hover:text-snow"
                >
                  Ver todos os serviços <ArrowRight className="size-3.5" />
                </Link>
              </div>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="group relative flex flex-col justify-end overflow-hidden rounded-xl p-5"
              >
                <img src="/images/team-support.jpg" alt="" className="absolute inset-0 size-full object-cover object-[65%_center] transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
                <p className="eyebrow relative mb-2 text-accent-soft">Atendimento direto</p>
                <p className="relative text-[17px] font-medium leading-snug tracking-tight text-snow">Conte o problema. A gente diz como resolve.</p>
                <p className="relative mt-3 flex items-center gap-1.5 text-[13px] text-snow/60">
                  Falar no WhatsApp <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </p>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
