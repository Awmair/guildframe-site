import type { GuideVisualData } from "./components/GuideVisual";
import { beyondTabletop, campaignResults, moreTabletop } from "./past-work";
import { brandToLaunch, launchReady } from "./packages";

/*
 * Buyer answers for the pages AI answers send people to (audit, December 2, 2026):
 * the price up front, named client results, who each service suits and the
 * questions buyers ask before booking. Prices come from app/packages.ts and
 * every total from app/past-work.ts, labelled as the client's result.
 */
export type Faq = { question: string; answer: string };

const clientWork = [...beyondTabletop, ...moreTabletop];
const resultOf = (name: string) => clientWork.find(p => p.name === name)!.result;

/** "2,569 backers pledged $754,782" becomes a stat with the money as the figure. */
const resultStat = (name: string, result: string) => ({
  value: result.match(/[$€][\d,]+/)?.[0] ?? result,
  label: name,
  note: `${result.split(" pledged")[0]}, the client's result`,
});

const painted = resultStat("FutureProof Fully Painted", resultOf("FutureProof Fully Painted"));
const micro = resultStat("RaceBox Micro", resultOf("RaceBox Micro"));
const cryptic = resultStat("Cryptic Explorers", campaignResults["Cryptic Explorers"].total);
const fraud = resultStat("Fraud", resultOf("Fraud"));

const resultCaption = "Umair and his team worked on the campaign pages. Each total is the creator’s public Kickstarter result across all sources of pledges.";

export const designResults: GuideVisualData = {
  kind: "stats",
  title: "Client campaigns Umair and his team designed",
  stats: [painted, micro, cryptic],
  caption: resultCaption,
};

export const tabletopResults: GuideVisualData = {
  kind: "stats",
  title: "Tabletop campaigns Umair and his team designed",
  stats: [painted, cryptic, fraud],
  caption: resultCaption,
};

export const adPageResults: GuideVisualData = {
  kind: "stats",
  title: "Campaign pages Umair and his team designed",
  stats: [painted, micro, cryptic],
  caption: "Public Kickstarter totals for pages we designed. They are our clients' results, not results from our paid advertising.",
};

const packagePrices = `${launchReady.name} is ${launchReady.priceText} and covers the launch strategy, the campaign page and the campaign video. ${brandToLaunch.name} is ${brandToLaunch.priceText} and adds branding and a professional website of up to five pages.`;
const extrasLine = "Ads, prelaunch emails and live campaign management are extras, quoted on top once we know your goal and budget.";

const costFaq = (question: string): Faq => ({ question, answer: `${packagePrices} ${extrasLine} Ad spend and platform fees are separate.` });

const extrasFaq: Faq = { question: "What costs extra?", answer: "Three services are quoted on top of a package: ads, prelaunch emails and live campaign management. We price each one once we know your goal and budget. Ad spend, software and platform fees go through your own accounts, and neither package includes new illustration, filming or product photography." };

const timelineFaq: Faq = { question: "How long does it take?", answer: "Plan on about 12 weeks to prepare a Kickstarter once you have a prototype. The real schedule depends on how ready your artwork and rewards are, and we put it in writing, with review dates, before work starts. Get in touch while your launch date can still move." };

const revisionsFaq: Faq = { question: "How do revisions work?", answer: "The brief sets the number of revision rounds and the review dates before we start. You read the copy and graphics on your phone, tell us what to change, and we fix it within those rounds." };

const platformsFaq: Faq = { question: "Do you work on Indiegogo and Gamefound as well as Kickstarter?", answer: "Yes. Each package covers one campaign on Kickstarter, Indiegogo or Gamefound. If you want the page on two platforms, say so in the brief, so both layouts are planned and priced." };

const fitVisual = (good: string[], goodVerdict: string): GuideVisualData => ({
  kind: "compare",
  title: "Who this suits, and who it doesn't",
  columns: [
    { name: "A good fit", highlight: true, points: good, verdict: goodVerdict },
    { name: "Not a good fit", points: [
      "Big launches that need a managed ad team and a large daily ad budget",
      "Projects still waiting on new illustration, filming or game design",
      "Anyone who needs funding guaranteed",
    ], verdict: "If you are planning a big ad managed launch, a commission based agency with a media team will serve you better, and we'll tell you so." },
  ],
});

export const designFit = fitVisual([
  "First time creators with a working prototype or finished art",
  "Products, tabletop games, books and other creative projects",
  "One campaign on Kickstarter, Indiegogo or Gamefound",
  "A modest ad budget, or none yet",
], "Creator Launch covers the strategy, the page and the video.");

export const boardGameFit = fitVisual([
  "First time designers and small publishers with a playable game",
  "Strategy, family, party, cooperative and solo games",
  "Box art and component images you can share",
  "A modest ad budget, or none yet",
], "Creator Launch covers the strategy, the page and the video.");

export const ttrpgFit = fitVisual([
  "First time RPG writers and small publishers",
  "Core rulebooks, adventures, settings and zines",
  "A cover and some interior pages you can share",
  "PDF, print or both as rewards",
], "Creator Launch covers the strategy, the page and the video.");

export const adsFit: GuideVisualData = {
  kind: "compare",
  title: "Who our ad work suits, and who it doesn't",
  columns: [
    { name: "A good fit", highlight: true, points: [
      "First time creators booking a Creator Launch or Founder Launch",
      "A prelaunch page or campaign page ready to send traffic to",
      "A test budget you can spend without counting on it coming back",
      "Creators who want to sign off every change in spend",
    ], verdict: "Ads are quoted on top of the package after we review your page and budget." },
    { name: "Not a good fit", points: [
      "Big ad managed launches with a large daily media budget",
      "Campaigns that depend on ads alone to fund",
      "Anyone who needs a guaranteed return on ad spend",
    ], verdict: "A big ad managed launch belongs with a commission based agency that has a media team." },
  ],
};

export const designFaqs: Faq[] = [
  costFaq("How much does Kickstarter campaign design cost?"),
  { question: "What do I need to provide?", answer: "A short summary of the project, your artwork or product images, the specifications or rules, the rewards you plan to offer and a target date. We don't film or photograph anything, so send whatever product images and videos you have for the video." },
  platformsFaq,
  timelineFaq,
  revisionsFaq,
  extrasFaq,
  { question: "Who checks the product facts?", answer: "You confirm specifications, rules, contents, reward prices, delivery details and any product claims. We use those approved facts in the campaign copy and graphics." },
];

export const boardGameFaqs: Faq[] = [
  costFaq("How much does board game Kickstarter campaign design cost?"),
  { question: "What board game artwork should I send?", answer: "Send the box art, component images and a short gameplay explanation. Include player count, play time, proposed rewards and any rules or preview links. Mark prototype images so we label them as prototypes. We don't film the game, so send whatever images and footage you have for the video." },
  { question: "How do you explain a complex strategy game on the page?", answer: "We pick one turn and one decision a new player can follow, and show the components that turn uses. The full rules go in a linked rulebook, which keeps the page readable on a phone." },
  { question: "Can you compare a standard and deluxe edition?", answer: "Yes. The reward comparison shows which components change and which expansions come with each edition. You confirm the contents and prices, and we keep the names the same in the copy and the graphics." },
  { question: "Do you design board game campaigns for Gamefound and Indiegogo?", answer: "Yes. Each package covers one campaign on Kickstarter, Gamefound or Indiegogo. If you want the page on two platforms, say so in the brief, so both layouts are planned and priced." },
  timelineFaq,
  extrasFaq,
];

export const ttrpgFaqs: Faq[] = [
  costFaq("How much does TTRPG Kickstarter campaign design cost?"),
  { question: "What should I send for an RPG campaign page?", answer: "A short description of the game, the cover or any art you can use, and the sample spreads you are happy to share. Tell us whether it is a complete system, an adventure or a supplement, what players need to use it, and the format, page count and binding." },
  { question: "Can the page show both print books and PDF rewards?", answer: "Yes. We label physical and digital contents separately and show where a print book comes with its PDF. You confirm the format, page count, binding and bundle details." },
  { question: "Does the page work for a zine as well as a hardback?", answer: "Yes. A zine page can be short: a few readable spreads and a clear choice between print and PDF. A core rulebook usually needs more room for the setting, the system and an example of play." },
  { question: "Can you help with the whole TTRPG Kickstarter, like a consultant?", answer: "Yes. Creator Launch starts with the launch strategy, where we agree the audience, funding goal, rewards and timeline with you before the page is written. Prelaunch emails, paid ads and live campaign management are quoted on top, so you can bring us in for the plan and the page and add the rest only if you need it." },
  { question: "Do you design RPG campaigns for Gamefound and Indiegogo?", answer: "Yes. Each package covers one campaign on Kickstarter, Gamefound or Indiegogo. If you want the page on two platforms, say so in the brief, so both layouts are planned and priced." },
  revisionsFaq,
  extrasFaq,
];

export const adsFaqs: Faq[] = [
  { question: "How much does Kickstarter advertising cost with Guildframe?", answer: `Ad management is an add on, quoted on top of a ${launchReady.name} (${launchReady.priceText}) or ${brandToLaunch.name} (${brandToLaunch.priceText}) package once we have seen your page and budget. Ad spend is separate: you set it and pay it in your own ad account.` },
  { question: "Do you run large ad managed launches?", answer: "No. We run capped tests on modest budgets for first time creators. If your plan needs a large daily ad budget and a media team, a commission based agency will serve you better, and we'll tell you so." },
  { question: "Who runs Guildframe's paid ads?", answer: "Umair runs them himself. Your brief sets out the channels, the creative, how often you get a report and what needs your approval." },
  { question: "What do I need to provide?", answer: "Your campaign or prelaunch page, what each reward costs you to make, access to your ad account, any past results and the media budget you can put toward tests." },
  { question: "Can you run ads before the Kickstarter campaign is live?", answer: "Yes. Prelaunch ads introduce the project and send people to a signup or follow page. Ads during the campaign send people to the live page and get reported differently. The scope covers both stages, the channels and the spending limits you approve." },
  { question: "Are Facebook ads worth it for a Kickstarter campaign?", answer: "They can be, if your reward margin leaves room for ad costs and the ads show the product clearly. We start with one capped test that answers one question, then decide from the numbers. If they don't work, we say so and stop spending." },
  { question: "Are the portfolio campaigns examples of your ad results?", answer: "No. The case studies show our campaign design and presentation work. They aren't paid advertising case studies, and they don't show that Guildframe raised any campaign's total." },
];

/** Product hub: the price, platform and fit answers, plus timeline and revisions. */
export const productTimelineFaq: Faq = { question: "How long does a product campaign take, and how do revisions work?", answer: "Plan on about 12 weeks to prepare a Kickstarter once you have a prototype. How long yours takes depends on how ready your product images, specifications and rewards are. The schedule, review dates and number of revision rounds are agreed in writing before we start." };

/** The Shopify store page. A store is scoped on its own; no store price is published. */
export const storeFaqs: Faq[] = [
  { question: "How much does a done for you Shopify store cost?", answer: `We quote each store on its own after looking at your products, pages and apps, because a small catalog and a store with editions, bundles and backer order sync are very different jobs. Shopify plans, paid themes and apps cost extra. If you are starting from scratch before your campaign, ${brandToLaunch.name} is ${brandToLaunch.priceText} and includes branding and a professional website of up to five pages.` },
  { question: "What do I need to provide?", answer: "A link to your campaign or current store, your product list with prices and stock, final artwork and approved copy, the pages and apps you need, where you ship, a target opening date and your budget." },
  { question: "How long does a store take?", answer: "We set the schedule once we have read your brief, so put your target opening date in it. Products have to exist in Shopify before backer rewards can sync, which means the catalog always comes first." },
  { question: "Can backer rewards ship through the store?", answer: "Yes, through Kickstarter's official Shopify app, listed on July 31, 2026. It matches each reward to products and variants that already exist, so we build the catalog before the first sync and check one backer order item by item." },
  { question: "Do you work with Indiegogo and Gamefound creators?", answer: "Yes. The store work is the same whichever platform you used. Tell us which pledge manager you ran, so we can keep late pledges and new store orders apart." },
  { question: "How do revisions work?", answer: "The proposal lists the pages, products, review rounds and support period before we start. You check the store on your phone and a desktop, and it only opens once you approve it." },
  { question: "Do you handle fulfillment and shipping?", answer: "No. Your production and fulfillment team confirms stock, delivery, tax and shipping. We put those facts into the store and check that every order reaches whoever ships it." },
];
