import type {GuideLayer} from "../guide-visual-layer";
import {contentDates} from "../content-dates";

// Merged with the general campaign brief guide on December 2, 2026. The section
// text lives in app/launch-guides.ts; this layer only adds visuals and takeaways.
export const layer: GuideLayer = {
  updated: contentDates.seoRefreshDecember,
  sections: {
    "short-version": {
      takeaway: "A Kickstarter campaign brief has eight parts: summary, files, facts, rewards, production, audience, platform and dates, and approvals. Send it with the gaps marked rather than waiting until it is perfect.",
    },
    summary: {
      takeaway: "Your one paragraph summary becomes the opening section of the Kickstarter page. Say what it is, who it is for and why someone would choose it over the alternatives.",
    },
    files: {
      visuals: [
        {
          kind: "flow",
          title: "Three checks decide whether an image goes into the brief folder as it is",
          start: "You have an image you want on the campaign page",
          nodes: [
            {question: "Is this a hardware or product design project?", yes: "Go on to the prototype check", no: "Go to the label check, and mark any render as a render"},
            {question: "Is the image a real photo or footage of the working prototype?", yes: "Go on to the label check", no: "Kickstarter does not allow photorealistic renderings here, so shoot the prototype instead"},
            {question: "Is the file named as final or draft?", yes: "Ready for the folder", no: "Rename it first, such as front_view_final.jpg"},
          ],
          end: "Add it to the shared folder for the campaign designer",
          source: "Kickstarter rules for hardware and product design projects",
        },
      ],
      takeaway: "Label every file in the brief as final, draft or render. Product and hardware projects need real photos of a working prototype, because Kickstarter does not allow photorealistic renderings.",
    },
    rewards: {
      takeaway: "Keep every Kickstarter reward in one sheet with contents, price, limit, regions and delivery month. Price above cost, because fees come off every pledge.",
    },
    "production-audience": {
      takeaway: "Tell your campaign designer where production and your audience really stand. A quote, a sample or only a plan changes the delivery dates and risks section, and list size changes who the page is written for.",
    },
    "not-yet": {
      takeaway: "You do not need polished copy, a video, a website or a perfect logo before sending a Kickstarter campaign brief. Send the facts and the rough notes, and the page writing follows.",
    },
    handoff: {
      visuals: [
        {
          kind: "flow",
          title: "Share your project now, or settle the facts first",
          start: "You want a designer to start on your campaign page",
          nodes: [
            {question: "Do you have a short summary and a link to your files?", yes: "The opening section has something to work from", no: "Write the summary and gather the folder first"},
            {question: "Do you know the platform and a rough launch window?", yes: "Share the project and book a 30 minute call", no: "Pick a platform and a date range first"},
            {question: "Are the reward sheet and production facts ready to publish?", yes: "Agree scope, price and dates for the full page", no: "Agree the launch strategy while you prepare the rest"},
          ],
          end: "Work starts once scope, price and dates are agreed in writing",
        },
      ],
      takeaway: "Name one person who approves facts. A summary, a link to your files, the platform and a launch window are enough to share your project and book a call.",
    },
    "working-checklist": {
      takeaway: "Settle the summary, the labeled files and the reward sheet before the first call. Every fact fixed now saves a revision later.",
    },
  },
};
