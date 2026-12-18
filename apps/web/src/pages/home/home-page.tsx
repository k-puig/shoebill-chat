import { NavBar } from "@global/components/custom/navbar/navbar.tsx";
import { DescriptionSection } from "@pages/home/components/description-section.tsx";
import { JoinSection } from "@pages/home/components/join-section.tsx";
import "@pages/home/style/home-page.css";

export function HomePage() {
  return (
    <>
      <NavBar />
      <div id="hero-page">
        <h1 id="app-name">Shoebiller</h1>
        <h2>Come join the flock</h2>
      </div>
      <DescriptionSection />
      <JoinSection />
    </>
  );
}
