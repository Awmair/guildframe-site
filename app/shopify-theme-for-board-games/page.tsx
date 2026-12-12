import { SeoLandingPage } from "../components/SeoLandingPage";
import { GameFacts } from "./GameFacts";
import { boardGameContent } from "../landing-content";
import { pageMetadata } from "../site-config";

export const metadata = pageMetadata({
  title: "Shopify Theme and Store Setup for Board Games",
  description:
    "Try a free Shopify section for board game specs and expansion compatibility. Download the Liquid file or ask for theme setup and a store quote.",
  path: "/shopify-theme-for-board-games",
  keywords: ["Shopify theme for board games", "board game Shopify store setup", "Shopify theme setup for board games", "Shopify store after Kickstarter"],
});

export default function BoardGameThemePage() {
  const content = {
    ...boardGameContent,
    answer: "Add game details to your existing Shopify theme with a free product section. For a full store after crowdfunding, Umair and his team can build your catalog, set up the theme and test checkout in your account. Store setup is quoted separately.",
    heroLink: { label: "Try the free board game section", href: "#free-section" },
    faqs: [
      { question: "How do I show player count and expansion compatibility on Shopify?", answer: "Add the free Game facts section to a product template in a duplicate theme. Enter player counts, play time, an age guide and any required base game in each product’s tabletop metafields. Preview a base game and an expansion before publishing." },
      ...boardGameContent.faqs,
    ],
  };
  return <SeoLandingPage content={content}><GameFacts /></SeoLandingPage>;
}
