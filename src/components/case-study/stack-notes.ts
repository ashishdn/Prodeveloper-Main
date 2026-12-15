/*
 * What each platform, theme, technology and plugin on a project is, why it is
 * a good fit, and how it compares with the usual alternatives. These notes
 * describe the tools themselves (what WordPress or Shopify is good at), never
 * client results: the same note is shown on every project that uses the tool.
 *
 * Matching is on the name as WordPress lists it ("Next JS", "Divi (Parent
 * Theme)", "Hello Elementor"), first match wins. A name without a note is
 * still shown, just without the explanation.
 */

export type StackNote = {
  /** What it is in one short phrase: "Content management system". */
  role: string;
  /** One or two lines, shown in the hero under the platform. */
  summary: string;
  /** Why it suits a project like this one. */
  why: string;
  /** The usual alternatives, and one line on how this one compares. */
  over?: { names: string[]; text: string };
};

type Entry = StackNote & { match: RegExp };

const platforms: Entry[] = [
  {
    match: /^wordpress$/i,
    role: "Content management system",
    summary:
      "The world's most used CMS: pages, posts and media are edited from one dashboard, with a plugin for almost any feature.",
    why: "WordPress gives the team an editor that is easy to learn, a huge plugin ecosystem and full ownership of the code and the data. It grows from a simple company site to a large content or listings site without a rebuild.",
    over: {
      names: ["Wix", "Squarespace"],
      text: "Unlike closed site builders, it can be self-hosted, extended with custom code and moved to any host.",
    },
  },
  {
    match: /^shopify$/i,
    role: "E-commerce platform",
    summary:
      "A hosted e-commerce platform that handles products, checkout, payments and security out of the box.",
    why: "Shopify takes care of hosting, a PCI-compliant checkout and payments, so the build can focus on the storefront and the shopping experience. Its app store adds reviews, email and marketing tools without custom servers.",
    over: {
      names: ["WooCommerce", "BigCommerce"],
      text: "Compared with a self-hosted store, there is no server to maintain and a secure checkout comes built in.",
    },
  },
  {
    match: /^next\s*\.?\s*js$/i,
    role: "React framework",
    summary: "A React framework that serves fast, pre-rendered pages with strong SEO and room for custom features.",
    why: "Next.js renders pages on the server or ahead of time, so they load fast and are easy for search engines to read. Because it is built on React, it handles custom, app-like features that a theme-based site cannot.",
    over: {
      names: ["WordPress themes", "Gatsby"],
      text: "Compared with a theme-based site, every page and feature is coded to fit, with no theme or plugin limits.",
    },
  },
  {
    match: /^custom web (application|app)$/i,
    role: "Custom application",
    summary: "Purpose-built software for features that a standard website builder cannot offer.",
    why: "A custom application is built around the project's own workflow and data instead of a template. User accounts, dashboards and integrations work exactly as needed, with nothing extra to load.",
    over: {
      names: ["Off-the-shelf CMS"],
      text: "A ready-made CMS would need many plugins to come close, and would still not fit the workflow exactly.",
    },
  },
  {
    match: /^headless( web application)?$/i,
    role: "Headless architecture",
    summary: "Content is managed in a CMS and shown through a separate, custom-built front end.",
    why: "A headless setup keeps a familiar CMS for the editors while the front end is built freely with modern tools. Pages can load faster and the design is not tied to a theme.",
    over: {
      names: ["A classic theme"],
      text: "A classic theme ties design and content together; headless lets each one change on its own.",
    },
  },
  {
    match: /^aws$/i,
    role: "Cloud hosting",
    summary: "Amazon Web Services: cloud infrastructure that scales with traffic and keeps the site available.",
    why: "AWS runs the site on managed cloud infrastructure, with storage, a CDN and computing power that grow with traffic. It suits projects that need more reliability and control than shared hosting gives.",
    over: {
      names: ["Shared hosting"],
      text: "Shared hosting costs less but cannot scale or isolate resources in the same way.",
    },
  },
  {
    match: /^azure( web app)?$/i,
    role: "Cloud hosting",
    summary: "Microsoft's cloud platform for hosting, scaling and securing web applications.",
    why: "Azure hosts the application on managed cloud services with built-in scaling, monitoring and security. It fits well when a business already works with Microsoft tools.",
    over: {
      names: ["Shared hosting", "AWS"],
      text: "It offers the same cloud scaling as AWS, with tighter links to the Microsoft ecosystem.",
    },
  },
  {
    match: /^gatsby/i,
    role: "Static site generator",
    summary: "A React-based site generator that builds every page ahead of time for very fast loading.",
    why: "Gatsby turns the site into static files before it goes live, so pages load almost instantly from a CDN. Content can still come from a CMS through its data layer.",
    over: {
      names: ["Traditional CMS themes"],
      text: "Pre-built pages need no database on each visit, which also leaves less to attack.",
    },
  },
  {
    match: /^webflow$/i,
    role: "Visual website platform",
    summary: "A visual website platform with clean code, managed hosting and a designer-friendly CMS.",
    why: "Webflow lets layouts be built visually with full CSS control and publishes them to fast managed hosting. Its CMS lets the team update collections such as blog posts without touching the design.",
    over: {
      names: ["WordPress", "Wix"],
      text: "Compared with WordPress it needs no plugins or updates; compared with Wix it gives far more design control.",
    },
  },
  {
    match: /^react(\.js)?$/i,
    role: "JavaScript library",
    summary: "A JavaScript library for building fast, interactive interfaces from reusable components.",
    why: "React builds the interface from reusable components, so complex, interactive pages stay consistent and easy to extend.",
    over: {
      names: ["jQuery scripts"],
      text: "Plain scripts get hard to manage as interactions grow; components keep them organised.",
    },
  },
  {
    match: /^wix$/i,
    role: "Website builder",
    summary: "A hosted website builder with drag-and-drop editing, with hosting and apps included.",
    why: "Wix gives the team an easy visual editor and takes care of hosting, security and updates. Its app market adds bookings, stores and forms without custom code.",
    over: {
      names: ["WordPress"],
      text: "There is no hosting or plugin upkeep, which suits a team that wants to run the site on its own.",
    },
  },
  {
    match: /^laravel$/i,
    role: "PHP framework",
    summary: "A PHP framework for custom web applications with clean, secure back-end code.",
    why: "Laravel comes with routing, logins, database tools and background jobs, so custom back-end logic can be built quickly and securely.",
    over: {
      names: ["Plain PHP", "WordPress"],
      text: "It suits app-like logic better than a CMS, and is far more structured than plain PHP.",
    },
  },
  {
    match: /^astro$/i,
    role: "Web framework",
    summary: "A modern framework that ships very little JavaScript, so content pages load extremely fast.",
    why: "Astro renders pages to plain HTML and only adds JavaScript where a part of the page needs it, which keeps content-heavy sites very light.",
    over: { names: ["Gatsby", "Next.js"], text: "For mostly-content pages it sends less JavaScript to the browser." },
  },
  {
    match: /^vue(\.js)?$/i,
    role: "JavaScript framework",
    summary: "A progressive JavaScript framework for building interactive interfaces.",
    why: "Vue builds the interface from components with a light, readable template syntax, so interactive features are quick to build and easy to maintain.",
    over: { names: ["React"], text: "It is just as component-based, with a gentler learning curve." },
  },
  {
    match: /^squarespace$/i,
    role: "Website builder",
    summary: "A hosted website builder known for polished, design-led templates.",
    why: "Squarespace bundles hosting, design templates and simple commerce, so the team can update the site without technical help.",
    over: { names: ["Wix"], text: "Its templates are more design-focused, with fewer but tidier options." },
  },
];

const themes: Entry[] = [
  {
    match: /^custom shopify theme$/i,
    role: "Custom Shopify theme",
    summary: "A Shopify theme built for this store's own design and product pages.",
    why: "A custom theme lays out products, collections and the cart exactly as the brand needs, without the limits of a store template.",
    over: {
      names: ["Theme store templates"],
      text: "Templates are quicker to start with but look like many other stores and carry unused sections.",
    },
  },
  {
    match: /custom next\.?js theme/i,
    role: "Custom front end",
    summary: "A front end coded in Next.js for this project, styled with Tailwind CSS and shadcn/ui.",
    why: "Every component is written for this site, so the design is exact and nothing unused is loaded.",
    over: { names: ["Ready-made templates"], text: "A template would have needed reworking to match the design anyway." },
  },
  {
    match: /^custom theme$|custom theme based on/i,
    role: "Custom theme",
    summary: "A theme coded for this site, with no unused features.",
    why: "A custom theme contains only what the design needs, so pages stay light and the layout matches the design exactly.",
    over: {
      names: ["Multipurpose themes"],
      text: "Ready-made themes carry many unused options and scripts that slow pages down.",
    },
  },
  {
    match: /child theme/i,
    role: "Child theme",
    summary: "A child theme that customises its parent theme while keeping it safe to update.",
    why: "The custom design lives in the child theme, so the parent theme can be updated for security and fixes without losing any changes.",
    over: {
      names: ["Editing the theme directly"],
      text: "Changes made inside a theme are wiped out by its next update.",
    },
  },
  {
    match: /^bricks/i,
    role: "Site builder",
    summary: "A visual site builder for WordPress that writes clean, fast code.",
    why: "Bricks builds pages visually while producing lean markup, with dynamic data and query loops built in. It is one of the fastest builders for WordPress.",
    over: { names: ["Elementor", "Divi"], text: "It outputs less code than older page builders, so pages load faster." },
  },
  {
    match: /^hello elementor$/i,
    role: "Starter theme",
    summary: "A minimal starter theme made to pair with the Elementor page builder.",
    why: "Hello Elementor adds almost no styling of its own, so the whole design is built in Elementor without fighting the theme.",
    over: { names: ["Astra", "OceanWP"], text: "Heavier themes add their own styles and settings; Hello stays out of the way." },
  },
  {
    match: /^elementor/i,
    role: "Page builder",
    summary: "A drag-and-drop page builder for WordPress.",
    why: "Elementor lets pages be designed visually and lets the team edit them later without code, with a large library of widgets and add-ons.",
    over: { names: ["Gutenberg blocks"], text: "It gives much finer design control than the default block editor." },
  },
  {
    match: /^astra/i,
    role: "WordPress theme",
    summary: "A lightweight, fast WordPress theme with deep customisation options.",
    why: "Astra loads very little code by default and works well with the main page builders, so pages stay quick while the design stays flexible.",
    over: { names: ["Divi", "OceanWP"], text: "It loads less code than most multipurpose themes." },
  },
  {
    match: /^divi/i,
    role: "Theme and builder",
    summary: "A WordPress theme with its own visual builder for designing directly on the page.",
    why: "Divi combines the theme and a visual builder in one package, so the team can edit layouts on the live page.",
    over: { names: ["Elementor"], text: "Theme and builder come from one vendor, so the editor stays consistent." },
  },
  {
    match: /^kadence/i,
    role: "WordPress theme",
    summary: "A lightweight WordPress theme with a visual header and footer builder.",
    why: "Kadence is fast out of the box and its header, footer and colour settings make site-wide changes simple.",
    over: { names: ["Astra"], text: "It offers similar speed with more design options in the free version." },
  },
  {
    match: /^oceanwp/i,
    role: "WordPress theme",
    summary: "A free, extendable multipurpose theme for WordPress.",
    why: "OceanWP is lightweight, works with the main page builders and adds features through optional extensions.",
    over: { names: ["Astra"], text: "Its free extensions cover features other themes charge for." },
  },
  {
    match: /genesis/i,
    role: "Theme framework",
    summary: "A secure, SEO-friendly framework for building WordPress child themes.",
    why: "Genesis provides a stable, well-coded base with clean markup, and the custom design is built on top as a child theme.",
    over: { names: ["Multipurpose themes"], text: "It is lean and stable, where multipurpose themes are heavy." },
  },
  {
    match: /^breakdance/i,
    role: "Site builder",
    summary: "A visual builder for WordPress with a built-in design system and WooCommerce tools.",
    why: "Breakdance builds pages visually with global styles, so the design stays consistent across the site.",
    over: { names: ["Elementor"], text: "It produces lighter pages and has store-building tools included." },
  },
  {
    match: /^impreza/i,
    role: "WordPress theme",
    summary: "A multipurpose WordPress theme with a built-in live builder.",
    why: "Impreza comes with a live builder and ready-made sections, which speeds up building varied page layouts.",
  },
  {
    match: /^twenty /i,
    role: "Default WordPress theme",
    summary: "A default WordPress theme: lightweight, block-based and maintained by the WordPress team.",
    why: "Default themes follow WordPress standards closely and are updated with every release, which keeps the site stable.",
  },
  {
    match: /^horizon$/i,
    role: "Shopify theme",
    summary: "A modern Shopify theme with flexible sections and blocks.",
    why: "Horizon lets store pages be arranged from sections and blocks in the Shopify editor, with no code changes needed.",
  },
  {
    match: /^motors$/i,
    role: "WordPress theme",
    summary: "A WordPress theme made for car dealers and vehicle listings.",
    why: "Motors comes with vehicle listings, filters and inventory pages built in, which suits an automotive site.",
  },
  {
    match: /^wix (restaurant|ecommerce)/i,
    role: "Wix template",
    summary: "A Wix template designed for this type of business.",
    why: "The template starts from the layouts this kind of business needs, and is then customised in the Wix editor.",
  },
];

const techs: Entry[] = [
  {
    match: /^tailwind/i,
    role: "CSS framework",
    summary: "A utility-first CSS framework for building custom designs quickly and consistently.",
    why: "Tailwind CSS styles components with small utility classes, so the design system stays consistent and unused CSS is removed from the final build.",
    over: { names: ["Bootstrap"], text: "It does not impose a look, so the design stays fully custom." },
  },
  {
    match: /^node(\.js)?$/i,
    role: "JavaScript runtime",
    summary: "JavaScript on the server, for APIs and back-end logic.",
    why: "Node.js runs the back-end logic in the same language as the front end, which keeps the codebase in one language.",
  },
  {
    match: /^kinsta$/i,
    role: "Managed hosting",
    summary: "Managed WordPress hosting on Google Cloud, with built-in caching and a CDN.",
    why: "Kinsta isolates each site, caches pages at the server and serves files from a CDN, with daily backups and monitoring included.",
    over: { names: ["Shared hosting"], text: "Shared hosting is slower under load and leaves updates and backups to you." },
  },
  {
    match: /^woocommerce$/i,
    role: "E-commerce plugin",
    summary: "The most used e-commerce plugin for WordPress.",
    why: "WooCommerce adds products, cart, checkout and payments to WordPress, so the store and the content live in one place.",
    over: { names: ["Shopify"], text: "The store stays on the client's own WordPress site, with no monthly platform fee." },
  },
  {
    match: /^gravity forms$/i,
    role: "Forms plugin",
    summary: "An advanced form builder for WordPress.",
    why: "Gravity Forms handles multi-step forms, conditional fields and links to CRMs and email tools.",
    over: { names: ["Contact Form 7"], text: "It handles complex, conditional forms that simple form plugins cannot." },
  },
  {
    match: /^hubspot$/i,
    role: "CRM and marketing",
    summary: "A CRM with email, forms and marketing automation.",
    why: "HubSpot captures leads from the site straight into the CRM, so every enquiry can be tracked and followed up.",
  },
  {
    match: /^klaviyo$/i,
    role: "Email and SMS marketing",
    summary: "Email and SMS marketing built for online stores.",
    why: "Klaviyo uses store and browsing data to send targeted emails such as welcome series and abandoned cart reminders.",
  },
  {
    match: /^cloudbeds$/i,
    role: "Booking system",
    summary: "Hotel and rental management software with an online booking engine.",
    why: "Cloudbeds lets guests check availability and book directly on the site, synced with the property's calendar.",
  },
  { match: /^optinmonster$/i, role: "Lead capture", summary: "Pop-ups and opt-in forms to grow an email list.", why: "OptinMonster shows targeted opt-in forms at the right moment, such as when a visitor is about to leave." },
  { match: /^wpforms$/i, role: "Forms plugin", summary: "A drag-and-drop form builder for WordPress.", why: "WPForms makes contact, sign-up and payment forms quick to build and easy for the team to edit." },
  { match: /^perfmatters$/i, role: "Speed plugin", summary: "Removes unneeded scripts to speed up WordPress.", why: "Perfmatters turns off scripts and features a page does not need, so each page loads only what it uses." },
  { match: /^convertkit$/i, role: "Email marketing", summary: "Email marketing for creators.", why: "ConvertKit (now Kit) manages subscribers, tags and email sequences from site sign-ups." },
  { match: /^zoho$/i, role: "CRM", summary: "A CRM suite for sales and customer data.", why: "Zoho CRM receives enquiries from the site so the sales team can track and follow them up." },
  { match: /^framer$/i, role: "Website builder", summary: "A design-first website builder with built-in animation.", why: "Framer publishes designs straight to a fast, hosted site with smooth interactions." },
];

// One line per plugin or integration: what it does on a site.
const toolNotes: { match: RegExp; text: string }[] = [
  { match: /^yoast duplicate post/i, text: "Copies pages and posts, so new ones start from an existing layout." },
  { match: /yoast seo|rank math|all in one seo|slim seo/i, text: "Titles, meta descriptions, sitemaps and schema for search engines." },
  { match: /^redirection$/i, text: "Manages 301 redirects, so old links still reach the right page." },
  { match: /custom permalinks/i, text: "Sets custom URLs for individual pages and posts." },
  { match: /^bricksextras|^nextbricks/i, text: "Extra elements and interactions for the Bricks builder." },
  { match: /^bricks$/i, text: "Visual site builder that produces lean, fast pages." },
  { match: /elementor header/i, text: "Builds the site header and footer in Elementor." },
  { match: /^elementor pro$/i, text: "Theme builder, forms and pop-ups on top of Elementor." },
  { match: /^elementor( page builder)?$/i, text: "Drag-and-drop page builder for designing pages visually." },
  { match: /elementskit|element pack|essential addons/i, text: "Extra widgets and sections for Elementor." },
  { match: /^jetengine$/i, text: "Custom post types, fields and listings for dynamic content." },
  { match: /^acf( pro)?$/i, text: "Custom fields, so structured content is easy for the team to edit." },
  { match: /^divi toolbox$/i, text: "Extra design options and tweaks for the Divi builder." },
  { match: /^divi$/i, text: "Visual builder for designing pages directly on the page." },
  { match: /^breakdance$/i, text: "Visual site builder with global styles." },
  { match: /wpbakery/i, text: "Drag-and-drop page builder for WordPress." },
  { match: /^shogun/i, text: "Drag-and-drop page builder for Shopify landing pages." },
  { match: /^genesis framework$/i, text: "Stable theme framework the custom child theme builds on." },
  { match: /slider revolution|layerslider|aios slider/i, text: "Animated sliders and hero banners." },
  { match: /^swiper$/i, text: "Touch-friendly sliders and carousels." },
  { match: /^framer motion$/i, text: "Smooth animations and page transitions in React." },
  { match: /^lenis$/i, text: "Smooth scrolling across the site." },
  { match: /nextgen gallery/i, text: "Photo galleries and albums." },
  { match: /^contact form 7$/i, text: "Lightweight contact and enquiry forms." },
  { match: /^gravity forms$/i, text: "Advanced forms with conditional fields and integrations." },
  { match: /^fluent forms$/i, text: "Fast drag-and-drop forms with conditional logic." },
  { match: /^wpforms$/i, text: "Drag-and-drop forms that are easy to edit." },
  { match: /^formassembly$/i, text: "Enterprise forms connected to Salesforce." },
  { match: /floating contact/i, text: "A contact button that stays on screen." },
  { match: /^woocommerce paypal/i, text: "PayPal payments at the WooCommerce checkout." },
  { match: /^woocommerce$/i, text: "Products, cart, checkout and payments." },
  { match: /flexible checkout fields/i, text: "Custom fields on the checkout form." },
  { match: /^paypal$/i, text: "Secure online payments with PayPal." },
  { match: /^shopify$/i, text: "Shopify store connected to the site." },
  { match: /wix ecommerce/i, text: "Online store built into Wix." },
  { match: /^cloudbeds$/i, text: "Direct booking engine synced with the property calendar." },
  { match: /events calendar/i, text: "Event listings and calendars." },
  { match: /^post smtp$/i, text: "Reliable email delivery for site notifications and form replies." },
  { match: /^klaviyo$/i, text: "Targeted email and SMS campaigns." },
  { match: /^klaviyo reviews$/i, text: "Product reviews collected and shown through Klaviyo." },
  { match: /^hubspot$/i, text: "CRM, forms and marketing automation." },
  { match: /^mailchimp$/i, text: "Newsletter sign-ups and email campaigns." },
  { match: /^kit|convertkit/i, text: "Subscriber sign-ups and email sequences." },
  { match: /^mailpoet$/i, text: "Newsletters sent from inside WordPress." },
  { match: /cleverreach/i, text: "Newsletter sign-ups synced to CleverReach." },
  { match: /^omnisend$/i, text: "E-commerce email and SMS automation." },
  { match: /^marketo$/i, text: "Enterprise marketing automation and lead scoring." },
  { match: /^braze$/i, text: "Customer messaging across email, push and in-app." },
  { match: /^awin$|^impact$/i, text: "Affiliate partner tracking and payouts." },
  { match: /pretty links/i, text: "Short, trackable links for partners and campaigns." },
  { match: /site kit by google/i, text: "Google Analytics, Search Console and PageSpeed in the dashboard." },
  { match: /^google analytics$|^analytics$/i, text: "Visitor and traffic reports." },
  { match: /google tag manager/i, text: "Manages tracking tags without code changes." },
  { match: /^monsterinsights$/i, text: "Google Analytics reports inside WordPress." },
  { match: /^segment$/i, text: "Collects visitor events once and sends them to every tool." },
  { match: /^matomo/i, text: "Privacy-friendly visitor analytics." },
  { match: /microsoft clarity/i, text: "Heatmaps and session recordings." },
  { match: /facebook pixel/i, text: "Conversion tracking for Facebook and Instagram ads." },
  { match: /^adroll$/i, text: "Retargeting ads for past visitors." },
  { match: /calltrackingmetrics|callgear/i, text: "Tracks which pages and campaigns lead to phone calls." },
  { match: /^convert$|^vwo$/i, text: "A/B tests to compare page versions." },
  { match: /optinmonster|convertbox|boxzilla|popup maker|popup by supsystic/i, text: "Targeted pop-ups and opt-in forms." },
  { match: /olark|intercom|front chat|jivochat/i, text: "Live chat with visitors on the site." },
  { match: /help scout/i, text: "Help desk and support chat." },
  { match: /whatsapp|click to chat|chaty/i, text: "One-click chat on WhatsApp and other messengers." },
  { match: /^trustpilot$|^trustindex$|^reviews feed$/i, text: "Customer reviews shown on the site." },
  { match: /instagram feed|smash balloon|spotlight social/i, text: "Live social media feeds on the site." },
  { match: /^disqus$/i, text: "Comments and discussions on posts." },
  { match: /^wp rocket$/i, text: "Page caching, file minifying and lazy loading for speed." },
  { match: /w3 total cache|wp super cache|breeze cache/i, text: "Page caching for faster loading." },
  { match: /^perfmatters$/i, text: "Turns off unused scripts on each page." },
  { match: /speed optimizer/i, text: "Caching and front-end speed tweaks." },
  { match: /^smush$|ewww image/i, text: "Compresses and resizes images." },
  { match: /^autoptimize$/i, text: "Combines and minifies CSS and JavaScript." },
  { match: /advanced db cleaner/i, text: "Cleans up the database to keep it fast." },
  { match: /wordfence login/i, text: "Two-factor login protection." },
  { match: /wordfence/i, text: "Firewall and malware scanning." },
  { match: /akismet|cleantalk|spam/i, text: "Blocks spam in forms and comments." },
  { match: /cookieyes|onetrust|pandectes|complianz|real cookie|cookie compliance/i, text: "Cookie consent banner for privacy laws." },
  { match: /^jetpack$/i, text: "Security, backups and site stats from Automattic." },
  { match: /^code snippets$/i, text: "Adds small custom code changes safely." },
  { match: /^gtranslate$/i, text: "Translates the site into other languages." },
  { match: /^profilepress|ultimate member/i, text: "User registration, login and member profiles." },
  { match: /co-authors|molongui/i, text: "Multiple authors and author boxes on posts." },
  { match: /^yarpp$/i, text: "Related posts under each article." },
  { match: /mapbox/i, text: "Interactive, custom-styled maps." },
  { match: /wordpress multisite/i, text: "Several sites run from one WordPress install." },
  { match: /motors vin decoder/i, text: "Fills vehicle details from a VIN number." },
  { match: /^motors$/i, text: "Vehicle listings and dealer features." },
  { match: /custom integration/i, text: "A connection built for this project's own systems." },
];

const key = (value: string) => value.trim().replace(/&amp;/g, "&").replace(/\s+/g, " ");
const strip = (value: string) => key(value).replace(/\s*\((parent theme|child theme)\)$/i, "");

function find(list: Entry[], name: string): StackNote | undefined {
  const value = strip(name);
  // "Next.js (React)" and "Gatsby (Static Site Generator)" are matched without the brackets too.
  const bare = value.replace(/\s*\([^)]*\)$/, "");
  const entry = list.find((item) => item.match.test(value)) ?? list.find((item) => item.match.test(bare));
  if (!entry) return undefined;
  return { role: entry.role, summary: entry.summary, why: entry.why, over: entry.over };
}

export const platformNote = (name: string) => find(platforms, name) ?? find(techs, name);
export const themeNote = (name: string) =>
  /child theme/i.test(name) ? find(themes, "child theme") : (find(themes, name) ?? find(platforms, name));
export const techNote = (name: string) => find(techs, name) ?? find(platforms, name) ?? find(themes, name);

export function toolNote(name: string): string | undefined {
  const value = key(name);
  return toolNotes.find((item) => item.match.test(value))?.text;
}
