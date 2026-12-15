import type { LaunchGuide } from "../launch-guides";
import { contentDates } from "../content-dates";

const date = contentDates.seoRefreshDecember;

export const guide: LaunchGuide = {
  published: date,
  updated: contentDates.seoFixDecember,
  slug: "what-happens-after-indiegogo-is-funded",
  title: "What Happens After Your Indiegogo Campaign Is Funded?",
  seoTitle: "When Does Indiegogo Pay Out? Payout Timing After Funding",
  description: "Indiegogo pays out weekly on Fridays once backer payments settle, 3 to 5 business days after charging. See payout dates, Express rules and next steps.",
  tag: "After funding",
  answer: "Indiegogo pays regular campaigns weekly: backer payments reach your Adyen account three to five business days after they are charged, and the payout goes out on the next Friday, landing in your bank that Friday or the following Monday. A campaign that ends on a Thursday usually sees its first payout eight days later. Payments that failed and were retried arrive in later transfers, and Express campaigns can start paying out during the campaign. Check the next payout under Finances before committing to a supplier deposit, then plan the Late Pledge or Pledge Manager stage.",
  relatedSlugs: ["kickstarter-vs-indiegogo", "pledge-managers-compared", "kickstarter-shipping-physical-products", "manufacturing-quotes-before-kickstarter", "kickstarter-fees"],
  servicePath: "/post-campaign-support",
  serviceLabel: "Post campaign support for funded projects",
  sources: [
    { label: "Fees", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/596-fees" },
    { label: "Getting started with crowdfunding", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/494-getting-started-with-crowdfunding" },
    { label: "What are instant payments and how do they work on Indiegogo?", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/554-what-are-instant-payments-and-how-do-they-work-on-indiegogo" },
    { label: "Creator Guidelines", publisher: "Indiegogo", href: "https://www.indiegogo.com/en/terms/creators" },
    { label: "What changed with the Platform Upgrade?", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/645-what-changed-with-the-platform-upgrade" },
    { label: "Payouts in crowdfunding", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/474-payouts-in-crowdfunding" },
    { label: "Enhanced reconciliation reports", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/608-enhanced-reconciliation-reports" },
    { label: "Backer Guidelines", publisher: "Indiegogo", href: "https://www.indiegogo.com/en/terms/backers" },
    { label: "Indiegogo’s acquisition by Gamefound", publisher: "Gamefound", href: "https://gamefound.com/en/blog/post/gamefound-acquires-indiegogo" },
    { label: "When will I be charged for my pledge?", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/565-when-will-i-be-charged-for-my-pledge" },
    { label: "Regular and Express crowdfunding compared", publisher: "Indiegogo", href: "https://help.indiegogo.com/article/641-express-crowdfunding" },
  ],
  sections: [
    {
      id: "first-days",
      title: "When does Indiegogo pay creators?",
      paragraphs: [
        "For regular campaigns launched after the October 2025 migration, a funding total is only the starting point. Adyen needs time to settle payments. The weekly transfer starts overnight from Thursday into Friday in Central Europe. Your bank may post it on Friday or the following Monday.",
        "Suppose a regular campaign ends on Thursday, March 4, 2027. A card charged that day could settle between Tuesday, March 9 and Thursday, March 11. In this example, the next payout would start on Friday, March 12. Local holidays, verification, refunds and failed payments can change the timing.",
        "Open Project, then Finances. Compare the pending balance with the confirmed balance, the reserve and the next payout. Use the amount and date shown there when scheduling production.",
      ],
      table: {
        headers: ["Regular campaign", "What to verify", "What to do"],
        rows: [
          ["At the deadline", "Which orders have paid?", "Separate pending payments from completed ones"],
          ["Three to five business days after payment", "Has the amount reached Adyen?", "Check confirmed funds and the reserve"],
          ["Next eligible Friday", "What transfer is scheduled?", "Match payout history to the bank receipt"],
          ["Following two weeks", "Did failed cards go through?", "Update paid quantities and later transfers"],
        ],
      },
      source: 5,
    },
    {
      id: "payment-mode",
      title: "Regular and Express campaigns collect money differently",
      paragraphs: [
        "On regular crowdfunding projects, standard card payments are charged after funding succeeds. A backer choosing an instant payment pays at checkout. If a regular project misses its target, instant payments are refunded. A failed single payment can be retried for up to two weeks after the deadline.",
        "Express projects confirm orders at checkout. They can collect shipping and addresses immediately and begin paying the creator during the campaign once onboarding is complete. With Stretch Pay, check the remaining installments before shipping an order.",
      ],
      table: {
        headers: ["Question", "Regular crowdfunding", "Express crowdfunding"],
        rows: [
          ["When is payment due?", "After success, with an instant payment option", "At checkout, with installments available"],
          ["When is shipping collected?", "Usually later, depending on your setup", "At checkout by default"],
          ["When can payouts start?", "After funding", "During the campaign after verification"],
        ],
      },
      source: 10,
    },
    {
      id: "stages",
      title: "Funded, Late Pledge, Pledge Manager: the stages after funding",
      paragraphs: [
        "For regular crowdfunding, plan your next stages in the project timeline. If you skip Late Pledge, you can go straight from Funded into review for Pledge Manager.",
        "Indiegogo reviews a project between key stages, for example from Funded to Late Pledge or Pledge Manager, and from Late Pledge to Pledge Manager. Build that review into your plan rather than promising backers a survey date you do not control.",
        "Late Pledge is where InDemand went. It takes new pledges and upgrades after the campaign, before shipping costs are set. The Pledge Manager then collects shipping details and fees and can keep taking new orders. Check your campaign settings before asking for details that backers have already provided.",
      ],
      visual: {
        kind: "timeline",
        title: "An Indiegogo project after funding moves through reviewed stages",
        events: [
          { when: "Campaign ends", label: "Funded", detail: "Check settled payments and pending orders" },
          { when: "After a review", label: "Late Pledge, optional", detail: "New pledges and upgrades, no shipping yet" },
          { when: "After a review", label: "Pledge Manager", detail: "Addresses, choices and shipping collected", highlight: true },
          { when: "Following months", label: "Production and delivery", detail: "Samples, freight, fulfillment, updates" },
        ],
        caption: "Stage names from Indiegogo's help center. Review and production timing depend on your project.",
        source: "Indiegogo help center, checked December 2, 2026",
      },
      source: 1,
      takeaway: "Allow time for review before each new stage. If you skip Late Pledge, confirm the Pledge Manager date before telling backers when to expect it.",
    },
    {
      id: "money",
      title: "Fees, refunds and payouts after funding",
      paragraphs: [
        "Indiegogo charges 5% on funds collected, plus processing of 3% and 0.20 in the project currency per transaction. New payments in Pledge Manager, including shipping and extras, carry the same fees.",
        "Here is an example in US dollars. With 300 payments of $160, you collect $48,000. The platform fee is $2,400. Processing is $1,440 plus $60 in fixed charges. That leaves $44,100 before reserves, refunds, taxes or production.",
        "Check the reserve and adjustments shown in Finances. A refund, a disputed charge or an installment still outstanding can change the amount available for the next transfer. Record each payout separately before ordering stock.",
      ],
      list: [
        "Match the collected total to orders and refunds.",
        "Confirm when each transfer reached your bank.",
        "Include processing when you charge shipping.",
        "Explain the refund process before you ask backers to confirm orders.",
      ],
      source: 0,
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
        "Keep new store orders separate from backer orders. If you plan a Shopify store, our [Kickstarter to Shopify migration guide](/guides/move-from-kickstarter-to-shopify) explains how to turn rewards into products, and most of it applies to an Indiegogo campaign too. If you want help with backer updates, the Pledge Manager and the store handoff, see our [post campaign support](/post-campaign-support).",
      ],
    },
  ],
  faqs: [
    { question: "When do Indiegogo backers pay?", answer: "A standard card charge on a regular campaign follows successful funding. Instant payments are made at checkout. Express campaigns confirm payment at checkout and may offer installments." },
    { question: "How much does Indiegogo take after funding?", answer: "Indiegogo charges 5% of the collected amount plus payment processing of 3% and 0.20 per transaction in the project currency. New payments in the Pledge Manager carry the same fees." },
    { question: "What happened to Indiegogo InDemand?", answer: "InDemand became the Late Pledge stage in Indiegogo's October 2025 platform upgrade. It takes new pledges and upgrades after the campaign, before shipping is set, and leads into the Pledge Manager." },
    { question: "Can I skip Late Pledge?", answer: "Yes. On a regular campaign you can submit the project for review to move directly from Funded to Pledge Manager." },
    { question: "When will I receive my Indiegogo funds?", answer: "Regular crowdfunding payouts run weekly on Fridays once eligible payments settle in Adyen, usually three to five business days after collection. Verify the next transfer under Finances. Express payouts can start during the campaign." },
    { question: "Can I refund a backer after an Indiegogo campaign?", answer: "Yes. Indiegogo's Backer Guidelines say creators may refund individual pledges after receiving payment, including after the campaign ends and during the Pledge Manager." },
  ],
};
