import Link from "next/link";
import { ArticleCallout, ArticleTable, SeoArticlePage } from "../../components/SeoArticlePage";
import { GuideVisual } from "../../components/GuideVisual";
import { pageMetadata } from "../../site-config";
import { contentDates } from "../../content-dates";

export const metadata = pageMetadata({
  title: "Board Game Shopify Product Page Checklist",
  description:
    "Check one board game Shopify product page zone by zone, and turn campaign sections into product page copy: price, edition, delivery, fit facts and contents.",
  path: "/resources/board-game-product-page-checklist",
  kind: "article",
  publishedTime: "2026-07-17",
  modifiedTime: contentDates.productPageChecklist,
  keywords: [
    "board game product page",
    "what should a board game product page include",
    "board game Shopify product page",
    "Shopify product page checklist",
    "Kickstarter page to Shopify product page",
  ],
});

const faqs = [
  {
    question: "What should a board game product page include?",
    answer:
      "Price, edition choice and delivery timing on the first screen. Then the gallery, player count and play time, the full contents list, proof such as reviews or campaign results, and the shipping and returns answers. Every fact should match the box.",
  },
  {
    question: "What belongs on the first screen of a board game product page?",
    answer:
      "The product name, the strongest image, the price, stock or preorder status, the edition selector and the purchase button. Player count and play time belong there too when they decide whether the game fits.",
  },
  {
    question: "How many images should a board game product page include?",
    answer:
      "Enough to answer the buyer's questions: the box, the components laid out, the game set up on a table, close details and an edition comparison if there is one. Each image should answer a different question.",
  },
  {
    question: "Should the rules be on the product page?",
    answer:
      "Put a short gameplay explanation on the page and link to the full rules or a how to play video. The aim is to help the decision without pushing the purchase button far down the page.",
  },
  {
    question: "Should I show my Kickstarter funding total on a product page?",
    answer:
      "Yes, if you state it exactly as the campaign page shows it, with the backer count and a link to the campaign. Put it in the proof zone below the contents, not in place of the price or delivery line.",
  },
  {
    question: "What does an expansion product page need that a core game page does not?",
    answer:
      "A line beside the price naming the base game it requires, linked to that product, plus the compatible edition and language. Everything else follows the same seven zones.",
  },
];

export default function BoardGameProductPageChecklistPage() {
  return (
    <SeoArticlePage
      slug="board-game-product-page-checklist"
      path="/resources/board-game-product-page-checklist"
      collectionLabel="Resources"
      collectionHref="/resources"
      schemaType="TechArticle"
      sidebarTitle="Page zones"
      category="Shopify product pages"
      title="Board Game Shopify Product Page Checklist"
      description="One product page, checked from top to bottom. Seven zones in the order a buyer scrolls, a map for moving campaign sections into them, and a first screen template."
      answer="A board game product page should answer, in scroll order: what is it, which edition, when does it ship, who is it for, what is in the box and why trust it. Put the price, edition choice and delivery timing on the first screen, then the gameplay facts, contents list, proof and shipping answers below."
      published="2026-07-17"
      updated={contentDates.productPageChecklist}
      readTime="8 minute reference"
      faqs={faqs}
      sources={[
        { label: "Product details", publisher: "Shopify Help Center", href: "https://help.shopify.com/en/manual/products/details" },
        { label: "Product media", publisher: "Shopify Help Center", href: "https://help.shopify.com/en/manual/products/product-media" },
        { label: "Product page examples", publisher: "Shopify", href: "https://www.shopify.com/blog/product-page" },
        { label: "Product structured data", publisher: "Google Search Central", href: "https://developers.google.com/search/docs/appearance/structured-data/product" },
      ]}
      toc={[
        { id: "zones", label: "The seven zones" },
        { id: "audit", label: "Audit a live product page" },
        { id: "from-campaign", label: "From campaign page to product page" },
        { id: "first-screen", label: "Zone 1: first screen" },
        { id: "gallery", label: "Zone 2: gallery" },
        { id: "fit", label: "Zone 3: fit facts" },
        { id: "contents", label: "Zone 4: box contents" },
        { id: "proof", label: "Zones 5 to 7: proof, delivery, related" },
        { id: "phone", label: "Check it on a phone" },
        { id: "faq", label: "Quick answers" },
      ]}
    >
      <h2 id="zones">The seven zones of a board game product page</h2>
      <p>
        This checklist covers one product page, read from top to bottom. We split
        the page into seven zones because each one answers a different buyer
        question, and the order matches how people scroll. Checking the whole
        store before it opens, including shipping, checkout and search settings?
        Use the{" "}
        <Link href="/resources/board-game-shopify-store-checklist">board game Shopify store checklist</Link>{" "}
        for that, and come back here for each product.
      </p>
      <GuideVisual
        data={{
          kind: "steps",
          title: "Price and delivery come before the story",
          steps: [
            { label: "First screen", detail: "Name, image, price, edition, delivery, button." },
            { label: "Gallery", detail: "Box, components, table, details." },
            { label: "Fit facts", detail: "Players, time, age, mechanics." },
            { label: "Box contents", detail: "Every component, with quantities." },
            { label: "Proof", detail: "Reviews, awards, campaign result." },
            { label: "Delivery and returns", detail: "Regions, timing, damage policy." },
            { label: "Related products", detail: "Expansions and accessories." },
          ],
          source: "Guildframe product page method",
        }}
      />
      <p>
        If a page skips a zone, the buyer usually goes looking for the answer
        somewhere else, often on the old campaign page. That&apos;s the leak this
        checklist closes.
      </p>

      <h2 id="audit">Audit a product page that is already live</h2>
      <p>
        Already selling? Score the page you have before rewriting anything. Open
        it on a phone, logged out, and give each zone 0, 1 or 2 using the test
        in the table. Fix the lowest scores first, starting from the top of the
        page, because a buyer who stalls in zone 1 never sees zone 4.
      </p>
      <ArticleTable
        caption="Board game product page audit: score each zone 0, 1 or 2"
        headers={["Zone", "2 points when", "Common reason for a 0", "First fix"]}
        rows={[
          ["1. First screen", "Price, edition choice, status and delivery timing are visible without scrolling", "Delivery timing only appears in the FAQ or a policy page", "Put one status and delivery line beside the button"],
          ["2. Gallery", "Box, components, table setup and a close detail each have their own image", "Every image is a render of the box from a different angle", "Add a component spread and a table scene"],
          ["3. Fit facts", "Players, play time and age appear together near the top", "The facts sit inside a paragraph of story copy", "Move them into one scannable line or block"],
          ["4. Box contents", "Every component and quantity is listed, by edition", "The list still uses stretch goal names and unlock amounts", "Rewrite it as plain contents per edition"],
          ["5. Proof", "Reviews or the campaign result are stated exactly and attributed", "Generic badges or an unlinked funding claim", "Quote one named source and link the campaign"],
          ["6. Delivery and returns", "Regions, timing and the damaged item policy are on the page or one click away", "Shipping answers only exist on the old campaign page", "Add a short delivery block that links the policy"],
          ["7. Related products", "Expansions and accessories are linked below the contents", "Cross sells sit above the price or are missing", "Move them below zone 4 and link both ways"],
        ]}
      />
      <p>
        A page scoring 12 to 14 needs polish, not a rewrite. Between 7 and 11,
        fix zones 1 and 4 first, because they decide the click and the refund
        risk. Below 7, rebuild the page from the first screen template further
        down. Record the score with the date, change one zone at a time, and
        score again after the change so you know which fix helped.
      </p>

      <h2 id="from-campaign">Move each campaign section into its zone</h2>
      <p>
        Most board game product pages start as a copy of the campaign page. The
        material is good, but it is in the wrong order for someone who has never
        heard of the game. Use this map to move each campaign section into the
        zone where a store buyer looks for it.
      </p>
      <ArticleTable
        caption="Where campaign page sections go on a Shopify product page"
        headers={["Campaign section", "Product page zone", "What changes"]}
        rows={[
          ["Header and pitch", "Zone 1: first screen", "Cut to one sentence on what playing feels like, beside the price and delivery line"],
          ["Reward tiers", "Zone 1 selector and Zone 4 contents", "Tier names become edition names a new buyer understands, each with its own contents list"],
          ["Stretch goals", "Zone 4: box contents", "Unlocked items listed as plain contents, without goal amounts"],
          ["Gameplay section", "Zone 3: fit facts", "A short explanation, with the full rules or a how to play video linked"],
          ["Funding total and backer quotes", "Zone 5: proof", "Stated exactly as published, with the campaign linked"],
          ["Shipping and risks sections", "Zone 6: delivery and returns", "Rewritten as current regions, timing and the damaged item policy"],
          ["Creator story", "Below the contents, or the About page", "Kept, but never above the price"],
          ["Campaign updates and comments", "Not on the product page", "Stay on the campaign"],
        ]}
      />

      <h2 id="first-screen">Zone 1: the first screen decides the click</h2>
      <p>
        On a phone, the first screen has room for very little. So we keep only the
        facts that let a buyer act.
      </p>
      <ul className="article-checklist">
        <li>Product name matches the box</li>
        <li>Price, and any compare at price, is accurate</li>
        <li>Stock, preorder or delivery timing sits next to the button</li>
        <li>Edition or language choice appears before Add to cart</li>
        <li>One sentence explains what playing feels like</li>
        <li>Player count and play time show here when they decide fit</li>
      </ul>
      <ArticleCallout>
        A buyer should never scroll through the creator story to find the price,
        the edition choice or the delivery window.
      </ArticleCallout>
      <p>
        Fill in the first screen line by line before writing anything else. The
        example uses a fictional game.
      </p>
      <ArticleTable
        caption="First screen template, with a fictional example"
        headers={["Line", "What to write", "Example"]}
        rows={[
          ["Title", "The name as printed on the box", "Hollow Keep"],
          ["One line", "What playing feels like, in one sentence", "Raid a flooded castle as a crew of thieves before the tide returns"],
          ["Fit facts", "Players, play time and age", "2 to 4 players, 60 minutes, ages 12 and up"],
          ["Edition choice", "Each option with what it adds", "Standard, or Deluxe with painted miniatures"],
          ["Status and delivery", "In stock or preorder, and when it ships", "Preorder, expected to ship in March"],
        ]}
      />
      <p>
        If the item is a preorder, the wording beside the button matters more
        than anything else on the screen. The{" "}
        <Link href="/guides/sell-board-game-preorders-on-shopify">board game preorders guide</Link>{" "}
        covers what that line has to promise.
      </p>

      <h2 id="gallery">Zone 2: every image answers one question</h2>
      <p>
        A gallery works when each image does a different job. We plan it as a list
        of questions, then shoot or render to fill the gaps.
      </p>
      <ArticleTable
        headers={["Image", "Question it answers", "Example"]}
        rows={[
          ["Box hero", "What is this?", "Front facing box or full product arrangement"],
          ["Component spread", "What is inside?", "Boards, cards, miniatures and tokens laid out"],
          ["Table scene", "What does play look like?", "A real setup at readable scale"],
          ["Close detail", "Is it good quality?", "Card stock, sculpt detail or book spread"],
          ["Edition comparison", "Which version do I want?", "Standard and deluxe side by side"],
        ]}
      />
      <p>
        Give each image descriptive alt text and declared dimensions, so the page
        stays steady while it loads.
      </p>

      <h2 id="fit">Zone 3: fit facts help buyers rule themselves in</h2>
      <p>
        Fit facts let a buyer decide whether the game suits their group without
        reading a review. Keep them short and scannable.
      </p>
      <ul className="article-checklist">
        <li>Player count and the best supported player range</li>
        <li>Play time and setup time</li>
        <li>Age guidance and any content notes</li>
        <li>Cooperative, competitive, solo or campaign play</li>
        <li>Core mechanics and tone, in plain words</li>
        <li>Language dependence and available languages</li>
      </ul>

      <h2 id="contents">Zone 4: the contents list is the contract</h2>
      <p>
        Buyers treat the contents list as a promise, so it has to match the box
        exactly. Stretch goal items from the campaign belong here as plain contents.
      </p>
      <ul className="article-checklist">
        <li>Every component with its quantity</li>
        <li>Edition differences shown side by side, not hidden in a variant label</li>
        <li>For expansions, the required base game linked by name</li>
        <li>For bundles, every included product listed</li>
      </ul>
      <p>
        Whether an edition should be a variant or its own product is a catalog
        decision, covered in{" "}
        <Link href="/guides/sell-board-game-expansions-add-ons-shopify">how to sell expansions, add ons and bundles on Shopify</Link>.
      </p>

      <h2 id="proof">Zones 5 to 7: proof, delivery and related products</h2>
      <p>
        The lower half of the page handles doubts. Proof answers whether to trust
        you, delivery answers whether it will arrive, and related products answer
        what to buy next.
      </p>
      <GuideVisual
        data={{
          kind: "checklist",
          title: "The lower page answers the doubts the first screen raised",
          groups: [
            { name: "Proof", items: ["Named reviews or awards", "Campaign result, stated accurately", "How to play video or rules"] },
            { name: "Delivery and returns", items: ["Regions and timing", "Preorder wording repeated", "Damaged item policy linked"] },
            { name: "Related products", items: ["Expansions for this game", "Accessories that fit", "No cross sells above the contents"] },
          ],
          source: "Guildframe product page method",
        }}
      />
      <p>
        Proof has to be real and attributable. A specific review quote or a stated
        campaign result does more than a row of generic badges.
      </p>

      <h2 id="phone">Check the finished page on a phone</h2>
      <p>
        Most of these zones fail on small screens first. So we finish every product
        page with a short phone check before it goes live.
      </p>
      <ul className="article-checklist">
        <li>No sideways scrolling at common phone widths</li>
        <li>Sticky buy buttons never cover the delivery line or selector</li>
        <li>Selectors and thumbnails work with touch and keyboard</li>
        <li>Stock and selection are not shown by color alone</li>
        <li>Product structured data matches the visible name, price and availability</li>
      </ul>
      <p>
        This page covers one product. For the whole store, use the{" "}
        <Link href="/resources/board-game-shopify-store-checklist">board game Shopify store checklist</Link>,
        and to choose a theme that shows these zones well, compare the{" "}
        <Link href="/guides/best-shopify-themes-for-board-games">best Shopify themes for board games</Link>.
        To have the pages built for you, see{" "}
        <Link href="/shopify-theme-for-board-games">board game Shopify store setup</Link>.
        If you want the product pages written from your campaign material, our{" "}
        <Link href="/post-campaign-support">post campaign support</Link>{" "}
        covers product content, with store setup scoped through the{" "}
        <Link href="/done-for-you-shopify-store">store planning brief</Link>.
      </p>
    </SeoArticlePage>
  );
}
