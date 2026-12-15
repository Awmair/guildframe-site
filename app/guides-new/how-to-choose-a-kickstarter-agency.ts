import { contentDates } from "../content-dates";
import type { LaunchGuide } from "../launch-guides";

/*
 * New 2 December 2026. Targets "how to choose a kickstarter agency" and
 * "kickstarter campaign agency" for every category (products, games, books).
 * The tabletop specific version is /guides/choose-board-game-kickstarter-marketing-agency.
 * Client totals come from app/past-work.ts and are labelled as the client's result.
 */
export const guide: LaunchGuide = {
  published: "2026-12-02",
  updated: contentDates.seoFixDecember,
  slug: "how-to-choose-a-kickstarter-agency",
  title: "How to Choose a Kickstarter Agency: Checklist, Questions and Red Flags",
  seoTitle: "How to Choose a Kickstarter Agency (Checklist)",
  description: "How to choose a Kickstarter agency or campaign designer: what to check, the questions to ask on the call, red flags and a side by side comparison.",
  tag: "Budget planning",
  answer: "Judge a Kickstarter agency by campaigns you can check yourself. Ask for links to past campaigns with public results and the agency's exact role on each, find out who will do the work, and get the scope, fee structure, timeline and your own homework in writing before you pay. Walk away from anyone who guarantees funding. Then match the agency to the job: a design studio for the page and video, or a full service agency if you need ads and the live campaign run for you.",
  relatedSlugs: ["kickstarter-agency-cost", "kickstarter-agency-vs-freelancer-vs-diy", "choose-board-game-kickstarter-marketing-agency", "what-to-send-kickstarter-campaign-designer"],
  servicePath: "/campaign-design",
  serviceLabel: "Kickstarter campaign design for products, games and books",
  sources: [
    { label: "Guildframe past campaigns", publisher: "Guildframe", href: "/work" },
    { label: "Guildframe packages and prices", publisher: "Guildframe", href: "/buy" },
    { label: "Kickstarter fees for creators", publisher: "Kickstarter", href: "https://www.kickstarter.com/help/fees" },
    { label: "Crowdfunding marketing agency cost: an honest buyer's guide (January 2026)", publisher: "BoostYourCampaign", href: "https://www.boostyourcampaign.com/kickstarter-marketing/kickstarter-marketing-agency-pricing-2026" },
    { label: "Introducing Kickstarter's new Partner Program (February 24, 2026)", publisher: "Kickstarter", href: "https://updates.kickstarter.com/introducing-kickstarters-new-partner-program/" },
  ],
  sections: [
    {
      id: "short-answer",
      title: "The short answer: check before you pay",
      paragraphs: [
        "A good Kickstarter agency can show you real campaigns, tell you who will do your work, and put everything you are paying for in writing. If any of those three is missing, keep looking.",
        "Before you compare agencies, decide what kind of help you need. Most first time creators need a clear page and video more than they need a team running ads.",
      ],
      visual: {
        kind: "flow",
        title: "Which kind of Kickstarter help fits your launch?",
        start: "You are deciding who should build your Kickstarter",
        nodes: [
          { question: "Can you write and lay out a clear page yourself, with time to spare?", yes: "DIY may be enough; get feedback before launch", no: "Go on to the next question" },
          { question: "Do you need only one piece, such as graphics or a video?", yes: "A freelancer for that one skill", no: "Go on to the next question" },
          { question: "Do you need ads, prelaunch and the live campaign run for you, and have the budget?", yes: "A full service marketing agency", no: "A design studio for strategy, page and video" },
        ],
        end: "Shortlist two or three providers of that type and run the checklist below",
      },
      takeaway: "Decide the kind of help first. Then check each Kickstarter agency's past campaigns, team and written terms.",
    },
    {
      id: "checklist",
      title: "What to look for: a six point checklist",
      paragraphs: [
        "If LaunchBoom is on your list, use these [five LaunchBoom alternatives](/guides/launchboom-alternatives) to see which parts of the launch each option covers.",
        "Run every agency on your shortlist through the same six checks. Write the answers in one table so you are comparing like with like.",
      ],
      visual: {
        kind: "checklist",
        title: "Six checks before you hire a Kickstarter agency",
        groups: [
          { name: "Proof", items: ["Links to real past campaigns", "Public results you can see on Kickstarter", "Their exact role on each one"] },
          { name: "People", items: ["Names of who does the work", "Who you talk to each week"] },
          { name: "Paper", items: ["Scope in writing", "Fee structure and payment dates", "Timeline with review dates", "What you must provide, and by when"] },
        ],
      },
      list: [
        "Real past campaigns with public results: a link you can open, not a logo wall",
        "Who does the work: the people on your project, not just the founder on the sales call",
        "Scope in writing: every page section, video, email and ad that is included",
        "Fee structure: flat fee, retainer or commission, and when each payment is due",
        "Timeline: the dates for each draft and review, worked back from your launch",
        "What you must provide: product images, footage, facts, prices and approvals",
      ],
      takeaway: "Put every agency's answers in one table. A gap on campaign links, named people or a written scope is reason enough to keep looking.",
    },
    {
      id: "check-proof",
      title: "Check the past campaigns yourself",
      paragraphs: [
        "Open every campaign an agency shows you. The Kickstarter page lists the backers and the total pledged, so you can see the result without trusting a screenshot.",
        "Then ask what the agency did on it. A funded campaign shows the project worked. It does not show whether the agency wrote the page, ran the ads or made one graphic.",
        "We hold our own work to the same test. Umair and his team designed the campaign page for RaceBox Micro, a GPS data board. On Kickstarter, 1,013 backers pledged $122,811. That is the client's result, and the page was one part of it; the product and the team's audience did the rest. Our [past work](/work) lists each campaign with our role.",
      ],
      visual: {
        kind: "steps",
        title: "Four steps to check an agency's past work",
        steps: [
          { label: "Open the link", detail: "Find the campaign on Kickstarter, not only in the agency's deck." },
          { label: "Read the result", detail: "Note the backers and pledged total shown on the page." },
          { label: "Ask the role", detail: "Page, video, ads, prelaunch or all of it?" },
          { label: "Match the category", detail: "A product, game or book like yours tells you more than a big number." },
        ],
      },
      takeaway: "A Kickstarter total is the creator's result. Ask what the agency did to help it, and check it on the live page.",
      source: 0,
    },
    {
      id: "vetting",
      title: "How do you vet a Kickstarter agency before you sign?",
      paragraphs: [
        "Vetting takes an afternoon. Do it after the call and before any payment, with the written proposal in front of you.",
        "Kickstarter now runs a Partner Program with a Partner Directory of approved agencies, consultants, studios and fulfillment companies. Kickstarter describes it as a curated network that recognizes partners with proven track records of supporting successful campaigns. A listing is a useful signal, but it doesn't guarantee results, and capable freelancers and studios may not be listed, so weigh it with the other checks.",
        "If you're still deciding between hiring help and doing it yourself, our [agency vs freelancer vs DIY guide](/guides/kickstarter-agency-vs-freelancer-vs-diy) sets out who each option suits.",
      ],
      list: [
        "Match the portfolio to live pages: open each campaign on Kickstarter and check the backers, total and category against the deck.",
        "Ask for named campaigns, not lifetime totals: a combined figure across all clients can't be checked, but two or three named campaigns like yours can.",
        "Read the contract terms: scope, revision rounds, payment dates, what happens if the launch moves, and how either side can end the work.",
        "Confirm who owns the accounts and files: the Kickstarter project, ad accounts, email list, source files and video should be in your name, with the agency added as a user.",
        "Check the Partner Directory: see whether the agency is listed and for which services.",
      ],
      takeaway: "Vet a Kickstarter agency against live campaign pages, named results, a written contract and clear ownership of accounts and files. A Partner Directory listing helps, but it is one check among several.",
      source: 4,
    },
    {
      id: "questions",
      title: "Questions to ask on the call",
      paragraphs: [
        "A short call covers most of this. Take notes, then check that the written proposal gives the same answers.",
      ],
      table: {
        headers: ["Question", "A good answer sounds like"],
        rows: [
          ["Which past campaigns like mine can I look at?", "Two or three live links, with their role on each"],
          ["Who will work on my project, day to day?", "Named people and what each one does"],
          ["What exactly is included?", "A list of pages, graphics, video, emails and ads, with revision rounds"],
          ["How do you charge, and when do I pay?", "A clear model and dated payments, with ad spend shown separately"],
          ["If you take a commission, which pledges count?", "Written attribution rules, such as tracked links only"],
          ["What do you need from me, and by when?", "A list of assets and facts, with dates"],
          ["What is the timeline to launch?", "Draft and review dates worked back from your launch date"],
          ["Who owns the files, ad account and email list afterwards?", "You do, in writing"],
          ["What is not included?", "A plain list of extras and how they are quoted"],
          ["What happens if we miss the launch date?", "How rescheduling works and what it costs"],
        ],
      },
      takeaway: "Ask every Kickstarter agency the same ten questions, so their answers line up side by side.",
    },
    {
      id: "red-flags",
      title: "Red flags when hiring a Kickstarter agency",
      paragraphs: [
        "None of these proves bad faith on its own, but each one should make you slow down and ask for more in writing.",
      ],
      visual: {
        kind: "checklist",
        title: "Slow down if you see any of these",
        groups: [
          { name: "Promises", items: ["Guaranteed funding or a guaranteed number of backers", "Results with no campaign links", "Claims that cannot be checked on Kickstarter"] },
          { name: "Money", items: ["Paid only as a % of funds raised, with no attribution rules", "Commission on your own community's pledges", "Large payments before any written scope"] },
          { name: "Control", items: ["No access to the ad account or its reports", "Vague answers on who owns the files and list", "Pressure to sign on the first call"] },
        ],
      },
      takeaway: "Guaranteed funding and a percentage of everything raised are the two biggest red flags. Our [agency cost guide](/guides/kickstarter-agency-cost) shows how to read the fee side.",
    },
    {
      id: "compare-options",
      title: "Agency, studio, freelancer or DIY at a glance",
      paragraphs: [
        "You may not need an agency at all. This table puts the four options side by side. Our [agency vs freelancer vs DIY guide](/guides/kickstarter-agency-vs-freelancer-vs-diy) goes deeper on each.",
      ],
      table: {
        headers: ["What to compare", "DIY", "Freelancer", "Design studio", "Full service agency"],
        rows: [
          ["Who does the work", "You", "One person, one skill", "A small team, page and video together", "A team across page, ads and live campaign"],
          ["How it is priced", "Your time and tools", "Hourly or per project", "One package price", "Retainer, commission or both"],
          ["Who manages it", "You", "You", "The studio, with your reviews", "The agency, with your approvals"],
          ["Ad management", "You", "Rarely", "Quoted as an extra", "Usually included"],
          ["Best for", "Small projects with time to spare", "Filling one gap", "First time creators who need a clear page and video", "Larger launches with an ad budget"],
        ],
      },
      takeaway: "Hire for the work you can't do yourself. A full service agency is only worth it if you need ads and the live campaign run for you.",
    },
    {
      id: "guildframe-fit",
      title: "Where Guildframe fits",
      paragraphs: [
        "Guildframe is a campaign design studio. Umair and his team plan the launch and build the campaign page and video for products, games and books. We are not the right choice for a large launch that needs a team running ads every day.",
        "Creator Launch is $2,500 for the strategy, the campaign page and the video, made from the product images and videos you provide. Founder Launch is $3,500 and adds branding and a website of up to five pages. Ad management, prelaunch emails and live campaign management are quoted as extras if you want them. Both packages are listed on our [Kickstarter launch services](/kickstarter-launch-services) page, and [campaign design](/campaign-design) covers the page on its own.",
      ],
      visual: {
        kind: "compare",
        title: "We are a good fit for the page and video, not for big ad managed launches",
        columns: [
          { name: "Good fit", points: ["First time creators of products, games or books", "You need strategy, page and video built together", "You want the price agreed before work starts"], verdict: "Creator Launch $2,500 or Founder Launch $3,500", highlight: true },
          { name: "Not the right fit", points: ["You need daily ad management as the main service", "You want to pay only a share of pledges", "You need filming or product photography"], verdict: "Look for a full service agency or a production crew" },
        ],
        caption: "We make the video from the product images and videos you provide. We do not film or photograph the product.",
        source: "Guildframe packages, December 2026",
      },
      takeaway: "If you need the campaign page and video, see [Guildframe campaign design](/campaign-design) or [compare both packages](/buy). If you need ads run daily, hire a full service agency.",
      source: 1,
    },
  ],
  faqs: [
    { question: "How do I choose a Kickstarter agency?", answer: "Decide what help you need first, then check each agency for real past campaigns with public results, the names of who does the work, and a written scope, fee structure, timeline and list of what you must provide. Avoid anyone who guarantees funding." },
    { question: "What should I ask a Kickstarter agency before hiring?", answer: "Ask for links to past campaigns like yours and their role on each, who will do the work, what is included, how and when you pay, how commission pledges are counted, what they need from you, the timeline, and who owns the files and ad account afterwards." },
    { question: "Is it a red flag if an agency guarantees funding?", answer: "Yes. Nobody controls whether backers pledge. A good agency shows its past work and explains its process instead of promising a total." },
    { question: "Do I need a full service agency for my first Kickstarter?", answer: "Not always. Many first time creators need a clear page and video more than a team running ads. A full service agency makes sense when you have an ad budget and need prelaunch and the live campaign managed for you." },
    { question: "How much should I budget for a Kickstarter agency?", answer: "It depends on scope and fee model. Our [Kickstarter agency cost guide](/guides/kickstarter-agency-cost) compares published prices and fee models. Guildframe's Creator Launch is $2,500 for the strategy, campaign page and video." },
    { question: "Does Guildframe run Kickstarter ads?", answer: "Ad management is not part of our packages. We can quote it separately, but if daily ad management is the main thing you need, a full service agency is usually a better fit." },
  ],
};
