import { tools, toolPath, type Key } from "../tools/catalog";
import {guideWorkbooks} from "../guide-workbooks";
import { GuideWorkbookSection, GuideReadingPath } from "./GuideWorkbook";
import { ArticleNextStep } from "./ArticleNextStep";
import type { ReactNode } from "react";
import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { Breadcrumbs, SeoFooter, SeoHeader } from "./SeoChrome";
import { absoluteUrl, articleImage, siteConfig } from "../site-config";
import { authorId } from "../seo-entities";
import { formatContentDate } from "../content-dates";
import { Icon, Roll } from "./chrome/Icon";
import { guideReadingPath, topicForGuide } from "../guide-topics";

export type ArticleFaq = { question: string; answer: string };
export type ArticleSource = {
  label: string;
  publisher: string;
  href: string;
};

const relatedTools: Record<string,Key> = {
  "board-game-kickstarter-funding-goal": "deluxe",
  "kickstarter-stretch-goals-planning": "deluxe",
  "manufacturing-quotes-before-kickstarter": "deluxe",
  "kickstarter-prototype-rules": "proof",
  "product-kickstarter-page": "proof",
  "ttrpg-kickstarter-campaign-page-design": "rpg",
  "kickstarter-for-beginners": "ready",
};

export function SeoArticlePage({
  slug,
  path,
  collectionLabel = "Guides",
  collectionHref = "/guides",
  schemaType = "Article",
  sidebarTitle = "In this guide",
  category,
  title,
  description,
  answer,
  published,
  updated,
  readTime,
  toc,
  faqs,
  sources,
  related,
  children,
}: {
  slug: string;
  path?: string;
  collectionLabel?: string;
  collectionHref?: string;
  schemaType?: "Article" | "TechArticle";
  sidebarTitle?: string;
  category: string;
  title: string;
  description: string;
  answer: string;
  published: string;
  updated: string;
  readTime: string;
  toc: { id: string; label: string }[];
  faqs: ArticleFaq[];
  sources: ArticleSource[];
  /** Optional links shown with the next step at the end of the article. */
  related?: { href: string; label: string }[];
  children: ReactNode;
}) {
  const canonicalPath = path ?? `/guides/${slug}`;
  const tool = tools.find(item => item.guide === slug || item.key === relatedTools[slug]);
  const topic = topicForGuide(slug);
  const readingPath = guideReadingPath(slug);
  const relatedLinks = related?.filter(item => !readingPath.some(([id]) => item.href === `/guides/${id}`));
  const articleToc = collectionHref === "/guides" && guideWorkbooks[slug] ? [...toc.filter(item=>item.id!=="faq"),{id:"put-it-to-work",label:"Put it to work"},...toc.filter(item=>item.id==="faq")] : toc;
  const isHandoff = topic?.key === "after";
  const isStoreGuide = topic?.key === "store" || (!topic && /shopify|product-page-checklist/.test(slug));
  const servicePath = isHandoff ? "/post-campaign-support" : isStoreGuide ? "/done-for-you-shopify-store" : siteConfig.purchasePath;
  const serviceLabel = isHandoff ? "Explore post campaign support" : isStoreGuide ? "Discuss your tabletop store" : "Explore launch services";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...(slug === "kickstarter-statistics-by-category" ? [{
              "@type": "Dataset",
              "@id": absoluteUrl(canonicalPath + "#category-data"),
              name: "Kickstarter category comparisons and calculations",
              description: "Kickstarter funding totals, success rates and calculated means for games and publishing. Each row gives the population, period, source date and calculation or qualification.",
              url: absoluteUrl(canonicalPath),
              creator: { "@id": absoluteUrl("/#organization") },
              isPartOf: { "@id": absoluteUrl(canonicalPath + "#article") },
              license: absoluteUrl("/terms#use-the-guides"),
              isAccessibleForFree: true,
              distribution: {
                "@type": "DataDownload",
                contentUrl: absoluteUrl("/data/kickstarter-category-comparisons.csv"),
                encodingFormat: "text/csv",
              },
            }] : []),
            {
              "@type": "WebPage",
              "@id": absoluteUrl(canonicalPath),
              url: absoluteUrl(canonicalPath),
              name: title,
              description,
              isPartOf: { "@id": absoluteUrl("/#website") },
              breadcrumb: { "@id": absoluteUrl(`${canonicalPath}#breadcrumb`) },
              mainEntity: { "@id": absoluteUrl(`${canonicalPath}#article`) },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: absoluteUrl(articleImage(canonicalPath)),
              },
              datePublished: published,
              dateModified: updated,
              inLanguage: "en",
            },
            {
              "@type": schemaType,
              "@id": absoluteUrl(`${canonicalPath}#article`),
              headline: title,
              description,
              datePublished: published,
              dateModified: updated,
              mainEntityOfPage: {
                "@id": absoluteUrl(canonicalPath),
              },
              image: absoluteUrl(articleImage(canonicalPath)),
              articleSection: category,
              isPartOf: { "@id": absoluteUrl(collectionHref) },
              inLanguage: "en",
              isAccessibleForFree: true,
              author: { "@id": authorId() },
              publisher: { "@id": absoluteUrl("/#organization") },
              citation: sources.map((source) => ({
                "@type": "CreativeWork",
                name: source.label,
                url: source.href.startsWith("/") ? absoluteUrl(source.href) : source.href,
                publisher: { "@type": "Organization", name: source.publisher },
              })),
              about: [
                topic?.subject ?? "Tabletop games",
                category,
              ],
            },
            {
              "@type": "BreadcrumbList",
              "@id": absoluteUrl(`${canonicalPath}#breadcrumb`),
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: absoluteUrl("/"),
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: collectionLabel,
                  item: absoluteUrl(collectionHref),
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: title,
                  item: absoluteUrl(canonicalPath),
                },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": absoluteUrl(`${canonicalPath}#faq`),
              isPartOf: { "@id": absoluteUrl(canonicalPath) },
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ],
        }}
      />
      <a className="skip-link" href="#article-content">
        Skip to article
      </a>
      <SeoHeader />
      <main className={`article-main w-page gd gd-article${schemaType === "TechArticle" ? " reference-main" : ""}`}>
        <div className="gd-progress" aria-hidden="true" />
        <header className="article-hero">
          <div className="gd-article-grid">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: collectionLabel, href: collectionHref },
                { label: title },
              ]}
            />
            <div className="article-hero-inner">
              <span className="article-category">{category}</span>
              <h1>{title}</h1>
              <p>{description}</p>
              <div className="article-meta">
                <span>Updated <time dateTime={updated}>{formatContentDate(updated)}</time></span>
                {published !== updated && <span>First published <time dateTime={published}>{formatContentDate(published)}</time></span>}
                <span>{readTime}</span>
                <Link href="/authors/guildframe" data-title="Umair">By Umair at Guildframe</Link>
              </div>
            </div>
          </div>
        </header>

        <div className="gd-sheet tone-board">
          <div className="article-layout gd-article-grid">
            <aside className="article-toc">
              <strong>{sidebarTitle}</strong>
              <nav aria-label="Table of contents">
                {articleToc.map((item) => (
                  <a href={`#${item.id}`} key={item.id}>
                    {item.label}
                  </a>
                ))}
              </nav>
              <Link
                href={servicePath}
                data-analytics-event="service_interest"
                data-analytics-label={serviceLabel}
                data-analytics-location="article sidebar"
              >
                {isHandoff ? "Plan fulfillment" : isStoreGuide ? "Plan your tabletop store" : "Plan your launch"}
                <Icon name="arrow" size={16} />
              </Link>
            </aside>

            <details className="article-mobile-toc">
              <summary>{sidebarTitle}<Icon name="plus" size={18} /></summary>
              <nav aria-label="Article sections">
                {articleToc.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
              </nav>
            </details>
            <article className="article-body" id="article-content">
              <div className="article-direct-answer" aria-label="Direct answer">
                <p>{answer}</p>
              </div>
              {tool && <p>Try the free <Link href={toolPath(tool)}>{tool.title}</Link>. {tool.intro}</p>}
              {children}
              {collectionHref === "/guides" && <GuideWorkbookSection slug={slug} />}
              <section className="article-faq" id="faq">
                <h2>Frequently asked questions</h2>
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}<Icon name="plus" size={20} /></summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
              <section className="article-sources" aria-labelledby="article-sources-title">
                <h2 id="article-sources-title">Sources and references</h2>
                <p>
                  Platform requirements and figures come from the sources below. Layout advice and checklists are Guildframe recommendations.
                </p>
                <ul>
                  {sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noreferrer">
                        {source.label}
                        <Icon name="arrow-up-right" size={14} />
                      </a>
                      <span>{source.publisher}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <aside className="article-author" aria-label="About the author"><span className="gf-author-monogram" aria-hidden="true">U</span><div><strong>Written by Umair</strong><p>Founder, campaign designer and paid advertising specialist at Guildframe.</p><Link href="/authors/guildframe">About the author</Link></div></aside>
              <div className="gd-end">
                <ArticleNextStep slug={slug} />
                {collectionHref === "/guides" && <GuideReadingPath slug={slug} />}
                {relatedLinks && relatedLinks.length > 0 && <nav className="gf-service-related gd-related" aria-label="Related launch guides">
                  <h2>Related guides</h2>
                  <div>{relatedLinks.map((item) => <Link key={item.href} href={item.href} data-title={item.label}><strong>{item.label}</strong><Icon name="arrow" size={18} /></Link>)}</div>
                </nav>}
              </div>
            </article>
          </div>
        </div>
        <section className="article-cta" aria-labelledby="article-cta-title">
          <div className="article-cta-inner">
            <h2 id="article-cta-title">{isHandoff ? "Need help after funding?" : isStoreGuide ? "Need help turning the campaign into a store?" : "Need help preparing your launch?"}</h2>
            <p>
              {isHandoff
                ? "Share your reward list, delivery plans and the questions backers keep asking. Guildframe can help with survey wording, reward descriptions and updates while your suppliers handle production and shipping."
                : isStoreGuide
                ? "Share your campaign, product list and what you need help with. Guildframe can prepare product content and the campaign handoff, with Shopify planning and setup scoped separately. We agree the work and responsibilities before quoting."
                : "Guildframe handles prelaunch setup, campaign creative, paid advertising and live support for products, tabletop games and books. Share your project and launch plans to agree a scope."}
            </p>
            <div className="article-cta-actions">
              <Link
                className="w-btn w-btn--coral"
                href={servicePath}
                data-analytics-event="service_interest"
                data-analytics-label={serviceLabel}
                data-analytics-location="article CTA"
              >
                <Roll>{serviceLabel}</Roll>
                <Icon name="arrow" size={18} />
              </Link>
              <Link
                className="w-btn w-btn--ghost"
                href={isStoreGuide ? "/resources/board-game-shopify-store-checklist" : "#start-project"}
                data-analytics-event="service_interest"
                data-analytics-label={isHandoff ? "Discuss my campaign" : isStoreGuide ? "Tabletop store checklist" : "Plan my campaign"}
                data-analytics-location="article CTA"
              >
                <Roll>{isHandoff ? "Discuss my campaign" : isStoreGuide ? "Use the store checklist" : "Plan my campaign"}</Roll>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SeoFooter />
    </>
  );
}

export function ArticleCallout({ children }: { children: ReactNode }) {
  return <aside className="article-callout">{children}</aside>;
}

export function ArticleDefinition({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  return (
    <dl className="article-definition">
      <dt>{term}</dt>
      <dd>{children}</dd>
    </dl>
  );
}

export function ArticleStatGrid({
  stats,
}: {
  stats: { value: string; label: string; note?: string }[];
}) {
  return (
    <dl className="article-stat-grid" aria-label="Key benchmark figures">
      {stats.map((stat) => (
        <div key={`${stat.value}-${stat.label}`}>
          <dt>{stat.value}</dt>
          <dd>
            <strong>{stat.label}</strong>
            {stat.note ? <span>{stat.note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ArticleTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
}) {
  return (
    <div
      className="article-table-wrap"
      role="region"
      aria-label={caption ?? "Comparison table"}
      tabIndex={0}
    >
      <table>
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>{headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
