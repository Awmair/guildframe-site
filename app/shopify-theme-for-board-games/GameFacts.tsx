import Link from "next/link";
import "./game-facts.css";

const samples = [
  { id: "core", name: "Harbor Lines", edition: "Core", players: "2 to 4", time: "30 to 45 min", release: "Available", shipping: "Ships from the warehouse within two business days." },
  { id: "extra", name: "Harbor Lines at Dusk", edition: "Expansion", players: "2 to 5", time: "45 to 60 min", release: "Preorder", shipping: "Ships in May 2027, separately from campaign rewards." },
];

export function GameFacts() {
  return (
    <section id="free-section" className="sh-dusk game-kit" aria-labelledby="game-kit-title">
      <div className="w-wrap-wide game-kit-grid">
        <div className="game-kit-intro">
          <h2 id="game-kit-title" className="w-h2">A free Shopify section <em>for board games</em></h2>
          <p>Show who can play, how long a game takes and which box an expansion needs. Game facts reads each product’s details from Shopify. You can add rulebook and tutorial links too.</p>
          <div className="sh-actions">
            <a href="/downloads/shopify/guildframe-game-facts.liquid" download="guildframe-game-facts.liquid" className="w-btn w-btn--coral" data-analytics-event="game_facts_download" data-analytics-label="Free Liquid section" data-analytics-location="board game demo">
              Download free section
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
            </a>
            <a className="w-link" href="/downloads/shopify/README.md" download="game-facts-install.md" data-analytics-event="game_facts_instructions" data-analytics-location="board game demo">Get setup notes</a>
          </div>
          <p className="game-kit-fine">One Liquid file for themes with a JSON product template. No app or signup required.</p>
          <p className="game-kit-fine">Still choosing a theme? Our <Link href="/guides/best-shopify-themes-for-board-games" className="w-link">comparison of the best Shopify themes for board games</Link> covers six themes by price and catalog fit.</p>
          <details className="game-kit-install">
            <summary>How do I install it?</summary>
            <ol>
              <li>Duplicate your Shopify theme. In the copy, add the downloaded file to the Sections folder in the code editor.</li>
              <li>Define the <Link href="/resources/tabletop-shopify-metafield-schema" className="w-link">tabletop product metafields</Link> you need. The setup notes include the exact keys for shipping and rules.</li>
              <li>Enter facts on a product, then add Game facts to its product template in the theme editor. Check both a game and an expansion on a phone before publishing.</li>
            </ol>
            <p>Empty fields stay hidden. The section displays your shipping message. Your store still controls checkout, payments and inventory.</p>
            <p>For other catalogs, see how to handle <Link href="/shopify-theme-for-ttrpg">print and PDF editions of RPG books</Link> or <Link href="/shopify-theme-for-miniatures">miniature scales and model variants</Link>.</p>
          </details>
        </div>
        <div className="game-kit-example tone-board">
          <fieldset>
            <legend>Preview a sample product</legend>
            <div className="game-kit-choices">
              {samples.map(item => (
                <label key={item.id}>
                  <input className="gf-sr-only" type="radio" name="sample-game" value={item.id} defaultChecked={item.id === "core"} data-analytics-event="game_facts_preview" data-analytics-label={item.edition} data-analytics-location="board game demo" />
                  <span>{item.id === "core" ? "Base game" : "Expansion"}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            {samples.map(item => (
              <div key={item.id} className={"game-kit-product game-kit-" + item.id}>
                <h3>{item.name}</h3>
                <dl>
                  <div><dt>Edition</dt><dd>{item.edition}</dd></div>
                  <div><dt>Players</dt><dd>{item.players}</dd></div>
                  <div><dt>Play time</dt><dd>{item.time}</dd></div>
                  <div><dt>Ages</dt><dd>10+</dd></div>
                </dl>
                {item.id === "extra" && <p className="game-kit-base"><strong>Requires Harbor Lines.</strong> Works with the Core and Deluxe editions.</p>}
                <p><strong>{item.release}</strong>{item.shipping}</p>
              </div>
            ))}
          </div>
          <p className="game-kit-fine">Fictional products. The section uses your theme’s fonts and colors.</p>
        </div>
        <div className="game-kit-offers">
          <div>
            <h3>Compare editions and show delivery windows</h3>
            <p>The $49 USD bundle adds two sections for comparing up to four editions and displaying regional shipping estimates. Request the files and confirm the details by email. Installation is separate.</p>
            <a className="w-link" href="#start-project" data-service-interest="Shopify planning and setup" data-project-note="I’m interested in the $49 board game section bundle. My Shopify theme is " data-analytics-event="service_interest" data-analytics-label="Request $49 section bundle" data-analytics-location="board game demo">Request the $49 bundle</a>
          </div>
          <div>
            <h3>Want help setting up the store?</h3>
            <p>Share your theme, a sample product and the work you want covered. Get a separate quote for installation or a full store after crowdfunding.</p>
            <a className="w-link" href="#start-project" data-service-interest="Shopify planning and setup" data-project-note="I’d like a quote for Shopify setup. My product is " data-analytics-event="service_interest" data-analytics-label="Board game Shopify setup quote" data-analytics-location="board game demo">Ask for a setup quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}
