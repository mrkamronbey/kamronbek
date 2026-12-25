import { ContactSection } from "@/shared/components";
import { HeroSection }       from "./components/HeroSection";
import { ProjectsSection }   from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ServicesSection }   from "./components/ServicesSection";
import { BlogSection }       from "./components/BlogSection";

export function HomeModule() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <ServicesSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}
