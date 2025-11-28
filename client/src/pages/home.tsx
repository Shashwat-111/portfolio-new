import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AppShowcaseSection } from "@/components/app-showcase";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection, Footer } from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AppShowcaseSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
