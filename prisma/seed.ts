import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ---- Profil ----
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullName: "Mamadou Madina DIALLO",
      title: "Développeur FULLSTACK",
      location: "Dakar, Sénégal",
      email: "dmadina.pro@gmail.com",
      phone: "+221 77 680 03 20",
      shortBio:
        "Je transforme vos idées en applications web robustes, j'automatise vos processus avec n8n et je déploie des agents IA qui font gagner un temps précieux aux PME et aux entrepreneurs.",
      bio: "Je suis un développeur fullstack qui aime transformer des idées en produits concrets. Applications web et mobiles, API REST sécurisées, automatisations n8n, agents IA : je conçois des solutions qui font gagner du temps aux PME et aux entrepreneurs. Diplômé en Génie Logiciel, rigoureux et autonome, je livre un code propre, documenté et pensé pour durer — du premier schéma de base de données jusqu'à la mise en production.",
      avatarUrl: null,
      cvUrl: "/cv/Mamadou_Madina_DIALLO_CV.pdf",
      announcement: "Disponible pour de nouvelles opportunités 🚀",
      heroPrefix: "Je conçois des",
      heroSuffix: "qui propulsent votre activité.",
      rotatingWords: JSON.stringify([
        "applications web",
        "applications mobiles",
        "API REST sécurisées",
        "automatisations",
        "agents IA",
        "solutions sur-mesure",
      ]),
      socials: JSON.stringify({
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/",
        instagram: "",
        twitter: "",
        website: "",
      }),
    },
  });

  // ---- Sections gérables ----
  const sections = [
    { key: "about", title: "À propos", subtitle: "Qui je suis", order: 1 },
    { key: "skills", title: "Compétences", subtitle: "Ma stack technique", order: 2 },
    { key: "experience", title: "Expériences", subtitle: "Mon parcours professionnel", order: 3 },
    { key: "projects", title: "Projets", subtitle: "Une sélection de mes réalisations", order: 4 },
    { key: "services", title: "Services", subtitle: "Ce que je peux faire pour vous", order: 5 },
    { key: "certifications", title: "Formations & Certifications", subtitle: "Mon cursus", order: 6 },
    { key: "contact", title: "Contact", subtitle: "Travaillons ensemble", order: 7 },
  ];
  for (const s of sections) {
    await prisma.section.upsert({
      where: { key: s.key },
      update: {},
      create: { ...s, enabled: true },
    });
  }

  // ---- Compétences (CV) ----
  const skills = [
    { name: "FastAPI", category: "Backend", level: 90, icon: "fastapi" },
    { name: "Laravel", category: "Backend", level: 80, icon: "laravel" },
    { name: "Spring Boot", category: "Backend", level: 75, icon: "spring" },
    { name: "Node.js", category: "Backend", level: 85, icon: "nodedotjs" },
    { name: "Next.js", category: "Frontend", level: 80, icon: "nextdotjs" },
    { name: "Angular", category: "Frontend", level: 70, icon: "angular" },
    { name: "Flutter", category: "Mobile", level: 70, icon: "flutter" },
    { name: "PostgreSQL", category: "Base de données", level: 85, icon: "postgresql" },
    { name: "Docker", category: "DevOps", level: 75, icon: "docker" },
    { name: "Git & GitHub", category: "Outils", level: 90, icon: "git" },
    { name: "CI/CD", category: "DevOps", level: 70, icon: "githubactions" },
  ];
  if ((await prisma.skill.count()) === 0) {
    await prisma.skill.createMany({
      data: skills.map((s, i) => ({ ...s, order: i })),
    });
  }

  // ---- Expériences (CV) ----
  const experiences = [
    {
      role: "Développeur Backend",
      company: "Startup Tech Algérienne",
      location: "Remote",
      type: "Remote",
      startDate: "Nov. 2025",
      endDate: "Déc. 2025",
      current: false,
      bullets: JSON.stringify([
        "Modélisation UML et conception de l'architecture d'une base de données relationnelle (SQL) pour une plateforme FinOps.",
        "Modélisation des flux de données et des entités métier pour répondre aux exigences fonctionnelles.",
        "Rédaction de la documentation technique et fonctionnelle.",
      ]),
      order: 0,
    },
    {
      role: "Développeur Backend & Mobile",
      company: "Freelance",
      location: "Dakar",
      type: "Freelance",
      startDate: "Août 2025",
      endDate: "Sept. 2025",
      current: false,
      bullets: JSON.stringify([
        "Développement d'une application mobile BTP (architecture, UI et logique métier).",
        "Création et intégration d'une API REST avec authentification sécurisée.",
        "Participation aux revues de code et respect des normes de développement.",
      ]),
      order: 1,
    },
  ];
  if ((await prisma.experience.count()) === 0) {
    await prisma.experience.createMany({ data: experiences });
  }

  // ---- Formations (CV) ----
  const certifications = [
    {
      kind: "formation",
      title: "Licence Professionnelle en Génie Logiciel",
      institution: "Institut Supérieur d'Informatique, Keur Massar",
      date: "Décembre 2025",
      description: "Conception logicielle, architectures, développement d'applications.",
      order: 0,
    },
    {
      kind: "formation",
      title: "Brevet de Technicien Supérieur en Informatique",
      institution: "Institut Supérieur Informatique, Dakar",
      date: "Juillet 2024",
      description: "Fondamentaux du développement et des systèmes d'information.",
      order: 1,
    },
    {
      kind: "formation",
      title: "Baccalauréat Scientifique (S2)",
      institution: "CPAEX, Keur Massar",
      date: "Juillet 2022",
      description: "Série scientifique, mathématiques et sciences physiques.",
      order: 2,
    },
  ];
  if ((await prisma.certification.count()) === 0) {
    await prisma.certification.createMany({ data: certifications });
  }

  // ---- Services ----
  const services = [
    {
      title: "Conception d'API REST",
      description:
        "Des API sécurisées, documentées et testées, du modèle de données jusqu'aux endpoints, avec authentification et gestion fine des accès.",
      icon: "Server",
      order: 0,
    },
    {
      title: "Architecture & Modélisation",
      description:
        "Modélisation UML, conception de bases de données relationnelles et choix d'architecture adaptés à vos besoins métier.",
      icon: "Boxes",
      order: 1,
    },
    {
      title: "Développement Mobile",
      description:
        "Applications mobiles multiplateformes avec Flutter : architecture, interface et intégration avec vos services backend.",
      icon: "Smartphone",
      order: 2,
    },
    {
      title: "DevOps & Déploiement",
      description:
        "Conteneurisation avec Docker, mise en place de pipelines CI/CD et déploiement d'applications fiables.",
      icon: "Rocket",
      order: 3,
    },
  ];
  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({ data: services });
  }

  // ---- Projets (exemples de départ, à personnaliser dans le dashboard) ----
  const projects = [
    {
      title: "Plateforme FinOps — API & Base de données",
      description:
        "Architecture et modélisation d'une base relationnelle pour une plateforme de gestion financière (FinOps).",
      content:
        "Modélisation UML des entités métier et des flux de données, conception du schéma relationnel SQL et rédaction de la documentation technique et fonctionnelle.",
      category: "professionnel",
      tags: JSON.stringify(["UML", "PostgreSQL", "Architecture", "Documentation"]),
      featured: true,
      order: 0,
    },
    {
      title: "Application mobile BTP",
      description:
        "Application mobile pour le secteur du BTP avec une API REST sécurisée en backend.",
      content:
        "Développement de l'architecture, de l'interface et de la logique métier de l'application mobile, avec création et intégration d'une API REST authentifiée.",
      category: "professionnel",
      tags: JSON.stringify(["Flutter", "API REST", "Auth", "Mobile"]),
      featured: true,
      order: 1,
    },
  ];
  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({ data: projects });
  }

  console.log("✅ Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
