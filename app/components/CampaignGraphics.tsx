import Link from "next/link";
import { Icon } from "./chrome/Icon";
import { ResponsiveImage } from "./ResponsiveImage";
import "./campaign-graphics.css";

const drawings = {
  "scented-realms": {
    name: "ScentedRealms",
    art: "mountain-scent",
    alt: "A glass scent bottle holds an alpine lake and a pine forest against a copper sunset.",
    image: "scented-realms",
    question: "How do you show",
    focus: "a scent?",
    idea: "A scent can put a whole forest on the table. We drew a mountain lake inside the bottle so you can picture where a drop might take your players.",
    application: "For ScentedRealms, the illustrated packaging sets the scene. The real vials in front show what arrives in the box.",
    caption: "Guildframe concept illustration",
  },
  "futureproof-terrain": {
    name: "FutureProof Terrain",
    art: "modular-terrain",
    alt: "An isometric drawing separates arched walls and floor tiles above a miniature building. Fine lines show where each piece fits.",
    image: "futureproof",
    question: "How does it",
    focus: "fit together?",
    idea: "Follow the dotted lines from the building to the loose tiles and walls. The drawing shows what holds the room together and which pieces a player can move.",
    application: "For FutureProof Terrain, a single campaign image pairs the assembled ruin with the separate parts a player can rearrange.",
    caption: "Guildframe concept illustration",
  },
} as const;

type Project = keyof typeof drawings;
type Art = (typeof drawings)[Project]["art"] | "solaris";

export function StudioImage({ art, alt }: { art: Art; alt: string }) {
  const src = `/images/campaign/${art}`;
  const cover = art === "solaris";
  return <img
    src={`${src}.webp`}
    srcSet={`${src}-600w.webp 600w, ${src}-1200w.webp 1200w, ${src}.webp 1920w`}
    sizes="(max-width: 900px) calc(100vw - 32px), (max-width: 1550px) 54vw, 840px"
    alt={alt}
    width={1920}
    height={cover ? 1440 : 1536}
    fetchPriority={cover ? "high" : "auto"}
    loading={cover ? "eager" : "lazy"}
  />;
}

export function GraphicsLink() {
  return <Link href="/campaign-creative#campaign-graphics" className="gf-art-link" prefetch={false}
    data-analytics-event="campaign_graphics_open" data-analytics-label="Campaign graphics" data-analytics-location="homepage">
    <span className="gf-art-samples" aria-hidden="true">
      {["mountain-scent", "solaris", "modular-terrain"].map(art =>
        <img key={art} src={`/images/campaign/${art}-160w.webp`} width="80" height="64" alt="" loading="lazy" />
      )}
    </span>
    <span>Explore campaign graphics</span>
    <Icon name="arrow-up-right" size={22} />
  </Link>;
}

export function CampaignGraphic({ project, onCase = false }: { project: Project; onCase?: boolean }) {
  const item = drawings[project];
  const Heading = onCase ? "h2" : "h3";
  const titleId = `${project}-graphic`;
  const path = `/images/campaign/${item.art}.webp`;
  return <section className="gf-art-spread" aria-labelledby={titleId}>
    <figure>
      <a href={path} target="_blank" rel="noopener noreferrer" aria-label={`Open the full-size ${item.name} concept illustration in a new tab`}>
        <StudioImage art={item.art} alt={item.alt} />
      </a>
      <figcaption>
        <span>{item.caption}</span>
        <a href={path} className="w-link" target="_blank" rel="noopener noreferrer">Full size<Icon name="arrow-up-right" size={16} /><span className="gf-sr-only"> in a new tab</span></a>
      </figcaption>
    </figure>
    <div className="gf-art-text">
      <Heading id={titleId}>{item.question} <em>{item.focus}</em></Heading>
      <p>{item.idea}</p>
      <p>{item.application}</p>
      <Link href={onCase ? "#original-artwork" : `/work/${project}#original-artwork`} className="gf-art-original" prefetch={false}>
        <ResponsiveImage src={`/images/work/${item.image}.webp`} alt="" width={1400} height={788} sizes="108px" loading="lazy" />
        <span>View the {item.name} campaign art</span>
        <Icon name="arrow-up-right" size={20} />
      </Link>
    </div>
  </section>;
}
