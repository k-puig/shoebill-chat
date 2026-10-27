import { DescriptionSection } from "@pages/home/components/description-section.tsx"
import { JoinSection } from "@pages/home/components/join-section.tsx"
import "@pages/home/style/home-page.css"

export function HomePage() {
  return (
    <>
      <div id="hero-page">
        <h1>Shoebiller</h1>
        <h2>Speak. Share. Socialize`</h2>
      </div>
      <DescriptionSection />
      <JoinSection /> 
    </>
  )
}
