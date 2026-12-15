import { SeoLandingPage } from "../components/SeoLandingPage";
import { GameFacts } from "./GameFacts";
import { boardGameContent } from "../landing-content";
import { pageMetadata } from "../site-config";

export const metadata = pageMetadata({
  title: "Shopify Theme and Store Setup for Board Games",
  description:
    "We plan and set up a Shopify theme and store for your board game: catalog, product pages, theme setup and checkout tests. Includes a free product section.",
  path: "/shopify-theme-for-board-games",
  keywords: ["Shopify theme for board games", "board game Shopify store setup", "Shopify theme setup for board games", "Shopify store after Kickstarter"],
});

export default function BoardGameThemePage() {
  const content = {
    ...boardGameContent,
    answer: "Guildframe plans and sets up the Shopify theme for a board game store after crowdfunding: Umair and his team sort your games, editions, expansions and bundles into a catalog, set up a theme that shows what each box contains and test checkout in your own Shopify account. Store setup is quoted separately. Only need game details on the theme you have? Use the free product section below.",
    heroLink: { label: "Try the free board game section", href: "#free-section" },
    faqs: [
      { question: "How do I show player count and expansion compatibility on Shopify?", answer: "Add the free Game facts section to a product template in a duplicate theme. Enter player counts, play time, an age guide and any required base game in each product’s tabletop metafields. Preview a base game and an expansion before publishing." },
      ...boardGameContent.faqs,
    ],
  };
  return <SeoLandingPage content={content}><GameFacts /></SeoLandingPage>;
}
