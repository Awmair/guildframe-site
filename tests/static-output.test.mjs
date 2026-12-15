import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);
const siteOrigin = (process.env.STATIC_SITE_ORIGIN || "http://localhost:3000").replace(/\/$/, "");
const originPattern = siteOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const pages = [
  ["/guides/how-to-launch-a-board-game-on-kickstarter", "How to Launch a Board Game on Kickstarter | Guildframe", "How to Launch a Board Game on Kickstarter, From Prototype to Delivery"],
  ["/campaign-creative", "Kickstarter Campaign Graphics and Creative | Guildframe", "Kickstarter campaign creative"],
  ["/resources/tabletop-campaign-page-study", "Tabletop Campaign Page Study: 25 Examples | Guildframe", "25"],
  ["/privacy", "Privacy Policy | Guildframe", "Privacy policy"],
  ["/terms", "Website Terms | Guildframe", "Website terms"],
  ["/guides/board-game-kickstarter-funding-goal", "Kickstarter Funding Goal: Board Game Calculator | Guildframe", "How to Set a Kickstarter Funding Goal for a Board Game"],
  ["/guides/board-game-kickstarter-reward-pricing", "Kickstarter Pricing for Board Game Rewards | Guildframe", "How to Price Kickstarter Rewards for a Board Game"],
  ["/guides/kickstarter-referral-tags-tracking", "Kickstarter Referral Tags: How to Track Pledges | Guildframe", "How to Track Kickstarter Traffic with Referral Tags and UTMs"],
  ["/guides/board-game-reviewer-outreach", "Board Game Reviewer Outreach Before Kickstarter | Guildframe", "Plan Board Game Reviewer Previews Before Kickstarter"],
  ["/guides/board-game-kickstarter-launch-day-checklist", "Board Game Launch Checklist for Kickstarter | Guildframe", "Board Game Kickstarter Launch Checklist: 90"],
  ["/guides/board-game-kickstarter-launch-day-checklist", "Board Game Kickstarter Launch Day Checklist | Guildframe", "Board Game Kickstarter Launch Day Checklist, Plus the 90 Days Before"],
  ["/guides/board-game-pledge-manager-checklist", "Pledge Manager Checklist: How to Choose One | Guildframe", "Choose a Pledge Manager for Your Board Game Campaign"],
  ["/work", "Kickstarter Campaign Design Case Studies | Guildframe", "Campaign design case studies"],
  ["/guides/jellop-alternatives", "5 Jellop Alternatives for Kickstarter Ads | Guildframe", "5 Jellop Alternatives for Kickstarter Advertising"],
  ["/work/racebox", "RaceBox Kickstarter Page Design Case Study | Guildframe", "RaceBox: campaign design"],
  ["/work/a-world-without-men", "A World Without Men Kickstarter Book Campaign | Guildframe", "A World Without Men: campaign design"],
  ["/work/scented-realms", "ScentedRealms Kickstarter Design Case Study | Guildframe", "ScentedRealms: campaign design"],
  ["/work/futureproof-terrain", "FutureProof Terrain Kickstarter Case Study | Guildframe", "FutureProof Terrain: campaign design"],
  ["/work/quiver-time", "Quiver Time CITADEL Kickstarter Case Study | Guildframe", "Quiver Time: campaign design"],
  ["/work/cryptic-explorers", "Cryptic Explorers Kickstarter Design Case Study | Guildframe", "Cryptic Explorers: campaign design"],
  ["/", "Kickstarter Campaigns for First Time Creators | Guildframe", "Your first Kickstarter"],
  ["/buy", "Plan Your Crowdfunding Launch | Guildframe", "Plan your launch"],
  ["/done-for-you-shopify-store", "Shopify Store Planning After Your Campaign | Guildframe", "Plan a Shopify store after crowdfunding"],
  ["/shopify-theme-for-board-games", "Shopify Theme and Store Setup for Board Games | Guildframe", "Plan your board game"],
  ["/kickstarter-to-shopify", "Shopify Kickstarter App: Order Sync and Setup | Guildframe", "The Shopify Kickstarter app"],
  ["/shopify-theme-for-ttrpg", "TTRPG Shopify Store and Theme Setup | Guildframe", "Plan your TTRPG"],
  ["/shopify-theme-for-miniatures", "Shopify Store and Theme Setup for Miniatures | Guildframe", "Plan your miniatures"],
  ["/guides", "Kickstarter Marketing, Design & Launch Guides | Guildframe", "Kickstarter marketing"],
  ["/guides/what-happens-after-kickstarter-is-funded", "What Happens After a Kickstarter Is Funded: Payout Timeline | Guildframe", "What Happens After Your Kickstarter Is Funded"],
  ["/guides/move-from-kickstarter-to-shopify", "Kickstarter to Shopify Migration, Step by Step | Guildframe", "Kickstarter to Shopify Migration Guide"],
  ["/guides/best-shopify-themes-for-board-games", "6 Best Shopify Themes for Board Games in 2026 | Guildframe", "6 Best Shopify Themes for Board Games"],
  ["/guides/shopify-developer-vs-diy-theme", "Shopify Developer vs DIY Theme | Guildframe", "Shopify Developer vs DIY Theme"],
  ["/guides/kickstarter-late-pledges-vs-shopify", "Kickstarter Late Pledges vs a Shopify Store | Guildframe", "Selling After Kickstarter"],
  ["/guides/backerkit-vs-shopify-vs-gamefound", "BackerKit vs Shopify vs Gamefound After Funding | Guildframe", "BackerKit vs Shopify vs Gamefound"],
  ["/guides/kickstarter-to-shopify-launch-timeline", "Kickstarter to Shopify Launch Timeline | Guildframe", "Kickstarter to Shopify Launch Timeline"],
  ["/guides/sell-board-game-preorders-on-shopify", "How to Sell Board Game Preorders on Shopify | Guildframe", "How to Sell Board Game Preorders"],
  ["/guides/sell-board-game-expansions-add-ons-shopify", "Board Game Expansions & Bundles on Shopify | Guildframe", "How to Sell Board Game Expansions"],
  ["/guides/selling-miniatures-internationally-vat-ioss", "Selling Miniatures Internationally: VAT & IOSS | Guildframe", "Selling Miniatures Internationally"],
  ["/guides/how-much-does-a-board-game-website-cost", "How Much Does a Board Game Website Cost? | Guildframe", "How Much Does a Board Game Website Cost"],
  ["/guides/shopify-vs-etsy-for-selling-miniatures", "Shopify vs Etsy for Selling Miniatures | Guildframe", "Shopify vs Etsy for Selling Miniatures"],
  ["/guides/build-a-tabletop-shopify-store-with-ai", "Build a Tabletop Shopify Store With AI | Guildframe", "Build a Tabletop Shopify Store With AI"],
  ["/about", "About Guildframe | Guildframe", "About Guildframe"],
  ["/editorial-policy", "Editorial Policy | Guildframe", "Guildframe editorial policy"],
  ["/authors/guildframe", "Umair: Campaign Designer & Guide Author | Guildframe", "Umair, campaign designer"],
  ["/resources", "Tabletop Campaign Checklists & Resources | Guildframe", "Campaign checklists"],
  ["/resources/board-game-shopify-store-checklist", "Board Game Shopify Store Checklist | Guildframe", "Board Game Shopify Store Checklist"],
  ["/resources/kickstarter-to-shopify-migration-checklist", "Kickstarter to Shopify Migration Checklist | Guildframe", "Kickstarter to Shopify Migration Checklist"],
  ["/resources/board-game-product-page-checklist", "Board Game Shopify Product Page Checklist | Guildframe", "Board Game Shopify Product Page Checklist"],
  ["/resources/kickstarter-tabletop-games-benchmark", "Highest Funded Tabletop Kickstarters of 2024 | Guildframe", "6,646"],
  ["/resources/tabletop-shopify-metafield-schema", "Tabletop Shopify Metafield Schema | Guildframe", "Tabletop Shopify Metafield Schema"],
  ["/campaign-design", "Kickstarter Campaign Designer: Copy & Graphics | Guildframe", "Kickstarter campaign design"],
  ["/gamefound-campaign-design", "Gamefound Campaign Page Design: Story and Reward Graphics | Guildframe", "Gamefound campaign page design"],
  ["/board-game-kickstarter-campaign-design", "Board Game Kickstarter Campaign Design | Guildframe", "Board game Kickstarter"],
  ["/card-game-kickstarter-campaign-design", "Card Game & TCG Kickstarter Campaign Design | Guildframe", "Card game"],
  ["/ttrpg-kickstarter-campaign-design", "TTRPG Kickstarter Campaign Design | Guildframe", "TTRPG Kickstarter"],
  ["/miniatures-kickstarter-campaign-design", "Miniatures & Terrain Kickstarter Campaign Design | Guildframe", "Miniatures"],
  ["/tabletop-accessories-campaign-design", "Tabletop Accessories Kickstarter Campaign Design | Guildframe", "Tabletop accessories Kickstarter"],
  ["/guides/board-game-kickstarter-page-checklist", "Board Game Kickstarter Page Checklist | Guildframe", "Board Game Kickstarter Page Checklist Before Launch"],
  ["/gamefound-campaign-design", "Gamefound Campaign Design for Tabletop Games | Guildframe", "Gamefound campaign page design"],
  ["/board-game-kickstarter-campaign-design", "Board Game Kickstarter Agency: Campaign Design | Guildframe", "Board game Kickstarter"],
  ["/card-game-kickstarter-campaign-design", "Card Game & TCG Kickstarter Campaign Design | Guildframe", "Card game"],
  ["/ttrpg-kickstarter-campaign-design", "TTRPG Kickstarter Campaign Design | Guildframe", "TTRPG Kickstarter"],
  ["/miniatures-kickstarter-campaign-design", "Miniatures & Terrain Kickstarter Design | Guildframe", "Miniatures"],
  ["/tabletop-accessories-campaign-design", "Tabletop Accessories Kickstarter Design | Guildframe", "Tabletop accessories Kickstarter"],
  ["/guides/board-game-kickstarter-campaign-design-cost", "Kickstarter Campaign Design Cost: Board Games | Guildframe", "How Much Does Board Game Kickstarter Campaign Design Cost"],
  ["/guides/what-to-send-kickstarter-campaign-designer", "What to Send Your Kickstarter Campaign Designer | Guildframe", "What to Send Your Kickstarter Campaign Designer: The Brief Checklist"],
  ["/guides/kickstarter-reward-tier-graphics", "Kickstarter Reward Tier Graphics: Board Games | Guildframe", "Kickstarter Reward Tier Graphics for Board Games"],
  ["/guides/ttrpg-kickstarter-campaign-page-design", "TTRPG Kickstarter Page Design: What to Show | Guildframe", "How to Design a TTRPG Kickstarter Campaign Page"],
  ["/guides/kickstarter-vs-gamefound-campaign-page-design", "Campaign Page Design on Gamefound and Kickstarter | Guildframe", "Campaign Page Design on Gamefound and Kickstarter: What Changes"],
  ["/guides/kickstarter-campaign-graphics-mobile-readability", "Kickstarter Campaign Graphics: Readable on Mobile | Guildframe", "Kickstarter Campaign Graphics That Read on"],
  ["/guides/when-to-hire-kickstarter-campaign-designer", "When to Hire a Kickstarter Campaign Designer | Guildframe", "When Should You Hire a Kickstarter Campaign Designer"],
  ["/guides/kickstarter-prelaunch-page-guide", "Kickstarter Prelaunch Page Guide for Games | Guildframe", "Kickstarter Prelaunch Page"],
  ["/guides/board-game-kickstarter-gameplay-rulebook", "Board Game Kickstarter Gameplay and Rulebooks | Guildframe", "How to Explain Board Game Gameplay"],
  ["/guides/kickstarter-campaign-video-planning", "Kickstarter Campaign Video: Length and Planning | Guildframe", "Kickstarter Campaign Video"],
  ["/guides/kickstarter-stretch-goals-planning", "Kickstarter Stretch Goals: Card and Board Games | Guildframe", "Kickstarter Stretch Goals"],
  ["/guides/kickstarter-shipping-delivery-page", "Kickstarter Shipping: Explain Cost and Delivery | Guildframe", "How to Explain Kickstarter Shipping"],
  ["/guides/kickstarter-prototype-risks-disclosure", "Kickstarter Risks and Challenges: What to Write | Guildframe", "Kickstarter Risks and Challenges: Show What"],
  ["/guides/kickstarter-review-launch-timeline", "How Long Does Kickstarter Take to Approve? | Guildframe", "How Long Does Kickstarter Take to Approve"],
  ["/guides/gamefound-launch-page-checklist", "Gamefound Launch Checklist: Page and Adfound | Guildframe", "Gamefound Launch Checklist"],
  ["/guides/card-game-kickstarter-launch-guide", "Card Game Kickstarter Launch Guide | Guildframe", "Card Game Kickstarter Launch Guide"],
  ["/guides/miniatures-stl-kickstarter-launch-guide", "Miniatures and STL Kickstarter Launch Guide | Guildframe", "Miniatures and STL Kickstarter Pages"],
  ["/resources/tabletop-campaign-launch-worksheet", "Tabletop Campaign Launch Worksheet | Guildframe", "Tabletop Campaign Launch Worksheet"],
  ["/kickstarter-launch-services", "Kickstarter Launch Services for New Creators | Guildframe", "Kickstarter launch services"],
  ["/kickstarter-prelaunch-marketing", "Kickstarter Prelaunch Marketing for Creators | Guildframe", "Kickstarter prelaunch marketing"],
  ["/kickstarter-advertising", "Kickstarter Advertising Agency for New Creators | Guildframe", "Kickstarter advertising"],
  ["/kickstarter-campaign-management", "Kickstarter Campaign Management for Creators | Guildframe", "Kickstarter campaign management"],
  ["/gamefound-launch-services", "Gamefound Launch Services: Prelaunch, Ads and Live Support | Guildframe", "Gamefound launch services"],
  ["/post-campaign-support", "Post Campaign Support for Kickstarter Creators | Guildframe", "Post campaign support"],
  ["/guides/board-game-kickstarter-marketing-plan", "Board Game Kickstarter Marketing Plan: 5 Phases | Guildframe", "How to Market a Board Game"],
  ["/guides/kickstarter-prelaunch-email-list", "Kickstarter Prelaunch Email List: Board Games | Guildframe", "Kickstarter Prelaunch Email List"],
  ["/guides/kickstarter-advertising-budget-board-games", "How Much to Spend on Kickstarter Ads: Board Game Budget | Guildframe", "How Much Should You Spend on Kickstarter Ads"],
  ["/guides/kickstarter-live-campaign-updates", "Kickstarter Campaign Updates: How Often to Post | Guildframe", "Kickstarter Campaign Updates"],
  ["/guides/choose-board-game-kickstarter-marketing-agency", "Board Game Marketing Agency: Red Flags & Hiring | Guildframe", "How to Choose a Kickstarter Marketing Agency"],
  ["/guides/kickstarter-prelaunch-page-vs-landing-page", "Kickstarter Prelaunch Page vs Landing Page | Guildframe", "Kickstarter Prelaunch Page or Your Own Landing Page"],
  ["/guides/board-game-kickstarter-cost", "How Much Does a Board Game Kickstarter Cost? Full Budget | Guildframe", "How Much Does It Cost to"],
  ["/guides/board-game-tariffs-shipping-us", "Board Game Tariffs and US Shipping in 2026 | Guildframe", "Board Game Tariffs and US Shipping"],
  ["/guides/how-to-design-a-kickstarter-page", "How to Design a Kickstarter Page: Board Games | Guildframe", "How to Design a Good Kickstarter"],
  ["/guides/how-to-get-kickstarter-backers", "How to Get Kickstarter Backers: Your First 100 | Guildframe", "How to Get Your First Kickstarter"],
  ["/guides/how-to-market-a-kickstarter", "How to Market a Kickstarter Campaign | Guildframe", "How to Market a Kickstarter Campaign"],
  ["/guides/is-my-game-ready-for-kickstarter", "What You Need Before Launching a Kickstarter | Guildframe", "Is My Game Ready for Kickstarter"],
  ["/guides/kickstarter-agency-cost", "Kickstarter Agency Cost: Fees, Retainers and Commissions | Guildframe", "How Much Does a Kickstarter Agency Cost"],
  ["/guides/launchboom-alternatives", "5 LaunchBoom Alternatives for Kickstarter | Guildframe", "5 LaunchBoom Alternatives for a First Kickstarter"],
  ["/guides/kickstarter-campaign-examples", "5 Kickstarter Campaign Examples for Beginners | Guildframe", "5 Kickstarter Campaign Examples for Your First Launch"],
  ["/guides/how-to-choose-a-kickstarter-agency", "How to Choose a Kickstarter Agency (Checklist) | Guildframe", "How to Choose a Kickstarter Agency"],
  ["/guides/kickstarter-agency-vs-freelancer-vs-diy", "Kickstarter Agency vs Freelancer vs DIY | Guildframe", "Kickstarter Agency vs Freelancer vs DIY"],
  ["/guides/what-happens-after-indiegogo-is-funded", "When Does Indiegogo Pay Out? Payout Timing After Funding | Guildframe", "What Happens After Your Indiegogo Campaign Is Funded"],
  ["/guides/kickstarter-fees", "Kickstarter Fees: What Kickstarter Charges, With Calculator | Guildframe", "Kickstarter Fees: What Kickstarter Charges"],
  ["/guides/kickstarter-followers-before-launch", "How Many Kickstarter Followers Do You Need? | Guildframe", "How Many Kickstarter Followers Do You"],
  ["/guides/kickstarter-for-beginners", "Kickstarter for Beginners: How Kickstarter Works | Guildframe", "Kickstarter for Beginners: How Does Kickstarter Work?"],
  ["/guides/kickstarter-image-sizes", "Kickstarter Image Sizes & Video Specs for 2026 | Guildframe", "Kickstarter Image Sizes and Video Specs"],
  ["/guides/kickstarter-vs-gamefound", "Kickstarter vs Gamefound: Fees, Audience and Verdict | Guildframe", "Kickstarter vs Gamefound for Board Games"],
  ["/guides/pledge-managers-compared", "Which Pledge Manager Should I Use? BackerKit and Alternatives | Guildframe", "Which Pledge Manager Should I Use\\? BackerKit and Alternatives"],
  ["/guides/tcg-kickstarter-launch-guide", "TCG Kickstarter Guide: Print Runs and Boosters | Guildframe", "Trading Card Game Kickstarter Guide: Print"],
  ["/guides/terrain-and-dice-kickstarter-launch-guide", "Terrain and Dice Kickstarter Launch Guide | Guildframe", "Launching Terrain, Dice and Accessories on"],
  ["/guides/ttrpg-kickstarter-launch-guide", "TTRPG Kickstarter Guide: PDF, Print, Platform | Guildframe", "How to Launch a TTRPG on Kickstarter: PDF, Print and Platform Choices"],
  ["/guides/when-to-launch-a-kickstarter", "When to Launch a Kickstarter: Timing and Prep | Guildframe", "When Should You Launch Your Kickstarter"],
  ["/guides/why-kickstarter-campaigns-fail", "Why Kickstarter Campaigns Fail: How to Avoid It | Guildframe", "What Makes a Kickstarter Fail, and"],
  ["/guides/kickstarter-vs-indiegogo", "Kickstarter vs Indiegogo: Fees, Rules and Which to Choose | Guildframe", "Kickstarter vs Indiegogo: Fees, Rules"],
  ["/guides/product-kickstarter-page", "Product Kickstarter Page: Section by Section | Guildframe", "What Goes on a Product Kickstarter Page, Section by Section"],
  ["/guides/kickstarter-funding-goal", "How to Set Your Kickstarter Funding Goal | Guildframe", "How to Set Your Kickstarter Funding Goal"],
  ["/kickstarter-product-campaign-design", "Kickstarter Campaign Design for New Products | Guildframe", "Kickstarter campaign design"],
  ["/tabletop-kickstarter-campaigns", "Tabletop Kickstarter Campaigns for Board Games | Guildframe", "Tabletop Kickstarter campaigns"],
  ["/guides/creative-project-kickstarter-guide", "Creative Project Kickstarter: Art, Music, Film | Guildframe", "Creative Project Kickstarter Guide: Art, Music"],
  ["/guides/crowdfunding-glossary", "Crowdfunding Glossary: Kickstarter Terms Explained | Guildframe", "Crowdfunding Glossary: 72 Kickstarter Terms in"],
  ["/guides/how-to-launch-a-book-on-kickstarter", "How to Launch a Book on Kickstarter | Guildframe", "How to Launch a Book on"],
  ["/guides/how-to-launch-a-kickstarter-campaign", "How to Plan and Launch a Kickstarter Campaign | Guildframe", "How to Plan and Launch a Kickstarter Campaign"],
  ["/guides/how-to-launch-a-product-on-kickstarter", "How to Launch a Product on Kickstarter: A to Z Guide | Guildframe", "How to Launch a Product on"],
  ["/guides/kickstarter-campaign-cost", "How Much Does a Kickstarter Campaign Cost? Budget and Fees | Guildframe", "How Much Does a Kickstarter Campaign"],
  ["/guides/kickstarter-campaign-timeline", "Kickstarter Campaign Timeline: 12 Weeks to Launch | Guildframe", "Kickstarter Campaign Timeline: A 12 Week"],
  ["/guides/kickstarter-for-existing-products", "Kickstarter for Existing Products: Version Two | Guildframe", "Kickstarter for Existing Products: Launching Version"],
  ["/guides/kickstarter-product-photography", "Kickstarter Product Photography: Shot List | Guildframe", "Kickstarter Product Photography: Shot List, Renders"],
  ["/guides/kickstarter-prototype-rules", "Kickstarter Prototype Requirements and Rules | Guildframe", "Kickstarter Prototype Requirements and Rules for"],
  ["/guides/kickstarter-reward-pricing-physical-products", "How to Price Kickstarter Rewards for Products | Guildframe", "How to Price Kickstarter Rewards for"],
  ["/guides/kickstarter-shipping-physical-products", "Kickstarter Shipping Guide for Physical Products | Guildframe", "Kickstarter Shipping and Fulfillment for Physical"],
  ["/guides/kickstarter-statistics-by-category", "Kickstarter Statistics: Success Rate by Category | Guildframe", "Kickstarter Statistics by Category: Success Rates"],
  ["/guides/manufacturing-quotes-before-kickstarter", "Manufacturing Quotes Before Kickstarter | Guildframe", "Manufacturing Quotes Before Kickstarter: MOQ, Samples"],
  ["/guides/relaunch-failed-kickstarter", "How Soon Can You Relaunch a Failed Kickstarter? | Guildframe", "How to Relaunch a Failed Kickstarter"],
  ["/guides/tech-gadget-kickstarter-launch-guide", "Tech Kickstarter Launch: How to Launch a Gadget | Guildframe", "Tech Kickstarter Launch Guide: How to"],
  ["/guides/watch-fashion-accessories-kickstarter-guide", "Watch and Fashion Kickstarter Launch Guide | Guildframe", "Watch Kickstarter Campaign and Fashion Launch"],
];

const afterFundingPaths = new Set(['/guides/what-happens-after-kickstarter-is-funded', '/guides/move-from-kickstarter-to-shopify', '/guides/best-shopify-themes-for-board-games', '/guides/shopify-developer-vs-diy-theme', '/guides/kickstarter-late-pledges-vs-shopify', '/guides/backerkit-vs-shopify-vs-gamefound', '/guides/kickstarter-to-shopify-launch-timeline', '/guides/sell-board-game-preorders-on-shopify', '/guides/sell-board-game-expansions-add-ons-shopify', '/guides/selling-miniatures-internationally-vat-ioss', '/guides/how-much-does-a-board-game-website-cost', '/guides/shopify-vs-etsy-for-selling-miniatures', '/guides/build-a-tabletop-shopify-store-with-ai']);

const outputFile = (path) =>
  new URL(path === "/" ? "index.html" : `${path.slice(1)}.html`, outputRoot);

const readPage = (path) => readFile(outputFile(path), "utf8");

test("exports every public page with search essentials", async (t) => {
  for (const [path, title, phrase] of pages) {
    await t.test(path, async () => {
      const html = await readPage(path);
      assert.equal(html.match(/<title>([^<]+)<\/title>/i)?.[1].replaceAll("&amp;", "&"), title);
      assert.match(html, /<meta name="description" content="[^"]+"/i);
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
      assert.ok(canonical, `missing canonical: ${path}`);
      assert.equal(new URL(canonical).href, new URL(`${siteOrigin}${path}`).href);
      assert.match(html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " "), new RegExp(phrase, "i"));
      assert.match(html, /application\/ld\+json/i);
      assert.doesNotMatch(html, /<meta name="robots" content="noindex/i);
      assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, path);
    });
  }
});

test("exports the project inquiry form on every public page", async (t) => {
  for (const [path] of pages) {
    await t.test(path, async () => {
      const html = await readPage(path);
      const form = html.match(
        /<form\b(?=[^>]*\baction="(?:https:\/\/formspree\.io\/f\/mrewkezq|\/api\/contact)")[^>]*>[\s\S]*?<\/form>/i,
      )?.[0];

      assert.ok(form, `missing project inquiry form: ${path}`);
      assert.match(form, /\bmethod="POST"/i, `missing native POST method: ${path}`);
      if (form.includes('action="https://formspree.io/')) {
        assert.match(form, /<button\b[^>]*>Continue to send<\/button>/i, `missing security-check continuation: ${path}`);
        assert.match(form, /Next, complete the security check to send your enquiry\./i, `missing next-step explanation: ${path}`);
      } else {
        assert.match(form, /<button\b[^>]*>Send my project<\/button>/i, `missing internal send action: ${path}`);
        assert.doesNotMatch(form, /complete the security check/i, `external security-check wording on internal form: ${path}`);
      }
      assert.doesNotMatch(form, /Request received|Thanks for sending your project/i, `unconfirmed delivery claim: ${path}`);
      assert.match(
        form,
        /<input\b(?=[^>]*\bname="name")(?=[^>]*\btype="text")(?=[^>]*\brequired(?:="")?)[^>]*>/i,
        `missing required name field: ${path}`,
      );
      assert.match(
        form,
        /<input\b(?=[^>]*\bname="email")(?=[^>]*\btype="email")(?=[^>]*\brequired(?:="")?)[^>]*>/i,
        `missing required email field: ${path}`,
      );
      assert.match(
        form,
        /<textarea\b(?=[^>]*\bname="message")(?=[^>]*\brequired(?:="")?)[^>]*>/i,
        `missing required message field: ${path}`,
      );

      const formId = html.indexOf('id="start-project"');
      const formSectionEnd = html.indexOf("</section>", formId);
      const footerStart = html.indexOf("<footer", formSectionEnd);
      assert.ok(formId >= 0 && formSectionEnd > formId && footerStart > formSectionEnd);
      assert.doesNotMatch(
        html.slice(formSectionEnd + "</section>".length, footerStart),
        /<section\b/i,
        `inquiry form must be the last section before the footer: ${path}`,
      );
    });
  }
});

test("routes project calls to one inquiry section and offers no free mockup", async()=>{
 const home=await readPage("/");
 assert.doesNotMatch(visibleText(home),/free (?:opening |campaign )?mockup|opening mockup/i);
 assert.equal((home.match(/<section\b[^>]*id="start-project"/g)||[]).length,1);
 assert.ok(home.indexOf('id="pricing"')<home.indexOf('id="start-project"'));
});

test("keeps every internal page link and section anchor valid", async () => {
  const knownPaths = new Set(pages.map(([path]) => path));
  const pageCache = new Map();

  for (const [sourcePath] of pages) {
    const html = await readPage(sourcePath);
    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/gi)]
      .map((match) => match[1].replaceAll("&amp;", "&"));

    for (const href of hrefs) {
      const target = new URL(href, `${siteOrigin}${sourcePath}`);
      if (target.origin !== siteOrigin) continue;

      const targetPath = target.pathname === "/"
        ? "/"
        : target.pathname.replace(/\/$/, "");
      if (!knownPaths.has(targetPath)) {
        assert.equal(target.hash, "", `asset link cannot target a section: ${href} on ${sourcePath}`);
        await access(new URL(targetPath.slice(1), outputRoot));
        continue;
      }

      if (!target.hash) continue;
      const targetHtml = pageCache.get(targetPath) ?? await readPage(targetPath);
      pageCache.set(targetPath, targetHtml);
      const id = decodeURIComponent(target.hash.slice(1));
      assert.match(
        targetHtml,
        new RegExp(`\\bid="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`, "i"),
        `broken section anchor ${href} on ${sourcePath}`,
      );
    }
  }
});

test("exports a complete sitemap and crawlable robots policy", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");
  const robots = await readFile(new URL("robots.txt", outputRoot), "utf8");
  const llms = await readFile(new URL("llms.txt", outputRoot), "utf8");

  for (const [path] of pages) {
    const escaped = path === "/" ? "/" : path;
    assert.match(sitemap, new RegExp(`<loc>${originPattern}${escaped}<\\/loc>`));
  }

  assert.match(robots, /User-agent: \*/i);
  assert.match(robots, /Allow: \//i);
  assert.match(robots, /User-agent: OAI-SearchBot/i);
  assert.match(robots, /User-agent: ChatGPT-User/i);
  assert.match(robots, /User-agent: GPTBot/i);
  assert.match(robots, /Disallow: \/$/im);
  assert.doesNotMatch(robots, /Content-Signal:/i);
  assert.ok(robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`));
  assert.doesNotMatch(sitemap, /<changefreq>|<priority>/i);
  assert.equal((sitemap.match(/<lastmod>[^<]+<\/lastmod>/g) ?? []).length, pages.length);
  assert.match(sitemap, /<lastmod>2026-09-30T00:00:00.000Z<\/lastmod>/);
  assert.match(llms, /^# Guildframe$/m);
  assert.match(llms, /https:\/\/guildframe\.com\/done-for-you-shopify-store/i);
  assert.match(llms, /campaign-design#pricing/);
  assert.match(llms, /no payment or obligation/i);
});

test("makes every canonical page reachable from the homepage", async () => {
  const known = new Set(pages.map(([path]) => path));
  const reached = new Set(["/"]);
  const pending = ["/"];
  while (pending.length) {
    const current = pending.pop();
    const html = await readPage(current);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
      const target = new URL(href.replaceAll("&amp;", "&"), `${siteOrigin}${current}`);
      const path = target.pathname.replace(/\/$/, "") || "/";
      if (target.origin === siteOrigin && known.has(path) && !reached.has(path)) {
        reached.add(path);
        pending.push(path);
      }
    }
  }
  assert.deepEqual([...known].filter(path => !reached.has(path)), []);
});

test("exports AEO and social metadata", async () => {
  const solutionPaths = [
    "/shopify-theme-for-board-games",
    "/shopify-theme-for-ttrpg",
    "/shopify-theme-for-miniatures",
  ];
  const articlePaths = [
    "/guides/what-happens-after-kickstarter-is-funded",
    "/guides/move-from-kickstarter-to-shopify",
    "/guides/best-shopify-themes-for-board-games",
    "/guides/shopify-developer-vs-diy-theme",
    "/guides/kickstarter-late-pledges-vs-shopify",
    "/guides/backerkit-vs-shopify-vs-gamefound",
    "/guides/kickstarter-to-shopify-launch-timeline",
    "/guides/sell-board-game-preorders-on-shopify",
    "/guides/sell-board-game-expansions-add-ons-shopify",
    "/guides/selling-miniatures-internationally-vat-ioss",
    "/guides/how-much-does-a-board-game-website-cost",
    "/guides/shopify-vs-etsy-for-selling-miniatures",
    "/guides/build-a-tabletop-shopify-store-with-ai",
    "/resources/board-game-shopify-store-checklist",
    "/resources/kickstarter-to-shopify-migration-checklist",
    "/resources/board-game-product-page-checklist",
    "/resources/kickstarter-tabletop-games-benchmark",
    "/resources/tabletop-shopify-metafield-schema",
  ];
  articlePaths.push("/guides/board-game-kickstarter-page-checklist");
  articlePaths.push("/guides/board-game-kickstarter-campaign-design-cost");
  articlePaths.push("/guides/what-to-send-kickstarter-campaign-designer");
  articlePaths.push("/guides/kickstarter-reward-tier-graphics");
  articlePaths.push("/guides/ttrpg-kickstarter-campaign-page-design");
  articlePaths.push("/guides/kickstarter-vs-gamefound-campaign-page-design");
  articlePaths.push("/guides/kickstarter-campaign-graphics-mobile-readability");
  articlePaths.push("/guides/when-to-hire-kickstarter-campaign-designer");
  articlePaths.push("/guides/product-kickstarter-page", "/guides/kickstarter-funding-goal");


  for (const path of solutionPaths) {
    const html = await readPage(path);
    assert.match(html, /"@type":"WebPage"/i, path);
    assert.doesNotMatch(html, /"@type":"Product"/i, path);
  }

  for (const path of articlePaths) {
    const html = await readPage(path);
    assert.match(html, /<meta property="og:type" content="article"/i, path);
    assert.match(html, /"@type":"(?:Article|TechArticle)"/i, path);
    assert.match(html, /"isAccessibleForFree":true/i, path);
    assert.ok(html.includes(`"author":{"@id":"${siteOrigin}/authors/guildframe#umair"}`), path);
    const modifiedDate = datedPages.get(path) ?? "2026-10-03";
    assert.match(html, new RegExp(`"dateModified":"${modifiedDate}"`, "i"), path);
    assert.match(html, /"citation":\[\{"@type":"CreativeWork","name":"[^"]+","url":"https?:\/\//i, path);
    assert.match(html, /"citation":\[[\s\S]*?"publisher":\{"@type":"Organization","name":"[^"]+"\}/i, path);
    assert.match(html, /Sources and references/i, path);
    assert.match(html, new RegExp(`"@id":"${originPattern}${path}#breadcrumb"`, "i"), path);
    assert.match(html, new RegExp(`"@id":"${originPattern}${path}#article"`, "i"), path);
  }

  const referencePaths = [
    "/resources/board-game-shopify-store-checklist",
    "/resources/kickstarter-to-shopify-migration-checklist",
    "/resources/board-game-product-page-checklist",
    "/resources/kickstarter-tabletop-games-benchmark",
    "/resources/tabletop-shopify-metafield-schema",
  ];
  for (const path of referencePaths) {
    const html = await readPage(path);
    assert.match(html, /"@type":"TechArticle"/i, path);
    assert.match(html, /<meta name="author" content="Umair"/i, path);
  }

  assert.match(await readPage("/about"), /"@type":"AboutPage"/i);
  assert.match(await readPage("/editorial-policy"), /Guildframe Editorial Policy/i);
  assert.match(await readPage("/authors/guildframe"), /"@type":"ProfilePage"/i);
  assert.match(
    await readPage("/authors/guildframe"),
    /"dateCreated":"2026-07-16T19:00:00Z"/i,
  );
  assert.match(
    await readPage("/authors/guildframe"),
    /"dateModified":"2026-10-28T00:00:00Z"/i,
  );
  assert.match(await readPage("/resources"), /"@type":"CollectionPage"/i);

  const homepage = await readPage("/");
  assert.match(homepage, /og-guildframe-launch\.jpg/i);
  assert.match(homepage, /"@type":"Organization"/i);
  assert.match(homepage, /"@type":"Service"/i);
  assert.doesNotMatch(homepage, /"price":"(?:975|1800|2500)"/i);
  assert.doesNotMatch(homepage, /"@type":"Audience"/i);
  assert.doesNotMatch(homepage, /OutOfStock/i);
  assert.doesNotMatch(homepage, /<script\b[^>]*\bsrc="https:\/\/(?:www\.googletagmanager\.com|www\.clarity\.ms)\//i);
  assert.match(visibleText(homepage), /Your analytics choice/);

  const homepageImages = homepage.match(/<img\b[^>]*>/gi) ?? [];
  assert.ok(homepageImages.length > 0, "Homepage should contain images");
  for (const image of homepageImages) {
    assert.match(image, /\bwidth="\d+"/i, image);
    assert.match(image, /\bheight="\d+"/i, image);
  }

  const service = await readPage("/campaign-design");
  assert.match(service, /"@type":"Service"/i);
  assert.match(service, /"price":"2500"/i);
  assert.match(service, /"priceCurrency":"USD"/i);

  const campaignService = await readPage("/kickstarter-to-shopify");
  assert.match(campaignService, /"@type":"FAQPage"/i);

  const benchmark = await readPage("/resources/kickstarter-tabletop-games-benchmark");
  assert.match(benchmark, /kickstarter-tabletop-games-benchmark-2024\.csv/i);
  assert.match(benchmark, /Guildframe calculations from Kickstarter/i);
  assert.match(benchmark, /"@type":"FAQPage"/i);
});

test("keeps campaign pricing, recovery and redirects ready",async()=>{
 const home=await readPage("/");const campaign=await readPage("/campaign-design");const buy=await readPage("/buy");
 for(const html of [home,campaign,buy]){assert.doesNotMatch(visibleText(html),/free (?:opening |campaign )?mockup/i);assert.doesNotMatch(html,/\$79|\$99|fiverr|checkout pending|within 72 hours/i);}
 assert.match(home,/mailto:umair@guildframe.com/);assert.doesNotMatch(home,/"price":"(?:975|1800|2500)"/);assert.match(campaign,/"priceCurrency":"USD"/);
 assert.match(home,/gfr-home/);assert.match(visibleText(home),/\$2,500/);assert.match(visibleText(home),/\$3,500/);assert.match(visibleText(home),/images and videos you provide/);assert.doesNotMatch(visibleText(home),/\$1,800|\$5,900|fixed price/i);
 const missing=await readFile(new URL("404.html",outputRoot),"utf8");assert.match(missing,/This page could not be found/);assert.match(missing,/content="noindex/);
 const redirects=await readFile(new URL("_redirects",outputRoot),"utf8");assert.match(redirects,/^\/pricing \/#pricing 301/m);assert.match(redirects,/^\/customization \/campaign-design 301/m);assert.match(redirects,/^\/guides\/kickstarter-campaign-brief \/guides\/what-to-send-kickstarter-campaign-designer 301$/m);
 const headers=await readFile(new URL("_headers",outputRoot),"utf8");assert.match(headers,/X-Content-Type-Options: nosniff/i);
});

test("keeps every indexable page title, description and canonical unique", async () => {
  const titles = new Map();
  const descriptions = new Map();
  const canonicals = new Map();

  for (const [path] of pages) {
    const html = await readPage(path);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];

    assert.ok(title, `missing title: ${path}`);
    assert.ok(description, `missing description: ${path}`);
    assert.ok(canonical, `missing canonical: ${path}`);
    assert.equal(titles.get(title), undefined, `duplicate title: ${title}`);
    assert.equal(descriptions.get(description), undefined, `duplicate description: ${description}`);
    assert.equal(canonicals.get(canonical), undefined, `duplicate canonical: ${canonical}`);

    titles.set(title, path);
    descriptions.set(description, path);
    canonicals.set(canonical, path);
  }
});

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const url = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directory);
    if (entry.isDirectory()) files.push(...await collectSourceFiles(url));
    if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) files.push(url);
  }
  return files;
}

const retiredOfferPrice = /\$(?:349|419|1,399|2,199)\b|\b(?:349|419|1,399|2,199)\s+dollars?\b/i;
const retiredPresetName = /\b(?:Rune Single|Rune Studio|Saga Single|Saga Studio|Nightbanner|Brightmarch|Vaultmark)\b/i;
const guildframeThemeClaim = [
  /\bthe Guildframe (?:DIY |Shopify |tabletop |premium )?theme\b/i,
  /\bGuildframe(?:'s|&apos;s)? (?:DIY |Shopify |tabletop |premium )?theme\b/i,
  /\bGuildframe (?:offers?|provides?|sells?) (?:an? )?(?:(?:\$[\d,]+|[\d,]+ dollars?) )?(?:DIY |Shopify |tabletop |premium )*theme\b/i,
  /\b(?:buy|purchase|order|get) (?:a |the )?(?:DIY |Shopify |tabletop |premium )*theme (?:from|by) Guildframe\b/i,
];
const commercialOfferPaths = new Set([
  "/",
  "/buy",
  "/about",
  "/done-for-you-shopify-store",
  "/kickstarter-to-shopify",
  "/shopify-theme-for-board-games",
  "/shopify-theme-for-ttrpg",
  "/shopify-theme-for-miniatures",
]);

const visibleText = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&[a-zA-Z0-9#]+;/g, " ")
  .replace(/\s+/g, " ");

const sourceCustomerCopy = (source) => source
  .replace(/\b(?:href|src)\s*=\s*["'`][^"'`]*["'`]/gi, " ")
  .replace(/\b(?:image|path|url)\s*:\s*["'`][^"'`]*["'`]/gi, " ");

function assertNoRetiredOfferClaims(copy, label) {
  assert.doesNotMatch(copy, retiredPresetName, label);
  for (const pattern of guildframeThemeClaim) {
    assert.doesNotMatch(copy, pattern, label);
  }

  for (const sentence of copy.split(/[.!?]/)) {
    if (!retiredOfferPrice.test(sentence)) continue;
    if (/\bGuildframe\b[^.!?]{0,120}\b(?:does not|doesn't|is not)\b[^.!?]{0,40}\btheme\b/i.test(sentence)) {
      continue;
    }
    assert.doesNotMatch(
      sentence,
      /\bGuildframe\b/i,
      `retired Guildframe offer price in ${label}: ${sentence.trim()}`,
    );
  }
}

test("keeps retired Guildframe offer claims out of operational source and customer copy", async () => {
  const appRoot = new URL("../app/", import.meta.url);
  const files = await collectSourceFiles(appRoot);
  const envExample = await readFile(new URL("../.env.example", import.meta.url), "utf8");
  const preflight = await readFile(new URL("../scripts/launch-preflight.mjs", import.meta.url), "utf8");

  assert.doesNotMatch(envExample, /NEXT_PUBLIC_GUIDE_CHECKOUT_ENABLED/);
  assert.doesNotMatch(envExample, /NEXT_PUBLIC_THEME_CHECKOUT_ENABLED/);
  assert.doesNotMatch(preflight, /NEXT_PUBLIC_GUIDE_CHECKOUT_ENABLED/);
  assert.doesNotMatch(preflight, /NEXT_PUBLIC_THEME_CHECKOUT_ENABLED|Theme checkout/);

  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /NEXT_PUBLIC_THEME_CHECKOUT_ENABLED/, file.pathname);
    assertNoRetiredOfferClaims(sourceCustomerCopy(source), file.pathname);
  }

  for (const [path] of pages) {
    const copy = visibleText(await readPage(path));
    assertNoRetiredOfferClaims(copy, path);
    if (commercialOfferPaths.has(path)) {
      assert.doesNotMatch(copy, retiredOfferPrice, path);
    }
  }
});

test("keeps copy and responsive mockups clean", async () => {
  const appRoot = new URL("../app/", import.meta.url);
  const files = await collectSourceFiles(appRoot);
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /[\u2013\u2014]/u, file.pathname);
    assert.doesNotMatch(source, /free custom setup|free setup included|custom setup included|setup bonus/i, file.pathname);
    assert.doesNotMatch(source, /48[ -]?hours?|48-hour/i, file.pathname);
  }

  for (const [path] of pages) {
    const html = await readPage(path);
    const copy = visibleText(html);
    assert.doesNotMatch(copy, /[\u2013\u2014]/u, path);
  }

  for (const [path] of pages) {
    for (const image of (await readPage(path)).match(/<img\b[^>]*>/gi) ?? []) {
      assert.match(image, /\bwidth="[1-9]\d*"/i, path);
      assert.match(image, /\bheight="[1-9]\d*"/i, path);
      assert.match(image, /\balt="[^"]*"/i, path);
    }
  }

});

test("does not ship GitHub Actions workflows", async () => {
  await assert.rejects(access(new URL("../.github/workflows/", import.meta.url)));
});

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const readableDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return `${monthNames[month - 1]} ${day}, ${year}`;
};

// The sitemap, the schema dateModified and the date a reader sees must never
// drift apart. A hardcoded visible date previously survived several content
// updates because nothing compared it with app/content-dates.ts.
const datedPages = new Map([
  ["/privacy", "2026-11-25"],
  ["/terms", "2026-11-25"],
  ["/guides/when-to-hire-kickstarter-campaign-designer", "2026-10-03"],
  ["/guides/kickstarter-campaign-graphics-mobile-readability", "2026-10-03"],
  ["/guides/kickstarter-vs-gamefound-campaign-page-design", "2026-10-03"],
  ["/guides/ttrpg-kickstarter-campaign-page-design", "2026-10-03"],
  ["/guides/kickstarter-reward-tier-graphics", "2026-10-03"],
  ["/guides/what-to-send-kickstarter-campaign-designer", "2026-10-03"],
  ["/guides/board-game-kickstarter-page-checklist", "2026-10-03"],
  ["/guides/board-game-kickstarter-campaign-design-cost", "2026-10-03"],
  ["/about", "2026-10-03"],
  ["/editorial-policy", "2026-10-03"],
  ["/authors/guildframe", "2026-10-03"],
  ["/guides/what-happens-after-kickstarter-is-funded", "2026-09-30"],
  ["/guides/move-from-kickstarter-to-shopify", "2026-09-30"],
  ["/guides/best-shopify-themes-for-board-games", "2026-09-30"],
  ["/guides/shopify-developer-vs-diy-theme", "2026-09-30"],
  ["/guides/kickstarter-late-pledges-vs-shopify", "2026-09-30"],
  ["/guides/backerkit-vs-shopify-vs-gamefound", "2026-09-30"],
  ["/guides/kickstarter-to-shopify-launch-timeline", "2026-09-30"],
  ["/guides/sell-board-game-preorders-on-shopify", "2026-09-30"],
  ["/guides/sell-board-game-expansions-add-ons-shopify", "2026-09-30"],
  ["/guides/selling-miniatures-internationally-vat-ioss", "2026-09-30"],
  ["/guides/how-much-does-a-board-game-website-cost", "2026-09-30"],
  ["/guides/shopify-vs-etsy-for-selling-miniatures", "2026-09-30"],
  ["/guides/build-a-tabletop-shopify-store-with-ai", "2026-09-30"],
  ["/resources/board-game-shopify-store-checklist", "2026-09-30"],
  ["/resources/kickstarter-to-shopify-migration-checklist", "2026-09-30"],
  ["/resources/board-game-product-page-checklist", "2026-09-30"],
  ["/resources/kickstarter-tabletop-games-benchmark", "2026-09-30"],
  ["/resources/tabletop-shopify-metafield-schema", "2026-09-30"],
  ...pages.filter(([p]) => p.startsWith("/guides/") && !afterFundingPaths.has(p) && !["/guides/when-to-hire-kickstarter-campaign-designer","/guides/ttrpg-kickstarter-campaign-page-design","/guides/what-to-send-kickstarter-campaign-designer"].includes(p)).map(([p]) => [p, "2026-10-03"]),
  ["/resources/tabletop-campaign-launch-worksheet", "2026-10-03"],
  ["/guides/choose-board-game-kickstarter-marketing-agency", "2026-10-04"],
  ["/guides/kickstarter-prelaunch-page-vs-landing-page", "2026-10-04"],
]);

for (const [path] of pages) {
  if ((path.startsWith("/guides/") && !afterFundingPaths.has(path)) || path.startsWith("/work/") || ["/guides/best-shopify-themes-for-board-games", "/resources/kickstarter-tabletop-games-benchmark"].includes(path)) datedPages.set(path, "2026-10-17");
}

for (const [path] of pages) { if (path.startsWith("/guides/") || path === "/authors/guildframe") datedPages.set(path, "2026-10-28"); }

for (const path of [
  "/guides/best-shopify-themes-for-board-games",
  "/guides/kickstarter-to-shopify-launch-timeline",
  "/guides/shopify-developer-vs-diy-theme",
  "/guides/board-game-kickstarter-marketing-plan",
  "/guides/choose-board-game-kickstarter-marketing-agency",
]) datedPages.set(path, "2026-11-05");

for (const path of [
  "/campaign-creative",
  "/resources/tabletop-campaign-page-study",
  "/work/scented-realms",
  "/work/futureproof-terrain",
  "/work/quiver-time",
  "/work/cryptic-explorers",
  "/guides/choose-board-game-kickstarter-marketing-agency",
  "/guides/kickstarter-prelaunch-email-list",
  "/guides/kickstarter-campaign-video-planning",
  "/guides/kickstarter-advertising-budget-board-games",
  "/guides/sell-board-game-preorders-on-shopify",
]) datedPages.set(path, "2026-11-06");







// General guides for products, games and books (contentDates.generalGuides).
for (const path of ["/guides/product-kickstarter-page", "/guides/kickstarter-funding-goal"]) datedPages.set(path, "2026-11-26");




// seo-pass-2026-11-25 dates (generated)
for (const [path, date] of [["/","2026-10-29"],["/about","2026-11-25"],["/authors/guildframe","2026-10-28"],["/campaign-creative","2026-11-25"],["/done-for-you-shopify-store","2026-11-25"],["/editorial-policy","2026-10-03"],["/guides/backerkit-vs-shopify-vs-gamefound","2026-11-25"],["/guides/best-shopify-themes-for-board-games","2026-11-25"],["/guides/board-game-kickstarter-cost","2026-11-26"],["/guides/board-game-kickstarter-funding-goal","2026-11-26"],["/guides/board-game-kickstarter-gameplay-rulebook","2026-11-26"],["/guides/board-game-kickstarter-launch-day-checklist","2026-11-26"],["/guides/board-game-kickstarter-marketing-plan","2026-11-26"],["/guides/board-game-kickstarter-page-checklist","2026-11-26"],["/guides/board-game-kickstarter-reward-pricing","2026-11-26"],["/guides/board-game-pledge-manager-checklist","2026-11-26"],["/guides/board-game-reviewer-outreach","2026-11-26"],["/guides/board-game-tariffs-shipping-us","2026-11-26"],["/guides/build-a-tabletop-shopify-store-with-ai","2026-11-25"],["/guides/card-game-kickstarter-launch-guide","2026-11-26"],["/guides/choose-board-game-kickstarter-marketing-agency","2026-11-26"],["/guides/creative-project-kickstarter-guide","2026-11-26"],["/guides/crowdfunding-glossary","2026-11-26"],["/guides/gamefound-launch-page-checklist","2026-11-26"],["/guides/how-much-does-a-board-game-website-cost","2026-11-25"],["/guides/how-to-design-a-kickstarter-page","2026-11-26"],["/guides/how-to-get-kickstarter-backers","2026-11-26"],["/guides/how-to-launch-a-board-game-on-kickstarter","2026-11-25"],["/guides/how-to-launch-a-book-on-kickstarter","2026-11-26"],["/guides/how-to-launch-a-kickstarter-campaign","2026-11-26"],["/guides/how-to-launch-a-product-on-kickstarter","2026-11-26"],["/guides/how-to-market-a-kickstarter","2026-11-26"],["/guides/is-my-game-ready-for-kickstarter","2026-11-26"],["/guides/kickstarter-advertising-budget-board-games","2026-11-26"],["/guides/kickstarter-agency-cost","2026-11-26"],["/guides/kickstarter-campaign-cost","2026-11-26"],["/guides/kickstarter-campaign-graphics-mobile-readability","2026-11-26"],["/guides/kickstarter-campaign-timeline","2026-11-26"],["/guides/kickstarter-campaign-video-planning","2026-11-26"],["/guides/kickstarter-fees","2026-11-26"],["/guides/kickstarter-followers-before-launch","2026-11-26"],["/guides/kickstarter-for-beginners","2026-11-26"],["/guides/kickstarter-for-existing-products","2026-11-26"],["/guides/kickstarter-funding-goal","2026-11-26"],["/guides/kickstarter-image-sizes","2026-11-26"],["/guides/kickstarter-late-pledges-vs-shopify","2026-11-25"],["/guides/kickstarter-live-campaign-updates","2026-11-26"],["/guides/kickstarter-prelaunch-email-list","2026-11-26"],["/guides/kickstarter-prelaunch-page-guide","2026-11-26"],["/guides/kickstarter-prelaunch-page-vs-landing-page","2026-11-26"],["/guides/kickstarter-product-photography","2026-11-26"],["/guides/kickstarter-prototype-risks-disclosure","2026-11-26"],["/guides/kickstarter-prototype-rules","2026-11-26"],["/guides/kickstarter-referral-tags-tracking","2026-11-26"],["/guides/kickstarter-review-launch-timeline","2026-11-26"],["/guides/kickstarter-reward-pricing-physical-products","2026-11-26"],["/guides/kickstarter-reward-tier-graphics","2026-11-26"],["/guides/kickstarter-shipping-delivery-page","2026-11-26"],["/guides/kickstarter-shipping-physical-products","2026-11-26"],["/guides/kickstarter-statistics-by-category","2026-11-26"],["/guides/kickstarter-stretch-goals-planning","2026-11-26"],["/guides/kickstarter-to-shopify-launch-timeline","2026-11-25"],["/guides/kickstarter-vs-gamefound","2026-11-26"],["/guides/kickstarter-vs-gamefound-campaign-page-design","2026-11-26"],["/guides/kickstarter-vs-indiegogo","2026-11-26"],["/guides/manufacturing-quotes-before-kickstarter","2026-11-26"],["/guides/miniatures-stl-kickstarter-launch-guide","2026-11-26"],["/guides/move-from-kickstarter-to-shopify","2026-11-25"],["/guides/pledge-managers-compared","2026-11-26"],["/guides/product-kickstarter-page","2026-11-26"],["/guides/relaunch-failed-kickstarter","2026-11-26"],["/guides/sell-board-game-expansions-add-ons-shopify","2026-11-25"],["/guides/sell-board-game-preorders-on-shopify","2026-11-25"],["/guides/selling-miniatures-internationally-vat-ioss","2026-11-25"],["/guides/shopify-developer-vs-diy-theme","2026-11-25"],["/guides/shopify-vs-etsy-for-selling-miniatures","2026-11-25"],["/guides/tcg-kickstarter-launch-guide","2026-11-26"],["/guides/tech-gadget-kickstarter-launch-guide","2026-11-26"],["/guides/terrain-and-dice-kickstarter-launch-guide","2026-11-26"],["/guides/ttrpg-kickstarter-campaign-page-design","2026-11-26"],["/guides/ttrpg-kickstarter-launch-guide","2026-11-26"],["/guides/watch-fashion-accessories-kickstarter-guide","2026-11-26"],["/guides/what-happens-after-kickstarter-is-funded","2026-11-25"],["/guides/what-to-send-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-hire-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-launch-a-kickstarter","2026-11-26"],["/guides/why-kickstarter-campaigns-fail","2026-11-26"],["/kickstarter-to-shopify","2026-11-25"],["/privacy","2026-11-25"],["/resources/backerkit-vs-shopify-vs-gamefound-comparison","2026-11-25"],["/resources/board-game-product-page-checklist","2026-11-25"],["/resources/board-game-shopify-store-checklist","2026-11-25"],["/resources/kickstarter-tabletop-games-benchmark","2026-11-25"],["/resources/kickstarter-to-shopify-migration-checklist","2026-11-25"],["/resources/tabletop-shopify-metafield-schema","2026-09-30"],["/terms","2026-11-25"],["/work","2026-11-25"],["/work/cryptic-explorers","2026-11-25"],["/work/futureproof-terrain","2026-11-25"],["/work/quiver-time","2026-11-25"],["/work/scented-realms","2026-11-25"]]) if (datedPages.has(path) || path.startsWith("/guides/") || path.startsWith("/work/")) datedPages.set(path, date);
for (const [path, date] of [["/","2026-10-29"],["/about","2026-11-25"],["/authors/guildframe","2026-10-28"],["/campaign-creative","2026-11-25"],["/done-for-you-shopify-store","2026-11-25"],["/editorial-policy","2026-10-03"],["/guides/backerkit-vs-shopify-vs-gamefound","2026-11-25"],["/guides/best-shopify-themes-for-board-games","2026-11-25"],["/guides/board-game-kickstarter-campaign-design-cost","2026-11-26"],["/guides/board-game-kickstarter-cost","2026-11-26"],["/guides/board-game-kickstarter-funding-goal","2026-11-26"],["/guides/board-game-kickstarter-gameplay-rulebook","2026-11-26"],["/guides/board-game-kickstarter-launch-day-checklist","2026-11-26"],["/guides/board-game-kickstarter-marketing-plan","2026-11-26"],["/guides/board-game-kickstarter-page-checklist","2026-11-26"],["/guides/board-game-kickstarter-reward-pricing","2026-11-26"],["/guides/board-game-reviewer-outreach","2026-11-26"],["/guides/board-game-tariffs-shipping-us","2026-11-26"],["/guides/build-a-tabletop-shopify-store-with-ai","2026-11-25"],["/guides/card-game-kickstarter-launch-guide","2026-11-26"],["/guides/choose-board-game-kickstarter-marketing-agency","2026-11-26"],["/guides/creative-project-kickstarter-guide","2026-11-26"],["/guides/crowdfunding-glossary","2026-11-26"],["/guides/gamefound-launch-page-checklist","2026-11-26"],["/guides/how-much-does-a-board-game-website-cost","2026-11-25"],["/guides/how-to-design-a-kickstarter-page","2026-11-26"],["/guides/how-to-get-kickstarter-backers","2026-11-26"],["/guides/how-to-launch-a-board-game-on-kickstarter","2026-11-25"],["/guides/how-to-launch-a-book-on-kickstarter","2026-11-26"],["/guides/how-to-launch-a-kickstarter-campaign","2026-11-26"],["/guides/how-to-launch-a-product-on-kickstarter","2026-11-26"],["/guides/how-to-market-a-kickstarter","2026-11-26"],["/guides/is-my-game-ready-for-kickstarter","2026-11-26"],["/guides/kickstarter-advertising-budget-board-games","2026-11-26"],["/guides/kickstarter-agency-cost","2026-11-26"],["/guides/kickstarter-campaign-cost","2026-11-26"],["/guides/kickstarter-campaign-graphics-mobile-readability","2026-11-26"],["/guides/kickstarter-campaign-timeline","2026-11-26"],["/guides/kickstarter-campaign-video-planning","2026-11-26"],["/guides/kickstarter-fees","2026-11-26"],["/guides/kickstarter-followers-before-launch","2026-11-26"],["/guides/kickstarter-for-beginners","2026-11-26"],["/guides/kickstarter-for-existing-products","2026-11-26"],["/guides/kickstarter-funding-goal","2026-11-26"],["/guides/kickstarter-image-sizes","2026-11-26"],["/guides/kickstarter-late-pledges-vs-shopify","2026-11-25"],["/guides/kickstarter-live-campaign-updates","2026-11-26"],["/guides/kickstarter-prelaunch-email-list","2026-11-26"],["/guides/kickstarter-prelaunch-page-guide","2026-11-26"],["/guides/kickstarter-prelaunch-page-vs-landing-page","2026-11-26"],["/guides/kickstarter-product-photography","2026-11-26"],["/guides/kickstarter-prototype-risks-disclosure","2026-11-26"],["/guides/kickstarter-prototype-rules","2026-11-26"],["/guides/kickstarter-referral-tags-tracking","2026-11-26"],["/guides/kickstarter-review-launch-timeline","2026-11-26"],["/guides/kickstarter-reward-pricing-physical-products","2026-11-26"],["/guides/kickstarter-reward-tier-graphics","2026-11-26"],["/guides/kickstarter-shipping-delivery-page","2026-11-26"],["/guides/kickstarter-shipping-physical-products","2026-11-26"],["/guides/kickstarter-statistics-by-category","2026-11-26"],["/guides/kickstarter-stretch-goals-planning","2026-11-26"],["/guides/kickstarter-to-shopify-launch-timeline","2026-11-25"],["/guides/kickstarter-vs-gamefound","2026-11-26"],["/guides/kickstarter-vs-gamefound-campaign-page-design","2026-11-26"],["/guides/kickstarter-vs-indiegogo","2026-11-26"],["/guides/manufacturing-quotes-before-kickstarter","2026-11-26"],["/guides/miniatures-stl-kickstarter-launch-guide","2026-11-26"],["/guides/move-from-kickstarter-to-shopify","2026-11-25"],["/guides/pledge-managers-compared","2026-11-26"],["/guides/product-kickstarter-page","2026-11-26"],["/guides/relaunch-failed-kickstarter","2026-11-26"],["/guides/sell-board-game-expansions-add-ons-shopify","2026-11-25"],["/guides/sell-board-game-preorders-on-shopify","2026-11-25"],["/guides/selling-miniatures-internationally-vat-ioss","2026-11-25"],["/guides/shopify-developer-vs-diy-theme","2026-11-25"],["/guides/shopify-vs-etsy-for-selling-miniatures","2026-11-25"],["/guides/tcg-kickstarter-launch-guide","2026-11-26"],["/guides/tech-gadget-kickstarter-launch-guide","2026-11-26"],["/guides/terrain-and-dice-kickstarter-launch-guide","2026-11-26"],["/guides/ttrpg-kickstarter-campaign-page-design","2026-11-26"],["/guides/ttrpg-kickstarter-launch-guide","2026-11-26"],["/guides/watch-fashion-accessories-kickstarter-guide","2026-11-26"],["/guides/what-happens-after-kickstarter-is-funded","2026-11-25"],["/guides/what-to-send-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-hire-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-launch-a-kickstarter","2026-11-26"],["/guides/why-kickstarter-campaigns-fail","2026-11-26"],["/kickstarter-to-shopify","2026-11-25"],["/privacy","2026-11-25"],["/resources/board-game-product-page-checklist","2026-11-25"],["/resources/board-game-shopify-store-checklist","2026-11-25"],["/resources/kickstarter-tabletop-games-benchmark","2026-11-25"],["/resources/kickstarter-to-shopify-migration-checklist","2026-11-25"],["/resources/tabletop-shopify-metafield-schema","2026-09-30"],["/terms","2026-11-25"],["/work","2026-11-25"],["/work/cryptic-explorers","2026-11-25"],["/work/futureproof-terrain","2026-11-25"],["/work/quiver-time","2026-11-25"],["/work/scented-realms","2026-11-25"]]) if (datedPages.has(path) || path.startsWith("/guides/") || path.startsWith("/work/")) datedPages.set(path, date);
for (const [path, date] of [["/","2026-10-29"],["/about","2026-11-25"],["/authors/guildframe","2026-10-28"],["/campaign-creative","2026-11-25"],["/done-for-you-shopify-store","2026-11-25"],["/editorial-policy","2026-10-03"],["/guides/backerkit-vs-shopify-vs-gamefound","2026-11-25"],["/guides/best-shopify-themes-for-board-games","2026-11-25"],["/guides/board-game-kickstarter-campaign-design-cost","2026-11-26"],["/guides/board-game-kickstarter-cost","2026-11-26"],["/guides/board-game-kickstarter-funding-goal","2026-11-26"],["/guides/board-game-kickstarter-gameplay-rulebook","2026-11-26"],["/guides/board-game-kickstarter-launch-day-checklist","2026-11-26"],["/guides/board-game-kickstarter-marketing-plan","2026-11-26"],["/guides/board-game-kickstarter-reward-pricing","2026-11-26"],["/guides/board-game-pledge-manager-checklist","2026-11-26"],["/guides/board-game-reviewer-outreach","2026-11-26"],["/guides/board-game-tariffs-shipping-us","2026-11-26"],["/guides/build-a-tabletop-shopify-store-with-ai","2026-11-25"],["/guides/card-game-kickstarter-launch-guide","2026-11-26"],["/guides/choose-board-game-kickstarter-marketing-agency","2026-11-26"],["/guides/creative-project-kickstarter-guide","2026-11-26"],["/guides/crowdfunding-glossary","2026-11-26"],["/guides/gamefound-launch-page-checklist","2026-11-26"],["/guides/how-much-does-a-board-game-website-cost","2026-11-25"],["/guides/how-to-design-a-kickstarter-page","2026-11-26"],["/guides/how-to-get-kickstarter-backers","2026-11-26"],["/guides/how-to-launch-a-board-game-on-kickstarter","2026-11-25"],["/guides/how-to-launch-a-book-on-kickstarter","2026-11-26"],["/guides/how-to-launch-a-kickstarter-campaign","2026-11-26"],["/guides/how-to-launch-a-product-on-kickstarter","2026-11-26"],["/guides/how-to-market-a-kickstarter","2026-11-26"],["/guides/is-my-game-ready-for-kickstarter","2026-11-26"],["/guides/kickstarter-advertising-budget-board-games","2026-11-26"],["/guides/kickstarter-agency-cost","2026-11-26"],["/guides/kickstarter-campaign-cost","2026-11-26"],["/guides/kickstarter-campaign-graphics-mobile-readability","2026-11-26"],["/guides/kickstarter-campaign-timeline","2026-11-26"],["/guides/kickstarter-campaign-video-planning","2026-11-26"],["/guides/kickstarter-fees","2026-11-26"],["/guides/kickstarter-followers-before-launch","2026-11-26"],["/guides/kickstarter-for-beginners","2026-11-26"],["/guides/kickstarter-for-existing-products","2026-11-26"],["/guides/kickstarter-funding-goal","2026-11-26"],["/guides/kickstarter-image-sizes","2026-11-26"],["/guides/kickstarter-late-pledges-vs-shopify","2026-11-25"],["/guides/kickstarter-live-campaign-updates","2026-11-26"],["/guides/kickstarter-prelaunch-email-list","2026-11-26"],["/guides/kickstarter-prelaunch-page-guide","2026-11-26"],["/guides/kickstarter-prelaunch-page-vs-landing-page","2026-11-26"],["/guides/kickstarter-product-photography","2026-11-26"],["/guides/kickstarter-prototype-risks-disclosure","2026-11-26"],["/guides/kickstarter-prototype-rules","2026-11-26"],["/guides/kickstarter-referral-tags-tracking","2026-11-26"],["/guides/kickstarter-review-launch-timeline","2026-11-26"],["/guides/kickstarter-reward-pricing-physical-products","2026-11-26"],["/guides/kickstarter-reward-tier-graphics","2026-11-26"],["/guides/kickstarter-shipping-delivery-page","2026-11-26"],["/guides/kickstarter-shipping-physical-products","2026-11-26"],["/guides/kickstarter-statistics-by-category","2026-11-26"],["/guides/kickstarter-stretch-goals-planning","2026-11-26"],["/guides/kickstarter-to-shopify-launch-timeline","2026-11-25"],["/guides/kickstarter-vs-gamefound","2026-11-26"],["/guides/kickstarter-vs-gamefound-campaign-page-design","2026-11-26"],["/guides/kickstarter-vs-indiegogo","2026-11-26"],["/guides/manufacturing-quotes-before-kickstarter","2026-11-26"],["/guides/miniatures-stl-kickstarter-launch-guide","2026-11-26"],["/guides/move-from-kickstarter-to-shopify","2026-11-25"],["/guides/pledge-managers-compared","2026-11-26"],["/guides/product-kickstarter-page","2026-11-26"],["/guides/relaunch-failed-kickstarter","2026-11-26"],["/guides/sell-board-game-expansions-add-ons-shopify","2026-11-25"],["/guides/sell-board-game-preorders-on-shopify","2026-11-25"],["/guides/selling-miniatures-internationally-vat-ioss","2026-11-25"],["/guides/shopify-developer-vs-diy-theme","2026-11-25"],["/guides/shopify-vs-etsy-for-selling-miniatures","2026-11-25"],["/guides/tcg-kickstarter-launch-guide","2026-11-26"],["/guides/tech-gadget-kickstarter-launch-guide","2026-11-26"],["/guides/terrain-and-dice-kickstarter-launch-guide","2026-11-26"],["/guides/ttrpg-kickstarter-campaign-page-design","2026-11-26"],["/guides/ttrpg-kickstarter-launch-guide","2026-11-26"],["/guides/watch-fashion-accessories-kickstarter-guide","2026-11-26"],["/guides/what-happens-after-kickstarter-is-funded","2026-11-25"],["/guides/what-to-send-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-hire-kickstarter-campaign-designer","2026-11-26"],["/guides/when-to-launch-a-kickstarter","2026-11-26"],["/guides/why-kickstarter-campaigns-fail","2026-11-26"],["/kickstarter-to-shopify","2026-11-25"],["/privacy","2026-11-25"],["/resources/backerkit-vs-shopify-vs-gamefound-comparison","2026-11-25"],["/resources/board-game-product-page-checklist","2026-11-25"],["/resources/board-game-shopify-store-checklist","2026-11-25"],["/resources/kickstarter-tabletop-games-benchmark","2026-11-25"],["/resources/kickstarter-to-shopify-migration-checklist","2026-11-25"],["/resources/tabletop-shopify-metafield-schema","2026-09-30"],["/terms","2026-11-25"],["/work","2026-11-25"],["/work/cryptic-explorers","2026-11-25"],["/work/futureproof-terrain","2026-11-25"],["/work/quiver-time","2026-11-25"],["/work/scented-realms","2026-11-25"]]) if (datedPages.has(path) || path.startsWith("/guides/") || path.startsWith("/work/")) datedPages.set(path, date);
// end generated dates
// seo-pass-2026-12-02 dates
for (const path of ["/guides/what-happens-after-kickstarter-is-funded", "/guides/move-from-kickstarter-to-shopify", "/guides/best-shopify-themes-for-board-games", "/guides/backerkit-vs-shopify-vs-gamefound", "/guides/kickstarter-referral-tags-tracking", "/guides/how-to-get-kickstarter-backers", "/guides/kickstarter-agency-cost", "/guides/kickstarter-fees", "/guides/kickstarter-vs-gamefound", "/guides/pledge-managers-compared", "/guides/kickstarter-statistics-by-category", "/guides/how-to-choose-a-kickstarter-agency", "/guides/kickstarter-agency-vs-freelancer-vs-diy", "/guides/what-happens-after-indiegogo-is-funded", "/guides/what-to-send-kickstarter-campaign-designer", "/guides/sell-board-game-expansions-add-ons-shopify", "/resources/board-game-product-page-checklist", "/work/cryptic-explorers", "/shopify-theme-for-board-games"]) datedPages.set(path, "2026-12-02");


for (const path of ["/buy", "/guides/when-to-launch-a-kickstarter", "/guides/how-to-get-kickstarter-backers", "/guides/launchboom-alternatives", "/guides/kickstarter-campaign-examples"]) datedPages.set(path, "2026-12-12");

for (const path of [
  "/",
  "/work",
  "/work/racebox",
  "/work/a-world-without-men",
  "/campaign-creative",
  "/done-for-you-shopify-store",
  "/shopify-theme-for-board-games",
  "/campaign-design",
  "/kickstarter-product-campaign-design",
  "/kickstarter-launch-services",
  "/kickstarter-prelaunch-marketing",
  "/kickstarter-advertising",
  "/kickstarter-campaign-management",
  "/post-campaign-support",
  "/resources/kickstarter-tabletop-games-benchmark",
  "/guides/how-to-launch-a-board-game-on-kickstarter",
  "/guides/what-happens-after-kickstarter-is-funded",
  "/guides/best-shopify-themes-for-board-games",
  "/guides/board-game-kickstarter-funding-goal",
  "/guides/board-game-kickstarter-reward-pricing",
  "/guides/kickstarter-referral-tags-tracking",
  "/guides/board-game-kickstarter-cost",
  "/guides/creative-project-kickstarter-guide",
  "/guides/crowdfunding-glossary",
  "/guides/how-to-launch-a-book-on-kickstarter",
  "/guides/how-to-launch-a-kickstarter-campaign",
  "/guides/how-to-launch-a-product-on-kickstarter",
  "/guides/kickstarter-agency-cost",
  "/guides/jellop-alternatives",
  "/guides/kickstarter-agency-vs-freelancer-vs-diy",
  "/guides/kickstarter-campaign-cost",
  "/guides/kickstarter-fees",
  "/guides/kickstarter-for-beginners",
  "/guides/kickstarter-for-existing-products",
  "/guides/kickstarter-reward-pricing-physical-products",
  "/guides/kickstarter-statistics-by-category",
  "/guides/kickstarter-vs-gamefound",
  "/guides/kickstarter-vs-indiegogo",
  "/guides/manufacturing-quotes-before-kickstarter",
  "/guides/pledge-managers-compared",
  "/guides/tech-gadget-kickstarter-launch-guide",
  "/guides/watch-fashion-accessories-kickstarter-guide",
  "/guides/what-happens-after-indiegogo-is-funded",
  "/guides/why-kickstarter-campaigns-fail",
  "/guides/kickstarter-funding-goal",
  "/guides/what-to-send-kickstarter-campaign-designer",
]) datedPages.set(path, "2026-12-12");

for (const path of ["/", "/campaign-creative", "/work/scented-realms", "/work/futureproof-terrain"]) {
  datedPages.set(path, "2026-12-13");
}

// December 15 SEO fix: new vetting section.
datedPages.set("/guides/how-to-choose-a-kickstarter-agency", "2026-12-15");
// seo-fix-2026-12-15 (after funding pages)
datedPages.set("/guides/what-happens-after-indiegogo-is-funded", "2026-12-15");
// December 15 SEO fix: new answer-first openings on the Kickstarter cost cluster.
for (const path of [
  "/guides/kickstarter-fees",
  "/guides/kickstarter-campaign-cost",
  "/guides/kickstarter-agency-cost",
  "/guides/board-game-kickstarter-cost",
  "/guides/board-game-kickstarter-reward-pricing",
  "/guides/kickstarter-advertising-budget-board-games",
]) datedPages.set(path, "2026-12-15");
// seo-fix-2026-12-15: general planning guides with a rewritten opening answer
for (const path of ["/guides/how-to-launch-a-kickstarter-campaign", "/guides/kickstarter-campaign-timeline", "/guides/kickstarter-statistics-by-category", "/guides/why-kickstarter-campaigns-fail", "/guides/how-to-market-a-kickstarter", "/guides/relaunch-failed-kickstarter", "/guides/kickstarter-followers-before-launch"]) datedPages.set(path, "2026-12-15");
// Dec 15 SEO fix: platform comparison guides with new opening answers and tables.
for (const path of ["/guides/kickstarter-vs-gamefound", "/guides/kickstarter-vs-indiegogo", "/guides/pledge-managers-compared", "/guides/crowdfunding-glossary"]) {
  datedPages.set(path, "2026-12-15");
}
// seo-fix-2026-12-15 tabletop pass (contentDates.seoFixDecember)
for (const path of [
  "/guides/board-game-kickstarter-funding-goal",
  "/guides/board-game-kickstarter-launch-day-checklist",
  "/guides/board-game-kickstarter-marketing-plan",
  "/guides/how-to-design-a-kickstarter-page",
  "/guides/tcg-kickstarter-launch-guide",
  "/guides/ttrpg-kickstarter-launch-guide",
]) datedPages.set(path, "2026-12-15");

test("keeps visible review dates, schema dates and sitemap dates identical", async (t) => {
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");
  const contentDates = await readFile(new URL("../app/content-dates.ts", import.meta.url), "utf8");

  for (const [path, expected] of datedPages) {
    await t.test(path, async () => {
      const html = await readPage(path);
      assert.match(
        html,
        new RegExp(`<time datetime="${expected}">${readableDate(expected)}</time>`, "i"),
        `visible review date must match ${expected}`,
      );
      assert.doesNotMatch(
        html,
        new RegExp(`<time datetime="${expected}">(?!${readableDate(expected)})`, "i"),
        `visible review date must not be hardcoded away from ${expected}`,
      );
      assert.match(html, new RegExp(`"dateModified":"${expected}${path === "/authors/guildframe" ? "T00:00:00Z" : ""}"`), `schema dateModified must be ${expected}`);

      const entry = sitemap.match(
        new RegExp(`<loc>${originPattern}${path}</loc>\\s*<lastmod>([^<]+)</lastmod>`),
      );
      assert.ok(entry, `sitemap entry missing: ${path}`);
      assert.equal(entry[1], `${expected}T00:00:00.000Z`, `sitemap lastmod must be ${expected}`);
    });
  }

  for (const expected of new Set(datedPages.values())) {
    assert.ok(contentDates.includes(`"${expected}"`), `app/content-dates.ts must still declare ${expected}`);
  }
});

test("publishes privacy purposes, earlier subscriber handling and website terms", async () => {
  const privacy = await readPage("/privacy");
  const terms = await readPage("/terms");
  const privacyText = visibleText(privacy);
  const termsText = visibleText(terms);
  assert.match(privacyText, /controller responsible/);
  assert.match(privacyText, /Suite #6291, Edinburgh, Scotland/);
  assert.match(privacyText, /lawful basis/);
  assert.match(privacyText, /legitimate interests/);
  assert.match(privacyText, /How long we keep information/);
  assert.match(privacyText, /access, correction, deletion, restriction or a portable copy/);
  assert.match(privacyText, /Sender delivers the enquiry/);
  assert.doesNotMatch(privacyText, /Formspree/);
  assert.match(privacy, /href="https:\/\/ico\.org\.uk\/make-a-complaint\/"/);
  assert.match(termsText, /Tabletop Campaign Launch Kit/);
  assert.match(termsText, /no longer offers the free kit/);
  assert.match(privacyText, /no longer offers the free launch kit/);
  assert.match(privacyText, /Sending a project enquiry does not subscribe you to marketing emails/i);
  assert.match(privacyText, /stay off until you choose to accept analytics/i);
  assert.match(privacy, /data-analytics-preferences/);
  assert.doesNotMatch(privacy + terms, /href="\/resources\/tabletop-kickstarter-launch-kit/);
  assert.match(termsText, /Kickstarter and Gamefound have different settings, fees and rules/);
  assert.match(termsText, /copy, edit and use/);
  assert.match(termsText, /project team and collaborators/);
  assert.match(termsText, /may not resell.*standalone template/);
  assert.match(termsText, /does not guarantee funding/);
  assert.match(termsText, /separate agreed proposal or contract/);
  assert.match(privacy, /href="\/terms"/);
  assert.match(terms, /href="\/privacy"/);
});

test("keeps the React payload files out of the search index", async () => {
  const robots = await readFile(new URL("robots.txt", outputRoot), "utf8");
  assert.match(robots, /^Disallow: \/\*\.txt\$$/m, "static export payload files must be disallowed");
  assert.match(robots, /^Allow: \/llms\.txt$/m, "llms.txt must stay explicitly allowed");

  const payload = await readFile(new URL("about.txt", outputRoot), "utf8");
  assert.match(payload, /About Guildframe/i, "about.txt still mirrors page text, so the rule is required");
});

test("publishes an accurate llms.txt for every canonical route", async () => {
  const llms = await readFile(new URL("llms.txt", outputRoot), "utf8");
  // These pages are being merged into other guides, so llms.txt leaves them out.
  const mergingAway = new Set([
    "/guides/board-game-kickstarter-campaign-design-cost",
    "/guides/board-game-kickstarter-page-checklist",
    "/guides/board-game-pledge-manager-checklist",
    "/resources/backerkit-vs-shopify-vs-gamefound-comparison",
  ]);
  for (const [path] of pages) {
    if (mergingAway.has(path)) {
      assert.ok(!llms.includes(`https://guildframe.com${path})`), `llms.txt must not list ${path}`);
      continue;
    }
    const url = `https://guildframe.com${path === "/" ? "/" : path}`;
    assert.ok(llms.includes(url), `llms.txt must list ${url}`);
  }
  assert.match(llms, /campaign-design#pricing/i, "llms.txt must link the current design price");
  assert.match(llms, /https:\/\/guildframe\.com\/resources\/kickstarter-tabletop-games-benchmark\)/i, "llms.txt must list the benchmark page that links the dataset");
  assert.doesNotMatch(llms, /[–—]/u, "llms.txt must follow the no visible dash rule");
});

test("keeps every meta description inside the truncation limit", async (t) => {
  for (const [path] of pages) {
    await t.test(path, async () => {
      const html = await readPage(path);
      const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? "";
      assert.ok(description.length >= 90, `description too short (${description.length}): ${path}`);
      assert.ok(description.length <= 160, `description too long (${description.length}): ${path}`);
    });
  }
});

test("keeps comparison tables, campaign pages and answers connected",async()=>{
 const benchmark=await readPage("/resources/kickstarter-tabletop-games-benchmark");assert.doesNotMatch(benchmark,/<th(?=[\s>])(?![^>]*\bscope=)/i);assert.match(benchmark,/"@type":"Dataset"/);assert.match(benchmark,/"@type":"DataDownload"/);assert.match(benchmark,/"encodingFormat":"text\/csv"/);
 const buy=await readPage("/buy");assert.match(buy,/href="\/campaign-design"/);assert.match(buy,/class="seo-breadcrumbs"/);
 const home=await readPage("/");assert.match(home,/"@type":"FAQPage"/);assert.match(home,/How much will the project cost/);
 const cost=await readPage("/guides/kickstarter-agency-cost");assert.match(cost,/<caption>/);assert.match(cost,/scope="col"/);assert.match(cost,/Campaign design quotes are only comparable/i);
});

test("connects the high intent launch pages to the service",async()=>{
 const guideIndex=await readPage("/guides");
 const launchPaths=pages.filter(([p])=>p.startsWith("/guides/")&&!afterFundingPaths.has(p));
 assert.ok(launchPaths.length>=30, String(launchPaths.length));
 for(const [path] of launchPaths){assert.ok(guideIndex.includes(`href="${path}"`),path);const html=await readPage(path);assert.match(html,/href="\/campaign-design"/);assert.match(html,/"@type":"FAQPage"/);}
 const home=await readPage("/");const design=await readPage("/campaign-design");
 assert.ok(home.includes('href="/campaign-design#pricing"'));
 for(const slug of ["board-game-kickstarter-campaign-design","card-game-kickstarter-campaign-design","ttrpg-kickstarter-campaign-design","miniatures-kickstarter-campaign-design","tabletop-accessories-campaign-design"]){assert.ok(design.includes(`href="/${slug}"`),slug);}
});

test("ships no unreferenced image asset in the deployable output", async () => {
  const textExtensions = new Set([".css", ".html", ".js", ".json", ".txt", ".webmanifest", ".xml"]);
  const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".svg", ".webp"]);
  const allowed = new Set(["/favicon.png", "/favicon-192x192.png", "/favicon-512x512.png"]);

  const walk = async (directory) => {
    const entries = await readdir(directory, { withFileTypes: true });
    const found = [];
    for (const entry of entries) {
      const url = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directory);
      if (entry.isDirectory()) found.push(...await walk(url));
      if (entry.isFile()) found.push(url);
    }
    return found;
  };

  const files = await walk(outputRoot);
  const extensionOf = (url) => url.pathname.slice(url.pathname.lastIndexOf("."));
  const corpus = (await Promise.all(
    files.filter((url) => textExtensions.has(extensionOf(url))).map((url) => readFile(url, "utf8")),
  )).join("\n");

  for (const url of files.filter((entry) => imageExtensions.has(extensionOf(entry)))) {
    const relative = `/${decodeURIComponent(url.pathname).slice(decodeURIComponent(outputRoot.pathname).length)}`;
    if (allowed.has(relative)) continue;
    assert.ok(corpus.includes(relative), `unreferenced asset shipped to production: ${relative}`);
  }
});

test("shows verified client projects separately from concept mockups", async () => {
  const html = await readPage("/");
  const work = html.match(/<section\b[^>]*\bid="past-work"[\s\S]*?<\/section>/)?.[0];
  assert.ok(work);
  const links = [
    "https://www.kickstarter.com/projects/hans-h-h-hansen/scentedrealms-fantasy-scents-for-immersive-gameplay",
    "https://www.kickstarter.com/projects/snotgoblingaming/futureproof-wargaming-terrain-by-snot-goblin-gaming",
    "https://www.kickstarter.com/projects/quivertime/quiver-time-citadel-deck-block-cards-dice-tokens-and-coins",
    "https://www.kickstarter.com/projects/tempesttome/cryptic-explorers",
  ];
  for (const href of links) assert.ok(work.includes(`href="${href}"`));
  for (const asset of ["scented-realms", "futureproof", "quiver-time", "cryptic-explorers"]) {
    assert.ok(work.includes(`/images/work/${asset}.webp`));
    await access(new URL(`images/work/${asset}.webp`, outputRoot));
  }
  assert.doesNotMatch(work, /SNACK ATTACK|ORBITAL CREW|COMMON GROUND|Concept mockup/);
  const concepts = (await readPage("/card-game-kickstarter-campaign-design")).match(/<section\b[^>]*\bid="mockups"[\s\S]*?<\/section>/)?.[0];
  assert.ok(concepts);
  assert.equal((concepts.match(/Concept mockup/g) ?? []).length, 3);
  for (const asset of ["party-cards", "adventure-cards", "minimal-cards"]) {
    assert.ok(concepts.includes(`/images/campaign/${asset}.webp`));
    await access(new URL(`images/campaign/${asset}.webp`, outputRoot));
  }
});

test("preserves project matched client excerpts and attribution", async () => {
  const home = await readPage("/");
  const work = home.match(/<section\b[^>]*\bid="past-work"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal((work.match(/<blockquote>/g) ?? []).length, 2);
  const panels = [...work.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(([panel]) => panel);
  for (const [project, client, quote] of [
    ["FutureProof Terrain", "mpmeguire", "Great communication, fast updates, overall great work!"],
    ["ScentedRealms", "softmobile", "Exceptional service with great attention to detail and artistic skills"],
  ]) {
    const panel = panels.find(panel => visibleText(panel).includes(project));
    assert.ok(panel, project);
    assert.ok(visibleText(panel).includes(quote), project);
    assert.ok(visibleText(panel).includes(client), project);
  }
  const quiver = panels.find(panel => visibleText(panel).includes("Quiver Time"));
  assert.ok(quiver);
  assert.doesNotMatch(quiver, /<blockquote>|aggregateRating|ratingValue/);
  const campaign = await readPage("/campaign-design");
  const quotes = campaign.match(/<section\b[^>]*\bid="testimonials"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal((quotes.match(/<blockquote>/g) ?? []).length, 2);
  assert.match(quotes, /Great communication, fast updates, overall great work!/);
  assert.match(quotes, /FutureProof Terrain<\/strong><span>Client: <!-- -->mpmeguire/);
  assert.match(quotes, /Exceptional service with great attention to detail and artistic skills/);
  assert.match(quotes, /ScentedRealms<\/strong><span>Client: <!-- -->softmobile/);
  assert.doesNotMatch(quotes, /Quiver Time|aggregateRating|ratingValue/);
});

test("keeps the site focused on direct enquiries", async () => {
  for (const [path] of pages) {
    const html = await readPage(path);
    assert.doesNotMatch(html, /fiverr|designologists|cloudinary/i, path);
    assert.match(html, /mailto:umair@guildframe\.com/, path);
  }
});


const schemaNodes = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, body]) => {
  const value = JSON.parse(body);
  return value["@graph"] ?? [value];
});

test("resolves article authors and profiles to the visible named person", async () => {
  for (const [path] of pages.filter(([path]) => (path.startsWith("/guides/") || path.startsWith("/resources/")))) {
    const html = await readPage(path);
    const nodes = schemaNodes(html);
    const article = nodes.find(node => ["Article", "TechArticle"].includes(node["@type"]));
    assert.ok(article, path);
    const person = nodes.find(node => node["@id"] === article.author["@id"]);
    assert.equal(person?.["@type"], "Person", path);
    assert.equal(person.name, "Umair", path);
    assert.match(html, /By Umair at Guildframe/, path);
    assert.equal(article.dateModified, html.match(/<time datetime="([^"]+)"/i)?.[1], path);
    const breadcrumb = nodes.find(node => node["@type"] === "BreadcrumbList");
    assert.equal(breadcrumb.itemListElement.at(-1).name, article.headline, path);
  }
  const nodes = schemaNodes(await readPage("/authors/guildframe"));
  const profile = nodes.find(node => node["@type"] === "ProfilePage");
  assert.ok(nodes.some(node => node["@type"] === "Person" && node["@id"] === profile.mainEntity["@id"]));
});

test("keeps the package prices consistent and launch services truthful", async () => {
  for (const [path] of pages) {
    const html = await readPage(path);
    const text = visibleText(html);
    assert.equal((text.match(/\$975/g) ?? []).length, 0, path);
    assert.doesNotMatch(text, /\$5,900|[Ff]ull campaign support/, path);
    if (path === "/campaign-design") assert.match(text, /\$2,500/, path);
    const nodes = schemaNodes(html);
    for (const node of nodes.filter(node => node["@type"] === "Service")) {
      if (path === "/campaign-design") {
        assert.deepEqual(node.offers.map(offer => [offer.name, offer.price, offer.priceCurrency]), [
          ["Creator Launch", "2500", "USD"],
          ["Founder Launch", "3500", "USD"],
        ]);
      } else assert.equal(node.offers, undefined, path);
    }
  }
  for (const path of ["/", "/kickstarter-launch-services", "/kickstarter-advertising"]) {
    const html = await readPage(path);
    assert.match(visibleText(html), /paid advertising/i);
    assert.match(visibleText(html), /Umair/);
    assert.match(visibleText(html), /budget/i);
  }
});

test("keeps technical campaign guidance sourced and category answers visible", async () => {
  const mobile = await readPage("/guides/kickstarter-campaign-graphics-mobile-readability");
  assert.match(visibleText(mobile), /700 pixels/);
  assert.match(visibleText(mobile), /50 MB/);
  assert.match(mobile, /help\.kickstarter\.com/);
  const card = await readPage("/card-game-kickstarter-campaign-design");
  assert.match(visibleText(card), /drawing new card artwork/);
  const vat = await readPage("/guides/selling-miniatures-internationally-vat-ioss");
  assert.doesNotMatch(vat, /webgate\.acceptance/);
  assert.match(vat, /trade\.ec\.europa\.eu/);
  assert.match(visibleText(vat), /declaration lines/);
});

test("keeps breadcrumb and FAQ data consistent with the visible pages", async () => {
  const normalized = (value) => value.replace(/<[^>]*>/g, " ").replaceAll("&amp;", "&").replaceAll("&quot;", '"').replace(/&#x27;|&#39;|&apos;/g, "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replace(/\s+/g, " ").trim();
  for (const [path] of pages) {
    const html = await readPage(path);
    const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
    const entities = data.flatMap((value) => value["@graph"] ?? [value]);
    if (path !== "/") assert.ok(entities.some((entity) => entity["@type"] === "BreadcrumbList"), `missing breadcrumb data: ${path}`);
    const visible = normalized(html.replace(/<script\b[\s\S]*?<\/script>/g, ""));
    for (const question of entities.filter((entity) => entity["@type"] === "FAQPage").flatMap((entity) => entity.mainEntity ?? [])) {
      assert.ok(visible.includes(normalized(question.name)), `FAQ question is not visible: ${path}: ${question.name}`);
      assert.ok(visible.includes(normalized(question.acceptedAnswer.text)), `FAQ answer differs from visible text: ${path}: ${question.name}`);
    }
  }
});


test("explains the launch in three plain steps", async () => {
  const html = await readPage("/");
  const steps = html.match(/<section\b[^>]*\bid="process"[\s\S]*?<\/section>/)?.[0];
  assert.ok(steps);
  assert.equal((steps.match(/<li\b/g) ?? []).length, 3);
  for (const title of ["Plan", "Build", "Launch"]) assert.ok(visibleText(steps).includes(title), title);
  assert.doesNotMatch(steps, /ROAS|funded in|raised \$|guaranteed funding/i);
  assert.doesNotMatch(html, /id="mockups"/);
  const faq = html.match(/<section\b[^>]*\bid="faq"[\s\S]*?<\/section>/)?.[0];
  assert.equal((faq.match(/<details>/g) ?? []).length, 7);
  assert.match(visibleText(faq), /Do you only work on games\?/);
});

test("opens the homepage with the offer and no concept strip", async () => {
  const home = await readPage("/");
  const hero = home.match(/<section\b[^>]*class="gfr-hero-shell"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.match(visibleText(hero), /Your first Kickstarter, done properly\./);
  assert.doesNotMatch(visibleText(hero), /tabletop/i);
  assert.match(hero, /href="#pricing"/);
  assert.match(hero, /href="#start-project"/);
  assert.doesNotMatch(home, /tabletop-kickstarter-launch-kit|Free campaign kit/i);
  assert.doesNotMatch(home, /id="concepts"/);
  const redirects = await readFile(new URL("_redirects", outputRoot), "utf8");
  assert.match(redirects, /^\/resources\/tabletop-kickstarter-launch-kit \/guides 301$/m);
  assert.match(redirects, /^\/resources\/tabletop-kickstarter-launch-kit\/thanks \/guides 301$/m);
  assert.match(redirects, /^\/downloads\/launch-kit\/\* \/guides 301$/m);
});


test("publishes three honest case studies and connects them to service pages", async () => {
  const work = await readPage("/work");
  for (const slug of ["scented-realms", "futureproof-terrain", "quiver-time", "cryptic-explorers"]) {
    const html = await readPage(`/work/${slug}`);
    assert.ok(work.includes(`href="/work/${slug}"`));
    assert.match(html, /My contribution/);
    assert.match(html, /www\.kickstarter\.com\/projects\//);
    assert.match(visibleText(html), /does not attribute the campaign total/i);
    assert.doesNotMatch(html, /aggregateRating|\"@type\":\"Review\"/);
  }
  const quiver = visibleText(await readPage("/work/quiver-time"));
  assert.match(quiver, /photograph.*Quiver Time|Quiver Time.*photograph/i);
  for (const path of ["/kickstarter-launch-services", "/campaign-design", "/kickstarter-prelaunch-marketing", "/kickstarter-advertising", "/gamefound-launch-services"]) {
    const html = await readPage(path);
    assert.match(html, /What you bring/);
    assert.match(html, /What the handoff covers/);
  }
});

test("uses worked examples and connects established traffic pages to launch help", async () => {
  const budget = visibleText(await readPage("/guides/kickstarter-advertising-budget-board-games"));
  assert.match(budget, /invented planning inputs/);
  assert.match(budget, /\$12/);
  const plan = await readPage("/guides/board-game-kickstarter-marketing-plan");
  assert.match(plan, /eight week example/);
  assert.match(plan, /href=\"\/work\/scented-realms\"/);
  for (const path of ["/guides/best-shopify-themes-for-board-games", "/resources/kickstarter-tabletop-games-benchmark"]) {
    assert.match(await readPage(path), /href=\"\/kickstarter-launch-services\"/);
  }
});

test("publishes a timezone-qualified profile date and usable guide worksheets", async()=>{
 const author=await readPage('/authors/guildframe');
 const graphs=[...author.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>{const j=JSON.parse(m[1]);return j['@graph']??[j];});
 const profile=graphs.find(e=>e['@type']==='ProfilePage');
 assert.match(profile.dateModified,/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/);
 for(const [path] of pages.filter(([p])=>p.startsWith('/guides/'))){
  const html=await readPage(path),slug=path.split('/').pop();
  assert.match(html,/id="put-it-to-work"/);
  assert.ok(html.includes(`/downloads/guides/${slug}.md`));
  const worksheet=await readFile(new URL(`downloads/guides/${slug}.md`,outputRoot),'utf8');
  assert.ok(worksheet.includes('https://guildframe.com'+path));
  assert.ok(worksheet.includes('Evidence and source links:'));
 }
 const funding=await readPage('/guides/board-game-kickstarter-funding-goal');
 assert.match(funding,/33,696/);assert.match(funding,/hypothetical example/);
});

test("keeps the home page immediately usable and links to the illustrated campaign work", async () => {
  const home = await readPage("/");
  assert.doesNotMatch(home, /class="(?:gfr-gate|h-gate)/i);
  assert.match(home, /href="\/campaign-creative#campaign-graphics"/);
  for (const name of ["Creator Launch", "Founder Launch"]) {
    assert.ok(home.includes('data-service-interest="' + name + ' package"'));
  }
  assert.ok(home.indexOf('id="pricing-title"') < home.indexOf('id="past-work"'));
});

test("ships still graphics without players, media downloads or timed transcripts", async () => {
  for (const [path] of pages) {
    const html = await readPage(path);
    assert.doesNotMatch(html, /<(video|audio|track)\b|\/videos\/|VideoObject|gf-walkthrough-|studio_film_open/i, path);
  }
  const creative = await readPage("/campaign-creative");
  assert.match(creative, /id="campaign-graphics"/);
  assert.match(await readPage("/guides"), /href="\/campaign-creative#campaign-graphics"/);
  const home = await readPage("/");
  const redirects = await readFile(new URL("_redirects", outputRoot), "utf8");
  for (const [art,slug] of [["mountain-scent","scented-realms"], ["modular-terrain","futureproof-terrain"], ["solaris",null]]) {
    const base = "/images/campaign/" + art;
    for (const width of ["-160w","-600w","-1200w",""]) {
      const file = base + width + ".webp";
      assert.ok((width === "-160w" ? home : creative).includes(file), file);
      await access(new URL(file.slice(1), outputRoot));
    }
    const image = new RegExp('<img [^>]*src="' + base + '\\.webp"[^>]*>', 'g');
    const rendered = creative.match(image) ?? [];
    assert.equal(rendered.length, 1, art);
    assert.match(rendered[0], /alt="[^"]{20,}"/);
    if (slug) {
      const page = await readPage("/work/" + slug);
      assert.match(page, /id="campaign-graphic"/);
      assert.match(page, /id="original-artwork"/);
      assert.equal(page.match(image)?.length, 1, art);
      assert.match(visibleText(page), /Guildframe concept illustration/);
      assert.ok(creative.includes('/work/' + slug + '#original-artwork'));
      assert.ok(redirects.includes('/videos/' + slug + '-walkthrough.mp4 /work/' + slug + '#campaign-graphic 301'));
    }
  }
  assert.ok(redirects.includes('/videos/guildframe-studio.mp4 /campaign-creative#studio-film 301'));
  assert.equal(creative.match(/id="studio-film"/g)?.length, 1);
});

test("ships the practical tools, source tables and theme section with their pages", async () => {
  const assets = [
    ["/guides/kickstarter-referral-tags-tracking", "downloads/guides/kickstarter-referral-links.csv"],
    ["/resources/kickstarter-tabletop-games-benchmark", "data/kickstarter-tabletop-calculations-2024.csv"],
    ["/guides/kickstarter-statistics-by-category", "data/kickstarter-category-comparisons.csv"],
    ["/shopify-theme-for-board-games", "downloads/shopify/README.md"],
    ["/shopify-theme-for-board-games", "downloads/shopify/guildframe-game-facts.liquid"],
  ];
  for (const [path, asset] of assets) {
    assert.ok((await readPage(path)).includes('/' + asset), path);
    await access(new URL(asset, outputRoot));
  }
  const liquid = await readFile(new URL(assets.at(-1)[1], outputRoot), "utf8");
  const schema = JSON.parse(liquid.split("{% schema %}")[1].split("{% endschema %}")[0]);
  assert.ok(schema.presets.length);
  assert.match(liquid, /product\.metafields\.tabletop/);
  const shop = await readPage("/shopify-theme-for-board-games");
  assert.match(shop, /data-analytics-event="game_facts_download"/);
  assert.match(shop, /data-project-note="[^"]*\$49/);
  const fees = await readPage("/guides/kickstarter-fees");
  assert.match(fees, /role="group" aria-labelledby="fee-calculator"/);
  assert.match(fees, /\$9,140\.00/);
  const headers = await readFile(new URL("_headers", outputRoot), "utf8");
  assert.match(headers, /https:\/\/guildframe\.pages\.dev\/\*\s+X-Robots-Tag: noindex/);
  assert.doesNotMatch(headers, /https:\/\/guildframe\.com\/\*\s+X-Robots-Tag: noindex/);
});
