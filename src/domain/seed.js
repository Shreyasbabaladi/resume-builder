/**
 * Domain — the initial document shown on first load.
 * Replace this with `emptyDoc()` to start blank, or load a user's saved doc.
 */

import { normalize } from "./document.js";

export const SEED = normalize({
  meta: { template: "sidebar", accent: "#1f2d4d", fontScale: 1, density: "comfortable" },
  enabled: { summary: true, skills: true, experience: true },
  personal: {
    name: "Shreyas Babaladi", title: "Frontend Developer",
    email: "shreyasbabaladi16@gmail.com", phone: "8618461745", location: "Bangalore",
    links: { linkedin: "linkedin.com/shreyasbabaladi", github: "github.com/Shreyasbabaladi", website: "shryasbabaladi.in", portfolio: "" },
  },
  summary: "Passionate Frontend Developer with 5 years of experience delivering high-quality web solutions across diverse projects. Dedicated to continuous learning and driving organizational success.",
  skills: {
    Frontend: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Less", "Tailwind", "Ant Design", "Redux"],
    Backend: ["Node.js"], Tools: ["Git", "Jest", "CMS"],
  },
  experience: [
    { company: "WinWire (Client: Tekion)", role: "Senior Frontend Developer", duration: "March 2024 – Present", location: "Bangalore", description: "",
      achievements: [
        "Architected a Monorepo-based Email Template Builder using React, Next.js, and TypeScript, enabling scalable creation of 120+ dynamic templates for client systems.",
        "Led performance tuning and technical audits across web properties, improving Core Web Vitals (LCP, INP, FCP) and eliminating over 1.1 MB of wasted bytes via third-party script optimization and code splitting.",
        "Built scalable domain configuration modules applying the Single Responsibility Principle (SRP) and advanced React patterns like Higher-Order Components (HOCs).",
        "Integrated Pusher-based WebSockets to deliver real-time event notifications, building out complex, highly interactive user experiences.",
      ], stack: ["React", "Next.js", "TypeScript", "WebSockets", "Pusher"] },
    { company: "Lirctek", role: "Frontend Developer", duration: "April 2023 – Feb 2024", location: "Bangalore", description: "",
      achievements: [
        "Implemented a real-time mapping platform for monitoring truck route paths, delivering end-to-end interactive tracking beyond standard CRUD operations.",
        "Developed and optimized the front-end Electronic Logging Device (ELD) module using React.js and ES6, modernizing legacy vehicle monitoring interfaces into responsive UIs.",
        "Refactored legacy architecture, reducing the codebase by 120,000 lines through strategic custom React hooks and HOCs.",
        "Integrated secure identity and access management via Gmail authentication, providing robust, seamless login capabilities.",
      ], stack: ["React.js", "ES6", "Custom Hooks", "HOCs"] },
    { company: "Genpact (Client: PayPal)", role: "Frontend Developer", duration: "April 2021 – April 2023", location: "Bangalore", description: "",
      achievements: [
        "Collaborated with PayPal engineering teams to build and ship high-quality, customer-facing web applications end-to-end using React.js, JavaScript, HTML/CSS, and Redux.",
        "Engineered reusable, responsive component libraries to establish consistent, scalable design systems across multiple production environments.",
        "Built dynamic announcement features and complex campaign web flows to support EU market homepages and drive engagement.",
        "Incorporated comprehensive UI and manual testing into the deployment pipeline to ensure functionality, high code quality, and production-grade reliability.",
      ], stack: ["React.js", "JavaScript", "HTML/CSS", "Redux"] },
  ],
});
