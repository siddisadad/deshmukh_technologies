export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  category: string;
  tags: string[];
  readingTime: string;
  seoTitle: string;
  seoDescription: string;
  content: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "architecture-that-grows-with-you",
    title: "Architecture That Grows With You",
    excerpt:
      "How we design software so the first release is solid and the tenth release is still a pleasure to change.",
    author: "Sadad Siddi",
    publishedAt: "2026-03-12",
    category: "Engineering",
    tags: ["architecture", "next.js", "product engineering"],
    readingTime: "6 min read",
    seoTitle: "Software architecture that can grow with your product",
    seoDescription:
      "Practical architecture choices for first releases that stay maintainable as a product, team, and traffic grow.",
    content: [
      {
        type: "p",
        text: "Early software often has to do two jobs at once: prove value quickly, and avoid becoming a rewrite six months later. The way through that tension is not a heavier framework. It is a small set of boundaries that stay cheap to change.",
      },
      {
        type: "h2",
        text: "Start with the workflow, not the stack",
      },
      {
        type: "p",
        text: "The most expensive architecture mistakes begin as misunderstood processes. Before we choose a database or a cloud service, we map the work people already do — approvals, exceptions, reports, and the moments where data is currently copied by hand. Software should compress those loops, not invent a parallel set of screens.",
      },
      {
        type: "h2",
        text: "Keep the first cut boring on purpose",
      },
      {
        type: "ul",
        items: [
          "One application boundary until a second one is forced by scale or team ownership.",
          "Postgres (or an equivalent relational store) before a zoo of specialist databases.",
          "Server-rendered pages where SEO and first load matter; client components only where interaction requires them.",
          "Explicit domain types instead of leaking transport shapes through the UI.",
        ],
      },
      {
        type: "h2",
        text: "Design for the tenth change",
      },
      {
        type: "p",
        text: "A maintainable system is one where a new report, role, or integration does not require rewriting the core. We keep write paths obvious, isolate third-party vendors behind small adapters, and treat observability as part of the product — not a later operations project. That is how a first release stays honest as the business grows.",
      },
    ],
  },
  {
    slug: "from-process-to-product",
    title: "From Process to Product",
    excerpt:
      "A practical look at turning messy operational workflows into software people actually want to use.",
    author: "Sadad Siddi",
    publishedAt: "2026-02-04",
    category: "Product",
    tags: ["product", "operations", "ux"],
    readingTime: "5 min read",
    seoTitle: "Turning operational processes into usable software",
    seoDescription:
      "How Deshmukh Technologies turns messy operational workflows into software teams will actually use.",
    content: [
      {
        type: "p",
        text: "Most internal tools fail for a simple reason: they model the org chart instead of the work. People then keep their spreadsheets, and the new system becomes another place to copy numbers at the end of the week.",
      },
      {
        type: "h2",
        text: "Watch the exceptions",
      },
      {
        type: "p",
        text: "Happy-path forms are easy to draw. The product is in the exceptions — rush orders, partial deliveries, a customer who pays differently, a clinician who needs a note that does not fit the template. We spend discovery time on those edges because they are where software either earns trust or gets bypassed.",
      },
      {
        type: "h2",
        text: "Make the default path faster than the workaround",
      },
      {
        type: "ul",
        items: [
          "Capture data once, as close to the event as possible.",
          "Show people the next action, not a dashboard of everything.",
          "Prefer fewer screens with clear states over a maze of optional fields.",
          "Keep audit history visible so teams do not maintain a shadow record.",
        ],
      },
      {
        type: "p",
        text: "When the official path is the fastest path, adoption stops being a training problem. It becomes the way the company already prefers to work.",
      },
    ],
  },
  {
    slug: "ai-where-it-earns-its-place",
    title: "AI Where It Earns Its Place",
    excerpt:
      "Not every workflow needs a model. Here is how we decide where intelligence belongs.",
    author: "Sadad Siddi",
    publishedAt: "2026-01-18",
    category: "AI",
    tags: ["ai", "automation", "product strategy"],
    readingTime: "5 min read",
    seoTitle: "Where AI actually belongs in business software",
    seoDescription:
      "A practical filter for applying AI and automation only where they reduce work or improve decisions.",
    content: [
      {
        type: "p",
        text: "AI is useful when it removes repetitive judgement or summarises information a person would otherwise hunt for. It is expensive theatre when it is bolted onto a product that still cannot do the basic job reliably.",
      },
      {
        type: "h2",
        text: "A simple filter",
      },
      {
        type: "ul",
        items: [
          "Is the task frequent, bounded, and currently done by a person copying or classifying information?",
          "Can a wrong answer be caught quickly by a human, or would it cause silent harm?",
          "Do we have the source documents, logs, or structured data needed to ground the model?",
          "Will the feature still be valuable if the model is slow, uncertain, or unavailable?",
        ],
      },
      {
        type: "h2",
        text: "Prefer tools around the work",
      },
      {
        type: "p",
        text: "The highest-return applications we see are unglamorous: drafting replies from existing knowledge, extracting fields from documents, routing tickets, and flagging anomalies. They sit beside a durable system of record. The model does not become the system of record.",
      },
      {
        type: "p",
        text: "If a workflow fails those tests, we automate with rules, better UX, or a clearer process. Intelligence should earn its place in the product the same way every other feature does — by making the business measurably easier to run.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
