import type { LaunchGuide } from "../launch-guides";
import { contentDates } from "../content-dates";

/*
 * Post funding guide for Indiegogo, written December 2, 2026 to mirror
 * /guides/what-happens-after-kickstarter-is-funded. Indiegogo facts come only
 * from the Indiegogo pages listed in sources. Payout timing and the payout
 * reserve were checked on December 2, 2026 against Indiegogo's "Payouts in
 * crowdfunding" (updated October 13, 2026) and "Reserved Funds" articles.
 */
const date = contentDates.seoRefreshDecember;

export const guide: LaunchGuide = {
  published: date,
  updated: date,
  slug: "what-happens-after-indiegogo-is-funded",
  title: "What Happens After Your Indiegogo Campaign Is Funded?",
  seoTitle: "What Happens After an Indiegogo Campaign Funds?",
  description: "What happens after an Indiegogo campaign is funded in 2026: fees, the review between stages, Late Pledge in place of InDemand, the Pledge Manager and payouts.",
  tag: "After funding",
  answer: "Once an Indiegogo campaign is funded, the money backers already paid stays with the project and Indiegogo takes 5% plus payment processing. The project then moves through a review into Late Pledge, which replaced InDemand, and into the Pledge Manager, which every Indiegogo crowdfunding project has to use to collect shipping and confirm orders. After that you produce and ship the rewards.",
  relatedSlugs: ["kickstarter-vs-indiegogo", "pledge-managers-compared", "kickstarter-shipping-physical-products", "manufacturing-quotes-before-kickstarter", "kickstarter-fees"],
  servicePath: "/post-campaign-support",
  serviceLabel: "Post campaign support for funded projects",
  sources: [
    { label: "Fees", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/596-fees" },
    { label: "Getting started with crowdfunding", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/494-getting-started-with-crowdfunding" },
    { label: "What are instant payments and how do they work on Indiegogo?", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/554-what-are-instant-payments-and-how-do-they-work-on-indiegogo" },
    { label: "Creator Guidelines", publisher: "Indiegogo", href: "https://www.indiegogo.com/cs/terms/creators" },
    { label: "What changed with the Platform Upgrade?", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/645-what-changed-with-the-platform-upgrade" },
    { label: "Payouts in crowdfunding", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/474-payouts-in-crowdfunding" },
    { label: "Reserved Funds: Understand Your Payout Reserve", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/766-reserved-funds-understand-your-payout-reserve" },
    { label: "Backer Guidelines", publisher: "Indiegogo", href: "https://www.indiegogo.com/en/terms/backers" },
    { label: "Indiegogo's acquisition by Gamefound", publisher: "Indiegogo", href: "https://support.indiegogo.com/hc/en-us/articles/39600950083988-Indiegogo-s-Acquisition-by-Gamefound" },
  ],
  sections: [
    {
      id: "first-days",
      title: "What happens first when an Indiegogo campaign funds",
      paragraphs: [
        "Indiegogo works differently from Kickstarter at the moment of funding. On Indiegogo's regular fixed funding campaigns, backers pay when they pledge, not when the campaign ends. If the campaign misses its goal, everyone is refunded. If it reaches the goal, the money is already collected.",
        "Indiegogo charges 5% of the collected amount as its platform fee, plus payment processing of 3% and 0.20 per transaction in the project currency. Since the platform upgrade in October 2025, optional backer tips go to the creator rather than to Indiegogo.",
        "So the funded total is close to real money from day one, but it is not yet a delivery plan. Shipping has not been collected, and backers have not confirmed their addresses or final choices.",
      ],
      table: {
        headers: ["Step", "Kickstarter", "Indiegogo"],
        rows: [
          ["When backers pay", "When a funded campaign reaches its deadline", "When they pledge, refunded if the goal is missed"],
          ["Platform fee", "5% plus processing", "5% of the collected amount plus processing"],
          ["Selling after the deadline", "Late Pledges, switched on before the campaign ends", "Late Pledge stage, which replaced InDemand"],
          ["Collecting shipping and addresses", "Kickstarter's Pledge Manager or another tool", "Indiegogo's Pledge Manager, required for every crowdfunding project"],
          ["Payout", "Starts 14 days after the deadline", "Weekly on Fridays, the first about one week after the deadline"],
        ],
      },
      source: 0,
    },
    {
      id: "stages",
      title: "Funded, Late Pledge, Pledge Manager: the stages after funding",
      paragraphs: [
        "Indiegogo now runs on technology from Gamefound, which bought it in 2025, so a project moves through named stages: Upcoming, Crowdfunding, Funded, Late Pledge and Pledge Manager. You can add your planned dates for each stage in the project's timeline settings.",
        "Indiegogo reviews a project between key stages, for example from Funded to Late Pledge or Pledge Manager, and from Late Pledge to Pledge Manager. Build that review into your plan rather than promising backers a survey date you do not control.",
        "Late Pledge is where InDemand went. It takes new pledges and upgrades after the campaign, before shipping costs are set. The Pledge Manager then collects shipping details and fees and can keep taking new orders. Indiegogo's Creator Guidelines say every crowdfunding project on Indiegogo must use the Pledge Manager tool.",
      ],
      visual: {
        kind: "timeline",
        title: "An Indiegogo project after funding moves through reviewed stages",
        events: [
          { when: "Campaign ends", label: "Funded", detail: "Backers have already paid" },
          { when: "After a review", label: "Late Pledge, optional", detail: "New pledges and upgrades, no shipping yet" },
          { when: "After a review", label: "Pledge Manager", detail: "Addresses, choices and shipping collected", highlight: true },
          { when: "Following months", label: "Production and delivery", detail: "Samples, freight, fulfillment, updates" },
        ],
        caption: "Stage names from Indiegogo's help center. Review and production timing depend on your project.",
        source: "Indiegogo help center, checked December 2, 2026",
      },
      source: 1,
      takeaway: "After an Indiegogo campaign funds, plan for two reviews and a required Pledge Manager before anything ships.",
    },
    {
      id: "money",
      title: "Fees, refunds and payouts after funding",
      paragraphs: [
        "Fees carry on after the campaign. New payments collected in the Pledge Manager, such as shipping and add ons, carry 5% plus processing, the same as the campaign.",
        "Refunds work differently by stage. During crowdfunding, Indiegogo says creators can refund only 100% of a pledge, and Indiegogo covers the payment processing fee on that refund. After payment, its Backer Guidelines say creators may refund individual pledges, including after the campaign ends and during the Pledge Manager. Any cancellation or reduction has to be arranged with you directly.",
        "Payouts are weekly. Indiegogo's Payouts in crowdfunding article says backer funds reach your Adyen account three to five business days after they are collected, and the first payout goes out on the Friday after that. Its example: a campaign that ends on Thursday, 2 December pays out first on Friday, 10 December. After that, payouts run every Friday night (CET).",
        "Not everything arrives in the first payout. Indiegogo processes payments for up to two weeks after the campaign ends, so later charges land in later weekly payouts. Depending on your bank, a Friday payout can show on Friday or the following Monday.",
        "Indiegogo also holds a payout reserve for refunds and chargebacks: 5% of your project's net payment volume from the last six months, recalculated every week. Only the confirmed balance above the reserve is paid out, so plan your factory deposit on roughly 95% of what you have collected, not 100%.",
      ],
      list: [
        "Reconcile the collected total against refunds before ordering stock",
        "Plan the factory deposit on weekly payouts over about three weeks, minus the 5% reserve",
        "Price shipping with the 5% plus processing already inside it",
        "Decide your refund policy before the Pledge Manager opens",
      ],
      source: 5,
    },
    {
      id: "fulfillment",
      title: "Produce and deliver the rewards",
      paragraphs: [
        "The rest looks much like any funded campaign. Lock quantities once the Pledge Manager closes, finalize files, inspect samples, book freight and ship. Keep one record of every reward, add on, address and fulfillment status.",
        "For a physical product, our [shipping and fulfillment guide](/guides/kickstarter-shipping-physical-products) covers carriers, regions and packing, and the [manufacturing quotes guide](/guides/manufacturing-quotes-before-kickstarter) lists what to confirm with the factory. Both apply on Indiegogo as well as Kickstarter.",
      ],
      table: {
        headers: ["Stage", "Your job", "What backers need to hear"],
        rows: [
          ["Funded", "Reconcile pledges and refunds", "When the next stage opens"],
          ["Late Pledge", "Decide which rewards stay on sale", "What a late backer gets and when"],
          ["Pledge Manager", "Collect addresses, choices and shipping", "One action and a deadline"],
          ["Production", "Lock quantities, files and quality checks", "Real changes, not filler updates"],
          ["Delivery", "Track freight and dispatch by region", "Realistic regional timing"],
        ],
      },
    },
    {
      id: "selling-on",
      title: "Keep selling after the campaign",
      paragraphs: [
        "Indiegogo's Late Pledge and Pledge Manager stages can keep taking orders after the campaign, so many creators sell there first. A permanent store makes sense once the product, price and delivery timing are stable.",
        "Keep new store orders separate from backer orders. If you plan a Shopify store, our [Kickstarter to Shopify migration guide](/guides/move-from-kickstarter-to-shopify) explains how to turn rewards into products, and most of it applies to an Indiegogo campaign too.",
      ],
    },
  ],
  faqs: [
    { question: "When do Indiegogo backers pay?", answer: "On a regular fixed funding campaign, backers pay when they pledge. If the campaign misses its goal, they are refunded. Kickstarter is different: cards are charged only when a funded campaign reaches its deadline." },
    { question: "How much does Indiegogo take after funding?", answer: "Indiegogo charges 5% of the collected amount plus payment processing of 3% and 0.20 per transaction in the project currency. New payments in the Pledge Manager carry the same fees." },
    { question: "What happened to Indiegogo InDemand?", answer: "InDemand became the Late Pledge stage in Indiegogo's October 2025 platform upgrade. It takes new pledges and upgrades after the campaign, before shipping is set, and leads into the Pledge Manager." },
    { question: "Do I have to use Indiegogo's Pledge Manager?", answer: "Yes. Indiegogo's Creator Guidelines say every crowdfunding project on Indiegogo must use the Pledge Manager tool, because it is part of the process." },
    { question: "When will I receive my Indiegogo funds?", answer: "Indiegogo pays out weekly, on Fridays. Funds reach your Adyen account three to five business days after collection and the first payout goes on the next Friday, about a week after a campaign ends. Payments can still be processed for up to two weeks after the end, and Indiegogo keeps a reserve of 5% of your last six months of net payment volume for refunds and chargebacks." },
    { question: "Can I refund a backer after an Indiegogo campaign?", answer: "Yes. Indiegogo's Backer Guidelines say creators may refund individual pledges after receiving payment, including after the campaign ends and during the Pledge Manager." },
  ],
};
