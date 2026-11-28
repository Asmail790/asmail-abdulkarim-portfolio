import { allSkills } from "@/data/all-skills";
import type { PortfolioData } from "@/data/types";
import imageUrl from "../../../public/face.png";

export const nonTechnicalPortfolio: PortfolioData = {
  uiSettings: {
    showMarquee: true,
    showPortfolioImage: true,
    showQuickFacts: true,
    showResume: true,
    sectionLimits: {
      education: 6,
      experience: 6,
      projects: 6,
      skills: 6,
      certificates: 6,
      technicalWritings: 6,
      proofLimit: 6,
      pointsLimit: 6,
    },
  },
  resumeSettings: {
    showPortfolioImage: true,
    sectionLimits: {
      education: null,
      experience: 3,
      projects: null,
      skills: null,
      certificates: null,
      technicalWritings: null,
      proofLimit: null,
      pointsLimit: null,
    },
  },
  profile: {
    firstName: "Asmail",
    lastName: "Abdulkarim",
    role: "Detail-Oriented Problem Solver",
    tagline: [
      {
        text: "Master's graduate in computer science with a focus on ",
        emphasis: false,
      },
      {
        text: "clear communication, structure, and getting things done",
        emphasis: true,
      },
      {
        text: " — now looking for roles outside IT where those strengths matter most.",
        emphasis: false,
      },
    ],
    bio: [
      [
        {
          text: "I'm a master's graduate in computer science who enjoys solving problems and making complex things easy to understand. I'm now looking for roles outside IT where clear communication, careful planning, and reliability matter most.",
          emphasis: false,
        },
      ],
      [
        {
          text: "I've co-founded a collaborative open-source project, built a free practice website used by 2,000–3,000 people every month, and taken several ideas from first sketch to launch on my own. Along the way I've learned to ",
          emphasis: false,
        },
        { text: "organize my work, pay attention to detail", emphasis: true },
        {
          text: ", and stay calm when plans change.",
          emphasis: false,
        },
      ],
    ],
    availableForWork: true,
    location: "Malmö, Sweden",
    email: "Asmail.Abdulkarim.125@gmail.com",
    phone: "+46-735-678-698",
    heroBadge: { value: "2k–3k", label: "monthly users of my site" },
    image: imageUrl,
    githubUrl: null,
    linkedin: "https://www.linkedin.com/in/asmail-abdulkarim-5250a3181/",
    twitter: null,
    youtube: null,
    blog: null,
  },
  education: [
    {
      include: true,
      includeInResume: true,
      degree: "Master of Science",
      major: "Computer Science",
      school: "LTH, Lund University",
      period: "2016 — 2021",
      description:
        "Master's degree in Computer Science, with a focus on structured problem solving, research, and presenting complex ideas clearly. Coursework covered software engineering, language technology, artificial intelligence, and image analysis.",
    },
  ],
  languages: [
    { include: true, name: "Swedish", level: "Fluent", includeInResume: true },
    { include: true, name: "English", level: "Fluent", includeInResume: true },
  ],
  skills: {
    "Communication & Teamwork": [
      allSkills["Communication"],
      allSkills["Teamwork"],
      allSkills["Project Documentation"],
      allSkills["Technical Documentation"],
    ],
    "Organization & Reliability": [
      allSkills["Planning & Organization"],
      allSkills["Attention to Detail"],
      allSkills["Stress Management"],
      allSkills["Leadership"],
    ],
    "Problem Solving & Learning": [
      allSkills["Problem Solving"],
      allSkills["Analytical Skills"],
      allSkills["Adaptability"],
      allSkills["Computer Science"],
    ],
    "Digital Confidence": [
      allSkills["WordPress"],
      allSkills["Content Management Systems (CMS)"],
      allSkills["SEO"],
      allSkills["HTML5"],
      allSkills["CSS"],
    ],
  },
  quickFacts: [
    {
      include: true,
      value: "MSc",
      label: "Computer Science — Lund University",
    },
    {
      include: true,
      value: "2k–3k",
      label: "monthly users of a site I built and run",
    },
    {
      include: true,
      value: "2",
      label: "languages spoken fluently — Swedish & English",
    },
    {
      include: true,
      value: "Co-founder",
      label: "of a collaborative open-source project",
    },
  ],
  experience: [
    {
      include: true,
      includeInResume: true,
      role: "Co-founder — Open-Source Project",
      company: "eridu-tech",
      period: "2024 — Ongoing",
      points: [
        "Co-founded a collaborative open-source project and helped take it from an early idea to a working toolkit other people can use.",
        "Wrote clear project documentation and explained decisions so new contributors could get involved without extra support.",
        "Kept quality high by testing our work carefully before each release.",
      ],
      stack: [
        allSkills["Communication"],
        allSkills["Teamwork"],
        allSkills["Project Documentation"],
        allSkills["Problem Solving"],
        allSkills["Attention to Detail"],
      ],
      summary: null,
      liveUrl: "https://www.eridu-tech.io/",
      repoUrl: null,
      proof: [
        "Co-founded a collaborative project",
        "Wrote contributor documentation",
      ],
    },
    {
      include: true,
      includeInResume: true,
      role: "Creator & Maintainer — Practice Website",
      company: "Personal Project",
      period: "2024 — Present",
      points: [
        "Spotted a gap in free practice material for job seekers and built a website to fill it — it now attracts 2,000–3,000 visitors every month.",
        "Run the site independently, from planning and content to launch and ongoing improvements.",
        "Keep the service simple and reliable so visitors can practise without distractions.",
      ],
      stack: [
        allSkills["Planning & Organization"],
        allSkills["Problem Solving"],
        allSkills["Adaptability"],
        allSkills["Attention to Detail"],
      ],
      summary: null,
      liveUrl: "https://switch-challenge-pratice.org/",
      repoUrl: null,
      proof: [
        "2,000–3,000 monthly visitors",
        "Planned, launched, and maintained independently",
      ],
    },
    {
      include: true,
      includeInResume: true,
      role: "Creator — Document Summary Tool",
      company: "Personal Project",
      period: "2024 — 2025",
      points: [
        "Built a tool that gathers public work-environment information and turns long PDF documents into short, easy-to-read summaries.",
        "Designed the workflow around a real, repetitive task to save time and reduce manual reading.",
        "Automated routine checks so the tool stayed dependable as it grew.",
      ],
      stack: [
        allSkills["Problem Solving"],
        allSkills["Analytical Skills"],
        allSkills["Attention to Detail"],
        allSkills["Planning & Organization"],
      ],
      summary: null,
      liveUrl: null,
      repoUrl: null,
      proof: [
        "Turns long PDFs into short summaries",
        "Built around a real time-saving need",
      ],
    },
  ],
  projects: [
    {
      include: true,
      includeInResume: true,
      title: "Free Aptitude-Test Practice Site",
      description:
        "A free website that helps job seekers prepare for aptitude tests — used by 2,000–3,000 people every month.",
      highlights: [
        "Built and run the site independently, from the first idea to launch and ongoing improvements.",
        "Focused on a clear, distraction-free experience so visitors can practise with as little friction as possible.",
        "Keep it reliable and up to date so returning visitors always have working practice material.",
      ],
      tech: [
        allSkills["TypeScript"],
        allSkills["Svelte"],
        allSkills["Cloudflare D1"],
      ],
      year: "2024 — Present",
      featured: true,
      liveUrl: "https://switch-challenge-pratice.org/",
      repoUrl: null,
      proof: [
        "2,000–3,000 monthly visitors",
        "Independent project from idea to launch",
      ],
    },
    {
      include: true,
      includeInResume: true,
      title: "Document Summary Tool",
      description:
        "A desktop tool that gathers public work-environment information and summarizes long PDF documents into plain-language overviews.",
      highlights: [
        "Designed around a real, repetitive reading task to save time and reduce manual work.",
        "Turns dense documents into short summaries that are easier to scan and act on.",
        "Added automated checks so the core workflow stayed dependable.",
      ],
      tech: [allSkills["Electron"], allSkills["OpenAI"], allSkills["SQLite"]],
      year: "2024 — 2025",
      featured: false,
      liveUrl: null,
      repoUrl: null,
      proof: [
        "Summarizes dense PDFs",
        "Built to save time on repetitive reading",
      ],
    },
    {
      include: true,
      includeInResume: true,
      title: "Icon Generator Website",
      description:
        "A website that turns a short text description into a custom icon.",
      highlights: [
        "Built the site from idea to launch and deployed it for public use.",
        "Focused on a simple flow: describe what you need, then get an icon.",
        "Added automated checks so the core experience kept working.",
      ],
      tech: [allSkills["Next.js"], allSkills["OpenAI"], allSkills["Vercel"]],
      year: "2023 — 2024",
      featured: false,
      liveUrl: "https://icon-generator-asmail790s-projects.vercel.app/home",
      repoUrl: null,
      proof: ["Publicly deployed", "Simple text-to-icon workflow"],
    },
  ],
  technicalWritings: [],
  certificates: [
    {
      include: true,
      includeInResume: true,
      title: "Certified Tester Foundation Level",
      issuer: "ATSQA",
      year: "—",
      description:
        "ISTQB-aligned foundation certificate covering quality assurance, test design, and test management — a structured approach to catching problems early.",
      credentialUrl:
        "https://atsqa.org/certified-testers/profile/4f5198e0bfd445abb6f963fcf7858020",
      credentialId: null,
      skills: [
        allSkills["Attention to Detail"],
        allSkills["Problem Solving"],
        allSkills["Planning & Organization"],
      ],
    },
  ],
  sectionOrder: ["education", "experience", "projects", "certificates"],
};
