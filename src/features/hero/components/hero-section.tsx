import { Container } from "@/components/layout";

import { HeroBackground } from "./hero-background";
import { HeroIntro } from "./hero-intro";
import { HeroTerminal } from "./hero-terminal";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <HeroBackground />

      <Container className="relative grid min-h-[calc(100svh-3.5rem)] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <HeroIntro />

        <div className="w-full lg:max-w-xl lg:justify-self-end">
          <HeroTerminal />
        </div>
      </Container>
    </section>
  );
}
