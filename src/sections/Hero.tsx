import { Button } from "../components/ui";
import { Cosmos } from "../components/Cosmos";
import { WHATSAPP } from "../lib/content";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__media">
        <Cosmos className="hero__cosmos" />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__rules" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__lead">
          <h1 className="hero__title">
            Tecnologia
            <br />
            que acompanha
            <br />o seu <em>crescimento</em>
          </h1>

          <p className="hero__sub">
            Sites, sistemas e suporte contínuo para empresas que precisam de estabilidade, velocidade e alguém que
            realmente resolva.
          </p>

          <div className="hero__cta">
            <Button href={WHATSAPP} target="_blank" rel="noreferrer" size="lg">
              Falar com especialista
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}
