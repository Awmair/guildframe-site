import Link from "next/link";
import "./studio-film.css";

export function FilmLink() {
  return <Link href="/campaign-creative#studio-film" className="gf-film-link" prefetch={false} data-analytics-event="studio_film_open" data-analytics-label="Solaris" data-analytics-location="homepage">
    <img src="/images/guildframe-studio.webp" alt="" width="96" height="54" loading="lazy" />
    <span>Watch our 3D studio film</span>
    <span className="gf-film-length">0:06</span>
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14" fill="none" stroke="currentColor"/><path fill="currentColor" d="M12 10l9 5-9 5z"/></svg>
  </Link>;
}

export function StudioFilm() {
  return <section id="studio-film" aria-labelledby="studio-film-heading">
    <div className="w-wrap-wide gf-film-grid">
      <figure>
        <video aria-label="Solaris, a six second 3D studio film" aria-describedby="studio-film-description" width="1152" height="648" preload="none" controls playsInline poster="/images/guildframe-studio.webp">
          <source src="/videos/guildframe-studio.mp4" type="video/mp4" />
          <track kind="captions" src="/videos/guildframe-studio.vtt" srcLang="en" label="English" />
          <a href="/videos/guildframe-studio.mp4">Download the film</a>
        </video>
        <figcaption id="studio-film-description">Light catches the foil compass on a book cover. The camera pulls back to reveal a coral camera, game pieces and dice.</figcaption>
      </figure>
      <div>
        <p className="gf-film-label">Studio study · 6 seconds · Silent</p>
        <h2 className="w-h2" id="studio-film-heading">Solaris in <em>3D</em></h2>
        <p>We built this original scene in Blender to show how the texture of a cover, the scale of a game piece and the shape of a product can fit into a single shot.</p>
        <p>New 3D work is quoted separately. For Kickstarter hardware and product design pages, we use footage of the working prototype. <a href="https://help.kickstarter.com/en-us/articles/16236428-what-are-the-rules-for-hardware-and-product-design-projects">Kickstarter prohibits photorealistic renderings for those projects.</a></p>
        <a className="w-link" href="#start-project" data-analytics-event="service_interest" data-analytics-label="Creative production" data-analytics-location="studio film">Discuss a video brief</a>
      </div>
    </div>
  </section>;
}
