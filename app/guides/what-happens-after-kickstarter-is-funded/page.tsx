import Link from "next/link";
import {
  ArticleCallout,
  ArticleDefinition,
  ArticleTable,
  SeoArticlePage,
} from "../../components/SeoArticlePage";
import { pageMetadata } from "../../site-config";
import {contentDates} from "../../content-dates";
import { GuideVisual } from "../../components/GuideVisual";

export const metadata = pageMetadata({
  title: "When Does Kickstarter Pay Creators After Funding?",
  description:
    "Kickstarter starts your payout 14 days after a funded campaign ends, then your bank takes 3 to 14 business days. See the week by week steps to shipping.",
  path: "/guides/what-happens-after-kickstarter-is-funded",
  kind: "article",
  publishedTime: "2026-07-18",
  modifiedTime: contentDates.whatHappensAfterKickstarter,
  keywords: [
    "what happens after a Kickstarter project is funded",
    "Kickstarter after funding",
    "what happens when Kickstarter ends",
  ],
});

const faqs = [
  {
    question: "How soon does Kickstarter send the money after funding?",
    answer:
      "Kickstarter collects pledges for 14 calendar days after the deadline, then starts the payout. Kickstarter says it can take another 3 to 14 business days for the funds to appear, depending on your bank. If nothing has arrived 28 days after the end date, check with your bank and then contact Kickstarter Support.",
  },
  {
    question: "When should I open the pledge manager?",
    answer:
      "Once your reward list, shipping prices and survey questions are settled. Kickstarter's Pledge Manager is only available after launch, you end Late Pledges before opening it, its review can take up to 5 business days, and it must stay open for at least 3 weeks.",
  },
  {
    question: "What is new in Kickstarter's Pledge Manager in 2026?",
    answer:
      "The 2026 updates include VAT options, address locking by segment for shipping in waves, multiple tracking numbers, digital reward delivery, backer self serve add ons and creator order editing. A free Kickstarter app for Shopify, listed since July 31, 2026, sends finalized orders to a Shopify store.",
  },
  {
    question: "Can people still buy after a Kickstarter campaign ends?",
    answer:
      "They may be able to use Kickstarter Late Pledges if the creator enabled eligible rewards, place a clearly labeled preorder or buy through the creator's permanent store. Availability, pricing and delivery timing should be consistent across every active route.",
  },
  {
    question: "Should I open a Shopify store immediately after Kickstarter?",
    answer:
      "You can prepare the store immediately, but accept orders only when the products, prices, delivery language, inventory rules and customer support process are accurate. New store orders should remain operationally distinct from backer fulfillment.",
  },
  {
    question: "Does Shopify replace Kickstarter or a pledge manager?",
    answer:
      "No. Kickstarter remains the campaign and backer communication record. A pledge manager can handle surveys, upgrades and fulfillment information. Shopify is the permanent catalog and checkout for ongoing commerce.",
  },
];

export default function WhatHappensAfterKickstarterPage() {
  return (
    <SeoArticlePage
      slug="what-happens-after-kickstarter-is-funded"
      category="After Kickstarter funding"
      title="What Happens After Your Kickstarter Is Funded?"
      description="Kickstarter starts your payout 14 days after a funded campaign ends, then your bank takes 3 to 14 business days. See the week by week steps to shipping."
      answer="Kickstarter collects pledges for 14 calendar days after a funded campaign ends, then starts the payout, which can take another 3 to 14 business days to reach your bank. The next three steps are to reconcile the collected total against fees and costs, open a pledge manager for backer choices and addresses, and lock production quantities with your manufacturer. Keep any late pledges or store sales on separate records from backer orders."
      published="2026-07-18"
      updated={contentDates.whatHappensAfterKickstarter}
      readTime="9 minute read"
      faqs={faqs}
      related={[
        { href: "/guides/kickstarter-fees", label: "Kickstarter fees and when cards are charged" },
        { href: "/guides/kickstarter-shipping-physical-products", label: "Shipping and fulfillment for physical products" },
        { href: "/guides/manufacturing-quotes-before-kickstarter", label: "Manufacturing quotes before you launch" },
        { href: "/guides/pledge-managers-compared", label: "Pledge managers compared" },
        { href: "/guides/what-happens-after-indiegogo-is-funded", label: "What happens after an Indiegogo campaign funds" },
        { href: "/guides/kickstarter-campaign-timeline", label: "The full Kickstarter campaign timeline" },
      ]}
      sources={[
        {
          label: "If my project is successfully funded, how do I receive my funds?",
          publisher: "Kickstarter Support",
          href: "https://help.kickstarter.com/en-us/articles/16236545-if-my-project-is-successfully-funded-how-do-i-receive-my-funds",
        },
        {
          label: "How can I use the downloaded backer report?",
          publisher: "Kickstarter Support",
          href: "https://help.kickstarter.com/hc/en-us/articles/115005135894-How-can-I-use-the-downloaded-backer-report",
        },
        {
          label: "Late Pledges Common Questions",
          publisher: "Kickstarter Support",
          href: "https://help.kickstarter.com/hc/en-us/articles/24875599658779-Late-Pledges-Common-Questions",
        },
        {
          label: "How do I use Kickstarter's Pledge Manager?",
          publisher: "Kickstarter Help Center",
          href: "https://help.kickstarter.com/en-us/articles/16236383-how-do-i-use-kickstarter-s-pledge-manager",
        },
        {
          label: "Kickstarter release notes",
          publisher: "Kickstarter",
          href: "https://start.kickstarter.com/kickstarter-release-notes",
        },
        {
          label: "Kickstarter app listing",
          publisher: "Shopify App Store",
          href: "https://apps.shopify.com/kickstarter",
        },
        {
          label: "How to transition from Kickstarter to Shopify",
          publisher: "Shopify",
          href: "https://www.shopify.com/au/blog/how-to-transition-from-kickstarter-to-shopify",
        },
        {
          label: "General checklist for starting a new Shopify store",
          publisher: "Shopify Help Center",
          href: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/new-to-shopify-checklists/general-checklist",
        },
      ]}
      toc={[
        { id: "first-days", label: "What happens first" },
        { id: "backers", label: "Backer data and communication" },
        { id: "pledge-manager-2026", label: "Pledge manager in 2026" },
        { id: "fulfillment", label: "Production and fulfillment" },
        { id: "sales", label: "Ways to keep selling" },
        { id: "store", label: "When to build the store" },
        { id: "roadmap", label: "Post funding roadmap" },
        { id: "choose-order-owner", label: "Who owns the backer order" },
        { id: "help", label: "Get help after funding" },
        { id: "faq", label: "Quick answers" },
      ]}
    >
      <ArticleTable
        caption="The first weeks after a funded Kickstarter, week by week"
        headers={["When", "What Kickstarter does", "What you do"]}
        rows={[
          ["Deadline day", "Starts charging backers' cards", "Post a thank you update that says when surveys will come"],
          ["Weeks 1 and 2", "Gives backers 7 days to fix a failed standard pledge", "Reconcile collected and dropped pledges, settle rewards, shipping prices and survey questions"],
          ["End of week 2", "Initiates the payout to one bank account", "Rebuild the budget on the collected total after fees"],
          ["Weeks 3 and 4", "Funds land within 3 to 14 business days", "Submit the pledge manager, which can take up to 5 business days to review"],
          ["Weeks 4 to 8", "Pledge manager stays open at least 3 weeks", "Collect addresses and add ons, prepare the store, confirm the factory order"],
          ["After the pledge manager closes", "Exports final backer orders", "Lock quantities, start production and book freight"],
        ]}
      />
      <p>
        If nothing reaches your bank two weeks after the payout starts, Kickstarter asks you to check with your bank first, with the payout date and amount, and then contact its Support team.
        Running this stage with a store launch in the same months? Our <Link href="/post-campaign-support">post campaign support</Link> covers backer updates, the pledge manager and the store handoff.
      </p>

      <ArticleCallout>
        <strong>Example payout calendar.</strong> If your campaign ends on Monday, February 1, 2027 at noon,{" "}
        <a href="https://help.kickstarter.com/en-us/articles/16236545-if-my-project-is-successfully-funded-how-do-i-receive-my-funds">Kickstarter initiates the payout</a>{" "}
        on Monday, February 15 at noon. Your bank may need another 3 to 14 business days. Leave room for bank holidays before scheduling the factory deposit.
      </ArticleCallout>

      <ArticleDefinition term="After Kickstarter funding">
        The period after a successful campaign closes, when the project moves
        from pledges into payment collection, backer operations, production,
        fulfillment and longer term commerce.
      </ArticleDefinition>

      <h2 id="first-days">What happens in the first days after funding</h2>
      <p>
        Kickstarter begins collecting the pledged amounts when a successfully
        funded campaign ends. Some payments can fail, so the backer report and
        collected total may change while Kickstarter asks affected backers to
        resolve payment problems. For installment dates and a reminder you can send, see{" "}
        <Link href="/guides/when-does-kickstarter-charge">when Kickstarter charges backers</Link>.
      </p>
      <p>
        Kickstarter says it spends a 14 calendar day window after the deadline
        collecting and processing pledges, then initiates the payout. It can take
        another 3 to 14 business days for the money to appear, depending on your
        bank. So treat the final collected amount, not the public campaign total,
        as the basis for production and cash flow decisions.
      </p>
      <GuideVisual
        data={{
          kind: "timeline",
          title: "The first month after funding runs on Kickstarter's clock",
          events: [
            { when: "Day 0", label: "Campaign ends", detail: "Kickstarter starts charging pledges" },
            { when: "Days 1 to 14", label: "Collection window", detail: "Backers with failed payments are asked to fix them" },
            { when: "Day 14", label: "Payout initiated", detail: "One transaction to one bank account", highlight: true },
            { when: "3 to 14 business days later", label: "Funds arrive", detail: "Timing depends on your bank" },
            { when: "Day 28", label: "Still nothing?", detail: "Check your bank, then contact Kickstarter" },
            { when: "When rewards are settled", label: "Pledge manager opens", detail: "Review up to 5 business days, open 3 weeks or more" },
            { when: "Following months", label: "Production and delivery", detail: "Samples, freight, fulfillment, updates" },
          ],
          caption: "Calendar days after the campaign deadline unless marked. Production timing depends on your suppliers.",
          source: "Kickstarter Help Center, checked December 15, 2026",
        }}
      />
      <ArticleCallout>
        <strong>Do not spend against the headline total too early.</strong> First
        reconcile collected pledges, platform fees, payment processing, tax,
        production, freight, fulfillment and contingency. The{" "}
        <Link href="/guides/kickstarter-fees#fee-calculator">Kickstarter fee calculator</Link>{" "}
        estimates the platform and processing deductions from your collected total.
      </ArticleCallout>

      <h2 id="backers">Collect backer choices and delivery details</h2>
      <p>
        Once the project has ended successfully, the creator can use the backer
        report and the selected survey or pledge manager workflow to organize
        reward choices, add ons, shipping destinations and fulfillment status.
        Kickstarter notes that report data can continue changing as backers
        complete surveys, update addresses or receive refunds. Use the{" "}
        <Link href="/guides/kickstarter-backer-survey">backer survey worksheet</Link> to check which editions need a size, language or delivery address.
      </p>
      <ol>
        <li><strong>Confirm the final pledge records.</strong> Separate collected and dropped pledges before ordering inventory.</li>
        <li><strong>Choose the backer workflow.</strong> Decide where surveys, upgrades, address changes and shipping payments will be handled.</li>
        <li><strong>Publish a clear update.</strong> Tell backers what happens next, when you need information and where support questions should go.</li>
        <li><strong>Protect personal data.</strong> Use backer information for the permitted campaign and fulfillment purpose; do not assume it grants marketing consent.</li>
      </ol>

      <h2 id="pledge-manager-2026">What Kickstarter&apos;s Pledge Manager does in 2026</h2>
      <p>
        Kickstarter opened its own Pledge Manager to all creators in May 2025, and it
        handles surveys, add ons, shipping charges and tax in one place. There is
        no upfront cost, and Kickstarter deducts its usual fees from payments made
        there. It opens only after your project has launched, you end Late Pledges
        before opening it, and it must stay open for at least 3 weeks.
      </p>
      <p>
        The 2026 updates matter for tabletop fulfillment in particular. Here are the
        ones worth checking first for a funded game.
      </p>
      <GuideVisual
        data={{
          kind: "checklist",
          title: "Six 2026 Pledge Manager features worth checking before you open it",
          groups: [
            {
              name: "Shipping",
              items: [
                "Lock addresses by segment to ship in waves (June 1)",
                "Add several tracking numbers to one pledge (March 31)",
                "Send finalized orders to Shopify with Kickstarter's free app (July 31)",
              ],
            },
            {
              name: "Orders and tax",
              items: [
                "Let backers add add ons after submitting (August 20)",
                "Edit a backer's order yourself (October 28)",
                "Choose how VAT is handled, including whether Kickstarter collects it (April 13)",
              ],
            },
          ],
          caption: "Dates are 2026 release dates.",
          source: "Kickstarter release notes and the Shopify App Store listing",
        }}
      />
      <p>
        If you plan to fulfill from Shopify, our page on the <Link href="/kickstarter-to-shopify">Shopify Kickstarter app and order sync</Link> explains what the app sends across and what you still set up by hand.
        Kickstarter&apos;s tool is not the only option. Our <Link href="/guides/backerkit-vs-shopify-vs-gamefound">BackerKit vs Shopify vs Gamefound comparison</Link> shows
        when an outside pledge manager or a store makes more sense. Funded on Indiegogo instead? The steps and payout rules differ, so see <Link href="/guides/what-happens-after-indiegogo-is-funded">what happens after an Indiegogo campaign is funded</Link>.
      </p>

      <h2 id="fulfillment">Produce and deliver the rewards</h2>
      <p>
        After funding, finalize files, place production orders, inspect samples, arrange freight and collect missing delivery details. Keep a record of each reward, extra, quantity, address and fulfillment status. For a physical product, our <Link href="/guides/kickstarter-shipping-physical-products">shipping and fulfillment guide</Link> covers carriers, regions and packing, and the <Link href="/guides/manufacturing-quotes-before-kickstarter">manufacturing quotes guide</Link> lists what to confirm with the factory before you place the order.
      </p>
      <ArticleTable
        caption="The post funding operating sequence"
        headers={["Stage", "Creator responsibility", "Backer message"]}
        rows={[
          ["Payment collection", "Reconcile collected and dropped pledges", "Explain when the next update will arrive"],
          ["Survey or pledge manager", "Collect choices, addresses, shipping and approved upgrades", "Give one clear action and deadline"],
          ["Production", "Lock quantities, files, suppliers and quality checks", "Share material changes, not artificial activity"],
          ["Freight and fulfillment", "Track inbound inventory and reward dispatch", "State realistic regional timing"],
          ["Completion", "Resolve exceptions, replacements and remaining support", "Confirm delivery and ongoing contact routes"],
        ]}
      />

      <h2 id="sales">Three ways to keep selling after Kickstarter</h2>
      <p>
        People can discover the campaign after it closes, and existing backers may
        want upgrades or additional products. The right sales route depends on the
        promise being made.
      </p>
      <ArticleTable
        caption="Post Kickstarter sales routes"
        headers={["Route", "Use it for", "Avoid it when"]}
        rows={[
          ["Kickstarter Late Pledges", "Extending eligible campaign rewards", "The reward or production allocation is no longer reliable"],
          ["Preorders", "Selling a defined future product with clear timing", "The contents or delivery window are still too uncertain"],
          ["Shopify store", "Building a permanent catalog and buying process", "New retail orders cannot be separated from backer fulfillment"],
        ]}
      />
      <p>
        The detailed
        <Link href="/guides/kickstarter-late-pledges-vs-shopify"> selling after Kickstarter comparison</Link> explains how to choose between late pledges, preorders and Shopify without presenting conflicting offers.
      </p>

      <h2 id="store">When to build a permanent online store</h2>
      <p>
        Begin preparing the store as soon as product facts and final campaign
        assets are stable. Publishing sales can happen later. Shopify recommends
        organizing products, choosing a suitable theme, configuring tax and
        shipping information, testing orders and finalizing policies before the
        storefront goes public.
      </p>
      <p>
        The permanent store should translate campaign reward logic into customer
        language. Core games, deluxe editions, expansions, bundles and accessories
        need understandable products and collections rather than a copied pledge
        chart.
      </p>
      <p>
        Work through the <Link href="/resources/board-game-shopify-store-checklist">board game Shopify store checklist</Link> before launch, and use the <Link href="/resources/board-game-product-page-checklist">product page checklist</Link> for each game, expansion and bundle.
      </p>
      <ul>
        <li>Reuse final campaign art, product explanations and creator story.</li>
        <li>Separate campaign only rewards from the permanent catalog.</li>
        <li>State preorder or delivery timing beside every purchase action.</li>
        <li>Test checkout, shipping, tax, email and inventory behavior.</li>
        <li>Tell backers whether the store changes anything about their fulfillment.</li>
      </ul>
      <p>
        Use the <Link href="/guides/move-from-kickstarter-to-shopify">Kickstarter to Shopify migration guide</Link> for the complete storefront implementation sequence. Decide whether to build the store yourself or hire a developer after reviewing your catalog and operating requirements. If you build it yourself, the guide to <Link href="/guides/build-a-tabletop-shopify-store-with-ai">building a tabletop Shopify store with AI</Link> shows which parts AI tools speed up and which still need a person to check.
      </p>

      <p>
        For a board game, test the expansion as a separate product. Can a new buyer tell which box they need and when it ships? Our guide to <Link href="/guides/sell-board-game-expansions-add-ons-shopify">selling expansions and add ons on Shopify</Link> covers how to list them, and the <Link href="/shopify-theme-for-board-games">board game Shopify theme setup</Link> shows how we plan the theme around a catalog like this.{" "}
        <Link href="/shopify-theme-for-board-games#free-section" data-analytics-event="game_facts_preview" data-analytics-label="Try Game facts" data-analytics-location="after funding">Try the free Shopify product section</Link>{" "}
        with a sample base game and expansion.
      </p>

      <h2 id="roadmap">Steps after your Kickstarter is funded</h2>
      <ol className="article-checklist">
        <li>Reconcile collected pledges and the final working budget</li>
        <li>Confirm the survey, pledge manager and backer support workflow</li>
        <li>Lock production quantities, specifications and contingency</li>
        <li>Publish a realistic backer communication schedule</li>
        <li>Define whether late pledges or preorders remain available</li>
        <li>Prepare the permanent product catalog and storefront</li>
        <li>Test new order operations before accepting public sales</li>
        <li>Keep backer fulfillment and new retail orders clearly separated</li>
      </ol>
      <p>
        You can prepare the permanent store while fulfillment continues. Open sales when inventory, delivery timing and the process for new orders are ready.
      </p>
<h2 id="choose-order-owner">Choose who owns the backer order</h2><p>An eligible project can use Kickstarter&apos;s native Pledge Manager for backer selections and applicable shipping and tax payments. An external manager may suit a different fulfillment workflow. A permanent retail store handles ongoing sales, but it does not automatically reconcile your existing backer obligations.</p><p>Before choosing, test an existing backer, an upgrade and a new buyer. Confirm which system records each payment and which exports reach your fulfillment partner. See <a href="https://help.kickstarter.com/en-us/articles/16236383-how-do-i-use-kickstarter-s-pledge-manager">Kickstarter&apos;s eligibility and setup guidance</a> and our <Link href="/guides/pledge-managers-compared">pledge manager checklist</Link>.</p>
      <h2 id="help">Get help with the work after funding</h2>
      <p>
        We support funded tabletop creators with backer updates, pledge manager
        content and the handoff to a store. You can run this stage yourself with the
        timeline above. The honest limit is that surveys, production questions and
        backer messages all arrive in the same few weeks, when you also want to be
        talking to your manufacturer.
      </p>
      <aside className="article-callout article-callout--service">
        <strong>Funded, or close to it?</strong>
        <p>
          See our <Link href="/post-campaign-support">post campaign support for funded tabletop games</Link>, then
          share your campaign through <Link href="/buy">our booking page</Link> to agree a scope.
        </p>
      </aside>
    </SeoArticlePage>
  );
}
