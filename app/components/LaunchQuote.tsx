import Link from "next/link";
import { Icon, Roll } from "./chrome/Icon";
import { ResponsiveImage } from "./ResponsiveImage";
import { caseStudies } from "../case-studies";
import { packages } from "../packages";

/** The service the quote buttons preselect in the inquiry form. Must match an option in ProjectInquiryForm. */
export const quoteService = "Full launch planning and support";

/** Prefilled into the form's message box when a quote button is clicked, so the brief arrives in one shape. */
export const quoteNote = [
  "Launch quote brief",
  "Project and category: ",
  "What is ready and a link to it: ",
  "Platform and target launch month: ",
  "Package I'm considering (Creator Launch, Founder Launch or not sure): ",
  "Extras I might need (prelaunch email, paid ads, live support): ",
].join("\n");

/** What sits outside both packages. Each line restates terms already published in packages.ts and the service FAQs. */
const exclusions = [
  "Ad spend, platform fees and software, paid in your own accounts",
  "Prelaunch email, paid ad management and live campaign management, quoted on top",
  "Filming, product photography and new illustration: the video and graphics use the images and footage you provide",
  "Manufacturing, freight, taxes and fulfillment, which stay with you and your suppliers",
];

const briefItems = [
  "What you are making and what you can show today",
  "Your platform and target launch month",
  "A link to artwork, photos, rules or a sample",
  "The package you are leaning towards, or “not sure”",
  "Any extras: prelaunch, ads or live support",
];

const proof = caseStudies.find(study => study.slug === "cryptic-explorers");

/** Opening offer on the launch hub: packages, exclusions, one campaign with Guildframe's exact role, and the quote brief. */
export function LaunchQuote({ location }: { location: string }) {
  return (
    <section className="sv-offer" id="launch-quote" aria-labelledby="launch-quote-title">
      <div className="w-wrap-wide">
        <div className="sv-row-head">
          <h2 id="launch-quote-title" className="w-h2" data-reveal="lines"><span className="w-line"><span>What a launch quote</span></span> <span className="w-line"><span><em>covers</em></span></span></h2>
          <p>Two packages with published prices. Anything outside them is listed as its own line in the quote, so you can compare it with other agencies before you agree to anything.</p>
        </div>
        <div className="sv-offer-grid">
          <div className="sv-offer-card">
            <h3>Packages</h3>
            <ul className="sv-offer-packs">{packages.map(pack => <li key={pack.slug}>
              <a href="#start-project" data-analytics-event="service_interest" data-service-interest={`${pack.name} package`} data-analytics-label={pack.name} data-analytics-location={`${location} quote`}>
                <span className="sv-offer-pack-name">{pack.name}</span>
                <span className="sv-offer-pack-price">{pack.priceText}</span>
              </a>
              <p>{pack.summary}</p>
            </li>)}</ul>
            <a className="w-link" href="#pricing">See everything each package includes</a>
          </div>
          <div className="sv-offer-card">
            <h3>Not in either package</h3>
            <ul className="sv-offer-list">{exclusions.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="sv-offer-small">Only need the page and video? <Link className="w-link" href="/campaign-design">Campaign design</Link> covers that on its own.</p>
          </div>
          {proof ? <figure className="sv-offer-card sv-offer-proof">
            <Link className="sv-offer-media" href={`/work/${proof.slug}`} tabIndex={-1} aria-hidden="true">
              <ResponsiveImage src={`/images/work/${proof.slug}.webp`} alt="" width={proof.imageWidth} height={proof.imageHeight} loading="lazy" sizes="(max-width: 900px) calc(100vw - 48px), 30vw"/>
            </Link>
            <figcaption>
              <span className="w-dot">Client work</span>
              <h3><Link href={`/work/${proof.slug}`}>{proof.name}</Link></h3>
              <p>Umair and his team <strong>designed the Kickstarter campaign page</strong> for this tabletop game.</p>
              {proof.result ? <p>{proof.result.creator} reported <strong>{proof.result.total}</strong> on Kickstarter. The total belongs to the creator.</p> : null}
              <Link className="w-link" href={`/work/${proof.slug}`}>Read the case study</Link>
            </figcaption>
          </figure> : null}
        </div>
        <div className="sv-offer-brief">
          <div>
            <h3>Your quote brief</h3>
            <p>Five lines are enough. We reply with the scope, the price and a schedule, and nothing is billed until you approve the proposal.</p>
          </div>
          <ol>{briefItems.map(item => <li key={item}>{item}</li>)}</ol>
          <a className="w-btn w-btn--coral" href="#start-project" data-analytics-event="service_interest" data-service-interest={quoteService} data-project-note={quoteNote} data-analytics-label="Get a launch quote" data-analytics-location={`${location} quote brief`}><Roll>Get a launch quote</Roll><Icon name="arrow"/></a>
        </div>
      </div>
    </section>
  );
}
