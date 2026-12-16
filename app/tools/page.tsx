import { contentDates, formatContentDate } from "../content-dates";
import Link from "next/link";
import { Breadcrumbs, SeoFooter, SeoHeader } from "../components/SeoChrome";
import { JsonLd } from "../components/JsonLd";
import { absoluteUrl, pageMetadata } from "../site-config";
import { tools, toolPath } from "./catalog";
import "./tools.css";

const title = "Free Kickstarter Tools for Creators";
const description =
  "Plan reward prices, print runs, miniature licenses and prototype footage with six free campaign tools. Download a launch brief without signing up.";
export const metadata = pageMetadata({ path: "/tools", title, description });

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": absoluteUrl("/tools#breadcrumb"),
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Free tools", item: absoluteUrl("/tools") },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/tools"),
          breadcrumb: { "@id": absoluteUrl("/tools#breadcrumb") },
          name: title,
          url: absoluteUrl("/tools"),
          description,
          dateModified: contentDates.tools,
          isPartOf: { "@id": absoluteUrl("/#website") },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: tools.length,
            itemListElement: tools.map((tool, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: tool.title,
              url: absoluteUrl(toolPath(tool)),
            })),
          },
        }}
      />
      <a className="skip-link" href="#tool-library">
        Skip to the tools
      </a>
      <SeoHeader />
      <main className="w-page tk" id="tool-library" tabIndex={-1}>
        <div className="tk-wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools" }]} />
          <h1>
            Free Kickstarter <em>tools</em>
          </h1>
          <p className="tk-intro">
            Choose a question about your launch. Try the numbers, check the missing pieces and take a brief
            back to your team. No email required.
          </p>
          <div className="tk-cards">
            {tools.map((tool, index) => (
              <Link className="tk-card" key={tool.key} href={toolPath(tool)}>
                <img
                  loading={index > 2 ? "lazy" : "eager"}
                  src={"/images/world/standee-" + tool.art + "-v1.webp"}
                  width="146"
                  height="146"
                  alt=""
                />
                <span className="tk-label">{tool.audience}</span>
                <h2>{tool.title}</h2>
                <p>{tool.intro}</p>
                <strong>Open tool ↗</strong>
              </Link>
            ))}
          </div>
          <p className="tk-date">
            Updated <time dateTime={contentDates.tools}>{formatContentDate(contentDates.tools)}</time>
          </p>
          <div className="tk-read">
            <h2>More launch calculations</h2>
            <Link href="/guides/kickstarter-fees#fee-calculator">Kickstarter fees</Link>
            <Link href="/guides/board-game-kickstarter-funding-goal#funding-calculator-title">
              Board game funding goal
            </Link>
            <Link href="/guides/kickstarter-advertising-budget-board-games#advertising-calculator">
              Campaign ad budget
            </Link>
          </div>
        </div>
      </main>
      <SeoFooter />
    </>
  );
}
