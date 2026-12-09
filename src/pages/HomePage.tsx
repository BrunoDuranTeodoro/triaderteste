import { Hero } from "../sections/Hero";
import { Problem } from "../sections/Problem";
import { Services } from "../sections/Services";
import { Support } from "../sections/Support";
import { Differentials } from "../sections/Differentials";
import { About } from "../sections/About";
import { Testimonials } from "../sections/Testimonials";
import { CtaBlock } from "../sections/Footer";
import { usePageTitle } from "../lib/usePageTitle";

export function HomePage() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Support />
      <Differentials index="04" />
      <About />
      <Testimonials limit={2} index="06" />
      <CtaBlock />
    </>
  );
}
