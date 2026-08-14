export type CareerRole = {
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  preferred: string[];
  benefits: string[];
  applicationProcess: string[];
};

export const careerRoles: CareerRole[] = [
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote / Hybrid · India",
    employmentType: "Full-time",
    experience: "5+ years building production web applications",
    summary:
      "Design and ship production applications across React, Node.js, and cloud services, working directly with the founder on client delivery.",
    responsibilities: [
      "Own features from technical design through production support.",
      "Build TypeScript applications with clear domain boundaries and tests.",
      "Review code, improve reliability, and keep documentation honest.",
      "Collaborate with design and stakeholders without hiding complexity.",
    ],
    requirements: [
      "Strong experience with React and a modern Node.js or equivalent backend.",
      "Comfort with PostgreSQL, APIs, and cloud deployment basics.",
      "Evidence of shipping and maintaining software used by real users.",
      "Clear written communication in English.",
    ],
    preferred: [
      "Next.js App Router experience.",
      "Familiarity with Java/Spring Boot or Python services.",
      "Interest in security, accessibility, and performance as default practice.",
    ],
    benefits: [
      "Direct work with the founder on live product decisions.",
      "Remote-friendly collaboration with a Degloor-based studio.",
      "Scope to shape engineering standards as the team grows.",
    ],
    applicationProcess: [
      "Email a short note, CV or GitHub, and one project you are proud of.",
      "We review applications manually. There is no applicant tracking system yet.",
      "If there is a fit, we schedule a conversation and a practical discussion of past work.",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    department: "Design",
    location: "Hybrid · India",
    employmentType: "Full-time",
    experience: "4+ years designing software products or complex websites",
    summary:
      "Lead UX research, interface design, and design-system work for operational and customer-facing products.",
    responsibilities: [
      "Turn messy operational workflows into clear interface proposals.",
      "Produce wireframes, high-fidelity UI, and usable design systems.",
      "Work with engineering so designs survive implementation.",
      "Advocate for accessibility and content clarity, not decoration.",
    ],
    requirements: [
      "A portfolio of shipped product work, not only marketing pages.",
      "Comfort interviewing users and translating findings into flows.",
      "Fluency with modern design tools and developer handoff.",
    ],
    preferred: [
      "Experience with B2B, healthcare, or operations-heavy products.",
      "Basic front-end literacy (HTML/CSS/React) to collaborate tightly.",
    ],
    benefits: [
      "Influence on product direction from discovery through launch.",
      "A studio that treats design as part of delivery, not a slide deck.",
      "Flexible hybrid working with async communication.",
    ],
    applicationProcess: [
      "Email your portfolio and a short note on a product problem you solved.",
      "Applications are read by the founder. Nothing is auto-filed into an ATS.",
      "Selected candidates are invited to a working discussion of a past case.",
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    department: "Applied AI",
    location: "Remote · India",
    employmentType: "Full-time",
    experience: "3+ years building applied ML or LLM features in production",
    summary:
      "Build applied AI features, retrieval workflows, and automation that create measurable value inside real products.",
    responsibilities: [
      "Identify where models help — and where rules or UX are the better fix.",
      "Implement retrieval, evaluation, and human review around model output.",
      "Keep prompts, data, and failure modes documented.",
      "Ship features that remain useful when a model is slow or uncertain.",
    ],
    requirements: [
      "Production experience with Python or TypeScript AI integrations.",
      "Understanding of evaluation, grounding, and data privacy constraints.",
      "Ability to explain trade-offs to non-specialist stakeholders.",
    ],
    preferred: [
      "Document intelligence, support automation, or workflow extraction work.",
      "Familiarity with PostgreSQL and basic product engineering.",
    ],
    benefits: [
      "Applied work on client problems rather than research for its own sake.",
      "Room to set evaluation standards as AI offerings grow.",
      "Remote collaboration with clear written working norms.",
    ],
    applicationProcess: [
      "Email a CV and a concise description of an AI feature you shipped.",
      "We do not store applications in a hiring platform yet; email is the system of record.",
      "Next steps are a conversation about evaluation, failure cases, and product fit.",
    ],
  },
];

export function getCareerRole(slug: string) {
  return careerRoles.find((role) => role.slug === slug);
}
