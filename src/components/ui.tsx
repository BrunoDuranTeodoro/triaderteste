import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, MessageCircle, type LucideIcon } from "lucide-react";

/* ---------- Link inteligente: rotas internas usam o roteador ---------- */
export function SmartLink({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") && !props.target) return <Link to={href} {...props} />;
  return <a href={href} {...props} />;
}

/* ---------- Logo oficial da Tríader (versão branca, para fundo escuro) ---------- */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center ${className}`} aria-label="Tríader, página inicial">
      <img src="/images/logo-triader-white.png" alt="Tríader Soluções Tecnológicas" width={851} height={227} className="h-11 w-auto" />
    </Link>
  );
}

/* ---------- Botões: vidro líquido que fica fechado (só o ícone) e abre com o texto ----------
 * Abre no hover e no foco do teclado; em telas de toque (sem hover) já fica aberto.
 * O vidro usa o filtro SVG #liquid-glass (ref. botao/liquid-glass) — ver <GlassFilter/> e .glass-btn no index.css. */
type Variant = "accent" | "light" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

function defaultIcon(href?: string): LucideIcon {
  if (href?.includes("wa.me")) return MessageCircle;
  if (href?.startsWith("#") || href?.includes("#")) return ArrowDown;
  return ArrowRight;
}

export function Button({
  variant = "accent",
  size = "md",
  icon,
  open = false,
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; size?: Size; icon?: LucideIcon; open?: boolean }) {
  const Icon = icon ?? defaultIcon(props.href);
  return (
    <SmartLink
      {...props}
      data-open={open || undefined}
      aria-label={props["aria-label"] ?? (typeof children === "string" ? children : undefined)}
      className={`glass-btn glass-btn--${variant} glass-btn--${size} ${className}`}
    >
      <Icon className="glass-btn__icon" aria-hidden="true" />
      <span className="glass-btn__label">
        <span>{children}</span>
      </span>
    </SmartLink>
  );
}

/* Filtro SVG do vidro líquido: renderizado uma vez no layout */
export function GlassFilter() {
  return (
    <svg className="pointer-events-none absolute size-0" aria-hidden="true">
      <defs>
        <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

/* ---------- Rótulo de seção: "01 · O PROBLEMA" ---------- */
export function Eyebrow({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 text-current/60 ${className}`}>
      {index && <span className="text-accent">{index}</span>}
      {index && <span className="h-px w-6 bg-current/30" />}
      {children}
    </p>
  );
}

/* ---------- Entrada suave ao rolar ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Cabeçalho das páginas internas ---------- */
const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  eyebrow,
  title,
  highlight,
  lead,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  highlight?: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-44 sm:pb-28 sm:pt-52">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[60%] top-[-30%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/14 blur-[140px]" />
      </div>
      <div className="container-x">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <div className="eyebrow flex flex-wrap items-center gap-2 text-snow/50">{eyebrow}</div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
          className="display mt-8 max-w-[16ch] text-[clamp(44px,7.4vw,104px)]"
        >
          {title}{" "}
          {highlight && <span className="font-serif font-normal italic tracking-[-0.02em] text-accent-soft">{highlight}</span>}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-8 max-w-[52ch] text-[18px] leading-relaxed text-snow/60"
        >
          {lead}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <>
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-2">
          {i > 0 && <span className="text-snow/25">/</span>}
          {it.href ? (
            <Link to={it.href} className="transition-colors hover:text-snow">
              {it.label}
            </Link>
          ) : (
            <span className="text-snow/80">{it.label}</span>
          )}
        </span>
      ))}
    </>
  );
}
