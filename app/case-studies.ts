import { featuredWork } from "./featured-work";
import { pastWork, clientTestimonials, campaignResults } from "./past-work";

import { contentDates } from "./content-dates";
export const workDate = contentDates.featuredWork;
export const workPublishedDate = contentDates.workPublished;

const projectNotes = [
  {
    slug: "scented-realms",
    updated: contentDates.campaignCreative,
    imageWidth: 1400,
    imageHeight: 788,
    proofLabel: "Details from the campaign artwork",
    proofIntro: "These detail views use the same campaign artwork shown above. Each focuses on a specific part of the product presentation.",
    contributionSummary: "Visual direction and campaign presentation",
    proofViews: [
      { title: "Products before the explanation", copy: "The packaged scents and ScentEngine sit together in the foreground. They give a visitor a physical product to look at while the copy introduces the idea.", alt: "Detail of the packaged ScentedRealms scents and ScentEngine in the campaign artwork", position: "50% 78%", scale: 1.18 },
      { title: "The product carries the fantasy artwork", copy: "The illustrated packaging carries the setting into the composition. The surrounding dark color and red frame leave the collection visible as one offer.", alt: "Detail of the fantasy artwork on ScentedRealms packaging", position: "57% 49%", scale: 1.12 },
    ],
    seoTitle: "ScentedRealms Kickstarter Campaign Design Case Study",
    description: "How Umair presented ScentedRealms on Kickstarter: fantasy art direction, the ScentEngine and a scent collection for tabletop roleplaying sessions.",
    headline: "Explaining a new accessory for the RPG table.",
    brief: "ScentedRealms brings fantasy scents into tabletop roleplaying. Its campaign needed to introduce an unfamiliar product: what the ScentEngine is, what comes in the scent collection and how a group might use it during a session.",
    role: "I developed the visual direction and campaign presentation. The product, packaging and fantasy imagery gave the page its starting point; my work was to bring those pieces into a readable campaign story.",
    decisions: [
      { title: "Introduce the product and the setting together", copy: "The opening artwork places the ScentEngine and scent products in the foreground. A visitor can see a physical product while the illustrated packaging establishes the kind of tabletop experience it belongs to." },
      { title: "Keep the collection visible", copy: "The image groups the packaged products and individual scent items. Showing them together gives the collection a physical scale and helps explain an offer that would be difficult to describe with a setting illustration alone." },
      { title: "Give the page a consistent visual direction", copy: "The red frame, dark background and fantasy color carry the product identity into the campaign presentation. Product labels still need enough space to be read; atmosphere should support the explanation." },
    ],
    lesson: "An unfamiliar RPG accessory needs a product explanation before a reward comparison. Show what it is, where it sits in a session and what a backer receives. The same approach helps with sound tools, gaming tables and other products that change how a group plays.",
    imageContext: "Campaign artwork: the ScentEngine, packaged scents and fantasy collection in one opening composition.",
    credit: "Campaign presentation and visual direction by Umair. Product imagery and the ScentedRealms identity belong to the project creator.",
    servicePath: "/tabletop-accessories-campaign-design", serviceLabel: "Campaign design for tabletop accessories",
    guide: "ttrpg-kickstarter-campaign-page-design", guideLabel: "Planning an RPG campaign page",
  },
  {
    slug: "futureproof-terrain",
    updated: contentDates.campaignCreative,
    imageWidth: 1400,
    imageHeight: 788,
    proofLabel: "Details from the original campaign artwork",
    proofIntro: "These detail views use the same campaign artwork shown above. Each focuses on a specific part of the product presentation.",
    contributionSummary: "Campaign presentation and product explanation",
    proofViews: [
      { title: "Separate parts", copy: "The walls and floors appear apart from the assembled building. The graphic connects the product name with the pieces a player will handle.", alt: "Detail of the separate modular wall and floor components in the FutureProof Terrain campaign graphic", position: "100% 19%", scale: 1.15 },
      { title: "A finished build", copy: "The assembled structure gives those separate pieces a clear use on the table. Showing both views helps explain the modular system.", alt: "Detail of the assembled FutureProof Terrain building in the campaign graphic", position: "48% 100%", scale: 1.18 },
    ],
    seoTitle: "FutureProof Terrain Kickstarter Campaign Design Case Study",
    description: "A closer look at FutureProof Terrain campaign creative by Umair: modular parts, assembled terrain and a clear product story for wargaming backers.",
    headline: "Showing how modular terrain fits together.",
    brief: "FutureProof Terrain is a modular wargaming terrain system from Snot Goblin Gaming. Its campaign had to explain the parts as well as the finished battlefield: how pieces connect, what a set can build and how it packs away after play.",
    role: "I designed the Kickstarter campaign presentation around the terrain's practical uses. The creator's product imagery supplied the detail; the page structure and graphics brought modularity, table use and storage into the same explanation.",
    decisions: [
      { title: "Show parts beside a finished build", copy: "The campaign artwork puts an assembled building in the foreground and individual walls and floors above it. Seeing both views helps a player connect the separate pieces with the terrain they can put on a table." },
      { title: "Make the practical benefits easy to scan", copy: "Short headings sit beside the terrain, rather than inside a dense product paragraph. The graphic gives the product room to carry the explanation while the copy points to the benefits a wargaming player is likely to compare." },
      { title: "Carry the maker's identity through the layout", copy: "The Snot Goblin mark and green accents frame the product against a dark background. The parts remain the focal point. The launch artwork shown here belongs to the original 2024 campaign linked below." },
    ],
    lesson: "For a terrain or miniatures launch, one dramatic table shot is rarely enough. Pair an assembled view with the separate contents, then explain scale, assembly and reward differences using the same product names throughout the page.",
    imageContext: "Original campaign artwork: a built terrain piece, separate modular components and the February 2024 launch announcement.",
    credit: "Campaign presentation by Umair. Terrain design, product imagery and the Snot Goblin identity belong to the creator.",
    servicePath: "/miniatures-kickstarter-campaign-design", serviceLabel: "Campaign design for miniatures and terrain",
    guide: "miniatures-stl-kickstarter-launch-guide", guideLabel: "Preparing a miniatures or STL launch",
  },
  {
    slug: "quiver-time",
    updated: contentDates.work,
    imageWidth: 1400,
    imageHeight: 788,
    proofLabel: "Details from Quiver Time's campaign header",
    proofIntro: "These detail views use the same Quiver Time campaign header shown above. Each focuses on one part of how the header introduces the product.",
    contributionSummary: "Campaign presentation of features and storage options",
    proofViews: [
      { title: "Name, promise and an open box", copy: "The CITADEL DECK BLOCK name and the line \"Deck protection like never before\" sit beside a small opened box, so the header shows the inside as well as the cover.", alt: "Detail of the Quiver logo, the CITADEL DECK BLOCK name and a small opened red box in Quiver Time's campaign header", position: "0% 50%", scale: 1.04 },
      { title: "The product and the early result", copy: "The red leather CITADEL with its Quiver strap fills the center, beside a badge reporting 100% funded within 6 days. The product, branding and photography belong to Quiver Time.", alt: "Detail of the red leather CITADEL Deck Block and the 100% funded within 6 days badge in Quiver Time's campaign header", position: "100% 50%", scale: 1.04 },
    ],
    seoTitle: "Quiver Time CITADEL Kickstarter Campaign Design Case Study",
    description: "Quiver Time CITADEL campaign presentation by Umair: explaining a card storage accessory through its cover, divider, compartments and everyday use.",
    headline: "Making a card storage product easy to understand.",
    brief: "Quiver Time's CITADEL Deck Block is a storage accessory for cards, dice, tokens and coins. The campaign needed to explain its physical features and organization options so a player could decide whether it suited their collection.",
    role: "I designed the campaign presentation around the magnetic cover, flexible divider and storage options. Quiver Time supplied the product and its photography. The image shown here is the campaign header from Quiver Time's Kickstarter page, credited to Quiver Time.",
    decisions: [
      { title: "Start with how a player uses it", copy: "A storage accessory is easier to evaluate when the page explains what goes inside and how the compartments are used. The campaign presentation centered on the cover, divider and storage options, giving each feature a practical job in the story." },
      { title: "Put compatibility near the product information", copy: "Card players need fit and capacity information before choosing a storage product. That information belongs beside the product and reward explanation, using the creator's confirmed specifications rather than an assumption that every deck will fit." },
      { title: "Keep the creator's imagery distinct from the design work", copy: "The header image comes from Quiver Time's Kickstarter page and shows the red leather CITADEL with the Quiver logo. The product and its photography are Quiver Time's work. My contribution was the way the campaign explained the product, its features and the offer." },
    ],
    lesson: "For a card game accessory, attractive photography starts the conversation. Dimensions, compatible formats, capacity and bundle contents help finish it. Keep those facts close to the images and use consistent names in the rewards.",
    imageContext: "Campaign header image from Quiver Time's Kickstarter page: the red leather CITADEL Deck Block, the Quiver logo and a badge reporting 100% funded within 6 days.",
    credit: "Campaign presentation by Umair. Product design, branding and product photography belong to Quiver Time. The header image is shown as it appears on Quiver Time's Kickstarter page.",
    servicePath: "/tabletop-accessories-campaign-design", serviceLabel: "Campaign design for card storage and accessories",
    guide: "kickstarter-reward-tier-graphics", guideLabel: "Making reward contents easy to compare",
  },
  {
    slug: "cryptic-explorers",
    updated: contentDates.seoRefreshDecember,
    imageWidth: 1400,
    imageHeight: 788,
    proofLabel: "Details from the campaign header",
    proofIntro: "These detail views use the same campaign header shown above. Each focuses on one part of how the game is introduced.",
    contributionSummary: "Campaign page design",
    proofViews: [
      { title: "The box and the figure", copy: "The black game box and a horned figure holding a chalice fill one side of the header. They set the graphic novel atmosphere before a visitor reads a word about the rules.", alt: "Detail of the black Cryptic Explorers game box and a horned figure holding a chalice in the campaign header", position: "0% 50%", scale: 1.04 },
      { title: "Name, genre and table facts", copy: "The logo sits above the line \"Asymmetrical squad tactics and survival horror\", with the player count, play time and age underneath: 2 to 4 players, 1 to 3 hours, 13 and up.", alt: "Detail of the Cryptic Explorers logo, the genre line and the player count, play time and age icons in the campaign header", position: "100% 50%", scale: 1.04 },
    ],
    seoTitle: "Cryptic Explorers Kickstarter Campaign Design Case Study",
    description: "How Umair and his team designed the Kickstarter page for Cryptic Explorers, a survival horror tactics game. Client result: 961 backers pledged $55,686.",
    headline: "Introducing a survival horror world and how it plays.",
    brief: "Umair and his team designed the Kickstarter campaign page for Cryptic Explorers, an asymmetrical squad tactics and survival horror game for 2 to 4 players from Tempest Tome Games, created by Maher Sagrillo. The brief was to introduce the Cryptonauts, the Goddesses of Death and a gameplay loop led by customization, without losing the game's graphic novel atmosphere. The campaign funded, and 961 backers pledged $55,686. That total is Tempest Tome Games' result.",
    role: "Umair and his team designed the Kickstarter campaign page. The page introduces the Cryptonauts, the Goddesses of Death and the customization led gameplay loop as one structured story, and keeps the project's graphic novel atmosphere front and center. The game, its artwork and the Cryptic Explorers identity belong to Tempest Tome Games.",
    designed: [
      { title: "The page order", copy: "Header and table facts first, then the two sides of the game, then how a round plays. Each section gives the next one its context." },
      { title: "The opening header", copy: "The game box, a horned figure holding a chalice, the logo, the line \"Asymmetrical squad tactics and survival horror\" and the table facts: 2 to 4 players, 1 to 3 hours, ages 13 and up." },
      { title: "The character introductions", copy: "Sections that present the Cryptonauts and the Goddesses of Death before the details of play, so a visitor knows both sides of the asymmetrical game." },
      { title: "The gameplay explanation", copy: "A section on the customization led gameplay loop, told after the characters so the rules have people to attach to." },
      { title: "Layout and headings around the art", copy: "Headings and layout that stay out of the way of Tempest Tome Games' artwork, which carries the atmosphere of the page." },
    ],
    decisions: [
      { title: "Meet the characters before the rules", copy: "The page introduces the Cryptonauts and the Goddesses of Death before the details of play. An asymmetrical game is easier to follow once a visitor has met the characters it is built around." },
      { title: "Tell it as a structured story", copy: "The Cryptonauts, the Goddesses of Death and the customization led gameplay loop are presented as one story rather than a list of features. Each section gives the next one its context." },
      { title: "Keep the table facts in the header", copy: "Player count, play time and age sit under the logo and genre line. A visitor can tell whether the game suits their group before scrolling into the story." },
      { title: "Keep the graphic novel atmosphere front and center", copy: "The project's art carries the page. Layout and headings stay out of its way, so the atmosphere that sets the game apart is what a visitor remembers." },
    ],
    outcome: [
      "Cryptic Explorers funded on Kickstarter. The public campaign page shows 961 backers pledged $55,686.",
      "Once the campaign was live, the header carried banners reading Funded In 27 Hours and Unlocking Stretch Goals, the version shown above.",
      "These are Tempest Tome Games' results. Umair and his team designed the campaign page; this case study does not attribute the campaign total to Guildframe advertising or report an ad return.",
    ],
    lesson: "For a game with asymmetrical sides and a strong art style, introduce the world and its characters first, then explain how a round plays. Let the artwork set the tone, and keep player count, play time and age close to the top.",
    imageContext: "Campaign header image from the Cryptic Explorers Kickstarter page: the game box, a horned figure holding a chalice, player count, play time and age, and banners reading Funded In 27 Hours and Unlocking Stretch Goals.",
    credit: "Campaign page design by Umair and his team. The game, its artwork and the Cryptic Explorers identity belong to Tempest Tome Games.",
    servicePath: "/board-game-kickstarter-campaign-design", serviceLabel: "Campaign design for board games",
    guide: "board-game-kickstarter-gameplay-rulebook", guideLabel: "Explaining gameplay on a campaign page",
    faqs: [
      { question: "What did Umair and his team design for Cryptic Explorers?", answer: "The Kickstarter campaign page: the order of the page, the opening header with the table facts, the sections introducing the Cryptonauts and the Goddesses of Death, and the explanation of the customization led gameplay loop. The game, its artwork and its identity belong to Tempest Tome Games." },
      { question: "How much did Cryptic Explorers raise on Kickstarter?", answer: "The public campaign page shows 961 backers pledged $55,686, and the live header carried a banner reading Funded In 27 Hours. That is Tempest Tome Games' result, not a Guildframe figure." },
      { question: "Why does the page introduce the characters before the rules?", answer: "Cryptic Explorers is asymmetrical, so the two sides play differently. Meeting the Cryptonauts and the Goddesses of Death first gives the gameplay explanation something to attach to." },
      { question: "Are these paid advertising results?", answer: "No. This case study describes campaign page design. It does not attribute the campaign total to Guildframe advertising or report an ad return." },
      { question: "What should I send for a similar board game campaign?", answer: "Your rules, player count, play time, component images, artwork and proposed rewards, sent together. Mark any specification that is still changing, so the page can be planned around what a backer can actually choose." },
    ],
  },
] as const;

const tabletopStudies = projectNotes.map((notes, index) => ({
  ...pastWork[index], ...notes, published: workPublishedDate,
  testimonial: clientTestimonials.find(t => t.project === pastWork[index].name),
  result: campaignResults[pastWork[index].name] as { total: string; creator: string } | undefined,
}));

export const caseStudies = [...tabletopStudies, ...featuredWork];

/** The review date a case study publishes in its visible date, schema and sitemap entry. */
export function caseStudyUpdated(slug: string) {
  return caseStudies.find(study => study.slug === slug)?.updated ?? workDate;
}
