import Link from "next/link";
import { TrustPage } from "../components/TrustPage";
import { OfferArt } from "../components/studio/OfferArt";
import { Icon, Roll } from "../components/chrome/Icon";
import { JsonLd } from "../components/JsonLd";
import { absoluteUrl, pageMetadata } from "../site-config";
import { contentDates } from "../content-dates";
import { GuideVisual } from "../components/GuideVisual";
import { storeFaqs } from "../buyer-answers";

export const metadata = pageMetadata({
  title: "Done for You Shopify Store Build After Kickstarter",
  description:
    "Hire Guildframe to build a Shopify store after Kickstarter, Indiegogo or Gamefound. Get a quote based on your catalog and keep ownership of the store.",
  path: "/done-for-you-shopify-store",
});

export default function Page() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Done for You Shopify Store Build After Kickstarter",
        url: absoluteUrl("/done-for-you-shopify-store"),
        dateModified: contentDates.doneForYouShopifyStore,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: storeFaqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": absoluteUrl("/done-for-you-shopify-store#breadcrumb"),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "After your campaign", item: absoluteUrl("/done-for-you-shopify-store") },
        ],
      }} />
      <TrustPage
        variant="offer"
        label="After your campaign"
        title="Plan a Shopify store after crowdfunding"
        heading={<><span className="w-line"><span>Plan a Shopify store</span></span> <span className="w-line"><span><em>after crowdfunding</em></span></span></>}
        art={<OfferArt kind="shop" />}
        actions={<>
          <a className="w-btn w-btn--coral" href="#start-project" data-service-interest="Shopify planning and setup" data-analytics-event="service_interest" data-analytics-label="Discuss my Shopify store" data-analytics-location="store planning hero"><Roll>Discuss my store handoff</Roll><Icon name="arrow" /></a>
          <Link className="w-link" href="/resources/board-game-shopify-store-checklist">Store checklist</Link>
        </>}
        description="Umair and his team plan and set up Shopify stores for creators after a Kickstarter, Indiegogo or Gamefound campaign, so backer rewards and new orders run through one shop. We quote each store on its own once we have seen your products, and it lives in your own Shopify account."
        updated={contentDates.doneForYouShopifyStore}
      >
        <section>
          <h2>App, checklist or store build: pick your route</h2>
          <p>
            This page is for hiring a store build. If you only need backer orders
            in Shopify, or want to build the store yourself, one of the other two
            routes is quicker and free.
          </p>
          <GuideVisual
            data={{
              kind: "compare",
              title: "Three routes from a funded campaign to a Shopify store",
              columns: [
                { name: "Connect the app", points: ["You already have a store with products", "You want finalized Pledge Manager orders in Shopify", "Free Kickstarter app; you do the setup"], verdict: "Read the Kickstarter Shopify app page" },
                { name: "Use the checklist", points: ["You are building the store yourself", "You want a list of checks before opening", "Free to use; no brief needed"], verdict: "Use the board game store checklist" },
                { name: "Hire a store build", points: ["You want the catalog, pages and theme set up for you", "Your catalog has editions, expansions or bundles", "Quoted on its own; the store stays in your account"], verdict: "Send a store brief from this page", highlight: true },
              ],
              source: "Guildframe store planning scope",
            }}
          />
          <p>
            <Link href="/kickstarter-to-shopify">See what the Kickstarter Shopify app syncs</Link>,{" "}
            <Link href="/resources/board-game-shopify-store-checklist">use the free store checklist</Link>{" "}
            or <a href="#start-project" data-service-interest="Shopify planning and setup" data-analytics-event="service_interest" data-analytics-label="Discuss my Shopify store" data-analytics-location="store planning routes">discuss a store build</a>.
          </p>
        </section>
        <section>
          <h2>Choose the help you need</h2>
          <p>
            You may need a store build, help adapting campaign content, or a
            handoff your own developer can use. Start with the catalog and
            remaining work. The brief confirms which tasks Guildframe handles,
            which stay with your team and what needs another supplier.
          </p>
          <p>
            <a href="#start-project" data-service-interest="Shopify planning and setup" data-analytics-event="service_interest" data-analytics-label="Discuss my Shopify store" data-analytics-location="store planning">Discuss my store handoff</a>{" "}
            or start with the free{" "}
            <Link href="/resources/board-game-shopify-store-checklist">board game Shopify store checklist</Link>.
          </p>
          <p>
            Already have a board game store?{" "}
            <Link href="/shopify-theme-for-board-games#free-section" data-analytics-event="game_facts_preview" data-analytics-label="Try Game facts" data-analytics-location="store planning">Preview the free Shopify section</Link>{" "}
            and see how your product page could show game length, expansion requirements and shipping.
          </p>
          <GuideVisual
            data={{
              kind: "steps",
              title: "Nothing gets built until the brief and scope are agreed",
              steps: [
                { label: "Send the brief", detail: "Campaign link, product list, artwork and target date." },
                { label: "Agree the scope", detail: "Pages, products, apps and who does what." },
                { label: "Build and map", detail: "Products first, then rewards if backer orders sync." },
                { label: "Review on a phone", detail: "Real products, cart, checkout and delivery wording." },
                { label: "You approve and open", detail: "With access, files and notes handed over." },
              ],
              source: "Guildframe store planning process",
            }}
          />
        </section>
        <section>
          <h2>Prepare a useful store brief</h2>
          <ul>
            <li>Your campaign or current store link and its present stage.</li>
            <li>Products, editions, expansions, bundles and digital files, including prices and stock status.</li>
            <li>Final artwork, product facts, rules and approved campaign copy.</li>
            <li>Required pages, apps, integrations and any preferred theme.</li>
            <li>Confirmed shipping regions, preorder terms and the person responsible for fulfillment.</li>
            <li>Your target opening date, budget and the tasks your team will handle.</li>
          </ul>
          <p>
            Mark unfinished decisions clearly. A product with an unconfirmed
            delivery date needs a different sales plan from stock ready to ship.
            The <Link href="/guides/kickstarter-to-shopify-launch-timeline">launch timeline</Link>{" "}
            helps order the work around those decisions, and{" "}
            <Link href="/guides/sell-board-game-expansions-add-ons-shopify">selling expansions, add ons and bundles on Shopify</Link>{" "}
            settles which items become products, variants or bundles.
          </p>
        </section>
        <section>
          <h2>Agree the work before the build</h2>
          <p>
            A separate store proposal should name the products and pages, theme
            customization, content entry, app setup and testing it covers. Confirm
            the review process, editable files, account handoff and support period.
            Agree the price and timing after the requirements are reviewed.
          </p>
          <p>
            Keep Shopify subscriptions, paid themes, apps and other supplier costs
            visible in the budget. Your production and fulfillment team confirms
            inventory, delivery, tax and shipping facts; the store needs accurate
            inputs before it can communicate them.
          </p>
          <p>
            Compare <Link href="/guides/best-shopify-themes-for-board-games">Shopify themes for board games</Link>{" "}
            and <Link href="/guides/shopify-developer-vs-diy-theme">hiring a developer versus building yourself</Link>{" "}
            if you are still choosing the route. For what a board game store
            project covers, from the catalog plan to theme setup, see{" "}
            <Link href="/shopify-theme-for-board-games">board game Shopify store setup</Link>.
          </p>
        </section>
        <section>
          <h2>Check the complete buying path</h2>
          <p>
            Test a real base game, edition choice and compatible expansion on a
            phone and desktop. Confirm the cart, delivery wording, shipping
            coverage, payment settings and notifications. Check how the order
            reaches the person or provider who fulfils it.
          </p>
          <p>
            Each product page is checked against the{" "}
            <Link href="/resources/board-game-product-page-checklist">board game product page checklist</Link>{" "}
            before review.
          </p>
          <p>
            If backer rewards will ship through the store, Kickstarter&apos;s
            official Shopify app, listed on July 31, 2026, matches each reward to
            products and variants that already exist. So we build the catalog
            before the first sync and test one backer order item by item.
          </p>
          <p>
            Keep original backer rewards separate from new store orders. The{" "}
            <Link href="/guides/move-from-kickstarter-to-shopify">Kickstarter to Shopify migration guide</Link>{" "}
            covers that handoff. The store opens after the agreed checks pass and
            you approve publication.
          </p>
        </section>
        <section>
          <h2>Who a store project is for</h2>
          <p>
            Creators who have funded a campaign, or are about to, and want one
            place to keep selling the game, product or book. You have final
            artwork, a product list and someone to handle shipping.
          </p>
          <p>
            It isn&apos;t the right fit for a large store that needs custom
            apps, a warehouse integration or ongoing ad management. And you
            aren&apos;t buying a theme: we scope the work to your catalog.
          </p>
          <p>
            We designed two Kickstarter pages for the team behind{" "}
            <Link href="/work/racebox">RaceBox and RaceBox Micro</Link>.
            Their campaigns drew 225 and 1,013 backers respectively. For a store,
            we’d start with the same question those pages had to answer. Which
            version should a customer choose?
          </p>
        </section>
        <section>
          <h2>Questions about a store project</h2>
          {storeFaqs.map(f => (
            <div key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>
        <section>
          <h2>Need the wider campaign handoff?</h2>
          <p>
            <Link href="/post-campaign-support">Post campaign support</Link>{" "}
            can cover backer communication, pledge manager content and late pledge
            assets alongside a separately scoped store project. Share the campaign
            link and outstanding task list through the enquiry form below.
          </p>
        </section>
      </TrustPage>
    </>
  );
}
