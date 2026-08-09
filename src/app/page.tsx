import { notFound } from "next/navigation";
import {
  getProfile,
  getSections,
  getProjects,
  getSkills,
  getExperiences,
  getCertifications,
  getServices,
} from "@/lib/data";
import { BackgroundGrid } from "@/components/site/background-grid";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { AboutSection } from "@/components/site/about-section";
import { SkillsSection } from "@/components/site/skills-section";
import { ExperienceSection } from "@/components/site/experience-section";
import { ProjectsSection } from "@/components/site/projects-section";
import { ServicesSection } from "@/components/site/services-section";
import { CertificationsSection } from "@/components/site/certifications-section";
import { ContactSection } from "@/components/site/contact-section";
import { Footer } from "@/components/site/footer";

export const dynamic = "force-dynamic";

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function Home() {
  const profile = await getProfile();
  if (!profile) notFound();

  const [sections, projects, skills, experiences, certifications, services] =
    await Promise.all([
      getSections(true),
      getProjects(true),
      getSkills(true),
      getExperiences(true),
      getCertifications(true),
      getServices(true),
    ]);

  // Une section n'est affichée que si activée ET qu'elle a du contenu.
  const hasContent: Record<string, boolean> = {
    about: true,
    skills: skills.length > 0,
    experience: experiences.length > 0,
    projects: projects.length > 0,
    services: services.length > 0,
    certifications: certifications.length > 0,
    contact: true,
  };

  const visibleSections = sections.filter((s) => hasContent[s.key]);
  const navItems = visibleSections.map((s) => ({ key: s.key, title: s.title }));

  const renderSection = (key: string) => {
    const section = visibleSections.find((s) => s.key === key);
    if (!section) return null;
    switch (key) {
      case "about":
        return (
          <AboutSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            bio={profile.bio}
            avatarUrl={profile.avatarUrl}
            fullName={profile.fullName}
            socials={profile.socialsObj}
          />
        );
      case "skills":
        return (
          <SkillsSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            skills={skills}
          />
        );
      case "experience":
        return (
          <ExperienceSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            experiences={experiences}
          />
        );
      case "projects":
        return (
          <ProjectsSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            projects={projects}
          />
        );
      case "services":
        return (
          <ServicesSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            services={services}
          />
        );
      case "certifications":
        return (
          <CertificationsSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            items={certifications}
          />
        );
      case "contact":
        return (
          <ContactSection
            key={key}
            title={section.title}
            subtitle={section.subtitle}
            email={profile.email}
            phone={profile.phone}
            location={profile.location}
            socials={profile.socialsObj}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <BackgroundGrid />
      <Navbar
        items={navItems}
        initials={initialsOf(profile.fullName)}
        cvUrl={profile.cvUrl}
      />

      <main className="flex-1">
        <Hero
          title={profile.title}
          announcement={profile.announcement}
          heroPrefix={profile.heroPrefix}
          heroSuffix={profile.heroSuffix}
          shortBio={profile.shortBio}
          words={profile.rotatingWordsList}
          cvUrl={profile.cvUrl}
        />

        {visibleSections.map((s) => renderSection(s.key))}
      </main>

      <Footer
        fullName={profile.fullName}
        email={profile.email}
        socials={profile.socialsObj}
      />
    </>
  );
}
