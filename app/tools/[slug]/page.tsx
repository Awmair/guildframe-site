import { contentDates, formatContentDate } from "../../content-dates";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, SeoFooter, SeoHeader } from "../../components/SeoChrome";
import { JsonLd } from "../../components/JsonLd";
import { absoluteUrl, articleImage, pageMetadata } from "../../site-config";
import { tools, toolPath } from "../catalog";
import { Planner } from "../Planner";
import "../tools.css";

export const dynamicParams = false;
export const generateStaticParams = () => tools.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function lookup({ params }: Props) {
  const { slug } = await params;
  return tools.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const tool = await lookup(props);
  return pageMetadata({ title: tool.title, description: tool.description, path: toolPath(tool) });
}
export default async function ToolPage(props: Props) {
  const tool = await lookup(props);
  const path = toolPath(tool);
  const url = absoluteUrl(path);
  const items = [
    { label: "Home", href: "/" },
    { label: "Free tools", href: "/tools" },
    { label: tool.title },
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": url,
              url,
              name: tool.title,
              description: tool.description,
              dateModified: contentDates.tools,
              isPartOf: { "@id": absoluteUrl("/#website") },
              mainEntity: { "@id": url + "#planner" },
              breadcrumb: { "@id": url + "#breadcrumb" },
            },
            {
              "@type": "WebApplication",
              "@id": url + "#planner",
              name: tool.title,
              url,
              description: tool.description,
              image: absoluteUrl(articleImage(path)),
              isAccessibleForFree: true,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              publisher: { "@id": absoluteUrl("/#organization") },
              offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url },
            },
            {
              "@type": "BreadcrumbList",
              "@id": url + "#breadcrumb",
              itemListElement: items.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: item.label,
                item: absoluteUrl(item.href ?? path),
              })),
            },
          ],
        }}
      />
      <a className="skip-link" href="#planner">
        Skip to the tool
      </a>
      <SeoHeader />
      <main className="w-page tk">
        <div className="tk-wrap">
          <Breadcrumbs items={items} />
          <header className="tk-hero">
            <div>
              <span className="tk-label">Free tool · {tool.title}</span>
              <h1>{tool.heading}</h1>
              <p className="tk-intro">{tool.intro}</p>
            </div>
            <img src={"/images/world/standee-" + tool.art + "-v1.webp"} width="192" height="192" alt="" />
          </header>
          <noscript>Enable JavaScript to update the example and save your own brief.</noscript>
          <div id="planner" tabIndex={-1}>
            <Planner key={tool.slug} tool={tool} />
          </div>
          <section className="tk-method">
            <div>
              <h2>How it works</h2>
              <p>{tool.how}</p>
              <p>{tool.limit}</p>
            </div>
            <div>
              <h2>Worked example</h2>
              <p>{tool.example}</p>
            </div>
          </section>
          <p className="tk-date">
            Updated <time dateTime={contentDates.tools}>{formatContentDate(contentDates.tools)}</time>
          </p>
          <div className="tk-read">
            <h2>Keep planning</h2>
            <Link href={"/guides/" + tool.guide}>{tool.reading}</Link>
            <Link href={"/" + tool.service}>{tool.offer}</Link>
            <Link href="/tools">All six free tools</Link>
          </div>
        </div>
      </main>
      <SeoFooter />
    </>
  );
}
