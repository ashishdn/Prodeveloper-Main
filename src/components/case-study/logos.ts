import technologies from "@/data/technologies.json";

/*
 * Brand logos for the platforms, themes, technologies and plugins named on
 * the project pages. The files in /public/assets/logos are the brands' own
 * icons (Simple Icons SVGs, else the site icon of the tool's website),
 * saved locally so nothing loads from other domains. Names that already have
 * a logo in src/data/technologies.json use that one. A name with no logo
 * here gets an icon instead.
 */

const known = (label: string) =>
  technologies.flat().find((item) => item.label.toLowerCase() === label.toLowerCase())?.image;

// Logos already in the project, for names WordPress spells its own way.
const reused: [string | undefined, RegExp][] = [
  [known("WooCommerce"), /^woocommerce$|^e-commerce\/booking \(woocommerce\)$/i],
  [known("Elementor"), /elementor/i],
  [known("Yoast SEO"), /yoast/i],
  [known("ACF"), /^acf\b/i],
  [known("Gravity Forms"), /^gravity forms$/i],
  [known("Shopify"), /shopify|^horizon$/i],
  [known("Next.JS"), /^next(\s*\.?\s*js)?\b/i],
  [known("React.JS"), /^react\b/i],
  [known("Vue.js"), /^vue/i],
  [known("Wix"), /^wix\b/i],
  [known("Webflow"), /^webflow$/i],
  [known("Laravel"), /^laravel$/i],
  [known("HubSpot"), /^hubspot$/i],
  [known("Node.JS"), /^node(\.js)?$/i],
  ["/assets/menu/icons/wordpress-website-development.webp", /^wordpress$/i],
];

const files: [string, RegExp][] = [
  ["aws.png", /^aws$|amazon web services/i],
  ["azure.png", /^azure/i],
  ["gatsby.svg", /^gatsby/i],
  ["astro.svg", /^astro$/i],
  ["tailwindcss.svg", /^tailwind/i],
  ["kinsta.svg", /^kinsta$/i],
  ["shadcn.svg", /^shadcn/i],
  ["bricks.png", /^bricks( builder)?$/i],
  ["bricksextras.png", /^bricksextras/i],
  ["nextbricks.png", /^nextbricks/i],
  ["astra.png", /^astra/i],
  ["divi.png", /^divi/i],
  ["genesis.png", /genesis/i],
  ["impreza.png", /^impreza/i],
  ["oceanwp.png", /^oceanwp/i],
  ["stylemix.png", /^motors/i],
  ["breakdance.png", /^breakdance/i],
  ["agentimage.png", /^aios/i],
  ["wpbakery.png", /wpbakery/i],
  ["shogun.png", /^shogun/i],
  ["elementskit.png", /elementskit/i],
  ["elementpack.png", /element pack/i],
  ["essentialaddons.png", /essential addons/i],
  ["crocoblock.png", /^jetengine/i],
  ["sliderrevolution.png", /slider revolution/i],
  ["swiper.svg", /^swiper$/i],
  ["framer.svg", /^framer motion$/i],
  ["imagely.png", /nextgen gallery/i],
  ["contactform7.png", /^contact form 7$/i],
  ["fluentforms.png", /^fluent forms$/i],
  ["wpforms.png", /^wpforms$/i],
  ["formassembly.png", /^formassembly$/i],
  ["klaviyo.png", /^klaviyo/i],
  ["kit.png", /^kit\b|convertkit/i],
  ["mailchimp.svg", /^mailchimp$/i],
  ["mailpoet.png", /^mailpoet$/i],
  ["cleverreach.png", /cleverreach/i],
  ["omnisend.png", /^omnisend$/i],
  ["marketo.png", /^marketo$/i],
  ["braze.png", /^braze$/i],
  ["postsmtp.png", /^post smtp$/i],
  ["awin.png", /^awin$/i],
  ["impact.png", /^impact$/i],
  ["prettylinks.png", /pretty links/i],
  ["optinmonster.png", /optinmonster/i],
  ["popupmaker.png", /^popup maker$/i],
  ["supsystic.png", /supsystic/i],
  ["convert.png", /^convert$/i],
  ["vwo.png", /^vwo$/i],
  ["paypal.svg", /paypal/i],
  ["cloudbeds.png", /^cloudbeds$/i],
  ["wpdesk.png", /flexible checkout fields/i],
  ["rankmath.png", /^rank math/i],
  ["aioseo.png", /all in one seo/i],
  ["slimseo.png", /^slim seo$/i],
  ["redirection.png", /^redirection$/i],
  ["googleanalytics.svg", /^google analytics$/i],
  ["googletagmanager.svg", /google tag manager/i],
  ["google.svg", /^site kit by google$|^gtranslate$/i],
  ["monsterinsights.png", /^monsterinsights$/i],
  ["segment.png", /^segment$/i],
  ["matomo.svg", /^matomo/i],
  ["clarity.png", /microsoft clarity/i],
  ["meta.svg", /facebook pixel/i],
  ["calltrackingmetrics.png", /calltrackingmetrics/i],
  ["callgear.png", /^callgear$/i],
  ["olark.png", /olark/i],
  ["intercom.svg", /^intercom$/i],
  ["jivochat.png", /^jivochat$/i],
  ["helpscout.svg", /^help scout$/i],
  ["whatsapp.svg", /whatsapp|click to chat/i],
  ["premio.png", /chaty/i],
  ["trustpilot.svg", /^trustpilot$/i],
  ["trustindex.png", /^trustindex$/i],
  ["smashballoon.png", /smash balloon|^reviews feed$|^instagram feed/i],
  ["spotlight.png", /spotlight social/i],
  ["disqus.svg", /^disqus$/i],
  ["wprocket.png", /^wp rocket$/i],
  ["perfmatters.png", /^perfmatters$/i],
  ["siteground.png", /speed optimizer/i],
  ["smush.png", /^smush$/i],
  ["ewww.png", /ewww/i],
  ["sigmaplugin.png", /advanced db cleaner/i],
  ["breeze.png", /^breeze cache$/i],
  ["wordfence.png", /^wordfence/i],
  ["akismet.png", /^akismet/i],
  ["cleantalk.png", /cleantalk/i],
  ["cookieyes.png", /^cookieyes$/i],
  ["onetrust.png", /^onetrust$/i],
  ["pandectes.png", /^pandectes$/i],
  ["complianz.png", /complianz/i],
  ["devowl.png", /real cookie banner/i],
  ["jetpack.png", /^jetpack$/i],
  ["codesnippets.png", /^code snippets$/i],
  ["profilepress.png", /^profilepress$/i],
  ["ultimatemember.png", /ultimate member/i],
  ["molongui.png", /molongui/i],
  ["mapbox.svg", /mapbox/i],
  ["wordpress-plugin.svg", /^co-authors plus$|^wp super cache$|^wordpress multisite$|^yarpp$|^twenty /i],
];

/** The logo for a platform, theme, technology or plugin name, if there is one. */
export function logoFor(name: string): string | undefined {
  const value = name.replace(/&amp;/g, "&").trim();
  // Downloaded brand files first ("WooCommerce PayPal Checkout" is PayPal), then the reused ones.
  const file = files.find(([, match]) => match.test(value))?.[0];
  if (file) return `/assets/logos/${file}`;
  return reused.find(([logo, match]) => logo && match.test(value))?.[0];
}
