import Link from "next/link";
import {brandToLaunch,launchReady} from "../packages";
import {TrustPage} from "../components/TrustPage";
import {campaignService} from "../seo-entities";
import {JsonLd} from "../components/JsonLd";
import {OfferArt} from "../components/studio/OfferArt";
import {Icon, Roll} from "../components/chrome/Icon";
import {absoluteUrl,pageMetadata} from "../site-config";
import {contentDates} from "../content-dates";
export const metadata=pageMetadata({title:"Plan Your Crowdfunding Launch",description:"Discuss your Kickstarter, Gamefound or Indiegogo project with Guildframe. Choose the work you need and agree on pricing and timing before booking.",path:"/buy"});
export default function Page(){return <>
  <JsonLd data={{"@context":"https://schema.org",...campaignService(true)}}/>
  <JsonLd data={{"@context":"https://schema.org",mainEntity:{"@id":absoluteUrl("/campaign-design#service")},"@type":"WebPage",name:"Plan Your Crowdfunding Launch",url:absoluteUrl("/buy"),dateModified:contentDates.buy}}/>
  <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList","@id":absoluteUrl("/buy#breadcrumb"),itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:absoluteUrl("/")},{"@type":"ListItem",position:2,name:"Before you book",item:absoluteUrl("/buy")}]}}/>
  <TrustPage
    variant="offer"
    tone="dusk"
    title="Plan your launch"
    heading={<><span className="w-line"><span>Plan your</span></span> <span className="w-line"><span><em>launch</em></span></span></>}
    description="Share what you’re making, what’s ready and when you want to launch. A prototype, a playable game or a sample chapter is a good place to start."
    label="Before you book"
    updated={contentDates.buy}
    art={<OfferArt kind="start"/>}
    actions={<>
      <a className="w-btn w-btn--coral" href="#start-project" data-analytics-event="service_interest" data-analytics-label="Discuss my project" data-analytics-location="before you book"><Roll>Discuss my project</Roll><Icon name="arrow"/></a>
      <a className="w-link" href="https://cal.com/guildframe/30min" target="_blank" rel="noopener noreferrer" data-analytics-event="call_booking_click" data-analytics-location="before you book">Book a 30 minute call</a>
    </>}
  >
    <section><h2>What happens before booking?</h2><p>The proposal lists the deliverables, fees, ad budget, support period and review schedule. You approve it before work starts. Use the form below to discuss your project or <Link href="/kickstarter-launch-services">explore the launch services</Link>.</p></section>
    <section><h2>Which package fits my project?</h2><p><a href="#start-project" data-service-interest={`${launchReady.name} package`} data-analytics-event="service_interest" data-analytics-label={launchReady.name} data-analytics-location="before you book">{launchReady.name}</a> is {launchReady.priceText} and covers the strategy, the campaign page and the video. <a href="#start-project" data-service-interest={`${brandToLaunch.name} package`} data-analytics-event="service_interest" data-analytics-label={brandToLaunch.name} data-analytics-location="before you book">{brandToLaunch.name}</a> is {brandToLaunch.priceText} and adds branding and a professional website. <Link href="/campaign-design#pricing">See everything each package includes</Link>.</p></section>
  </TrustPage>
</>}
