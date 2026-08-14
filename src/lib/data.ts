export const company = {
  name: "Deshmukh Technologies",
  legalName: "Deshmukh Technologies LLP",
  shortName: "Deshmukh",
  founder: "Sadad Siddi",
  tagline: "Transforming Ideas Into Powerful Digital Solutions",
  phone: "+91 98811 56655",
  email: "admin@deshmukhtechnologies.com",
  founderEmail: "siddisadadhusen@gmail.com",
  address: "Degloor, Nanded, Maharashtra, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Degloor%20Nanded%20Maharashtra%20India",
  hours: "Monday – Friday, 9:00 AM – 7:00 PM IST",
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sadad-siddi-58376b299",
    },
    { name: "GitHub", href: "https://github.com/siddisadad" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const trustIndicators = [
  "Custom Solutions",
  "Scalable Technology",
  "Experienced Team",
  "End-to-End Support",
] as const;

export const aboutHighlights = [
  {
    title: "Business-focused solutions",
    description:
      "Every product is shaped around measurable outcomes, not technology for its own sake.",
  },
  {
    title: "Founder-led engineering",
    description:
      "Founder-led engineering with specialists engaged when a project needs extra depth.",
  },
  {
    title: "Modern technology stack",
    description:
      "We choose proven, current tools that keep your product fast, secure, and easy to evolve.",
  },
  {
    title: "Scalable architecture",
    description:
      "Systems designed to grow with your users, data, and operational complexity.",
  },
  {
    title: "Long-term support",
    description:
      "Launch is the beginning. We stay with you for maintenance, iteration, and reliability.",
  },
] as const;

export const capabilities = [
  {
    title: "Founder-led",
    description:
      "Work directly with the person designing and building your product.",
  },
  {
    title: "End-to-end",
    description: "Discovery, design, engineering, launch, and ongoing support.",
  },
  {
    title: "Modern stack",
    description:
      "Web, mobile, cloud, and automation tools chosen for longevity.",
  },
  {
    title: "India-based",
    description:
      "A Degloor studio serving teams across India and remote partners.",
  },
] as const;

export const services = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Build secure, scalable business applications tailored to specific workflows.",
    details:
      "From internal operations platforms to customer-facing products, we design and engineer software that fits the way your organization actually works. Architecture, security, integrations, and long-term maintainability are built in from day one.",
    icon: "cpu",
  },
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "Modern, responsive, SEO-friendly websites and web applications.",
    details:
      "We create high-performing websites and web apps that load quickly, rank well, and convert visitors into customers. Every interface is responsive, accessible, and aligned with your brand.",
    icon: "globe",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "High-performance Android and iOS applications.",
    details:
      "Native-quality mobile experiences with Flutter and React Native, or platform-specific builds when performance demands it. We cover product design, development, store release, and ongoing updates.",
    icon: "smartphone",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "User-focused interfaces designed for usability and conversion.",
    details:
      "Research, wireframes, design systems, and high-fidelity interfaces that reduce friction. We design for clarity, accessibility, and the moments that move a customer to act.",
    icon: "palette",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Cloud deployment, infrastructure, scalability, monitoring, and automation.",
    details:
      "Reliable cloud environments on AWS and Azure with infrastructure as code, CI/CD, observability, and cost-aware scaling. Your product stays available as demand grows.",
    icon: "cloud",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    description:
      "AI-powered applications, workflow automation, chatbots, and intelligent business solutions.",
    details:
      "We apply machine learning, document intelligence, and workflow automation where they create measurable value — reducing manual work, accelerating decisions, and improving customer response times.",
    icon: "sparkles",
  },
] as const;

export const solutions = [
  {
    slug: "business-management-software",
    title: "Business Management Software",
    description:
      "Unify operations, reporting, and daily workflows in one connected platform.",
    icon: "layout-dashboard",
  },
  {
    slug: "crm-solutions",
    title: "CRM Solutions",
    description:
      "Give sales and support teams a clear view of every customer relationship.",
    icon: "users",
  },
  {
    slug: "erp-solutions",
    title: "ERP Solutions",
    description:
      "Connect finance, inventory, production, and people into a single source of truth.",
    icon: "boxes",
  },
  {
    slug: "inventory-management",
    title: "Inventory Management",
    description:
      "Track stock, procurement, and fulfillment with real-time accuracy.",
    icon: "warehouse",
  },
  {
    slug: "billing-accounting",
    title: "Billing & Accounting Software",
    description:
      "Automate invoicing, collections, and financial reporting with audit-ready records.",
    icon: "receipt",
  },
  {
    slug: "customer-portals",
    title: "Customer Portals",
    description:
      "Secure self-service experiences for orders, documents, and account management.",
    icon: "panel-right",
  },
  {
    slug: "automation-systems",
    title: "Automation Systems",
    description:
      "Replace repetitive processes with reliable, observable workflow automation.",
    icon: "workflow",
  },
  {
    slug: "ai-powered-applications",
    title: "AI-Powered Applications",
    description:
      "Embed intelligence into products — from assistants to document understanding.",
    icon: "bot",
  },
] as const;

export const industries = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description:
      "Production planning, shop-floor visibility, and quality systems that keep operations moving.",
    icon: "factory",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Secure platforms for appointments, records, and care coordination.",
    icon: "heart-pulse",
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Learning platforms, campus operations, and student engagement systems.",
    icon: "graduation-cap",
  },
  {
    slug: "retail",
    title: "Retail",
    description:
      "Commerce, inventory, and omnichannel experiences built for conversion.",
    icon: "shopping-bag",
  },
  {
    slug: "finance",
    title: "Finance",
    description:
      "Compliant, high-trust applications for payments, reporting, and client services.",
    icon: "landmark",
  },
  {
    slug: "logistics",
    title: "Logistics",
    description:
      "Tracking, routing, and warehouse systems that improve delivery reliability.",
    icon: "truck",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    description:
      "Listings, CRM, and property operations software for brokers and developers.",
    icon: "building-2",
  },
  {
    slug: "startups",
    title: "Startups",
    description:
      "MVP to scale — product engineering that helps new ventures move with confidence.",
    icon: "rocket",
  },
] as const;

export const whyChoose = [
  "Business-focused approach",
  "Custom-built solutions",
  "Modern technology stack",
  "Transparent communication",
  "On-time delivery",
  "Scalable architecture",
  "Security-first development",
  "Long-term technical support",
] as const;

export const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "Java",
  "Spring Boot",
  "Python",
  "PHP",
  "Flutter",
  "React Native",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Azure",
  "Docker",
  "Git",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your business, goals, users, and requirements.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Create wireframes, UI/UX, architecture, and technical strategy.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build, test, integrate, and continuously improve the solution.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "Deploy the product and provide ongoing maintenance and support.",
  },
] as const;

export const projects = [
  {
    slug: "business-management-platform",
    title: "Business Management Platform",
    category: "Enterprise Software",
    description:
      "Centralized business management solution with analytics and automation.",
    summary:
      "A representative operations platform that unifies live dashboards, approval workflows, and automated reporting in place of disconnected departmental tools.",
    challenge:
      "Leadership often has no single view of pipeline, delivery, and finance. Teams spend hours reconciling data across tools that cannot talk to each other.",
    outcome:
      "Designed so managers share one daily picture of the business, with reporting produced from the same records operations already use.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    accent: "cyan",
    visual: "dashboard",
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Digital Commerce",
    description:
      "Scalable online shopping platform with secure payments and modern UX.",
    summary:
      "A representative storefront and admin suite designed for catalog growth, regional pricing, and dependable checkout.",
    challenge:
      "Many existing sites struggle under traffic spikes and lose customers on a checkout that was never designed for mobile.",
    outcome:
      "Designed around fast pages, a streamlined checkout, and infrastructure that can stay stable during campaign peaks.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Docker"],
    accent: "blue",
    visual: "commerce",
  },
  {
    slug: "healthcare-management-system",
    title: "Healthcare Management System",
    category: "Healthtech",
    description:
      "Digital platform for appointments, records, and operational management.",
    summary:
      "A representative clinic operations system covering scheduling, records, and staff coordination with privacy-first access controls.",
    challenge:
      "Front-desk teams that manage appointments by phone and paper create delays and incomplete records.",
    outcome:
      "Designed so patients can book without a phone queue, clinicians see a complete history, and administrators can review utilization.",
    technologies: ["React", "Java", "Spring Boot", "PostgreSQL", "Azure"],
    accent: "teal",
    visual: "health",
  },
  {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    category: "Industrial Systems",
    description:
      "Integrated ERP platform for inventory, production, sales, and reporting.",
    summary:
      "A representative ERP shaped around production floors — materials, work orders, quality checks, and dispatch in one system.",
    challenge:
      "Inventory drift and disconnected production planning typically cause missed delivery windows and excess stock.",
    outcome:
      "Designed for live inventory, clearer production sequencing, and reports that finance and operations can share.",
    technologies: ["Java", "Spring Boot", "MySQL", "React", "Docker"],
    accent: "indigo",
    visual: "erp",
  },
  {
    slug: "ai-customer-support-platform",
    title: "AI Customer Support Platform",
    category: "AI & Automation",
    description:
      "Intelligent chatbot and automation system for customer service.",
    summary:
      "A representative AI-assisted support layer that can resolve routine questions, route complex cases, and give agents conversation context.",
    challenge:
      "Support volume often grows faster than the team, and customers wait too long for answers to repeat questions.",
    outcome:
      "Designed so routine questions can be handled automatically while agents focus on conversations that need a person.",
    technologies: ["Python", "React", "Node.js", "PostgreSQL", "AWS"],
    accent: "violet",
    visual: "ai",
  },
] as const;

export const team = [
  {
    name: "Sadad Siddi",
    role: "Founder & Managing Director",
    bio: "Full-stack engineer leading client strategy and delivery. Builds web and enterprise systems across Java, Spring Boot, React, and AWS.",
    initials: "SS",
  },
] as const;

export const faqs = [
  {
    question: "How do engagements typically start?",
    answer:
      "We begin with a consultation to understand your goals, constraints, and current systems. From there we propose a discovery plan, timeline, and commercial structure that matches the work.",
  },
  {
    question: "Do you work with startups as well as enterprises?",
    answer:
      "Yes. We partner with early-stage teams that need a strong first product, and with established organizations modernizing operations, customer experience, or internal platforms.",
  },
  {
    question: "What does a typical project timeline look like?",
    answer:
      "Focused product slices can ship in a matter of weeks. Broader platforms usually move through discovery, design, and iterative delivery over several months, with production value released along the way.",
  },
  {
    question: "Can you work with our existing systems?",
    answer:
      "We regularly integrate with CRMs, ERPs, payment providers, identity platforms, and custom databases. The architecture is designed around what you already rely on.",
  },
  {
    question: "How do you handle security and data protection?",
    answer:
      "Security is part of design, not a late checklist. We apply least-privilege access, encrypted transport, careful data handling, and infrastructure practices appropriate to your industry.",
  },
  {
    question: "Will we own the source code?",
    answer:
      "Yes. Client work is delivered with documentation and ownership terms that leave you in control of the product.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Every engagement can include a support and improvement retainer covering monitoring, maintenance, and the next set of product iterations.",
  },
  {
    question: "How are project budgets estimated?",
    answer:
      "After discovery we provide a scoped estimate with clear assumptions. If the work is better suited to a retainer or phased delivery, we recommend that instead of a single fixed number.",
  },
  {
    question: "How quickly will you respond to an enquiry?",
    answer:
      "We aim to reply within one business day during Monday–Friday, 9:00 AM–7:00 PM IST. Urgent requests can also go to the studio phone or email listed on the contact page.",
  },
] as const;

export const serviceOptions = [
  "Custom Software Development",
  "Website Development",
  "Mobile App Development",
  "UI/UX Design",
  "Cloud & DevOps",
  "AI & Automation",
  "Not sure yet",
] as const;

export const budgetOptions = [
  "Under ₹2 Lakh",
  "₹2 Lakh – ₹5 Lakh",
  "₹5 Lakh – ₹15 Lakh",
  "₹15 Lakh – ₹30 Lakh",
  "₹30 Lakh+",
  "Not sure yet",
] as const;

export const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      {
        label: "Software Development",
        href: "/services#custom-software-development",
      },
      { label: "Website Development", href: "/services#website-development" },
      { label: "Mobile Apps", href: "/services#mobile-app-development" },
      { label: "UI/UX", href: "/services#ui-ux-design" },
      { label: "Cloud & DevOps", href: "/services#cloud-devops" },
      { label: "AI & Automation", href: "/services#ai-automation" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "ERP", href: "/solutions#erp-solutions" },
      { label: "CRM", href: "/solutions#crm-solutions" },
      {
        label: "Business Software",
        href: "/solutions#business-management-software",
      },
      { label: "Automation", href: "/solutions#automation-systems" },
      { label: "AI Solutions", href: "/solutions#ai-powered-applications" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
      { label: "Case Studies", href: "/projects" },
    ],
  },
] as const;
