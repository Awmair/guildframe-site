import type { LaunchGuide } from "../launch-guides";

/*
 * New 2 December 2026. Targets "kickstarter agency vs freelancer" and
 * "hire someone for my kickstarter or do it myself" for every category.
 * Only Guildframe's own prices are stated; other options are described by
 * what drives their cost. Prices from app/packages.ts.
 */
export const guide: LaunchGuide = {
  published: "2026-12-02",
  updated: "2026-12-02",
  slug: "kickstarter-agency-vs-freelancer-vs-diy",
  title: "Kickstarter Agency vs Freelancer vs DIY: Which Fits Your Campaign?",
  seoTitle: "Kickstarter Agency vs Freelancer vs DIY",
  description: "Kickstarter agency vs freelancer vs DIY: compare cost drivers, control, speed and risk, follow a short decision flow and see which fits your launch.",
  tag: "Budget planning",
  answer: "Pay for the work you can't do yourself: DIY if you have more time than money, a freelancer for one missing skill, a design studio for the page and video at one known price, and a full service agency if you need ads and the live campaign run for you. Do it yourself only if you can write and lay out a clear page. Hire a freelancer when you need one skill, such as graphics or video, and can manage the project. Hire a design studio when you want the strategy, page and video planned and built together. Hire a full service agency when you need prelaunch, ads and the live campaign run for you and have the budget for it. Kickstarter's 5% fee and payment processing apply whichever you pick.",
  relatedSlugs: ["how-to-choose-a-kickstarter-agency", "kickstarter-agency-cost", "when-to-hire-kickstarter-campaign-designer", "what-to-send-kickstarter-campaign-designer"],
  servicePath: "/campaign-design",
  serviceLabel: "Kickstarter campaign design for products, games and books",
  sources: [
    { label: "Kickstarter fees for creators", publisher: "Kickstarter", href: "https://www.kickstarter.com/help/fees?country=US" },
    { label: "Guildframe packages and prices", publisher: "Guildframe", href: "/buy" },
    { label: "Kickstarter consultants for board games", publisher: "Hero Time", href: "https://herotime1.com/academy/marketing/kickstarter-consultants/" },
  ],
  sections: [
    {
      id: "short-answer",
      title: "The short answer: pay for the work you can't do",
      paragraphs: [
        "All four options build a campaign page, usually a video, and a plan for getting backers to it. They differ in who does the work, who manages it and how you pay.",
        "Your time, your budget and the skills you are missing decide which one fits.",
      ],
      visual: {
        kind: "compare",
        title: "Four ways to build a Kickstarter campaign",
        columns: [
          { name: "DIY", points: ["You do all of it", "Cash cost near zero", "Costs you the most time"], verdict: "Best with time and design skills" },
          { name: "Freelancer", points: ["One skill, one person", "Hourly or per project", "You manage the brief and deadlines"], verdict: "Best for filling one gap" },
          { name: "Design studio", points: ["Strategy, page and video together", "One package price", "Ads quoted as extras"], verdict: "Best for a first launch that needs a clear page", highlight: true },
          { name: "Full service agency", points: ["Page, prelaunch, ads and live campaign", "Retainer, commission or both", "Most hands off"], verdict: "Best for larger launches with an ad budget" },
        ],
      },
      takeaway: "DIY saves cash, a freelancer fills one gap, a studio builds the page and video together, and a full service agency runs the whole launch.",
    },
    {
      id: "comparison",
      title: "Side by side: cost drivers, control, speed and risk",
      paragraphs: [
        "We only quote our own prices. For the other options, the table shows what pushes the cost up or down.",
      ],
      table: {
        headers: ["What to compare", "DIY", "Freelancer", "Design studio", "Full service agency"],
        rows: [
          ["What drives cost", "Software and your own hours", "Hours, skill level and number of revisions", "Package scope: page and video, or brand and website too", "Months of work, ad management and any commission"],
          ["Your cash outlay", "Lowest", "Varies by quote", "Guildframe: $2,500 or $3,500", "Highest, plus ad spend"],
          ["Control", "Full", "High: you direct each piece", "Shared: you approve the strategy and each draft", "Lowest: you approve, they run it"],
          ["Speed", "Slowest unless you already have the skills", "Fast for one piece, slow to join many pieces", "Steady: one team on a dated plan", "Depends on the prelaunch length they recommend"],
          ["Main risk", "A page that reads unclearly on a phone", "Pieces that do not fit together", "Choosing a studio when you need daily ads run", "Paying a share of pledges your own audience brought"],
          ["Best for", "Small projects and creators with design skills", "Creators who need one skill", "First time creators who need a clear page and video", "Launches with a real ad budget"],
        ],
      },
      takeaway: "Compare control, speed and risk as well as price. The cheapest cash option often costs the most time.",
    },
    {
      id: "decision-flow",
      title: "A decision flow for your launch",
      paragraphs: [
        "Answer these four questions in order. Stop at the first answer that sends you to an option.",
      ],
      visual: {
        kind: "flow",
        title: "Agency, studio, freelancer or DIY?",
        start: "You need a Kickstarter page and a plan to launch it",
        nodes: [
          { question: "Do you have the time and skills to write, design and set up the page yourself?", yes: "DIY, then test the page on strangers before launch", no: "Go on" },
          { question: "Is only one piece missing, such as graphics, copy or the video?", yes: "Hire a freelancer for that piece", no: "Go on" },
          { question: "Do you need prelaunch, ads and the live campaign run for you, with budget to spend on ads?", yes: "Hire a full service agency", no: "Go on" },
          { question: "Do you want strategy, page and video built together for a price agreed up front?", yes: "Hire a design studio", no: "Mix: DIY the parts you can, hire for the rest" },
        ],
        end: "Get the scope, fee and timeline in writing before you pay anyone",
      },
      takeaway: "Work down the flow and stop at the first yes. Our [guide to choosing a Kickstarter agency](/guides/how-to-choose-a-kickstarter-agency) covers what to check next.",
    },
    {
      id: "diy",
      title: "When DIY is the right call",
      paragraphs: [
        "Doing it yourself works when the project is small, you can write plainly and you are comfortable with a design tool. Kickstarter charges nothing to set up a page, so your main cost is time.",
        "The risk is a page that makes sense to you but not to a stranger on a phone. Show the preview to people who have never seen the project and fix every question they ask.",
      ],
      list: [
        "You have several free weeks before launch",
        "You can take clear photos and edit a short video",
        "Your rewards are simple, with few tiers",
        "You will ask strangers to read the preview before you submit",
      ],
      takeaway: "DIY works when you have time and skills. Our [product Kickstarter page guide](/guides/product-kickstarter-page) shows what goes in each section.",
    },
    {
      id: "freelancer",
      title: "When a freelancer is the right call",
      paragraphs: [
        "A freelancer is a good choice when one skill is missing. If your copy is strong but your graphics are weak, hire a designer for the graphics and keep the rest.",
        "You also become the project manager. With a writer, a designer and a video editor, you write three briefs and make sure the pieces match. A clear [campaign brief](/guides/what-to-send-kickstarter-campaign-designer) saves rounds of changes.",
      ],
      visual: {
        kind: "tips",
        title: "Get more from a freelancer",
        tips: [
          { label: "One clear job", text: "Hire for one piece with a defined list of files." },
          { label: "Write the brief", text: "Send facts, product images and examples you like before work starts." },
          { label: "Agree revisions", text: "Put the number of revision rounds in writing." },
          { label: "Own the files", text: "Ask for editable source files at the end." },
        ],
      },
      takeaway: "Hire a freelancer to fill one gap, and plan to manage the project yourself.",
    },
    {
      id: "studio-or-agency",
      title: "When a studio or a full service agency is the right call",
      paragraphs: [
        "A design studio suits a first launch where the page and video need to tell one clear story. At Guildframe, Umair and his team plan the strategy, then build the campaign page and video together. Creator Launch is $2,500; Founder Launch is $3,500 and adds branding and a website. Ad management, prelaunch emails and live campaign management are quoted as extras. Both packages are set out on our [Kickstarter launch services](/kickstarter-launch-services) page.",
        "A full service agency suits a launch where paid ads will bring most of the backers and you have budget for them. Expect a retainer, a commission on pledges or both, with ad spend on top. Our [Kickstarter agency cost guide](/guides/kickstarter-agency-cost) shows the published ranges.",
      ],
      visual: {
        kind: "compare",
        title: "Studio or full service agency?",
        columns: [
          { name: "Design studio", points: ["Strategy, page and video", "Price agreed before work starts", "You run or hire for ads"], verdict: "Guildframe: $2,500 or $3,500", highlight: true },
          { name: "Full service agency", points: ["Page, prelaunch funnel, ads and live management", "Retainer, commission or both", "Ad spend on top"], verdict: "Priced by months and results" },
        ],
        caption: "Guildframe prices from our packages. Agency pricing varies; see our agency cost guide for published ranges.",
        source: "Guildframe packages, December 2026",
      },
      takeaway: "Choose a studio for the page and video, and a full service agency when ads will carry the launch. See [Guildframe campaign design](/campaign-design) or [compare our two packages](/buy).",
      source: 1,
    },
    {
      id: "verdict",
      title: "Verdict by situation",
      paragraphs: [
        "Find the row closest to your situation. If two rows fit, pick the one that matches your biggest gap.",
      ],
      table: {
        headers: ["Your situation", "Best fit", "Why"],
        rows: [
          ["Small project, simple rewards, time to spare", "DIY", "The page is short and you can test it on friends"],
          ["Strong copy, weak graphics", "Freelancer", "One skill is missing, so hire for that skill"],
          ["Good product footage, no time to build the page", "Design studio", "Strategy, page and video built together from your footage"],
          ["New brand with no logo or website yet", "Design studio with branding", "Founder Launch adds branding and a website to the page and video"],
          ["Large ad budget and no time to run ads", "Full service agency", "Daily ad management is the main job"],
          ["Little cash before launch, proven demand", "Commission agency, carefully", "You pay later, but get attribution rules in writing"],
          ["Relaunching after a missed goal", "Design studio or DIY with feedback", "Fix the page and the offer before spending on ads"],
        ],
      },
      takeaway: "Match the help to your biggest gap. Most first time creators need a clear page and video before they need an ad team.",
    },
    {
      id: "mix",
      title: "You can mix the options",
      paragraphs: [
        "Plenty of creators run their own prelaunch emails and hire for the page, or build the page themselves and hire a freelancer for the video. Hero Time's consultant list puts independent crowdfunding consultants at about $20 to $75 an hour, which suits a creator who wants advice while doing the work.",
        "Whatever you pick, Kickstarter's fee is the same: 5% of the funds raised, plus payment processing of 3% and $0.30 per pledge of $10 or more on a US project, charged only if you fund.",
      ],
      takeaway: "Mix DIY, freelancers and a studio as your budget allows. Kickstarter's 5% fee and processing apply either way.",
      source: 2,
    },
  ],
  faqs: [
    { question: "Should I hire a Kickstarter agency or a freelancer?", answer: "Hire a freelancer if only one skill is missing and you can manage the project. Hire an agency or design studio if you want the strategy, page and video built together, or a full service agency if you also need ads and the live campaign run for you." },
    { question: "Can I run a Kickstarter campaign myself?", answer: "Yes. Kickstarter charges nothing to set up a page, so DIY costs mainly time. It works best for small projects with simple rewards, when you can write clearly and test the page on people who do not know the project." },
    { question: "Is a design studio the same as a Kickstarter marketing agency?", answer: "No. A design studio like Guildframe plans and builds the campaign page and video. A marketing agency usually also runs prelaunch, ads and the live campaign, and often charges monthly or takes a share of pledges." },
    { question: "What is the cheapest way to launch on Kickstarter?", answer: "DIY has the lowest cash cost, but it costs the most time and carries the most risk of an unclear page. Kickstarter's 5% fee and payment processing apply to every option." },
    { question: "How much does Guildframe cost compared with an agency?", answer: "Creator Launch is $2,500 for the strategy, campaign page and video. Founder Launch is $3,500 and adds branding and a website. Ads, prelaunch emails and live campaign management are quoted separately. Our [agency cost guide](/guides/kickstarter-agency-cost) compares published agency prices." },
  ],
};
