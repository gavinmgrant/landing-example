import Card from "@/components/composites/card";
import Navbar from "@/components/composites/navbar";
import SectionCards from "@/components/composites/section-cards";
import LandingPage from "@/components/templates/landing-page";
import { cards, backgroundImages } from "@/config/data.config";
import { links } from "@/config/nav.config";

export default function Home() {
  return (
    <LandingPage header={<Navbar links={links} />}>
      <SectionCards
        title="Research & Technology"
        subtitle="We leverage machine learning technology to ensure precise data analysis and research."
        backgroundImage={backgroundImages.researchAndTechnology}
        cards={cards.map((card) => (
          <Card key={card.title} {...card} />
        ))}
      />
    </LandingPage>
  );
}
