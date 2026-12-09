import { Button, Logo } from "../components/ui";
import { WHATSAPP } from "../lib/content";
import { usePageTitle } from "../lib/usePageTitle";

/* Página 404 limpa: número grande, uma frase e dois caminhos */
export function NotFound() {
  usePageTitle("Página não encontrada");
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-20%] -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/14 blur-[140px]" />
      <div className="container-x pt-8">
        <Logo />
      </div>
      <div className="container-x flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow text-snow/45">Erro 404</p>
        <h1 className="display mt-6 text-[clamp(120px,22vw,260px)] text-snow/90">404</h1>
        <p className="mt-6 max-w-[40ch] text-[18px] leading-relaxed text-snow/60">
          Essa página não existe ou mudou de endereço. Mas o resto a gente resolve.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">
            Voltar ao início
          </Button>
          <Button href={WHATSAPP} target="_blank" rel="noreferrer" variant="ghost">
            Falar com a gente
          </Button>
        </div>
      </div>
    </div>
  );
}
