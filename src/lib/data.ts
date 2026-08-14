export const company = {
  name: "Deshmukh Technologies",
  legalName: "Deshmukh Technologies LLP",
  shortName: "Deshmukh",
  founder: "Sadad Siddi",
  tagline: "Transforming Ideas Into Powerful Digital Solutions",
  url: "https://deshmukhtechnologies.com",
  phone: "+91 98811 56655",
  email: "admin@deshmukhtechnologies.com",
  founderEmail: "siddisadadhusen@gmail.com",
  address: "Degloor, Nanded, Maharashtra, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Degloor%20Nanded%20Maharashtra%20India",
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
    title: "Experienced development team",
    description:
      "Senior engineers, designers, and architects who have shipped production systems at scale.",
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

export const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Projects" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 24, suffix: "/7", label: "Support" },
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
    description:
      "Understand your business, goals, users, and requirements.",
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
      "A unified operations platform that replaced disconnected spreadsheets and departmental tools with live dashboards, approval workflows, and automated reporting.",
    challenge:
      "Leadership had no single view of pipeline, delivery, and finance. Teams spent hours reconciling data across tools that could not talk to each other.",
    outcome:
      "Operations cycle time dropped, reporting became automatic, and managers gained a trusted daily picture of the business.",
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
      "A high-conversion storefront and admin suite built for catalog growth, regional pricing, and dependable checkout.",
    challenge:
      "The existing site struggled under traffic spikes and offered a checkout experience that lost customers on mobile.",
    outcome:
      "Faster pages, a streamlined checkout, and infrastructure that stays stable during campaign peaks.",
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
      "A clinic operations system covering scheduling, patient records, and staff coordination with privacy-first access controls.",
    challenge:
      "Front-desk teams managed appointments by phone and paper, creating delays and incomplete records.",
    outcome:
      "Patients book in minutes, clinicians see complete histories, and administrators track utilization in real time.",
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
      "An ERP built around the realities of production floors — materials, work orders, quality checks, and dispatch in one system.",
    challenge:
      "Inventory drift and disconnected production planning caused missed delivery windows and excess stock.",
    outcome:
      "Live inventory accuracy, clearer production sequencing, and reports that finance and operations both trust.",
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
      "An AI-assisted support layer that resolves routine questions, routes complex cases, and gives agents full conversation context.",
    challenge:
      "Support volume grew faster than the team, and customers waited too long for answers to repeat questions.",
    outcome:
      "First-response times improved dramatically while agents focused on the conversations that need a human.",
    technologies: ["Python", "React", "Node.js", "PostgreSQL", "AWS"],
    accent: "violet",
    visual: "ai",
  },
] as const;

export const testimonials = [
  {
    name: "Priya Nair",
    role: "Operations Director",
    company: "Northpeak Manufacturing",
    quote:
      "Deshmukh Technologies rebuilt our operations stack with a level of care we had not seen from previous vendors. The platform is clear, fast, and the team stayed with us well after launch.",
    initials: "PN",
  },
  {
    name: "James Okonkwo",
    role: "Founder",
    company: "Helio Retail",
    quote:
      "They treated our storefront like a product, not a brochure. Conversion improved, checkout became reliable on mobile, and we finally have an admin experience the team enjoys using.",
    initials: "JO",
  },
  {
    name: "Dr. Amira Hassan",
    role: "Chief Operating Officer",
    company: "Lumen Health Group",
    quote:
      "Security and usability were never in conflict. Our clinicians adopted the new system quickly, and patients notice how much simpler scheduling has become.",
    initials: "AH",
  },
] as const;

export const team = [
  {
    name: "Sadad Siddi",
    role: "Founder & Managing Director",
    bio: "Full-stack engineer leading client strategy and delivery. Builds scalable web and enterprise systems across Java, Spring Boot, React, and AWS.",
    initials: "SS",
  },
  {
    name: "Elena Voss",
    role: "Head of Engineering",
    bio: "Owns architecture quality, delivery standards, and the technical health of every product we ship.",
    initials: "EV",
  },
  {
    name: "Rohan Mehta",
    role: "Product Design Lead",
    bio: "Shapes the interfaces and design systems that make complex software feel simple.",
    initials: "RM",
  },
  {
    name: "Sofia Alvarez",
    role: "Cloud & DevOps Lead",
    bio: "Builds the infrastructure, pipelines, and observability that keep products reliable.",
    initials: "SA",
  },
] as const;

export const careers = [
  {
    title: "Senior Full-Stack Engineer",
    type: "Full-time · Remote / Hybrid",
    summary:
      "Design and ship production applications across React, Node.js, and cloud services.",
  },
  {
    title: "Product Designer",
    type: "Full-time · Hybrid",
    summary:
      "Lead UX research, interface design, and design-system work for enterprise products.",
  },
  {
    title: "AI Engineer",
    type: "Full-time · Remote",
    summary:
      "Build applied AI features, retrieval workflows, and automation that create measurable value.",
  },
] as const;

export const posts = [
  {
    slug: "architecture-that-grows-with-you",
    title: "Architecture That Grows With You",
    excerpt:
      "How we design software so the first release is solid and the tenth release is still a pleasure to change.",
    date: "March 12, 2026",
    category: "Engineering",
  },
  {
    slug: "from-process-to-product",
    title: "From Process to Product",
    excerpt:
      "A practical look at turning messy operational workflows into software people actually want to use.",
    date: "February 4, 2026",
    category: "Product",
  },
  {
    slug: "ai-where-it-earns-its-place",
    title: "AI Where It Earns Its Place",
    excerpt:
      "Not every workflow needs a model. Here is how we decide where intelligence belongs.",
    date: "January 18, 2026",
    category: "AI",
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
      { label: "Software Development", href: "/services#custom-software-development" },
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
      { label: "Business Software", href: "/solutions#business-management-software" },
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
