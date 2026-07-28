import { Closing } from "./components/closing";
import { HeroJourney } from "./components/hero-journey";
import { Motion } from "./components/motion";
import { Nav } from "./components/nav";
import { Privacy } from "./components/privacy";
import { RevealBand } from "./components/reveal-band";
import { Rewards } from "./components/rewards";

export function App() {
  return (
    <main>
      <Motion />
      <Nav />
      <HeroJourney />
      <RevealBand />
      <Privacy />
      <Rewards />
      <Closing />
    </main>
  );
}
