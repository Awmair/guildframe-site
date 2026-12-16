const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/**
 * Renders an ISO content date as the visible review date. Every page must print
 * the same value it publishes in structured data and the sitemap.
 */
export function formatContentDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return `${monthNames[month - 1]} ${day}, ${year}`;
}

export const contentDates = {
  tools: "2026-12-17",
  growthReview: "2026-11-06",
  campaignCreative: "2026-12-13",
  campaignPageStudy: "2026-11-06",
  privacy: "2026-12-17",
  terms: "2026-11-25",
  home: "2026-12-16",
  work: "2026-11-25",
  workPublished: "2026-10-17",
  campaignServices: "2026-10-17",
  serviceHubs: "2026-11-25",
  productCampaigns: "2026-12-12",
  campaignDesign: "2026-12-16",
  kickstarterAdvertising: "2026-11-05",
  marketingPlan: "2026-11-05",
  agencySelection: "2026-11-05",
  launchGuideReview: "2026-10-28",
  buy: "2026-12-16",
  doneForYouShopifyStore: "2026-12-16",
  boardGames: "2026-12-12",
  kickstarter: "2026-12-16",
  ttrpg: "2026-11-25",
  miniatures: "2026-11-25",
  guides: "2026-12-16",
  topicGuides: "2026-12-16",
  whatHappensAfterKickstarter: "2026-12-16",
  moveFromKickstarter: "2026-12-16",
  bestBoardGameThemes: "2026-12-12",
  shopifyDeveloperVsDiyTheme: "2026-11-25",
  latePledgesVsShopify: "2026-11-25",
  backerkitVsShopifyVsGamefound: "2026-12-15",
  kickstarterToShopifyTimeline: "2026-11-25",
  boardGamePreorders: "2026-11-25",
  expansionsAndAddons: "2026-12-16",
  internationalVatIoss: "2026-11-25",
  boardGameWebsiteCost: "2026-12-15",
  shopifyVsEtsyMiniatures: "2026-11-25",
  about: "2026-12-16",
  editorialPolicy: "2026-12-16",
  authorGuildframe: "2026-12-16",
  launchWorksheet: "2026-10-03",
  resources: "2026-11-06",
  storeChecklist: "2026-12-16",
  migrationChecklist: "2026-11-25",
  platformMatrix: "2026-11-25",
  productPageChecklist: "2026-12-16",
  kickstarterTabletopBenchmark: "2026-12-16",
  buildWithAi: "2026-11-25",
  howToLaunch: "2026-12-16",
  metafieldSchema: "2026-09-30",
  generalGuides: "2026-11-26",
  featuredWork: "2026-12-12",
  feeReview: "2026-12-12",
  eventCalendar: "2026-12-12",
  comparisonGuides: "2026-12-12",
  seoRefreshDecember: "2026-12-02",
  seoFixDecember: "2026-12-15",
} as const;

export function campaignModifiedDate(slug: string) {
  if (slug === "post-campaign-support" || slug === "kickstarter-launch-services") return contentDates.topicGuides;
  if (slug === "campaign-design") return contentDates.campaignDesign;
  if (slug === "kickstarter-product-campaign-design") return contentDates.productCampaigns;
  if (["kickstarter-launch-services", "kickstarter-prelaunch-marketing", "kickstarter-advertising", "kickstarter-campaign-management", "post-campaign-support"].includes(slug)) return contentDates.featuredWork;
  return contentDates.serviceHubs;
}
