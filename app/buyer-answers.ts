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

const combined = "Campaigns Umair and his team have worked on raised over $5M on Kickstarter combined. These are our clients' public results, not a promise about yours.";

export const designResults: GuideVisualData = {
  kind: "stats",
  title: "Client campaigns Umair and his team designed",
  stats: [painted, micro, cryptic],
  caption: combined,
};

export const tabletopResults: GuideVisualData = {
  kind: "stats",
  title: "Tabletop campaigns Umair and his team designed",
  stats: [painted, cryptic, fraud],
  caption: combined,
};

export const adPageResults: GuideVisualData = {
  kind: "stats",
  title: "Campaign pages Umair and his team designed",
  stats: [painted, micro, cryptic],
  caption: "Public Kickstarter totals for campaign design work. They are the clients' results, not paid advertising results.",
};

const packagePrices = `${launchReady.name} is ${launchReady.priceText} and covers the launch strategy, the campaign page and the campaign video. ${brandToLaunch.name} is ${brandToLaunch.priceText} and adds branding and a professional website up to five pages.`;
const extrasLine = "Ads, prelaunch emails and live campaign management are extras, quoted on top once we know your goal and budget.";

const costFaq = (question: string): Faq => ({ question, answer: `${packagePrices} ${extrasLine} Ad spend and platform fees are separate.` });

const extrasFaq: Faq = { question: "What costs extra?", answer: `${extrasLine} Ad spend, software and platform fees are paid in your own accounts. New illustration, filming and product photography are not part of either package.` };

const timelineFaq: Faq = { question: "How long does it take?", answer: "It depends on how ready your artwork, rewards and launch date are. We agree the schedule and review dates in writing before work starts. As a rough guide, preparing a Kickstarter takes about 12 weeks once you have a prototype, so get in touch while your date can still move." };

const revisionsFaq: Faq = { question: "How do revisions work?", answer: "The brief sets the number of revision rounds and the review dates before work starts. You check the copy and graphics on a phone, flag what needs to change and we update it within those rounds." };

const platformsFaq: Faq = { question: "Do you work on Indiegogo and Gamefound as well as Kickstarter?", answer: "Yes. Each package covers one campaign on Kickstarter, Indiegogo or Gamefound. If you need the page on two platforms, put both in the brief so the layouts and the price cover them." };

const fitVisual = (good: string[], goodVerdict: string): GuideVisualData => ({
  kind: "compare",
  title: "Who this is for, and who it is not for",
  columns: [
    { name: "A good fit", highlight: true, points: good, verdict: goodVerdict },
    { name: "Not a good fit", points: [
      "Large launches that need a managed ad team and a big daily ad budget",
      "Projects that still need new illustration, filming or game design",
      "Anyone looking for guaranteed funding",
    ], verdict: "For a big ad managed launch, a commission based agency with a media team is the better fit, and we will tell you so." },
  ],
});

export const designFit = fitVisual([
  "First time creators with a working prototype or finished artwork",
  "Products, tabletop games and books",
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
  title: "Who our ad work is for, and who it is not for",
  columns: [
    { name: "A good fit", highlight: true, points: [
      "First time creators booking a Creator Launch or Founder Launch",
      "A prelaunch page or campaign page ready to send traffic to",
      "A test budget you can afford to spend without a guaranteed return",
      "Creators who want to approve every change in spend",
    ], verdict: "Ads are quoted on top of the package after we review your page and budget." },
    { name: "Not a good fit", points: [
      "Large ad managed launches with a big daily media budget",
      "Campaigns that depend on ads alone to fund",
      "Anyone looking for a guaranteed return on ad spend",
    ], verdict: "For a big ad managed launch, a commission based agency with a media team is the better fit." },
  ],
};

export const designFaqs: Faq[] = [
  costFaq("How much does Kickstarter campaign design cost?"),
  { question: "What do I need to provide?", answer: "A short project summary, your artwork or product images, specifications or rules, the rewards you plan to offer and a target date. For the video, send the product images and videos you have. We do not film or photograph the product." },
  platformsFaq,
  timelineFaq,
  revisionsFaq,
  extrasFaq,
  { question: "Who checks the product facts?", answer: "You confirm specifications, rules, contents, reward prices, delivery details and any product claims. We use those approved facts in the campaign copy and graphics." },
];

export const boardGameFaqs: Faq[] = [
  costFaq("How much does board game Kickstarter campaign design cost?"),
  { question: "What board game artwork should I send?", answer: "Send the box art, component images and a short gameplay explanation. Include player count, play time, proposed rewards and any rules or preview links. Mark prototype images so they can be labeled correctly. For the video, send the images and footage you have, because we do not film the game." },
  { question: "How do you explain a complex strategy game on the page?", answer: "We pick one turn and one decision a new player can follow, then show the components that turn uses. The full rules sit in a linked rulebook, so the page stays readable on a phone." },
  { question: "Can you compare a standard and deluxe edition?", answer: "Yes. Reward comparisons can show which components change and which expansions are included. You confirm the contents and prices, and we use the same names across the copy and graphics." },
  { question: "Do you design board game campaigns for Gamefound and Indiegogo?", answer: "Yes. Each package covers one campaign on Kickstarter, Gamefound or Indiegogo. If you need the page on two platforms, put both in the brief so the layouts and the price cover them." },
  timelineFaq,
  extrasFaq,
];

export const ttrpgFaqs: Faq[] = [
  costFaq("How much does TTRPG Kickstarter campaign design cost?"),
  { question: "What should I send for an RPG campaign page?", answer: "Send a short description of the game, the cover or usable artwork and any sample spreads you can share. Say whether it is a complete system, adventure or supplement and what players need to use it, plus the format, page count and binding." },
  { question: "Can the page show both print books and PDF rewards?", answer: "Yes. We label the physical and digital contents separately and show when a print book includes its PDF. You provide the confirmed format, page count, binding and bundle details." },
  { question: "Does the page work for a zine as well as a hardback?", answer: "Yes. A zine page can be shorter, with a few readable spreads and a clear print and PDF choice. A core rulebook usually needs more room for the setting, the system and an example of play." },
  { question: "Do you design RPG campaigns for Gamefound and Indiegogo?", answer: "Yes. Each package covers one campaign on Kickstarter, Gamefound or Indiegogo. If you need the page on two platforms, put both in the brief so the layouts and the price cover them." },
  revisionsFaq,
  extrasFaq,
];

export const adsFaqs: Faq[] = [
  { question: "How much does Kickstarter advertising cost with Guildframe?", answer: `Ad management is an add on, quoted on top of a ${launchReady.name} (${launchReady.priceText}) or ${brandToLaunch.name} (${brandToLaunch.priceText}) package after we review your page and budget. Ad spend is separate. You set it and pay it in your own ad account.` },
  { question: "Do you run large ad managed launches?", answer: "No. We run capped tests and modest budgets for first time creators. If your plan depends on a large daily ad budget and a media team, a commission based agency is the better fit, and we will tell you so." },
  { question: "Who runs Guildframe's paid ads?", answer: "Umair runs the paid advertising. The brief confirms the channels, creative work, reporting schedule and approval rules for your campaign." },
  { question: "What do I need to provide?", answer: "Your campaign or prelaunch page, the cost behind each reward, access to your ad account, any past results and the media budget you can commit to tests." },
  { question: "Can you run ads before the Kickstarter campaign is live?", answer: "Yes. Prelaunch ads can introduce your project and bring visitors to a signup or follow page. Live campaign ads have a different destination and reporting goal. The scope defines both stages, channels and approved spending limits." },
  { question: "Are Facebook ads worth it for a Kickstarter campaign?", answer: "They can be, when the reward margin leaves room for ad costs and the creative shows the product clearly. We start with a capped test and one question, then decide on the evidence. If the numbers do not work, we say so and stop spending." },
  { question: "Are the portfolio campaigns examples of your ad results?", answer: "No. The published case studies show campaign design and presentation. They are not paid advertising case studies or proof that Guildframe generated a campaign's total funding." },
];

/** Product hub: the price, platform and fit answers, plus timeline and revisions. */
export const productTimelineFaq: Faq = { question: "How long does a product campaign take, and how do revisions work?", answer: "It depends on how ready your product images, specifications and rewards are. We agree the schedule, the review dates and the number of revision rounds in writing before work starts. As a rough guide, preparing a Kickstarter takes about 12 weeks once you have a prototype." };

/** The Shopify store page. A store is scoped on its own; no store price is published. */
export const storeFaqs: Faq[] = [
  { question: "How much does a done for you Shopify store cost?", answer: `A store project is quoted on its own after we review your products, pages and apps. A small catalog and a store with editions, bundles and backer order sync are different jobs. Shopify plans, paid themes and apps are separate costs. If you are starting from scratch before your campaign, ${brandToLaunch.name} is ${brandToLaunch.priceText} and includes branding and a professional website up to five pages.` },
  { question: "What do I need to provide?", answer: "Your campaign or current store link, the product list with prices and stock status, final artwork and approved copy, the pages and apps you need, shipping regions, a target opening date and your budget." },
  { question: "How long does a store take?", answer: "We agree the schedule after reviewing the brief. Products have to exist in Shopify before backer rewards can sync, so the catalog comes first. Send your target opening date with the brief." },
  { question: "Can backer rewards ship through the store?", answer: "Yes, through Kickstarter's official Shopify app, listed on July 31, 2026. It matches each reward to products and variants that already exist, so we build the catalog before the first sync and test one backer order item by item." },
  { question: "Do you work with Indiegogo and Gamefound creators?", answer: "Yes. The store work is the same whichever platform you crowdfunded on. Tell us which pledge manager you used, so we can plan how late pledges and new store orders are kept apart." },
  { question: "How do revisions work?", answer: "The store proposal lists the pages, products, review rounds and support period before work starts. You review the store on a phone and a desktop, and it opens only after you approve it." },
  { question: "Do you handle fulfillment and shipping?", answer: "No. Your production and fulfillment team confirms inventory, delivery, tax and shipping facts. We put them into the store and check that each order reaches whoever ships it." },
];
