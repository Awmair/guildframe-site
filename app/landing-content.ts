import type { LandingPageContent } from "./components/SeoLandingPage";
import { contentDates } from "./content-dates";
import { brandToLaunch } from "./packages";

function storeContent(
  slug: string,
  kind: string,
  image: string,
  products: string,
  updated: string,
  capabilities: LandingPageContent["capabilities"],
  store: LandingPageContent["store"],
  overrides: Partial<LandingPageContent> = {},
): LandingPageContent {
  return {
    slug,
    updated,
    eyebrow: "After your campaign",
    title: `Plan your ${kind}`,
    highlight: "Shopify store.",
    answer: `After crowdfunding, organize ${products} into a store a new customer can understand. Start with the catalog, product facts and delivery plan. Guildframe can help with content and scope optional Shopify planning and setup under a separate brief.`,
    image: `/images/campaign/${image}.webp`,
    imageAlt: `Original concept products for a ${kind} store`,
    audience: "Store planning after crowdfunding",
    store,
    benefits: [
      { title: "Start with the catalog", copy: `Map ${products}, editions and optional extras before designing navigation.` },
      { title: "Agree who handles the work", copy: "Name the owners of product content, theme setup, apps, testing and routine updates." },
      { title: "Check the buying path", copy: "Review mobile pages, product choices, delivery messages and checkout before opening sales." },
    ],
    proofTitle: `What your ${kind} store needs to explain`,
    proofCopy: "Campaign visitors arrive with context. Store customers may be seeing the product for the first time. Reuse the approved artwork and facts, then build the product page around the choice they need to make.",
    capabilities,
    steps: [
      { title: "Prepare the brief", copy: "Gather your campaign link, product list, artwork, stock status and target opening date. Mark decisions that are still unconfirmed." },
      { title: "Agree the scope", copy: "List the pages, product entry, custom sections and app work. Confirm the owners, costs and review process before building." },
      { title: "Build and review", copy: "Test product choices, mobile pages, checkout and the order handoff. Approve publication when the agreed checks pass." },
    ],
    faqs: [
      { question: "Does a store replace campaign fulfillment?", answer: "No. Keep original backer rewards, reserved stock and delivery communication in their own workflow. Your production and fulfillment providers confirm the facts the new store needs." },
      { question: "Do I need a custom theme?", answer: "Not always. Try a suitable Shopify theme with your real products first. Record any content, app or layout gaps before commissioning custom development." },
      { question: "Can Guildframe help with the store?", answer: "Guildframe can help adapt campaign artwork and product content and organize the post campaign handoff. Optional Shopify planning and setup require a separate brief. Price, timing, software costs and responsibilities are agreed after reviewing the requirements." },
    ],
    related: [
      { title: "Prepare your store brief", copy: "Choose the help you need and gather the inputs for a separate store project.", href: "/done-for-you-shopify-store" },
      { title: "Use the free store checklist", copy: "Check the catalog, content, shipping, mobile pages and complete order path.", href: "/resources/board-game-shopify-store-checklist" },
      { title: "Compare Shopify themes", copy: "Compare free and paid themes by catalog needs and remaining setup work.", href: "/guides/best-shopify-themes-for-board-games" },
    ],
    ...overrides,
  };
}

/**
 * The board game page is the service page: Umair and his team plan and set up
 * a board game Shopify store after the campaign. Theme comparisons live in the
 * best themes guide, page copy in the product page checklist and catalog
 * structure in the expansions guide.
 */
export const boardGameContent = storeContent(
  "shopify-theme-for-board-games", "board game", "board-games",
  "core games, expansions and bundles", contentDates.boardGames,
  [
    { title: "A catalog plan before anything is built", copy: "Every core game, edition, expansion, add on and bundle sorted into Shopify products, variants or bundles, with titles and SKUs that match your campaign." },
    { title: "Product pages from your campaign material", copy: "Your artwork and approved copy adapted into product pages with price, edition choice and delivery timing on the first screen, and the full contents list below." },
    { title: "Theme setup for a board game catalog", copy: "A suitable Shopify theme set up to show edition contents, the base game line on every expansion, player count and play time, and preorder wording beside the button." },
    { title: "The store pages buyers look for", copy: "Homepage, collections, about, FAQ, contact, shipping and returns, as listed in the agreed brief." },
    { title: "Backer reward mapping, if orders sync", copy: "If backer rewards ship through Kickstarter's Shopify app, the products are built first so each reward maps to them, and one backer order is tested item by item." },
    { title: "Testing and handoff", copy: "Real products checked on a phone and desktop through cart, checkout and notifications. The store opens after you approve it, with access, files and notes handed over." },
  ],
  { src: "/images/pdp-board-game-store-responsive-v2.webp", width: 1586, height: 992, alt: "Studio concept Shopify product page for a fictional board game on desktop and phone, with an edition choice, stock status and delivery line" },
  {
    title: "Plan your board game",
    highlight: "Shopify store.",
    answer: "Umair and his team plan and set up a Shopify store for your board game after the campaign: the catalog of core games, editions, expansions and bundles, product pages built from your campaign material, a theme set up to show them and a tested checkout. A store is quoted on its own after we review your products, and it stays in your own Shopify account.",
    audience: "Board game store setup after a campaign",
    heroLink: { label: "Comparing themes yourself? Read the theme guide", href: "/guides/best-shopify-themes-for-board-games" },
    benefits: [
      { title: "For creators with a funded game", copy: "Your campaign has funded, or is about to, and you want one place to sell the game afterwards. You have final artwork, a product list and someone handling shipping." },
      { title: "For catalogs with more than one box", copy: "A core game, a deluxe edition, expansions, add ons or bundles that a new buyer has to tell apart without reading the campaign page." },
      { title: "For stores you keep", copy: "The store is built in your Shopify account. It is not a theme purchase: the work is scoped to your catalog and handed over when it opens." },
    ],
    proofTitle: "What the store setup includes",
    proofCopy: "Every store project is scoped to your catalog. The proposal names the products, pages, theme work, apps, review rounds and support period it covers, so you know what is included before work starts.",
    visualHeading: "Included, and what stays with you",
    visual: {
      kind: "compare",
      title: "The brief sets out who handles each part",
      columns: [
        { name: "Umair and his team", points: ["Catalog plan, titles and SKUs", "Product pages and store pages", "Theme setup, metafields and agreed apps", "Testing on a phone and desktop"], verdict: "Named in the store proposal", highlight: true },
        { name: "You and your suppliers", points: ["Shopify plan, paid theme and app subscriptions", "Inventory, delivery, tax and shipping facts", "Fulfillment and shipping of orders", "Final approval before the store opens"], verdict: "Kept visible in the budget" },
        { name: "Outside this service", points: ["Custom apps", "Warehouse integrations", "Ongoing ad management"], verdict: "Needs another supplier" },
      ],
      source: "Guildframe store planning scope",
    },
    steps: [
      { title: "Send the brief", copy: "Your campaign link, product list with prices and stock status, final artwork, shipping regions, target opening date and budget. Mark anything still unconfirmed." },
      { title: "Get the scope and quote", copy: "We review the catalog and send a proposal naming the products, pages, theme work, apps and review rounds, with the price and timing." },
      { title: "Build, test and open", copy: "Products first, then pages and theme. You review the store on a phone and desktop, and it opens only after you approve it." },
    ],
    faqs: [
      { question: "What does board game Shopify store setup include?", answer: "A catalog plan for your core games, editions, expansions and bundles, product pages built from your campaign material, store pages such as shipping, returns and FAQ, theme setup, backer reward mapping if orders sync, and testing before you approve the store. The proposal lists exactly what your project covers." },
      { question: "How much does a board game Shopify store cost?", answer: `A store is quoted on its own after we review your products, pages and apps, because a small catalog and a store with editions, bundles and backer order sync are different jobs. Shopify plans, paid themes and apps are separate costs. If you are starting before your campaign, ${brandToLaunch.name} is ${brandToLaunch.priceText} and includes a website of up to five pages.` },
      { question: "Which Shopify theme will you use?", answer: "One that fits your catalog. We load a base game, a deluxe edition and an expansion into a theme trial before committing, and note any gaps a section, app or metafield has to fill. If you want to compare themes yourself, our best Shopify themes for board games guide covers that." },
      { question: "Do I need a custom theme for a board game store?", answer: "Not always. Most board game needs can be met with a suitable theme, metafields and an app or two. Record the gaps from a theme trial before commissioning custom development." },
      { question: "Can backer rewards ship through the store?", answer: "Yes, through Kickstarter's official Shopify app, listed on July 31, 2026. It matches each reward to products and variants that already exist, so we build the catalog before the first sync and test one backer order item by item." },
      { question: "Do you handle fulfillment and shipping?", answer: "No. Your production and fulfillment team confirms inventory, delivery, tax and shipping facts. We put them into the store and check that each order reaches whoever ships it." },
    ],
    related: [
      { title: "Compare Shopify themes for board games", copy: "Six named themes compared by catalog size and setup work, if you are choosing a theme yourself.", href: "/guides/best-shopify-themes-for-board-games" },
      { title: "Plan expansions and bundles", copy: "Decide what is a product, a variant or a bundle before anything is built.", href: "/guides/sell-board-game-expansions-add-ons-shopify" },
      { title: "Check each product page", copy: "Seven zones every board game product page needs, and where campaign sections go.", href: "/resources/board-game-product-page-checklist" },
      { title: "Use the free store checklist", copy: "Check the catalog, content, shipping, mobile pages and complete order path before opening.", href: "/resources/board-game-shopify-store-checklist" },
      { title: "Prepare your store brief", copy: "What to send, how the scope is agreed and how a store project is quoted.", href: "/done-for-you-shopify-store" },
    ],
  },
);

export const ttrpgContent = storeContent(
  "shopify-theme-for-ttrpg", "TTRPG", "ttrpgs",
  "books, PDFs, adventures and supplements", contentDates.ttrpg,
  [
    { title: "Print and PDF contents", copy: "State whether a purchase includes print, digital files or both, and how each reaches the customer." },
    { title: "System requirements", copy: "Explain whether the book is a complete game or needs another system or core rulebook." },
    { title: "Readable samples", copy: "Use interior spreads and an example of play to show what the buyer will use at the table." },
    { title: "Format and delivery", copy: "Confirm binding, page count, file formats and the separate delivery terms for physical and digital items." },
  ],
  { src: "/images/pdp-ttrpg-store-responsive-v2.webp", width: 1536, height: 1024, alt: "Studio concept Shopify product page for a fictional dark fantasy tabletop release on desktop and phone, with standard and collector editions" },
  {
    visualHeading: "Print, PDF or both",
    visual: {
      kind: "compare",
      title: "Each TTRPG format needs its own delivery promise",
      columns: [
        { name: "Print book", points: ["Binding and page count", "Shipping regions and timing", "Physical stock count"], verdict: "Ships like any physical product" },
        { name: "PDF", points: ["File formats included", "How the download arrives", "License for personal use"], verdict: "Delivered straight after checkout" },
        { name: "Print plus PDF", points: ["Both delivery routes stated", "PDF now, book later, said plainly", "One order, two arrival times"], verdict: "Say when each part arrives", highlight: true },
      ],
      source: "Guildframe store planning method",
    },
    related: [
      { title: "Prepare your store brief", copy: "Choose the help you need and gather the inputs for a separate store project.", href: "/done-for-you-shopify-store" },
      { title: "Use the free store checklist", copy: "Check the catalog, content, shipping, mobile pages and complete order path.", href: "/resources/board-game-shopify-store-checklist" },
      { title: "Move from Kickstarter to Shopify", copy: "What moves into the store, what stays with the campaign and what you rebuild.", href: "/guides/move-from-kickstarter-to-shopify" },
    ],
  },
);

export const miniaturesContent = storeContent(
  "shopify-theme-for-miniatures", "miniatures", "miniatures",
  "physical models, STL files, terrain and hobby accessories", contentDates.miniatures,
  [
    { title: "Physical models or files", copy: "Make it clear whether the customer receives a shipped product or a download." },
    { title: "Scale and dimensions", copy: "List scale, measurements, set contents and compatible bases where relevant." },
    { title: "Preparation required", copy: "Explain assembly for physical kits and the supplied support options for printable files." },
    { title: "License and fulfillment", copy: "Use the actual file license terms. State delivery estimates separately for physical stock and preorders." },
  ],
  { src: "/images/pdp-miniatures-store-responsive-v2.webp", width: 1536, height: 1024, alt: "Studio concept Shopify product page for a fictional collector set on desktop and phone, with set options, quantity and stock status" },
  {
    visualHeading: "Physical kit or STL file",
    visual: {
      kind: "compare",
      title: "A model and its file need different product pages",
      columns: [
        { name: "Physical miniature", points: ["Scale and base size", "Assembly and painting needed", "Shipping regions and timing"], verdict: "Sold and shipped like a boxed product" },
        { name: "STL file", points: ["Supported or unsupported files", "Printer and resin notes", "License terms, word for word"], verdict: "Delivered as a download", highlight: true },
      ],
      source: "Guildframe store planning method",
    },
    related: [
      { title: "Prepare your store brief", copy: "Choose the help you need and gather the inputs for a separate store project.", href: "/done-for-you-shopify-store" },
      { title: "Compare Shopify and Etsy", copy: "Choose between a marketplace and your own store for miniatures.", href: "/guides/shopify-vs-etsy-for-selling-miniatures" },
      { title: "Sell miniatures abroad", copy: "Plan VAT, IOSS and customs data before taking international orders.", href: "/guides/selling-miniatures-internationally-vat-ioss" },
    ],
  },
);
