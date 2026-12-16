import { absoluteUrl, siteConfig } from "./site-config";
import { brandToLaunch, launchReady } from "./packages";

export const authorId = () => absoluteUrl("/authors/guildframe#umair");
const packageOffers = (path = "/campaign-design#pricing") => [launchReady, brandToLaunch].map(pack => ({
    "@type": "Offer",
    name: pack.name,
    description: pack.summary,
    price: String(pack.price),
    priceCurrency: "USD",
    url: absoluteUrl(path),
  }));

export const campaignService = (includePrice = false) => ({
  "@type": "Service",
  "@id": absoluteUrl("/campaign-design#service"),
  name: "Guildframe launch packages",
  serviceType: "Crowdfunding campaign strategy, page design and video",
  description: "A locked launch strategy, campaign copy, page graphics, platform setup and a campaign video made from the creator’s own product images and videos.",
  provider: { "@id": absoluteUrl("/#organization") },
  url: absoluteUrl("/campaign-design"),
  ...(includePrice ? { offers: packageOffers() } : {}),
});

export const launchService = (slug = "kickstarter-launch-services", name = "Kickstarter, Gamefound and Indiegogo launch services", description = siteConfig.description) => ({
  "@type": "Service", "@id": absoluteUrl(`/${slug}#service`), name, description,
  ...(slug === "kickstarter-launch-services" ? { offers: packageOffers("/kickstarter-launch-services#launch-quote") } : {}),
  serviceType: "Crowdfunding launch services", url: absoluteUrl(`/${slug}`),
  provider: { "@id": absoluteUrl("/#organization") },
});

export const authorEntity = () => ({
  "@type": "Person",
  "@id": authorId(),
  name: "Umair",
  url: absoluteUrl("/authors/guildframe"),
  sameAs: ["https://umairqudoos.com/about/"],
  jobTitle: "Founder, campaign designer and paid advertising specialist",
  worksFor: { "@id": absoluteUrl("/#organization") },
  description: "Umair runs Guildframe, designs crowdfunding campaigns for products, tabletop games and books, and manages paid advertising.",
  email: siteConfig.contactEmail,
  knowsAbout: ["Kickstarter launches", "Gamefound campaigns", "Paid advertising", "Prelaunch marketing", "Campaign copy", "Reward graphics", "Tabletop games", "Product crowdfunding"],
});
