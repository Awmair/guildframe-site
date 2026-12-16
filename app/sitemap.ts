import { tools, toolPath } from "./tools/catalog";
import type { MetadataRoute } from "next";
import {caseStudies,workDate} from "./case-studies";
import { absoluteUrl } from "./site-config";
import { campaignModifiedDate, contentDates } from "./content-dates";
import {campaignPages} from "./campaign-pages";
import {launchGuides,launchGuideDate} from "./launch-guides";
import { tabletopHub, tabletopHubDate } from "./tabletop-hub";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/campaign-creative", modified: contentDates.campaignCreative },
    { path: "/tools", modified: contentDates.tools },
    ...tools.map(tool => ({ path: toolPath(tool), modified: contentDates.tools })),
    { path: "/resources/tabletop-campaign-page-study", modified: contentDates.campaignPageStudy },
    { path: "/", modified: contentDates.home },
    { path: `/${tabletopHub.slug}`, modified: tabletopHubDate },
    { path: "/buy", modified: contentDates.buy },
    { path: "/done-for-you-shopify-store", modified: contentDates.doneForYouShopifyStore },
    { path: "/shopify-theme-for-board-games", modified: contentDates.boardGames },
    { path: "/kickstarter-to-shopify", modified: contentDates.kickstarter },
    { path: "/shopify-theme-for-ttrpg", modified: contentDates.ttrpg },
    { path: "/shopify-theme-for-miniatures", modified: contentDates.miniatures },
    { path: "/guides", modified: contentDates.guides },
    { path: "/guides/how-to-launch-a-board-game-on-kickstarter", modified: contentDates.howToLaunch },
    { path: "/guides/what-happens-after-kickstarter-is-funded", modified: contentDates.whatHappensAfterKickstarter },
    { path: "/guides/move-from-kickstarter-to-shopify", modified: contentDates.moveFromKickstarter },
    { path: "/guides/best-shopify-themes-for-board-games", modified: contentDates.bestBoardGameThemes },
    { path: "/guides/shopify-developer-vs-diy-theme", modified: contentDates.shopifyDeveloperVsDiyTheme },
    { path: "/guides/kickstarter-late-pledges-vs-shopify", modified: contentDates.latePledgesVsShopify },
    { path: "/guides/backerkit-vs-shopify-vs-gamefound", modified: contentDates.backerkitVsShopifyVsGamefound },
    { path: "/guides/kickstarter-to-shopify-launch-timeline", modified: contentDates.kickstarterToShopifyTimeline },
    { path: "/guides/sell-board-game-preorders-on-shopify", modified: contentDates.boardGamePreorders },
    { path: "/guides/sell-board-game-expansions-add-ons-shopify", modified: contentDates.expansionsAndAddons },
    { path: "/guides/selling-miniatures-internationally-vat-ioss", modified: contentDates.internationalVatIoss },
    { path: "/guides/how-much-does-a-board-game-website-cost", modified: contentDates.boardGameWebsiteCost },
    { path: "/guides/shopify-vs-etsy-for-selling-miniatures", modified: contentDates.shopifyVsEtsyMiniatures },
    { path: "/guides/build-a-tabletop-shopify-store-with-ai", modified: contentDates.buildWithAi },
    { path: "/about", modified: contentDates.about },
    { path: "/editorial-policy", modified: contentDates.editorialPolicy },
    { path: "/authors/guildframe", modified: contentDates.authorGuildframe },
    { path: "/resources", modified: contentDates.resources },
    { path: "/privacy", modified: contentDates.privacy },
    { path: "/terms", modified: contentDates.terms },
    { path: "/resources/tabletop-campaign-launch-worksheet", modified: contentDates.launchWorksheet },
    { path: "/resources/board-game-shopify-store-checklist", modified: contentDates.storeChecklist },
    { path: "/resources/kickstarter-to-shopify-migration-checklist", modified: contentDates.migrationChecklist },
    { path: "/resources/board-game-product-page-checklist", modified: contentDates.productPageChecklist },
    { path: "/resources/kickstarter-tabletop-games-benchmark", modified: contentDates.kickstarterTabletopBenchmark },
    { path: "/resources/tabletop-shopify-metafield-schema", modified: contentDates.metafieldSchema },
  ];

  const allRoutes=[...routes,{path:"/work",modified:workDate},...caseStudies.map(p=>({path:`/work/${p.slug}`,modified:p.updated})),...campaignPages.map(p=>({path:`/${p.slug}`,modified:campaignModifiedDate(p.slug)})),...launchGuides.map(g=>({path:`/guides/${g.slug}`,modified:g.updated ?? launchGuideDate}))];
  const workImages = new Map<string, string[]>(caseStudies.map(project => [
    `/work/${project.slug}`, [absoluteUrl(`/images/work/${project.image}.webp`)],
  ]));
  return allRoutes.map((route) => ({
    images: workImages.get(route.path),
    url: absoluteUrl(route.path),
    lastModified: new Date(`${route.modified}T00:00:00.000Z`),
  }));
}
