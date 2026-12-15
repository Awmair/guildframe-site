import { launchReady, brandToLaunch } from "../packages";
import { contentDates } from "../content-dates";
import type { LaunchGuide } from "../launch-guides";

/*
 * Rebuilt 2 December 2026 as the main cost page for "kickstarter agency cost",
 * "kickstarter marketing agency cost" and "kickstarter campaign agency".
 * Market figures come only from the sources below, with their check dates.
 * Guildframe prices come from app/packages.ts. Client totals come from
 * app/past-work.ts and are labelled as the client's result.
 */
export const guide: LaunchGuide = {
  published: "2026-11-25",
  updated: contentDates.seoFixDecember,
  slug: "kickstarter-agency-cost",
  title: "How Much Does a Kickstarter Agency Cost?",
  seoTitle: "Kickstarter Agency Cost: Fees and Retainers",
  description: "Kickstarter agencies charge a flat fee, a monthly retainer, a 5 to 15% commission on pledges or a mix. See published prices and when commission costs more.",
  tag: "Budget planning",
  answer: "Kickstarter agencies charge in one of four ways: a flat project fee, a monthly retainer, a commission on the pledges they bring in, or a base fee plus a smaller commission. BoostYourCampaign's 2026 pricing guide puts smaller flat packages at about $2,000 to $5,000, full service flat fees at $10,000 to $30,000, retainers at about $3,000 to $15,000 or more a month and commissions at 5 to 15% of pledges, with ad spend paid on top in every model. Guildframe charges a flat $2,500 for strategy, page and video, or $3,500 with branding and a website.",
  relatedSlugs: ["how-to-choose-a-kickstarter-agency", "kickstarter-agency-vs-freelancer-vs-diy", "kickstarter-campaign-cost", "kickstarter-fees", "choose-board-game-kickstarter-marketing-agency"],
  servicePath: "/buy",
  serviceLabel: "See Guildframe's packages and book a launch",
  sources: [
    { label: "Crowdfunding marketing agency cost: an honest buyer's guide (January 2026)", publisher: "BoostYourCampaign", href: "https://www.boostyourcampaign.com/kickstarter-marketing/kickstarter-marketing-agency-pricing-2026" },
    { label: "Kickstarter and Jellop", publisher: "Kickstarter", href: "https://updates.kickstarter.com/kickstarter-and-jellop-2/" },
    { label: "Kickstarter consultants for board games", publisher: "Hero Time", href: "https://herotime1.com/academy/marketing/kickstarter-consultants/" },
    { label: "Kickstarter fees for creators", publisher: "Kickstarter", href: "https://www.kickstarter.com/help/fees?country=US" },
    { label: "Guildframe packages and prices", publisher: "Guildframe", href: "/buy" },
  ],
  sections: [
    {
      id: "short-answer",
      title: "What published agency prices cover",
      paragraphs: [
        "There is no standard price for a Kickstarter agency, because the word covers very different jobs. One agency designs your campaign page. Another runs your ads for four months and takes a share of every pledge.",
        "Start with what you are buying. Once two quotes cover the same work, the numbers are easy to compare. Below are the public figures we found, each labelled with who published it. If you are still deciding whether you need an agency at all, our guide to [agency vs freelancer vs DIY](/guides/kickstarter-agency-vs-freelancer-vs-diy) helps you pick, and [how to choose a Kickstarter agency](/guides/how-to-choose-a-kickstarter-agency) lists the questions to ask before you sign.",
      ],
      visual: {
        kind: "stats",
        title: "Published Kickstarter agency prices run from a few thousand dollars to a share of your raise",
        stats: [
          { value: "$2,500", label: "Guildframe Creator Launch", note: "Strategy, campaign page and video" },
          { value: "$3,499 to $6,997", label: "BoostYourCampaign done for you", note: "Its own published flat prices" },
          { value: "$10,000 to $30,000", label: "Full service flat fees", note: "BoostYourCampaign's estimate for the market" },
          { value: "5 to 15%", label: "Commission on pledges", note: "BoostYourCampaign's estimate for the market" },
        ],
        caption: "Market ranges are BoostYourCampaign's observations of other agencies, not quotes. Ad spend is extra in every case.",
        source: "BoostYourCampaign 2026 pricing guide and Guildframe packages, checked December 12, 2026",
      },
      takeaway: "Kickstarter agency cost depends on scope first and fee model second. Compare quotes only once they cover the same work.",
      source: 0,
    },
    {
      id: "budget-routes",
      title: "Which Kickstarter services fit my budget?",
      paragraphs: [
        "Set a ceiling for launch work and ads after reserving enough for production and delivery. With $5,000 available, a $2,500 package leaves $2,500 for testing, email and live support. A $3,500 package leaves $1,500. Get a price for each extra before deciding what is affordable.",
        "For a first campaign, ask a few prospective backers to explain the product and pick a reward after reading the draft. If they get stuck, fix the page before paying to send more people there.",
      ],
      table: {
        headers: ["Launch budget", "Work to consider", "What you still need to cover"],
        rows: [
          ["Under $2,500", "Draft the page yourself and get a quote for the hardest part, such as editing the demo", "Your time, artwork, outreach and ads"],
          [launchReady.priceText, launchReady.name + " includes strategy, the campaign page and video", "Supply images and footage. Budget separately for promotion."],
          [brandToLaunch.priceText, brandToLaunch.name + " adds branding and a website", "Supply product assets and plan who runs email and ads."],
          ["$5,000 total", "Choose a package and put the balance toward one measurable launch test", "Separate the ad budget from the fee for managing ads."],
        ],
      },
      takeaway: "If your page is ready, compare [five Jellop alternatives](/guides/jellop-alternatives) for ads. For prelaunch help, compare [LaunchBoom alternatives](/guides/launchboom-alternatives).",
      source: 4,
    },
    {
      id: "what-drives-cost",
      title: "What drives the cost of a Kickstarter agency",
      paragraphs: [
        "Five things move an agency quote more than anything else. If two quotes are far apart, one of these is usually the reason. Check who supplies the assets first, because a shoot or new [product photography](/guides/kickstarter-product-photography) costs more than editing what you already have.",
      ],
      visual: {
        kind: "tips",
        title: "Five things decide how big the quote is",
        tips: [
          { label: "Scope", text: "A campaign page and video is one job. Prelaunch, ads and live campaign management are three more." },
          { label: "Months of work", text: "Retainers bill by the month, so a long prelaunch costs more than a short one." },
          { label: "Who makes the assets", text: "A video edited from your footage costs less than a shoot. New illustration or product photography is extra work." },
          { label: "Ad management", text: "Running paid ads needs someone watching them daily, and it is often priced as a retainer or a share of pledges." },
          { label: "Who does the work", text: "A senior designer or strategist costs more than a junior team, so ask who is on your project." },
        ],
      },
      takeaway: "Scope, months, assets, ad management and seniority explain most of the gap between two Kickstarter agency quotes.",
    },
    {
      id: "scope-types",
      title: "DIY, freelancer, design studio or full service agency",
      paragraphs: [
        "First time creators usually get a campaign built in one of four ways. Each puts the cost, time and risk in a different place, so the lowest cash price is not always the cheapest overall.",
        "We only put a price on our own row. Freelancer and agency prices vary too much to average, so the table shows what drives each one instead.",
      ],
      visual: {
        kind: "compare",
        title: "Four ways to get a Kickstarter campaign built",
        columns: [
          { name: "Do it yourself", points: ["You write, design and set up the page", "Your time and a design tool", "Full control"], verdict: "Cash cost near zero" },
          { name: "Freelancer", points: ["One person, usually one skill", "You write the brief and manage the work", "Price set quote by quote"], verdict: "Depends on hours and skill" },
          { name: "Design studio like Guildframe", points: ["Strategy, campaign page and video together", "One price agreed before work starts", "Ads and live management quoted as extras"], verdict: "$2,500 or $3,500", highlight: true },
          { name: "Full service marketing agency", points: ["Page, prelaunch, ads and live campaign", "Retainer, commission or both", "Most hands off for you"], verdict: "Highest total, ads included" },
        ],
        caption: "Guildframe prices from our packages. Other columns describe how each option is usually priced, not a market average.",
      },
      table: {
        headers: ["Option", "What you usually get", "How it is priced", "What it costs you besides cash"],
        rows: [
          ["Do it yourself", "Whatever you can make yourself", "Software and your own time", "Many evenings of writing, layout and phone checks"],
          ["Freelancer", "One skill, such as graphics, copy or video", "Hourly or per project, set by each freelancer", "Writing the brief, managing deadlines, joining the parts"],
          ["Design studio like Guildframe", "Strategy, campaign page and video planned together", "One package price: $2,500 Creator Launch or $3,500 Founder Launch", "Supplying product images, footage and facts, then reviews"],
          ["Full service marketing agency", "Page, prelaunch funnel, ads and live campaign management", "Retainer, commission on pledges, or a base fee plus commission", "Ad spend on top, and a share of pledges if commission"],
        ],
      },
      takeaway: "Pick the option by the work you can't do yourself. Our guide to [agency vs freelancer vs DIY](/guides/kickstarter-agency-vs-freelancer-vs-diy) has a decision flow.",
    },
    {
      id: "three-models",
      title: "The three ways Kickstarter agencies charge",
      paragraphs: [
        "Most agencies price their work as a flat fee, a monthly retainer or a commission on pledges. Some combine a smaller base fee with a commission. The model tells you who carries the risk, and when the money leaves your account.",
        "BoostYourCampaign's 2026 buyer's guide is the most detailed public source we found. It is written by an agency with its own packages to sell, so read its ranges with that in mind.",
      ],
      visual: {
        kind: "compare",
        title: "How each fee model changes your total",
        columns: [
          { name: "Flat fee", points: ["One price for an agreed scope", "Cost known before launch", "Does not change with pledges"], verdict: "Easiest to budget" },
          { name: "Retainer", points: ["Monthly fee for ongoing work", "Total depends on the months billed", "BoostYourCampaign cites about $3,000 to $15,000 or more a month"], verdict: "Fits long prelaunch and ad work" },
          { name: "Commission", points: ["Share of pledges the agency brings in", "Little or nothing up front", "BoostYourCampaign cites 5 to 15%, or 3 to 8% on top of a base fee"], verdict: "Costs most when you do well" },
        ],
        caption: "Market ranges are BoostYourCampaign's observations of other agencies, not quotes.",
        source: "BoostYourCampaign agency pricing guide, January 2026, checked December 12, 2026",
      },
      takeaway: "Kickstarter agencies charge a flat fee, a retainer or a commission. Ask which one, and when each payment is due.",
      source: 0,
    },
    {
      id: "commission",
      title: "How commission pricing works",
      paragraphs: [
        "Commission sounds safest because you pay when it works, and for some campaigns it is the right call. Kickstarter's partnership post with Jellop describes this model: Jellop charges a percentage of the revenue directly attributable to its work, with no upfront or setup fee. The post does not state the percentage, so ask for it in writing.",
        "The question to settle is attribution. Ask how the agency decides which pledges it brought in: tracked ad clicks, a referral link, or every pledge after a certain date. On a large campaign, a few points of commission can cost more than a flat fee would have.",
      ],
      visual: {
        kind: "bars",
        title: "Example: a 10% commission passes a $3,500 package once attributed pledges top $35,000",
        unit: "$",
        bars: [
          { label: "10% of $20,000 attributed", value: 2000, display: "$2,000" },
          { label: "Package fee example", value: 3500, display: "$3,500", highlight: true },
          { label: "10% of $50,000 attributed", value: 5000, display: "$5,000" },
          { label: "10% of $100,000 attributed", value: 10000, display: "$10,000" },
        ],
        caption: "Illustrative example. 10% sits inside the 5 to 15% range BoostYourCampaign reports, and $3,500 is our Founder Launch price. Ad spend is separate in both.",
      },
      takeaway: "Commission costs most when your campaign does well. Agree in writing how pledges are attributed before you sign.",
      source: 1,
    },
    {
      id: "published-prices",
      title: "Published prices you can check today",
      paragraphs: [
        "Very few agencies publish prices, so the public ones are worth seeing side by side. We checked each of these on December 12, 2026.",
        "BoostYourCampaign lists flat, done for you marketing from $3,499 to $6,997, covering strategy, a prelaunch funnel, the page and live campaign management across its tiers. Hero Time's consultant list puts independent crowdfunding consultants at about $20 to $75 an hour, usually for advice and calls while you do the work.",
      ],
      visual: {
        kind: "compare",
        title: "Compare the scope before the price",
        columns: [
          { name: "Consultant", points: ["Advice and calls", "You do the work", "Hero Time cites about $20 to $75 an hour"], verdict: "Hourly" },
          { name: "Guildframe", points: ["Strategy, page and video", "Founder Launch adds branding and a website", "Ads and live management quoted separately"], verdict: "$2,500 or $3,500", highlight: true },
          { name: "BoostYourCampaign", points: ["Prelaunch funnel and emails at entry tier", "Higher tiers add ads and live management", "Its own published packages"], verdict: "$3,499 to $6,997" },
          { name: "Full service market range", points: ["Strategy, creative and launch management", "BoostYourCampaign's estimate", "Not a quote from any one agency"], verdict: "$10,000 to $30,000" },
        ],
        caption: "Ad spend is billed separately in every column.",
        source: "Hero Time, BoostYourCampaign and Guildframe, checked December 12, 2026",
      },
      takeaway: "Published Kickstarter agency prices only mean something next to their scope. Line up the work first, then the numbers.",
      source: 2,
    },
    {
      id: "guildframe-prices",
      title: "What Guildframe charges, and what is extra",
      paragraphs: [
        "We publish our prices so you know the cost before the first call. Guildframe is a campaign design studio: Umair and his team plan and build the campaign page and video. We are not a full service ad agency.",
        "Creator Launch is $2,500 for the launch strategy, the campaign page on Kickstarter, Indiegogo or Gamefound, and the campaign video, made from the product images and videos you provide. Founder Launch is $3,500 and adds branding and a professional website of up to five pages. The price does not change with your pledge total. Both packages, and the work quoted on top, are on our [Kickstarter launch services](/kickstarter-launch-services) page. If you only need the page designed, see [campaign design](/campaign-design).",
      ],
      visual: {
        kind: "compare",
        title: "Two package prices, with ads and live work quoted on top",
        columns: [
          { name: "Creator Launch", points: ["Planning and strategy: goal, rewards, timeline", "Campaign page copy, graphics and setup", "Campaign video and a short cut for ads"], verdict: "$2,500" },
          { name: "Founder Launch", points: ["Everything in Creator Launch", "Logo, palette, typefaces and a short brand guide", "Website of up to five pages with email signup"], verdict: "$3,500", highlight: true },
          { name: "Quoted as extras", points: ["Ad management and ad spend", "Prelaunch email campaigns", "Live campaign management", "Filming, photography or new illustration"], verdict: "Quoted separately if you want them" },
        ],
        caption: "We make the video from the product images and videos you provide. We do not film or photograph the product.",
        source: "Guildframe packages, December 2026",
      },
      takeaway: "Guildframe is $2,500 for strategy, page and video, or $3,500 with branding and a website. See both on [the packages page](/buy) or read about [campaign design](/campaign-design).",
      source: 4,
    },
    {
      id: "not-included",
      title: "What is extra on almost every agency quote",
      paragraphs: [
        "Several large costs sit outside nearly every agency price, and a proposal that blurs them is hard to compare. Add the same figures for them to every quote.",
        "Kickstarter takes 5% of collected funds on a successful project. On US pledges of $10 or more, processing adds 3% and $0.30 each. Enter your mix of rewards in the [Kickstarter fee calculator](/guides/kickstarter-fees#fee-calculator) to include smaller pledges too.",
      ],
      list: [
        "Ad spend on Meta, Google or other networks, paid to the ad platform",
        "Kickstarter's 5% platform fee and payment processing",
        "A pledge manager, an email tool and other software",
        "Filming, product photography, new artwork or game design, unless the scope says so",
        "Manufacturing, freight, fulfillment and a reserve, which our [campaign cost guide](/guides/kickstarter-campaign-cost) covers line by line",
      ],
      takeaway: "No agency fee includes ad spend, Kickstarter's fees or manufacturing. Budget those on their own lines for every quote.",
      source: 3,
    },
    {
      id: "red-flags",
      title: "Red flags in Kickstarter agency pricing",
      paragraphs: [
        "Most agencies are straight about price, but a few patterns should make you slow down. A good agency answers each of these in writing without fuss.",
      ],
      visual: {
        kind: "checklist",
        title: "Slow down if a quote shows any of these",
        groups: [
          { name: "Promises", items: ["Guaranteed funding or a guaranteed backer count", "A funded badge promised before anyone has seen your project", "Results claimed without links to the campaigns"] },
          { name: "Fees", items: ["Paid only as a % of funds raised, with no attribution rules", "Commission on pledges from your own community", "Payments due before a written scope exists"] },
          { name: "Control", items: ["Ad spend paid through the agency with no access to the account", "No say on who owns the files and email list", "Pressure to sign before you see a plan"] },
        ],
      },
      takeaway: "Walk away from guaranteed funding and from a percentage of everything raised with no attribution rules. Our guide on [how to choose a Kickstarter agency](/guides/how-to-choose-a-kickstarter-agency) lists the questions to ask.",
    },
    {
      id: "compare-quotes",
      title: "How to compare two agency quotes",
      paragraphs: [
        "Put each quote through the same four steps. It takes an hour and it usually shows which offer is cheaper once the extras are in.",
      ],
      visual: {
        kind: "steps",
        title: "Four steps turn any agency quote into a total you can compare",
        steps: [
          { label: "Match the scope", detail: "Send every agency the same list: page, video, prelaunch, ads, live campaign." },
          { label: "Use one model", detail: "Turn any commission into dollars at a low, middle and high pledge total." },
          { label: "Add the extras", detail: "Put the same ad budget and Kickstarter fees on every quote." },
          { label: "Check ownership", detail: "Confirm who owns the files, ad account and email list at the end." },
        ],
      },
      takeaway: "Once every quote covers the same scope, fee model, extras and ownership terms, the cheaper Kickstarter agency is usually obvious.",
    },
    {
      id: "design-quotes",
      title: "How do you compare quotes for campaign page design?",
      paragraphs: [
        "Two quotes can both say Kickstarter design and cover very different jobs. A single opening image is a small task. Planning the whole page, editing the copy and designing reward comparisons is a much bigger one, and a board game page with editions, add ons and stretch goals adds more again.",
        "So write down the sections you need first. For a tabletop game that usually means the introduction, gameplay, components, editions, rewards, stretch goals, reviews and production plan. Note which images and facts you will provide and what the designer will put together, then ask each designer the questions below so the quotes describe the same job. Our [campaign design scope template](/downloads/buyer-guides/campaign-design-scope.txt) has a row for each of these.",
        "The workload grows when the brief needs new material or repeated versions. Final card art, component renders and confirmed rewards are a smaller job than a prototype photo and unfinished rules. Ask the designer to tell corrections apart from changed scope: fixing a typo in approved copy and replacing the reward structure after layout are different requests.",
      ],
      list: [
        "Is campaign copy included, and who confirms the facts?",
        "Which page sections and graphics are included?",
        "Are reward comparisons and stretch goals in the agreed scope?",
        "Who prepares the files and checks the page inside the platform?",
        "What is the delivery schedule and how are changes handled?",
      ],
      table: {
        headers: ["Cost driver", "What to settle in the brief"],
        rows: [
          ["Unfinished or missing assets", "Who produces new art, photos, renders or copy"],
          ["Editions, bundles and languages", "How many versions and comparisons the quote covers"],
          ["Review process", "Included rounds, one feedback owner and approval dates"],
          ["Platform assembly", "Whether the provider delivers files or also assembles and reviews the page"],
          ["Changes after approval", "The request, extra fee and effect on the delivery date"],
        ],
      },
      visual: {
        kind: "checklist",
        title: "A fair design quote names every section, reward graphic and review round",
        caption: "Ask every designer to price the same list. A lower total often means fewer items on it.",
        groups: [
          { name: "Page content", items: ["Opening and campaign copy", "Sample turn graphic", "Component spread"] },
          { name: "Rewards", items: ["Edition comparison", "Add on panels", "Stretch goal graphics"] },
          { name: "Process", items: ["Revision rounds", "Platform assembly", "Final and editable files"] },
        ],
      },
      takeaway: "Campaign design quotes are only comparable when every designer prices the same list of sections, reward graphics and review rounds.",
    },
  ],
  faqs: [
    { question: "How much does a Kickstarter agency cost?", answer: "It depends on scope and fee model. BoostYourCampaign publishes done for you packages at $3,499 to $6,997, and its 2026 guide estimates full service flat fees at $10,000 to $30,000, retainers at about $3,000 to $15,000 or more a month and commissions at 5 to 15% of pledges. Guildframe's Creator Launch is $2,500 for the strategy, campaign page and video. Ad spend is extra in every case." },
    { question: "How much does a Kickstarter marketing agency cost compared with a design studio?", answer: "A marketing agency usually runs prelaunch, ads and the live campaign, so it often bills monthly or takes a share of pledges, and the total is higher. A design studio like Guildframe builds the strategy, page and video for one package price and quotes ads and live management separately." },
    { question: "Is ad spend included in an agency's price?", answer: "Usually not. Ad spend is paid to Meta, Google or another network, on top of the agency's fee. Add the same ad budget to every quote you compare." },
    { question: "Is a commission agency cheaper than a flat fee?", answer: "At 10% with no base fee, commission is cheaper than a $3,500 flat fee below $35,000 in eligible pledges. Above that point the flat fee costs less for the same work. Ask in writing how the agency decides which pledges it brought in." },
    { question: "What does Kickstarter itself charge?", answer: "Kickstarter takes 5% of funds collected. US payment processing adds 3% plus $0.30 for each pledge of $10 or more, or 5% plus $0.08 below $10. Nothing is charged if the project does not reach its goal." },
    { question: "What makes one campaign design quote higher than another?", answer: "Compare the copy and graphics, missing asset production, reward versions, languages, review rounds, platform assembly and final files. A lower total can reflect fewer deliverables, so send every designer the same brief before comparing prices." },
    { question: "Should I trust an agency that guarantees funding?", answer: "No. Nobody controls whether backers pledge. A good agency shows links to past campaigns and explains its process instead of promising a total." },
    { question: "What does Guildframe charge?", answer: "Creator Launch is $2,500 and covers the strategy, the campaign page and the campaign video. Founder Launch is $3,500 and adds branding and a professional website. Ad management, ad spend, prelaunch emails, live campaign management and platform fees are separate." },
  ],
};
