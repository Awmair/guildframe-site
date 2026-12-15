import "../../launch-economics.css";
import Link from "next/link";
import {KickstarterFeeCalculator} from "../../components/KickstarterFeeCalculator";
import {FundingCalculator} from "../../components/FundingCalculator";
import {LaunchEconomicsCalculator} from "../../components/LaunchEconomicsCalculator";
import {guideWorkbooks} from "../../guide-workbooks";
import { ResponsiveImage } from "../../components/ResponsiveImage";
import { GuideProjectExample } from "../../components/GuideProjectExample";
import { notFound } from "next/navigation";
import { launchGuides, launchGuideDate } from "../../launch-guides";
import { pageMetadata } from "../../site-config";
import { SeoArticlePage, ArticleTable } from "../../components/SeoArticlePage";
import { GuideVisual } from "../../components/GuideVisual";

const plainText = (t: string) => t.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
import { GuideInlineText } from "../../components/GuideInlineText";

export const dynamicParams = false;
export function generateStaticParams() { return launchGuides.map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = launchGuides.find(g => g.slug === slug);
  if (!g) notFound();
  return pageMetadata({ title: g.seoTitle ?? g.title, description: g.description, path: `/guides/${slug}`, kind: "article", publishedTime: g.published ?? launchGuideDate, modifiedTime: g.updated ?? launchGuideDate });
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = launchGuides.find(g => g.slug === slug);
  if (!g) notFound();
  const workbook=guideWorkbooks[g.slug];
  const words = [workbook ? [workbook.goal,...workbook.actions,workbook.example,workbook.check].join(" ") : "",g.title, g.description, g.answer, ...g.sections.flatMap(s => [s.title, ...s.paragraphs, ...(s.list ?? []), ...(s.table?.headers ?? []), ...(s.table?.rows.flat() ?? [])]), ...g.faqs.flatMap(f => [f.question, f.answer])].join(" ").split(/\s+/).length;
  const related = g.relatedSlugs.map(slug => launchGuides.find(guide => guide.slug === slug)).filter(guide => guide !== undefined);
  const showEconomics = g.slug === "kickstarter-advertising-budget-board-games";
  const toc = [...g.sections.map(s => ({ id: s.id, label: s.title })), ...(showEconomics ? [{id:"advertising-calculator",label:"Try the ad budget calculator"}] : [])];
  return <SeoArticlePage slug={g.slug} title={g.title} description={g.description} category={g.tag} answer={g.answer} published={g.published ?? launchGuideDate} updated={g.updated ?? launchGuideDate} readTime={`${Math.max(1, Math.ceil(words / 200))} min read`} toc={toc} faqs={g.faqs.map(f => ({ question: plainText(f.question), answer: plainText(f.answer) }))} sources={g.sources} related={related.map(guide => ({ href: `/guides/${guide.slug}`, label: guide.title }))}>
    {g.sections.map(s => <section key={s.id}>
      <h2 id={s.id}>{s.title}</h2>
      {s.artwork && (
        <figure>
          <ResponsiveImage src={`/images/work/${s.artwork.image}.webp`} alt={s.artwork.alt} width={1400} height={788}
            sizes="(max-width: 800px) calc(100vw - 48px), 720px" loading="lazy" decoding="async" />
        </figure>
      )}
      {s.paragraphs.map(p => <p key={p}><GuideInlineText text={p} /></p>)}
      {g.slug === "kickstarter-fees" && s.id === "fee-calculator" && <>
        <KickstarterFeeCalculator />
        <p>Compare the payout with your <Link href="/guides/kickstarter-campaign-cost">full campaign budget</Link>. If you want a quote for the page and video, <Link href="/kickstarter-launch-services#launch-quote" data-analytics-event="service_interest" data-analytics-label="Launch quote after fee estimate">see what a launch quote covers</Link>.</p>
      </>}
      {g.slug === "kickstarter-referral-tags-tracking" && s.id === "link-sheet" && <p><a href="/downloads/guides/kickstarter-referral-links.csv" download data-analytics-event="guide_download" data-analytics-label="Referral links CSV">Download the referral tag and UTM spreadsheet (CSV)</a></p>}
      {g.slug === "kickstarter-backer-survey" && s.id === "field-worksheet" && (
        <p><a href="/downloads/guides/backer-survey.csv" download data-analytics-event="guide_download" data-analytics-label="Backer survey CSV">Download the backer survey worksheet (CSV)</a></p>
      )}
      {s.list && <ul>{s.list.map(x => <li key={x}><GuideInlineText text={x} /></li>)}</ul>}
      {s.visual && <GuideVisual data={s.visual} />}
      {s.visuals?.map((v, vi) => <GuideVisual key={vi} data={v} />)}
      {s.table && <ArticleTable caption={s.title} headers={s.table.headers} rows={s.table.rows.map(r => r.map(plainText))} />}
      {s.takeaway && <p className="gv-takeaway"><strong>Key takeaway</strong> <GuideInlineText text={s.takeaway} /></p>}
      {s.source !== undefined && <p className="article-source-note">Source: <a href={g.sources[s.source].href}>{g.sources[s.source].label}</a>.</p>}
    </section>)}
    {g.slug === "board-game-kickstarter-funding-goal" && <FundingCalculator />}
    {showEconomics && <LaunchEconomicsCalculator />}
    {g.slug === "kickstarter-prelaunch-email-list" && <p>Check whether the audience you can afford supports your rewards with the <Link href="/guides/kickstarter-advertising-budget-board-games#advertising-calculator">advertising budget calculator</Link>.</p>}
    {g.slug === "kickstarter-campaign-cost" && <aside className="article-next-step"><h2>Put your own numbers into this budget</h2><p>Estimate what Kickstarter deducts from your total with the <Link href="/guides/kickstarter-fees#fee-calculator">fee calculator</Link>. Then check how many backers your advertising spend has to reach with the <Link href="/guides/kickstarter-advertising-budget-board-games#advertising-calculator">ad budget calculator</Link>.</p><p>If page design and video are the lines you would rather hand over, <Link href="/kickstarter-launch-services#launch-quote" data-analytics-event="service_interest" data-analytics-label="Launch quote after campaign budget">see what a launch quote covers</Link>.</p></aside>}
    <GuideProjectExample slug={g.slug} />
    <aside className="article-callout article-callout--service"><strong>Need help with this part of your launch?</strong><p><Link href={g.servicePath}>{g.serviceLabel}</Link>. <Link href="/buy#start-project" data-analytics-label={`Project brief from ${g.slug}`}>Share your project and the work you need help with</Link> to agree a scope, or book a 30 minute call from the same page.</p></aside>
  </SeoArticlePage>;
}
