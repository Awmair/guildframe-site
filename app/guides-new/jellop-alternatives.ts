import { contentDates } from "../content-dates";
import type { LaunchGuide } from "../launch-guides";

export const jellopAlternatives: LaunchGuide = {
  published: contentDates.comparisonGuides,
  updated: contentDates.comparisonGuides,
  slug: "jellop-alternatives",
  title: "5 Jellop Alternatives for Kickstarter Advertising",
  seoTitle: "5 Jellop Alternatives for Kickstarter Ads",
  description: "Compare Backercamp, LaunchBoom, Agency 2.0, TCF and running your own Kickstarter ads. Work out a spending limit from the margin on one reward.",
  tag: "Paid advertising",
  answer: "For Kickstarter ads, compare Backercamp for paid acquisition, LaunchBoom for building an audience before launch, Agency 2.0 for a launch that needs creative production, and TCF for a broader marketing team. Running a small campaign yourself is a fifth option if you can measure results and set a firm spending limit.",
  relatedSlugs: ["launchboom-alternatives", "kickstarter-referral-tags-tracking", "kickstarter-agency-cost", "kickstarter-advertising-budget-board-games"],
  servicePath: "/kickstarter-advertising",
  serviceLabel: "See how I plan Kickstarter advertising",
  sources: [
    { label: "How the advertising partnership works", publisher: "Kickstarter", href: "https://updates.kickstarter.com/kickstarter-and-jellop-2/" },
    { label: "Prelaunch and live advertising services", publisher: "Jellop", href: "https://jellop.com/en/" },
    { label: "Crowdfunding promotion and reporting", publisher: "Backercamp", href: "https://www.backercamp.com/apply/" },
    { label: "Finding backers and running a launch", publisher: "LaunchBoom", href: "https://www.launchboom.com/" },
    { label: "Video, marketing and live campaigns", publisher: "Agency 2.0", href: "https://www.agency20.com/" },
    { label: "Campaign management, advertising and press", publisher: "TCF", href: "https://www.tcf.team/" },
    { label: "How to track a referral link", publisher: "Kickstarter", href: "https://help.kickstarter.com/en-us/articles/16236548-how-do-i-create-a-custom-referral-tag-and-track-referral-stats" },
  ],
  sections: [
    {
      id: "shortlist",
      title: "What do you need besides media buying?",
      paragraphs: [
        "I run Guildframe, which also offers paid advertising. I chose four providers that describe their Kickstarter services publicly, plus one way to run a test on your own. I compared the work each offers, the stage when it helps and the questions to ask before you spend.",
        "These are my recommendations by task. I have no comparable account data on the returns these providers deliver. Ask each team for a quote using the same brief, dates and ad budget.",
      ],
      table: {
        headers: ["What is missing?", "Option to check", "Ask for"],
        rows: [
          ["A buyer for live ads", "Backercamp", "An example of how pledges are credited"],
          ["A prelaunch audience", "LaunchBoom", "A way to follow leads through to pledges"],
          ["Video and a launch team", "Agency 2.0", "A production schedule and file rights"],
          ["Press, creators and ads", "TCF", "Separate budgets and reporting for each channel"],
          ["Evidence that one message works", "Run a small test yourself", "A spending limit and one success measure"],
        ],
      },
    },
    {
      id: "jellop-fit",
      title: "When would I keep Jellop on the list?",
      paragraphs: [
        "Jellop offers advertising before and during crowdfunding. Kickstarter describes a fee tied to the revenue credited to Jellop. Ask which sales count, when the measurement window closes and who pays for the ads themselves.",
        "Kickstarter’s partner article highlights experienced creators, a strong video, more than $20,000 raised and an average order around $100 or higher. Treat those as signs of fit. Check the current terms with Jellop before ruling yourself in or out.",
      ],
      source: 0,
    },
    {
      id: "backercamp",
      title: "1. Backercamp for advertising and reporting",
      paragraphs: [
        "Backercamp describes a performance based advertising service and a dashboard for following the results. I would start here if you have a finished campaign page, a clear reward and enough margin to acquire another backer.",
        "Ask how a pledge appears in the report if the backer clicked an ad last week and opened your newsletter today. Run that example past Jellop too. Two agencies can use the same commission rate and send very different invoices.",
      ],
      source: 2,
    },
    {
      id: "launchboom",
      title: "2. LaunchBoom for building an audience",
      paragraphs: [
        "LaunchBoom covers audience research, ad creative and the transition to live campaign promotion. If you have a working prototype and a few months before launch, ask how the team tests who wants it.",
        "For a $90 gadget, ask to see how early subscribers are grouped by ad and how the team checks whether they eventually pledge. A low signup cost can hide a list full of people who expected a $30 price. See [five LaunchBoom alternatives](/guides/launchboom-alternatives) if you already have an email list.",
      ],
      source: 3,
    },
    {
      id: "agency20",
      title: "3. Agency 2.0 for production and launch management",
      paragraphs: [
        "Agency 2.0 lists video production, prelaunch marketing and live management. Consider this route if your product needs a convincing demonstration before an ad buyer can test it.",
        "Ask which shots are included, how many versions you can test and whether the files can be used on your store later. If your footage is already complete, get a separate price for managing the ads.",
      ],
      source: 4,
    },
    {
      id: "tcf",
      title: "4. TCF for coordinating several channels",
      paragraphs: [
        "The Crowdfunding Formula, or TCF, offers advertising, press outreach, influencer marketing and campaign management. A team preparing review units for journalists and creators may benefit from a shared launch calendar.",
        "Ask who handles sample delivery and who approves the claims used in ads. If a reviewer also appears in an ad, agree how a pledge is counted across both reports before you calculate the fee.",
      ],
      source: 5,
    },
    {
      id: "self-managed",
      title: "5. Run one small test yourself",
      paragraphs: [
        "Choose one audience and one reward. For a card game, try a short clip of a real turn and a photo of the cards laid out. Keep the audience, dates and offer the same so you can explain what changed.",
        "Give each ad its own Kickstarter referral link. Use the [referral tag spreadsheet](/guides/kickstarter-referral-tags-tracking#link-sheet) to record the links and spending. After payment collection, check the report for dropped pledges. A referral tag shows attribution and cannot prove whether that person would have pledged anyway.",
      ],
      source: 6,
    },
    {
      id: "spending-limit",
      title: "How much can you spend to acquire one backer?",
      paragraphs: [
        "Suppose a $60 reward leaves $24 after fees, production, packing and delivery. You want to keep $6 per order toward fixed costs. That leaves $18 for advertising and any agency fee combined.",
        "If a hypothetical provider charges 10% of the $60 pledge, it receives $6 and the most you can spend on the ad is $12. At that limit, an ad budget of $600 needs 50 collected pledges. These numbers illustrate the calculation. They are not any provider’s terms.",
      ],
      table: {
        headers: ["Same $600 ad spend", "Run it yourself", "Example with 10% commission"],
        rows: [
          ["Available for ads and fees per backer", "$18", "$18"],
          ["Agency fee per $60 pledge", "$0", "$6"],
          ["Ad spend limit per collected backer", "$18", "$12"],
          ["Collected backers needed, rounded up", "34", "50"],
        ],
      },
      takeaway: "If a quote includes a minimum fee or retainer, subtract it from your available budget first. Count the time you spend managing ads too.",
    },
  ],
  faqs: [
    { question: "Which Jellop alternative fits a first Kickstarter?", answer: "If you still need potential backers, compare LaunchBoom and the prelaunch offers of the other agencies. If your page is live and your margins are known, compare Backercamp with a small test you manage yourself." },
    { question: "Is running my own ads cheaper?", answer: "It removes the agency fee. Whether your total cost falls depends on what you spend to earn each collected pledge, the creative you need and how much time the work takes." },
    { question: "What should a Kickstarter advertising quote include?", answer: "Ask for the service fee, ad budget, billing window, attribution rules, handling of refunds and dropped pledges, access to the ad account, rights to the creative files and a written spending limit." },
  ],
};
