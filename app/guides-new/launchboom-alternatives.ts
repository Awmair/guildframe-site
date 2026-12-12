import { contentDates } from "../content-dates";
import type { LaunchGuide } from "../launch-guides";
import { brandToLaunch, launchReady } from "../packages";

export const launchboomAlternatives: LaunchGuide = {
  published: contentDates.comparisonGuides,
  updated: contentDates.comparisonGuides,
  slug: "launchboom-alternatives",
  title: "5 LaunchBoom Alternatives for a First Kickstarter",
  seoTitle: "5 LaunchBoom Alternatives for Kickstarter",
  description: "Compare Agency 2.0, Jellop, Guildframe, BackerKit Launch and Kickstarter’s own tools. See who handles each job and how to compare two quotes.",
  tag: "Budget planning",
  answer: "For a first Kickstarter, consider Agency 2.0 if you want a team to manage the launch, Jellop for advertising or Guildframe for the campaign page and video. If you plan to run the launch yourself, BackerKit Launch can collect email signups and Kickstarter can notify followers when you go live.",
  relatedSlugs: ["how-to-choose-a-kickstarter-agency", "kickstarter-agency-cost", "kickstarter-agency-vs-freelancer-vs-diy", "kickstarter-followers-before-launch"],
  servicePath: "/campaign-design",
  serviceLabel: "See what goes into a Guildframe campaign page and video",
  sources: [
    { label: "How LaunchBoom prepares a campaign", publisher: "LaunchBoom", href: "https://www.launchboom.com/" },
    { label: "Crowdfunding campaign services", publisher: "Agency 2.0", href: "https://www.agency20.com/" },
    { label: "Advertising for crowdfunding campaigns", publisher: "Jellop", href: "https://jellop.com/en/" },
    { label: "Packages, prices and exclusions", publisher: "Guildframe", href: "/buy" },
    { label: "BackerKit teaser pages for Kickstarter projects", publisher: "BackerKit", href: "https://help.backerkit.com/article/697-email-templates-for-backerkit-launch" },
    { label: "How a prelaunch page works", publisher: "Kickstarter", href: "https://help.kickstarter.com/en-us/articles/16236379-setting-up-your-project-s-pre-launch-page" },
  ],
  sections: [
    {
      id: "comparison",
      title: "Which part of the launch do you need help with?",
      paragraphs: [
        "I run Guildframe, one of the five options below. I chose each for a different job and checked its public description. I excluded fundraising totals, which depend on the project and the audience a creator brings.",
        "LaunchBoom helps creators find potential backers, run ads and prepare for launch day. If you need all three, keep it on your shortlist. If you already have an audience or a finished page, start with the job you still need someone to do.",
      ],
      table: {
        headers: ["Your biggest gap", "Consider", "Ask first"],
        rows: [
          ["Running the campaign", "Agency 2.0", "Who manages launch day?"],
          ["Buying ads", "Jellop", "Which pledges count toward fees?"],
          ["Writing the page and making the video", "Guildframe", "Is my footage usable?"],
          ["Collecting emails", "BackerKit Launch", "Who will write and send the emails?"],
          ["Alerting existing fans", "Kickstarter prelaunch page", "How will people find it?"],
        ],
      },
      source: 0,
    },
    {
      id: "agency-2-0",
      title: "1. Agency 2.0 for a managed launch",
      paragraphs: [
        "Agency 2.0 offers video production, prelaunch marketing and management while the campaign is live. I would put it on the shortlist for a product team that can demonstrate a working prototype but has nobody available to coordinate the launch.",
        "Ask for a calendar covering the week before launch and the first two days after. Look for the person who approves new ads, sends emails and answers backers when a delivery question comes up.",
      ],
      source: 1,
    },
    {
      id: "jellop",
      title: "2. Jellop for paid advertising",
      paragraphs: [
        "Jellop runs ads before a campaign opens and while it is live. If your campaign page already makes sense to strangers, you can focus the conversation on what it costs to reach more of them.",
        "If you’re comparing ad specialists, start with these [Jellop alternatives](/guides/jellop-alternatives). Bring the amount left from one pledge after production, delivery and fees. Ask for an example report that shows ad spend, the pledges Jellop credits to ads and the fee you would pay. Agree on when to pause spending. Use [Kickstarter referral tags](/guides/kickstarter-referral-tags-tracking) to compare traffic sources in your own dashboard.",
      ],
      source: 2,
    },
    {
      id: "guildframe",
      title: "3. Guildframe for a campaign page and video",
      paragraphs: [
        `At Guildframe, ${launchReady.name} costs ${launchReady.priceText} for strategy, the campaign page and a video edited from your photos and footage. ${brandToLaunch.name} costs ${brandToLaunch.priceText} and adds branding and a website.`,
        "I would skip these packages if all you need is an ad buyer. Neither includes filming, photography, ad spend, ad management, prelaunch email campaigns, live campaign management or platform fees.",
      ],
      source: 3,
    },
    {
      id: "backerkit",
      title: "4. BackerKit Launch for collecting emails",
      paragraphs: [
        "BackerKit Launch lets creators launching on Kickstarter set up a teaser page for email signups. An author could share a sample chapter with readers who ask to hear about the book and send a reminder when the campaign opens.",
        "Decide who will bring readers to the page and write the emails. Check the current sending terms for a Kickstarter project before importing a list.",
      ],
      source: 4,
    },
    {
      id: "kickstarter",
      title: "5. Kickstarter for launch reminders",
      paragraphs: [
        "For your first project, Kickstarter must approve the project before you can set up its prelaunch page. Use the Promotion tab to turn it on. Kickstarter can notify people who follow the page when you launch.",
        "A game designer could put a QR code on a demo table and invite players to follow the project after a session. If the demo falls before approval, use your own signup page instead.",
        "Keep a separate signup if you also want to email those players yourself. Ask them to opt in and say what you plan to send.",
      ],
      source: 5,
    },
    {
      id: "compare-quotes",
      title: "How a lower fee can cost more",
      paragraphs: [
        "Imagine a game designer with a finished campaign page who wants help running ads. Two providers propose the same $1,000 ad budget. One offers a flat fee. The other charges a smaller fee plus a share of pledges. These figures are hypothetical. For the other costs to include, see the [guide to Kickstarter agency fees](/guides/kickstarter-agency-cost).",
      ],
      visual: {
        kind: "compare",
        title: "Two quotes at $10,000 in pledges from ads",
        columns: [
          { name: "Plan A", points: ["$900 fixed fee", "$1,000 ad spend", "No commission"], verdict: "$1,900 total" },
          { name: "Plan B", points: ["$400 fixed fee", "$1,000 ad spend", "6% of $10,000 is $600"], verdict: "$2,000 total" },
        ],
        caption: "Only the costs of hiring the provider and buying ads are included here.",
      },
      takeaway: "The plans cost the same at about $8,333 in pledges credited to the ads. Ask what happens when a backer clicks an ad and later pledges through your email.",
    },
  ],
  faqs: [
    { question: "Which LaunchBoom alternative is closest to a managed campaign?", answer: "Of these five, I would compare Agency 2.0 with LaunchBoom first. Give both the same brief and ask who handles production, prelaunch marketing, ad spend decisions and backer questions." },
    { question: "Can I use BackerKit Launch for a Kickstarter project?", answer: "Yes. BackerKit describes a teaser page specifically for projects launching on Kickstarter. You can collect email signups there and send backers to Kickstarter to pledge." },
    { question: "What is the cheapest way to get started?", answer: "If you can build the campaign yourself and already have people to invite, start with a Kickstarter prelaunch page. Budget for your time, the work you still have to outsource and platform fees if the campaign funds." },
  ],
};
