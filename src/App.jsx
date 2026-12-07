import { MotionConfig } from "framer-motion";
import FloatingNavigation from "./components/FloatingNavigation";
import FreelanceServices from "./components/FreelanceServices";
import HeroSection from "./components/HeroSection";
import TechnologyStrip from "./components/TechnologyStrip";
import FeaturedProjects from "./components/FeaturedProjects";
import CapabilitiesSystem from "./components/CapabilitiesSystem";
import EducationJourney from "./components/EducationJourney";
import GitHubPanel from "./components/GitHubPanel";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { Reveal } from "./components/UI";
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FloatingNavigation />
      <main id="main">
        <HeroSection />
        <TechnologyStrip />
        <FreelanceServices />
        <FeaturedProjects />
        <div className="dashboard-grid page-width">
          <Reveal>
            <CapabilitiesSystem />
          </Reveal>
          <Reveal delay={0.04}>
            <EducationJourney />
          </Reveal>
          <Reveal delay={0.08}>
            <GitHubPanel />
          </Reveal>
          <Reveal delay={0.12}>
            <ContactSection />
          </Reveal>
        </div>
      </main>
      <Footer />
    </MotionConfig>
  );
}
