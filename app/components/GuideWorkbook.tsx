import Link from "next/link";
import { guideWorkbooks } from "../guide-workbooks";
import { topicForGuide } from "../guide-topics";
import { Icon } from "./chrome/Icon";

export function GuideWorkbookSection({slug}:{slug:string}) {
  const workbook=guideWorkbooks[slug];
  if(!workbook) return null;
  return <section className="guide-workbook" aria-labelledby="put-it-to-work">
    <div className="guide-workbook-heading"><span>Put it to work</span><h2 id="put-it-to-work">{workbook.goal}</h2></div>
    <ol className="guide-action-list">{workbook.actions.map((action,index)=><li key={action}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span><p>{action}</p></li>)}</ol>
    <div className="guide-workbook-example"><h3>A planning example</h3><p>{workbook.example}</p></div>
    <div className="guide-workbook-check"><h3>How to check your work</h3><p>{workbook.check}</p></div>
    <a className="guide-download" data-analytics-event="guide_download" data-analytics-label={slug} href={`/downloads/guides/${slug}.md`} download><Icon name="arrow" size={18} className="guide-download-icon" />Download the working checklist</a>
  </section>;
}

export function GuideReadingPath({ slug }: { slug: string }) {
  const topic = topicForGuide(slug);
  if (!topic) return null;
  const [pillar, ...articles] = topic.guides;
  const index = articles.findIndex(([id]) => id === slug);
  const links = index < 0 ? articles : [pillar, articles[index + 1] ?? articles[index - 1]];
  return (
    <nav className="guide-reading-path" aria-label={topic.subject}>
      <h2>{topic.subject}</h2>
      <div>{links.map(([id, label]) => (
        <Link href={`/guides/${id}`} key={id} data-title={label} prefetch={false}>
          <strong>{label}</strong><Icon name="arrow" size={18} />
        </Link>
      ))}</div>
    </nav>
  );
}
