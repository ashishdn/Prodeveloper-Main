/**
 * Long-form copy for the service category pages (/services/<category>/),
 * written about each category as a whole, for visitors and search engines.
 * The Exprovia API only has a short description per category, so this text
 * lives here, keyed by the category's API slug. A category without an entry
 * simply shows no overview or FAQ.
 *
 * Rendered by src/components/services/categories/CategoryDetails.tsx.
 * Keep it factual: no figures, guarantees or client results that are not
 * backed elsewhere on the site.
 */
export type CategoryContent = {
  /** The overview's H2; the accent part is shown in green. */
  title: string;
  accent: string;
  /** Introductory paragraphs about the category. */
  intro: string[];
  /** "Right for you if": situations the category is a good fit for. */
  fit: string[];
  /** What the category helps a business do. */
  benefits: { title: string; text: string }[];
  /** How a project in this category runs, step by step. */
  approach: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export const categoryContent: Record<string, CategoryContent> = {
  "ai-agents-automation": {
    title: "AI agents and automation",
    accent: "for real work",
    intro: [
      "AI agents and automation take repetitive, rules-based work off your team's plate. An AI agent can read a request, look up the right information, decide on the next step and act in your tools, while automation connects the apps you already use so data moves between them without copy and paste.",
      "This category covers the full range: AI chatbots that answer customers on your website, custom AI agents that carry out multi-step tasks, AI voice agents that handle phone calls, workflow automation that links your systems, and customer support automation that sorts and resolves tickets.",
      "Every build starts from a real process in your business, not from the technology. I map how the work is done today, decide where AI adds value and where a simple rule is enough, and keep a person in the loop wherever a decision needs human judgement.",
    ],
    fit: [
      "Your team answers the same questions or repeats the same tasks every day",
      "Customers wait for replies outside office hours",
      "Data is copied by hand between your website, CRM, email and spreadsheets",
      "You want to try AI on one process first, then expand",
    ],
    benefits: [
      {
        title: "Faster responses",
        text: "Customers and leads get an answer in seconds, day or night, and complex cases reach your team with the context already gathered.",
      },
      {
        title: "Less manual work",
        text: "Routine steps such as data entry, follow-ups, ticket sorting and status updates run on their own, so your team can focus on work that needs them.",
      },
      {
        title: "Connected tools",
        text: "Agents and workflows work inside the systems you already use, such as your website, CRM, helpdesk, calendar and email, instead of adding another tool to manage.",
      },
      {
        title: "Room to grow",
        text: "Start with one assistant or workflow and add more use cases once it proves itself, on the same foundation.",
      },
    ],
    approach: [
      { title: "Map the process", text: "We pick one process and write down its steps, the data involved and where things slow down today." },
      { title: "Design the agent or workflow", text: "I decide what the AI handles, what follows fixed rules and when a person steps in, and agree the boundaries with you." },
      { title: "Build and connect", text: "The agent or workflow is built, connected to your tools and tested with real examples from your business." },
      { title: "Launch and improve", text: "After launch I review how it performs and refine it as your needs change." },
    ],
    faq: [
      {
        question: "What is the difference between an AI chatbot and an AI agent?",
        answer: "A chatbot mainly answers questions in a conversation. An AI agent can also take actions: it can look up records, update your CRM, book an appointment or start a workflow, following rules you agree on.",
      },
      {
        question: "Which business tasks are best to automate first?",
        answer: "Tasks that happen often, follow a clear pattern and take time from your team, such as answering common questions, qualifying leads, routing support tickets or moving data between tools. A free consultation is a good place to find the right first candidate.",
      },
      {
        question: "Can AI agents work with the tools we already use?",
        answer: "Usually, yes. Agents and workflows connect to your existing website, CRM, helpdesk, calendar, email or other systems through their APIs or integrations, so your team keeps working where it already does.",
      },
      {
        question: "Will automation replace my team?",
        answer: "The aim is to remove repetitive work, not people. Automation handles the routine steps and hands anything unusual or sensitive to your team, with the details already collected.",
      },
      {
        question: "How do you stop an AI agent from giving wrong answers?",
        answer: "The agent answers from your approved content and data, works within the actions and limits we agree, and hands over to a person when it is unsure. Its conversations are reviewed after launch so gaps can be fixed.",
      },
      {
        question: "How much does an AI agent or automation project cost?",
        answer: "It depends on the number of processes, the tools to connect and how much the AI needs to handle. Once I understand your goals, I share a clear plan and estimate before any work starts.",
      },
    ],
  },

  "ai-web-product": {
    title: "Websites and digital products",
    accent: "built to grow",
    intro: [
      "AI Web & Product covers the websites, online stores and web applications your business runs on, with AI built in where it makes the experience better. That can mean smarter site search, personalized content, an on-site assistant or automated workflows behind a form.",
      "The category brings together AI-powered websites, WordPress and WooCommerce builds, Shopify stores, custom web applications, and SaaS products and MVPs. Whether you need a marketing site, a store or a product of your own, the focus is the same: fast pages, clean code and a design that fits your brand.",
      "AI is added where it solves a real problem for your visitors or your team, not as a gimmick. The result is a site or product that is easy to manage today and ready for new features later.",
    ],
    fit: [
      "You need a new website or a redesign that is fast and easy to manage",
      "You sell online, or plan to, on WordPress, WooCommerce or Shopify",
      "You have a product idea and want a focused first version (MVP)",
      "Your business needs a web app for a process no off-the-shelf tool fits",
    ],
    benefits: [
      {
        title: "Built for speed",
        text: "Pages are built to load quickly and work well on every device, which helps both your visitors and your search rankings.",
      },
      {
        title: "The right platform",
        text: "WordPress, WooCommerce, Shopify or a custom stack: the platform is chosen around your content, products and team, not the other way round.",
      },
      {
        title: "AI where it helps",
        text: "Search, recommendations, assistants and automation are added to answer real visitor questions and save your team time.",
      },
      {
        title: "Ready to scale",
        text: "A clean structure makes it easier to add pages, products, features or integrations as your business grows.",
      },
    ],
    approach: [
      { title: "Discover", text: "We define your goals, audience, content and features, and choose the platform that fits them." },
      { title: "Design", text: "Layouts and key screens are designed around how your visitors find information and take action." },
      { title: "Build", text: "The site or product is developed, connected to your tools and tested on real devices." },
      { title: "Launch and support", text: "After launch I help with updates, fixes and new features as your business grows." },
    ],
    faq: [
      {
        question: "Should I choose WordPress, Shopify or a custom build?",
        answer: "WordPress suits content-rich sites and, with WooCommerce, flexible stores. Shopify suits businesses that want a managed online store. A custom build suits products or processes with unique needs. I recommend one after understanding your goals, budget and team.",
      },
      {
        question: "What makes a website AI-powered?",
        answer: "It uses AI for things your visitors or your team actually need, for example search that understands natural questions, personalized recommendations, an on-site assistant that answers from your content, or automated handling of form submissions.",
      },
      {
        question: "Can you add AI features to my existing website?",
        answer: "Often, yes. Depending on the platform and how the site is built, features such as smart search or an assistant can be added without rebuilding the whole site. A review of the current site comes first.",
      },
      {
        question: "What is an MVP and why start with one?",
        answer: "An MVP, or minimum viable product, is the smallest version of your product that solves the core problem for real users. Starting with one lets you test the idea and learn from users before investing in every feature.",
      },
      {
        question: "Will I be able to update the website myself?",
        answer: "Yes. Sites are set up so your team can edit content, pages and products without touching code.",
      },
      {
        question: "How much does a website or web app cost?",
        answer: "It depends on the platform, the number of pages or features and any integrations. After a free consultation I share a clear plan and estimate for your project.",
      },
    ],
  },

  "ai-commerce": {
    title: "AI commerce for",
    accent: "smarter stores",
    intro: [
      "AI Commerce uses artificial intelligence to help shoppers find the right products and to help store owners run their stores with less manual work. Instead of making customers dig through menus and filters, the store understands what they are looking for and guides them to it.",
      "This category covers AI shopping assistants, agentic commerce, smart product search, upsell and cross-sell recommendations, and store operations automation. Each can be added to an existing online store or built into a new one.",
      "Every feature is grounded in your own catalog, stock and store rules, so recommendations and answers stay accurate, on-brand and useful to the shopper.",
    ],
    fit: [
      "Shoppers struggle to find the right product in your catalog",
      "Customers ask the same pre-sale questions again and again",
      "You want to raise average order value with relevant suggestions",
      "Order, inventory and product updates take too much manual time",
    ],
    benefits: [
      {
        title: "Easier product discovery",
        text: "Search and assistants understand natural questions, like “a gift for a runner under $50”, and show products that match.",
      },
      {
        title: "Help at the moment of purchase",
        text: "Shoppers get answers about sizes, compatibility, shipping and returns while they browse, instead of leaving to ask.",
      },
      {
        title: "Relevant recommendations",
        text: "Upsell and cross-sell suggestions are based on the cart and your catalog, not random add-ons.",
      },
      {
        title: "Smoother store operations",
        text: "Routine tasks such as order updates, stock alerts and product data clean-up can run automatically.",
      },
    ],
    approach: [
      { title: "Review the store", text: "We look at your catalog, platform, customer questions and where shoppers drop off." },
      { title: "Choose the first win", text: "We pick the feature with the clearest impact, for example search, an assistant or recommendations." },
      { title: "Build on your data", text: "The feature is connected to your products, stock and policies and tested with real shopper questions." },
      { title: "Measure and refine", text: "After launch we track how shoppers use it and tune its results, answers and suggestions." },
    ],
    faq: [
      {
        question: "What is AI commerce?",
        answer: "AI commerce is the use of artificial intelligence in an online store, for example to answer shopper questions, recommend products, understand search queries or automate store operations.",
      },
      {
        question: "What is agentic commerce?",
        answer: "In agentic commerce, AI agents do more than recommend: they can help a shopper compare options, build a cart or complete steps of a purchase, within rules set by the store.",
      },
      {
        question: "Does AI commerce work with Shopify and WooCommerce?",
        answer: "Yes. AI features can be connected to platforms such as Shopify and WooCommerce, as well as to custom stores, through their product and order data.",
      },
      {
        question: "Will the AI recommend products that are out of stock?",
        answer: "It should not. Recommendations and answers are connected to your live product and stock data, and rules can exclude any items you do not want suggested.",
      },
      {
        question: "Can AI help with store operations, not just shoppers?",
        answer: "Yes. Store operations automation can handle tasks such as order status updates, inventory alerts, product data updates and routine customer emails.",
      },
      {
        question: "How do I know if AI is worth it for my store?",
        answer: "Start with one feature tied to a clear goal, such as fewer searches with no results or fewer repetitive support questions, and measure the change before adding more.",
      },
    ],
  },

  "ai-integration-data": {
    title: "AI integration and data",
    accent: "working together",
    intro: [
      "AI Integration & Data is about connecting AI to the systems and information your business already has. A language model on its own knows nothing about your customers, orders or documents; connected to your data and tools, it can answer, analyze and act with real context.",
      "This category covers LLM API integration, MCP servers and tools, CRM and ERP automation, document processing with OCR, and analytics and business intelligence. Together they turn scattered systems and files into connected, usable information.",
      "Integrations are built with clear permissions, so AI only reads and changes what it should, and every connection is documented for your team.",
    ],
    fit: [
      "You want to add AI features to an existing app or internal tool",
      "Your CRM, ERP and other systems do not share data cleanly",
      "Your team spends hours reading, typing or checking documents",
      "Decisions rely on reports that are slow or hard to build",
    ],
    benefits: [
      {
        title: "AI with real context",
        text: "Models are connected to your data and tools, so answers and actions are based on your business, not general knowledge.",
      },
      {
        title: "Systems that talk to each other",
        text: "Your CRM, ERP, website and other tools share data automatically, which reduces double entry and errors.",
      },
      {
        title: "Documents turned into data",
        text: "Invoices, forms and scanned files are read with OCR and AI, and their details flow into the systems where they are needed.",
      },
      {
        title: "Clear insights",
        text: "Dashboards and reports bring your numbers together, so trends and problems are easier to see.",
      },
    ],
    approach: [
      { title: "Audit systems and data", text: "We list the tools, data sources and documents involved and how they connect today." },
      { title: "Design the integration", text: "I plan the data flow, the AI model's role and the permissions each connection needs." },
      { title: "Build and test", text: "Connections, automations and dashboards are built and tested with real records." },
      { title: "Document and support", text: "Each integration is documented and kept up to date as your systems change." },
    ],
    faq: [
      {
        question: "What is LLM API integration?",
        answer: "It means connecting a large language model to your website, app or internal tools through its API, so features such as chat, summaries, writing help or classification run inside your own product.",
      },
      {
        question: "What is an MCP server?",
        answer: "MCP (Model Context Protocol) is an open standard that lets AI applications connect to tools and data sources in a consistent way. An MCP server makes one of your systems, such as a database or CRM, available to AI assistants with defined permissions.",
      },
      {
        question: "Can you connect AI to our CRM or ERP?",
        answer: "In most cases, yes, through the system's API or available integrations. AI can then read customer or order data, update records or trigger workflows within agreed limits.",
      },
      {
        question: "How accurate is OCR document processing?",
        answer: "It depends on the quality and layout of the documents. Clear digital files are usually read reliably; for scans or handwriting, validation rules and a human review step can be added for important fields.",
      },
      {
        question: "Is our data safe when it is connected to AI?",
        answer: "Integrations are designed to share only the data a feature needs, with access limited by permissions. Which AI provider and settings to use, including how data is handled, is agreed with you.",
      },
      {
        question: "Do we need clean data before starting?",
        answer: "Not necessarily. Part of the work is understanding where your data lives and preparing it, although cleaner data does lead to better results sooner.",
      },
    ],
  },

  "ai-growth-search": {
    title: "AI growth and search for",
    accent: "more visibility",
    intro: [
      "AI Growth & Search helps more of the right people find your business and take action once they arrive. Search is changing: people still use Google, but they also ask AI assistants and answer engines, and your content needs to work for all of them.",
      "This category covers SEO, AEO and GEO (search, answer engine and generative engine optimization), conversion rate optimization and content, lead scoring, sentiment analysis, and customer retention systems. It connects getting found with turning visitors into customers and keeping them.",
      "The work is based on data from your own site and customers. Changes are planned, measured and adjusted rather than guessed.",
    ],
    fit: [
      "Your website gets little organic traffic, or the wrong kind",
      "You want your brand to appear in AI-generated answers",
      "Visitors arrive, but few of them enquire or buy",
      "Your sales team needs to know which leads to call first",
    ],
    benefits: [
      {
        title: "Visible in search and AI answers",
        text: "Technical SEO, structured content and clear answers help search engines and AI assistants understand and cite your pages.",
      },
      {
        title: "Content that converts",
        text: "Pages are written and structured around what your visitors want to know and the action you want them to take.",
      },
      {
        title: "Focus on the best leads",
        text: "Lead scoring ranks enquiries by how likely they are to buy, so follow-up time goes where it counts.",
      },
      {
        title: "Customers who stay",
        text: "Sentiment insights and retention systems show what customers think and help bring them back.",
      },
    ],
    approach: [
      { title: "Audit", text: "We review your site, search performance, content and conversion paths to find the biggest gaps." },
      { title: "Plan", text: "I set the priorities: technical fixes, content to create or improve, and conversion and retention changes to test." },
      { title: "Implement", text: "The fixes, content and systems are put in place on your site and tools." },
      { title: "Measure and improve", text: "Results are tracked against agreed goals, and the plan is adjusted as the data comes in." },
    ],
    faq: [
      {
        question: "What is the difference between SEO, AEO and GEO?",
        answer: "SEO (search engine optimization) helps your pages rank in search results. AEO (answer engine optimization) helps your content become the direct answer to a question. GEO (generative engine optimization) helps AI assistants understand, trust and mention your brand in their answers.",
      },
      {
        question: "How long does SEO take to show results?",
        answer: "SEO is a long-term channel. Technical fixes can have an effect fairly quickly, while content and authority usually build over months, depending on your competition and starting point.",
      },
      {
        question: "Can you guarantee first-page rankings?",
        answer: "No one can honestly guarantee rankings, because search engines decide them. What I can do is fix what holds your site back, create content that deserves to rank and track the progress with you.",
      },
      {
        question: "How does AI help with SEO and content?",
        answer: "AI speeds up research, finds topic and keyword gaps, and helps draft and structure content. Each page is still reviewed and edited so it is accurate, useful and in your brand voice.",
      },
      {
        question: "What is lead scoring?",
        answer: "Lead scoring gives each lead a score based on details such as their activity on your site, company information and what they asked, so your team can prioritize the people most likely to become customers.",
      },
      {
        question: "What is conversion rate optimization (CRO)?",
        answer: "CRO is the process of improving your pages, forms and calls to action so that a larger share of visitors enquire, sign up or buy.",
      },
    ],
  },

  "ai-strategy-ops": {
    title: "AI strategy and operations,",
    accent: "done right",
    intro: [
      "AI Strategy & Ops is about using AI in a way that makes sense for your business and keeps working after launch. It starts with finding the opportunities worth pursuing and continues with running AI systems securely, reliably and at a sensible cost.",
      "This category covers AI strategy and discovery, security and guardrails, LLMOps and monitoring, cloud infrastructure for AI, and managed AI support. It suits businesses planning their first AI project as well as teams that already run AI features and need them to be dependable.",
      "The aim is clear decisions and stable systems: a roadmap you can act on, protection against misuse, and visibility into how your AI performs.",
    ],
    fit: [
      "You know AI could help, but are not sure where to start",
      "You have AI ideas and need to know which are feasible",
      "You run AI features and need monitoring, security or cost control",
      "You want ongoing help to maintain and improve your AI systems",
    ],
    benefits: [
      {
        title: "A clear roadmap",
        text: "Opportunities are ranked by value and effort, so you invest first where AI makes the biggest difference.",
      },
      {
        title: "Safer AI",
        text: "Guardrails, access controls and checks on inputs and outputs reduce the risk of misuse, data leaks and harmful answers.",
      },
      {
        title: "Reliable performance",
        text: "Monitoring tracks quality, speed, usage and cost, so problems are spotted and fixed early.",
      },
      {
        title: "Ongoing support",
        text: "Maintenance, updates and improvements keep your AI systems working as models, tools and needs change.",
      },
    ],
    approach: [
      { title: "Discover", text: "We look at your goals, processes, data and current tools to find where AI fits." },
      { title: "Prioritize", text: "I assess feasibility, risks and expected value, and turn the best ideas into a phased roadmap." },
      { title: "Secure and deploy", text: "Systems are set up on suitable infrastructure with guardrails, access controls and monitoring." },
      { title: "Operate and improve", text: "Performance, cost and quality are reviewed regularly, and the system is updated as things change." },
    ],
    faq: [
      {
        question: "What happens in an AI strategy and discovery project?",
        answer: "We review your goals, processes and data, list the possible AI use cases and assess each one for value, feasibility and risk. The result is a prioritized roadmap with recommended first steps.",
      },
      {
        question: "What are AI guardrails?",
        answer: "Guardrails are the rules and checks around an AI system: what it can access, which inputs it accepts, what it is allowed to say or do, and when it must hand over to a person.",
      },
      {
        question: "What is LLMOps?",
        answer: "LLMOps is the practice of deploying, monitoring and improving applications built on large language models, including tracking answer quality, speed, usage and cost, and managing changes to prompts and models.",
      },
      {
        question: "Do we need our own cloud infrastructure for AI?",
        answer: "Not always. Many projects use hosted AI APIs, while others need private deployments for data, compliance or cost reasons. The right setup depends on your requirements and is decided during planning.",
      },
      {
        question: "How can the cost of running AI be kept under control?",
        answer: "By choosing the right model for each task, caching results where possible, avoiding unnecessary calls and monitoring usage, so spending stays predictable.",
      },
      {
        question: "What does managed AI support include?",
        answer: "Ongoing monitoring, fixes, updates when models or tools change, and regular improvements based on how your AI is used. The exact scope is agreed with you.",
      },
    ],
  },
};
