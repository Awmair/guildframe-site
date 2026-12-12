# Guildframe

Static Next.js site for a crowdfunding studio for first-time creators, deployed from GitHub main through the existing Cloudflare Pages integration.

Creator Launch costs $2,500 USD for strategy, page design and a video edit from supplied material. Founder Launch costs $3,500 USD and adds branding and a website. New production, ads, media spend, prelaunch email and campaign management are quoted separately. Contact umair@guildframe.com.

Contact: umair@guildframe.com. The Cloudflare Pages function at `/api/contact` delivers formatted enquiries through Sender, with a direct reply action. Server credentials stay in encrypted Pages bindings. See `docs/CONTACT_DELIVERY.md` and `docs/OPEN_ACTIONS.md`.

Run `npm ci`, `npm run lint`, `npm run typecheck` and `npm test`. Production uses `npm run build:pages` with the existing production site URL and analytics ID. Static output lives in `out/`.

The sitemap lists the current canonical pages, including practical guides, service/category pages, verified case studies and launch resources. Existing URLs are preserved. Sources and practical recommendations are distinguished in the guides.

Generated raster mockups use ImageGen and are converted to WebP. Real project images and verified client excerpts remain separate from concept imagery. Motion uses CSS and progressive enhancement, with no-JavaScript and reduced-motion support.

## Retired launch kit

The free launch kit was retired on 25 November 2026. Its page, thanks page and download folder now redirect to `/guides` (see `public/_redirects`). Earlier subscribers are covered by the privacy policy; their Sender records and unsubscribe handling stay in Sender. The kit source, build scripts and email drafts remain in git history before that date.

Optional Google Analytics and Clarity scripts load only after analytics consent. First observed source information stays in memory during the visit and is submitted with the enquiry; an unknown source remains unknown.
