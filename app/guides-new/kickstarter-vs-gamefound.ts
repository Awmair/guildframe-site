import { contentDates } from "../content-dates";
import type { LaunchGuide } from "../launch-guides";

export const guide: LaunchGuide = {
  published: "2026-11-25",
  updated: contentDates.topicGuides,
  slug: "kickstarter-vs-gamefound",
  title: "Kickstarter vs Gamefound for Board Games",
  seoTitle: "Kickstarter vs Gamefound: Fees, Audience and Verdict",
  description: "Gamefound vs Kickstarter: both take 5% plus processing, so $10,000 leaves about $9,180 or $9,170. See who each suits and whether Gamefound is legit.",
  tag: "Platform planning",
  servicePath: "/gamefound-launch-services",
  serviceLabel: "Gamefound launch services for tabletop creators",
  answer: "Pick Kickstarter for a first board game with crossover appeal, and Gamefound when your backers already pledge on Gamefound. Fees barely differ: both take 5% plus payment processing, so 100 pledges of $100 leave $9,170 on a US Kickstarter and $9,180 on Gamefound. Gamefound adds Late Pledge, a pledge manager and its own ad service in one system.",
  relatedSlugs: ["kickstarter-vs-gamefound-campaign-page-design", "gamefound-launch-page-checklist", "pledge-managers-compared", "kickstarter-advertising-budget-board-games", "kickstarter-vs-indiegogo", "kickstarter-fees", "board-game-kickstarter-gameplay-rulebook"],
  sources: [
    { label: "Kickstarter fees for US creators", publisher: "Kickstarter", href: "https://www.kickstarter.com/help/fees?country=US" },
    { label: "Fees for projects funded on Gamefound", publisher: "Gamefound", href: "https://help.gamefound.com/article/284-fees-for-projects-funded-on-gamefound" },
    { label: "Adfound fees and billing", publisher: "Gamefound", href: "https://help.gamefound.com/article/415-adfound-fees-and-billing" },
    { label: "Kickstarter and Jellop", publisher: "Kickstarter", href: "https://updates.kickstarter.com/kickstarter-and-jellop-2/" },
    { label: "Gamefound acquires Indiegogo", publisher: "PR Newswire", href: "https://www.prnewswire.com/news-releases/gamefound-acquires-indiegogo-a-groundbreaking-leap-forward-for-global-creativity-and-creator-empowerment-302511967.html" },
    { label: "Pledge manager and Late Pledge for external campaigns", publisher: "Gamefound", href: "https://help.gamefound.com/article/299-getting-started-with-pledge-manager-and-late-pledge-for-imported-projects" },
    { label: "Kickstarter fees and payment processing", publisher: "Kickstarter", href: "https://help.kickstarter.com/en-us/articles/16236674-what-are-the-fees" },
    { label: "What payment methods are accepted on Gamefound?", publisher: "Gamefound", href: "https://help.gamefound.com/article/213-what-payment-methods-are-accepted-on-gamefound" },
    { label: "When will I be charged for my pledge?", publisher: "Gamefound", href: "https://help.gamefound.com/article/36-charging" },
    { label: "Ravensburger joins Gamefound as an investor", publisher: "Gamefound", href: "https://gamefound.com/blog/post/gamefound-ravensburger-partnership" },
  ],
  sections: [
    {
      id: "short-answer",
      title: "Kickstarter vs Gamefound: which should you pick?",
      paragraphs: [
        "Our verdict: Kickstarter for a first game that can reach people beyond hobby gaming, Gamefound for a hobby game whose backers already have Gamefound accounts. The fees are close enough that they should not decide it. Your own audience matters more than the platform you pick.",
        "Kickstarter is a general crowdfunding site, so your game sits beside books, films and gadgets, and people browsing for those can find it too. Gamefound is built for tabletop. Stretch goals, a Late Pledge stage, a pledge manager and its own ad service all live in one system.",
        "If late pledge, pledge manager or stretch goal are new terms, our [crowdfunding glossary](/guides/crowdfunding-glossary) defines them in plain words. Guildframe sells launch services for both platforms. Our recommendations below use published fees and two hypothetical launches.",
      ],
      table: {
        headers: ["Question", "Kickstarter", "Gamefound"],
        rows: [
          ["Platform fee", "5% of funds raised", "5% of the collected amount"],
          ["Payment processing", "3% + $0.30 per pledge in the US (5% + $0.08 under $10)", "3% + 0.20 per transaction in the project currency"],
          ["Left from 100 pledges of $100", "$9,170", "$9,180"],
          ["Who browses it", "A wide site where books, films and gadgets sit beside games", "Tabletop players by design"],
          ["After the campaign", "Late Pledges and Kickstarter's own Pledge Manager", "Late Pledge stage and pledge manager in the same system"],
          ["Paid ads", "Your own Meta ads or an agency such as Jellop", "Adfound, Gamefound's ad service, or your own ads"],
          ["Usually fits", "Crossover games and creators who run their own ads", "Hobby games sold to tabletop regulars"],
        ],
      },
    },
    {
      id: "is-gamefound-legit",
      title: "Is Gamefound legit?",
      paragraphs: [
        "Yes. Gamefound is an established crowdfunding platform for tabletop games, founded in Poland and run by CEO Marcin Świerkot. It says it raised over $165 million for board games in 2024, and in July 2025 it announced it was buying Indiegogo.",
        "The board game publisher Ravensburger is also an investor, through a $4.5 million deal Gamefound announced on its own blog.",
        "Backer payments are processed by Adyen, a large payment company, and Gamefound accepts cards, PayPal, Apple Pay, Google Pay and local methods that depend on your country and currency. On a standard pledge you are charged only after the campaign succeeds, unless you pick an instant payment method such as iDEAL.",
        "For creators, the fees are published on Gamefound's help center: 5% of the collected amount plus processing, with a worked $10,000 example. A legitimate platform says nothing about any single creator, though. Before you back a project, look at the creator's past campaigns, updates and delivery record.",
      ],
      source: 7,
    },
    {
      id: "launch-examples",
      title: "Where would your players back the game?",
      paragraphs: [
        "Ask your playtesters which platform they used for their last pledge. Give them four choices, Kickstarter, Gamefound, another site or no previous pledge. Count replies separately from people who did not respond. If several name BackerKit or prefer a shop, use the [four platform alternatives](/guides/kickstarter-alternatives#worked-example) to compare the cost of the same pledges.",
        "Use the answers to challenge your first choice. A family game can have an audience of experienced hobby backers. An expansion can attract people who bought the base game in a shop and have never pledged online.",
      ],
      table: {
        headers: ["Example launch", "Starting choice", "What could change it"],
        rows: [
          ["First family card game with readers from a parenting newsletter", "Kickstarter, if readers already back books and games there", "If most replies say Gamefound, test the draft with those players before deciding."],
          ["Expansion with miniatures and several language editions", "Gamefound, if you can reach returning players there", "If most owners backed the original on Kickstarter, try a returning-backer reward there and check the order export."],
        ],
      },
      takeaway: "If most respondents have never backed a project, ask three of them to find their reward, shipping estimate and payment date on a preview. Use the version they understand.",
    },
    {
      id: "fees",
      title: "How much do you keep from $10,000?",
      paragraphs: [
        "Suppose 100 backers each pay $100. On a US Kickstarter, subtract a $500 platform fee and $330 in payment processing to leave $9,170. Each payment costs 3% plus $0.30 to process. For pledges below $10 the rate changes to 5% plus $0.08. Try the [Kickstarter fee calculator](/guides/kickstarter-fees#fee-calculator) with your own rewards.",
        "Gamefound's published example uses the same $10,000 and 100 transactions. Its $500 platform fee and $320 processing charge leave $9,180. That $10 difference is small enough for one lost $100 pledge to outweigh it. Both examples assume all payments clear, with no refunds or ad costs.",
        "Kickstarter's own Pledge Manager uses the same fees as a successful project. That means 5% on all funds except taxes, with card processing charged on the full payment, tax included.",
        "Gamefound charges nothing to manage existing pledges from a Gamefound campaign. Additional payments in its pledge manager cost 5% plus processing of 3% and 0.2 per transaction in project currency. Compare the fees on extra sales and the cost of running ads before choosing.",
      ],
      visual: {
        kind: "stats",
        title: "Payouts on 100 payments of $100",
        stats: [
          { value: "$9,170", label: "US Kickstarter payout", note: "$500 platform fee and $330 processing" },
          { value: "$9,180", label: "Gamefound payout", note: "$500 platform fee and $320 processing" },
          { value: "$10", label: "Difference", note: "Before advertising, production and delivery" },
        ],
        source: "Kickstarter US and Gamefound fee pages, checked December 12, 2026",
      },
      source: 0,
    },
    {
      id: "audience",
      title: "Audience and discovery work differently",
      paragraphs: [
        "Discovery is where the two platforms feel most different, because they draw from different crowds. Kickstarter puts tabletop inside a much wider site, so a party game or a richly illustrated RPG book can catch people who came for something else.",
        "Gamefound's crowd is tabletop players by design. In its July 2025 announcement, Gamefound said it raised over $165 million for board games in 2024 and grew over 70% year over year. It also said it hosted 8 of the year's 10 biggest board game campaigns.",
        "Those are company figures, and the biggest campaigns come from established publishers with large mailing lists. Our [tabletop Kickstarter benchmark](/resources/kickstarter-tabletop-games-benchmark) shows the same pattern on Kickstarter, with the ten highest funded tabletop campaigns of 2024 and their published totals. A first time creator does not inherit that audience just by launching there. On either platform, launch day depends on the followers and email subscribers you bring with you.",
        "That's why we plan prelaunch audience work before we talk about platform choice. The platform's own traffic is a bonus on top of your list, never a replacement for it.",
      ],
      source: 4,
    },
    {
      id: "pledge-manager",
      title: "Pledge managers and late pledges now exist on both",
      paragraphs: [
        "What happens after funding used to be the clearest gap between the two, and it has narrowed. Gamefound runs the whole journey in one system. You crowdfund, open an optional Late Pledge stage, then move to a pledge manager where backers confirm choices, add shipping details and pay what is still owed.",
        "The Late Pledge stage takes new pledges after funding, before shipping costs are set. You can skip it and go straight to the pledge manager, which you launch once shipping is set up. Gamefound also accepts campaigns funded on other platforms into its pledge manager after a review.",
        "Kickstarter now has Late Pledges and its own Pledge Manager, priced like the campaign itself. You can also use a separate tool such as BackerKit or PledgeBox. Our [pledge manager comparison](/guides/pledge-managers-compared) sets all four side by side, with the fees each one publishes.",
        "So a Kickstarter launch no longer forces a second platform after funding, and a Gamefound launch keeps everything under one login. Choose the route your fulfillment partner can work with.",
      ],
      source: 5,
    },
    {
      id: "ads",
      title: "Adfound, Jellop or your own Meta ads",
      paragraphs: [
        "Paid ads are often where most of a campaign's marketing budget goes, so the ad route deserves as much thought as the platform. Each platform has a managed option, and you can always run ads yourself.",
        "Adfound is Gamefound's ad service, and its fee is a share of the revenue attributed to your ads. A dedicated campaign costs nothing in the Upcoming phase and 5% during crowdfunding, Late Pledge and pledge manager. Catalog campaigns cost 15%.",
        "Adfound measures Meta results on a seven day click and one day view window, and it sets the final fee seven days after the campaign ends. That window decides how much revenue counts as ad driven, so read it before you compare percentages.",
        "On Kickstarter, the ad partner is Jellop, an outside agency Kickstarter works with to run digital ad campaigns. Kickstarter says Jellop charges a percentage of revenue directly attributable to its work, with no upfront or setup fees. It also says Jellop suits experienced creators raising over $20,000, with a strong video and an average order of $100 or more.",
        "For a shortlist of providers, compare [five Jellop alternatives](/guides/jellop-alternatives) and ask each who gets credit if someone clicks an ad and then pledges from your email.",
        "Running your own Meta ads means you pay the ad spend and do the work, but you keep the ad account, the audiences and every lesson from the creative tests. That's the route we run for clients, with spend limits you approve and reporting you can check yourself.",
      ],
      table: {
        headers: ["Route", "How it is paid", "Best fit"],
        rows: [
          ["Adfound on Gamefound", "5% of attributed revenue while live, 15% for catalog campaigns", "Gamefound creators who want ads run inside the platform"],
          ["Jellop on Kickstarter", "A percentage of attributed revenue, no upfront fees", "Experienced creators raising over $20,000 with average orders of $100 or more"],
          ["Your own Meta ads", "Ad spend plus your time or a specialist's fee", "Creators who want to keep the data and test their own creative"],
        ],
      },
      source: 2,
    },
    {
      id: "indiegogo",
      title: "What Gamefound buying Indiegogo means for you",
      paragraphs: [
        "Gamefound announced its purchase of Indiegogo on July 24, 2025, and creators still ask what it changes. By the companies' own figures, Indiegogo brings a community of 38 million members and nearly $3 billion in historical funding.",
        "Gamefound said it will continue as a dedicated tabletop platform, and that Gamefound campaigns will be featured on Indiegogo for extra exposure. That is a stated plan, not a published traffic number for tabletop projects.",
        "Our honest read is that this makes Gamefound a bigger company with a wider reach. It does not yet tell you how many Indiegogo visitors will see your board game. We would not pick Gamefound for this alone, but it is a fair point in its favor over the long run.",
      ],
      source: 4,
    },
    {
      id: "which-to-pick",
      title: "Which platform fits your game and experience",
      paragraphs: [
        "Genre and experience are the two questions we ask first, because they predict where your backers already are. The comparison below is our working view from planning tabletop launches, not platform data.",
        "Kickstarter tends to fit games with crossover appeal, such as party and family card games, TTRPG books and zines, and licensed worlds whose fans live outside hobby gaming. It also fits creators who already run their own ads or who qualify for Jellop.",
        "Gamefound tends to fit hobby board games, miniatures heavy campaigns and publishers whose backers already have Gamefound accounts. It suits creators who want native stretch goals, Late Pledge and a pledge manager without joining separate tools together.",
        "If this is your first game and your list is small, either can work. Pick the one where you can already point to some of your future backers, then put the saved effort into your page and prelaunch.",
        "For a complete beginner, the easier platform is the one with fewer moving parts for your game. Gamefound keeps stretch goals, Late Pledge and the pledge manager under one login, while Kickstarter's wider site can bring in people who came for something else. If Kickstarter itself is new to you, [Kickstarter for beginners](/guides/kickstarter-for-beginners) explains how a campaign works from the creator's side.",
      ],
      visual: {
        kind: "compare",
        title: "Kickstarter suits crossover games, Gamefound suits hobby gamers",
        columns: [
          {
            name: "Kickstarter",
            points: ["Party, family and card games with broad appeal", "TTRPG books, zines and licensed worlds", "Creators running their own Meta ads", "Experienced creators who qualify for Jellop"],
            verdict: "Pick it when your backers live beyond hobby gaming",
          },
          {
            name: "Gamefound",
            points: ["Hobby and strategy board games", "Miniatures heavy campaigns with many add ons", "Publishers whose backers already use Gamefound", "Creators who want late pledges and a pledge manager in one place"],
            verdict: "Pick it when your backers are already tabletop regulars",
          },
        ],
        caption: "Our working view from tabletop launch planning, not platform statistics.",
      },
    },
    {
      id: "checklist",
      title: "Check your answers before you commit",
      paragraphs: [
        "A short checklist keeps the decision honest, because it moves the question from opinion to your own facts. Work through the groups below with your list size, reward prices and fulfillment plan in front of you.",
        "Once you pick, the campaign page needs adapting to that editor. Gamefound separates story and reward sections by campaign stage, while Kickstarter has its own prelaunch page and preview link. Our guide to [campaign page design on Gamefound and Kickstarter](/guides/kickstarter-vs-gamefound-campaign-page-design) covers those differences.",
        "If you want one team to plan the launch, build the page, run the ads and support the live campaign, that is what our [Gamefound launch services](/gamefound-launch-services) cover. The same work applies on Kickstarter, and you keep control of your project settings throughout.",
      ],
      visual: {
        kind: "checklist",
        title: "Audience, money and the months after funding decide the platform",
        groups: [
          { name: "Your audience", items: ["Where do your current followers already back projects?", "Does your game appeal beyond hobby gamers?", "How many email subscribers will see launch day?"] },
          { name: "Your money", items: ["Have you modeled 5% plus processing on your real reward prices?", "Which ad route fits your budget and your need for data?", "Will you sell add ons and late pledges after funding?"] },
          { name: "After the campaign", items: ["Which pledge manager can your fulfillment partner import?", "Who handles surveys, shipping charges and tax?", "Do you want one platform login from launch to delivery?"] },
        ],
      },
    },
  ],
  faqs: [
    { question: "Is Gamefound legit?", answer: "Yes. Gamefound is an established tabletop crowdfunding platform founded in Poland, with published fees and backer payments processed by Adyen. It says it raised over $165 million for board games in 2024 and announced it was buying Indiegogo in July 2025. Check each creator's track record before you back." },
    { question: "Is Gamefound or Kickstarter better for a first board game?", answer: "Neither is better for every first game. Pick Kickstarter when your audience reaches beyond hobby gaming, and Gamefound when your backers are tabletop regulars. Your own email list matters more than either platform's traffic." },
    { question: "Gamefound vs Kickstarter: where will board game backers find me?", answer: "Kickstarter puts your game inside a much wider site, so people who came for books, films or gadgets can find it. Gamefound's crowd is tabletop players by design, and it says it hosted 8 of the 10 biggest board game campaigns of 2024. A first time creator does not inherit either audience, so where your own followers already pledge matters more." },
    { question: "Are Gamefound fees lower than Kickstarter fees?", answer: "Not in any meaningful way. Both take a 5% platform fee plus payment processing. The bigger differences come from ad service fees and pledge manager fees on money raised after the campaign." },
    { question: "Can I fund on Kickstarter and use Gamefound's pledge manager?", answer: "Yes. Gamefound accepts campaigns funded on other platforms into its pledge manager and Late Pledge stages after a review. Ask Gamefound for the fees on your project before you commit." },
    { question: "How much does Adfound cost?", answer: "Adfound charges a share of revenue attributed to your ads. A dedicated campaign is free in the Upcoming phase and 5% during crowdfunding, Late Pledge and pledge manager. Catalog campaigns cost 15%." },
    { question: "Which is easier for a complete beginner?", answer: "The easier platform is the one with fewer moving parts for your game. Gamefound keeps stretch goals, Late Pledge and the pledge manager under one login, while Kickstarter's wider site can bring in people browsing for something else. On either one, launch day still depends on the followers and email subscribers you bring with you." },
    { question: "Did Gamefound buy Indiegogo?", answer: "Yes. Gamefound announced the purchase on July 24, 2025. It said Gamefound continues as a dedicated tabletop platform and that Gamefound campaigns will be featured on Indiegogo for extra exposure." },
    { question: "Can Guildframe run my campaign on either platform?", answer: "Yes. We plan launches, design campaign pages, run prelaunch email and paid ads, and manage live campaigns on Kickstarter and Gamefound. You keep control of your project settings, prices, shipping and publication." },
  ],
};
