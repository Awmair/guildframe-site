import { contentDates } from "../content-dates";
import { beyondTabletop, pastWork } from "../past-work";
import type { LaunchGuide } from "../launch-guides";

const artwork = [...beyondTabletop, ...pastWork];

export const kickstarterCampaignExamples: LaunchGuide = {
  published: contentDates.comparisonGuides,
  updated: contentDates.comparisonGuides,
  slug: "kickstarter-campaign-examples",
  title: "5 Kickstarter Campaign Examples for Your First Launch",
  seoTitle: "5 Kickstarter Campaign Examples for Beginners",
  description: "Study five real Kickstarter campaigns for a gadget, a novel, a board game, terrain and a household product. See what each image explains and what to show next.",
  tag: "New to Kickstarter",
  servicePath: "/campaign-design",
  serviceLabel: "See what goes into a Kickstarter campaign page",
  answer: "Pick a Kickstarter example by the question your backers will ask. RaceBox shows what a device measures. A World Without Men introduces a book through its cover. Cryptic Explorers tells players who can join, FutureProof Terrain shows what a kit builds and TubRing gives a small product a sense of scale.",
  relatedSlugs: [
    "how-to-launch-a-kickstarter-campaign",
    "kickstarter-product-photography",
    "how-to-launch-a-book-on-kickstarter",
    "how-to-design-a-kickstarter-page",
  ],
  sources: [
    { label: "RaceBox drag meter and lap timer", publisher: "Kickstarter", href: "https://www.kickstarter.com/projects/racebox/the-ultimate-drag-meter-and-lap-timer" },
    { label: "A World Without Men by Shay Horch", publisher: "Kickstarter", href: "https://www.kickstarter.com/projects/shayhorch/a-world-without-men-a-war-against-domination-and-corruption" },
    { label: "Cryptic Explorers by Tempest Tome Games", publisher: "Kickstarter", href: "https://www.kickstarter.com/projects/tempesttome/cryptic-explorers" },
    { label: "FutureProof Terrain by Snot Goblin Gaming", publisher: "Kickstarter", href: "https://www.kickstarter.com/projects/snotgoblingaming/futureproof-wargaming-terrain-by-snot-goblin-gaming" },
    { label: "TubRing drain protector", publisher: "Kickstarter", href: "https://www.kickstarter.com/projects/mytubring/tubringtm-for-a-clog-free-bath-shower-and-more" },
    { label: "Campaign artwork and project credits", publisher: "Guildframe", href: "https://guildframe.com/work" },
  ],
  sections: [
    {
      id: "choose-an-example",
      title: "Which example fits your project?",
      paragraphs: [
        "I picked these five projects from my [campaign portfolio](/work) because each image solves a different problem. If you're launching a sewing kit, for example, the terrain project may be more useful than another craft campaign. Both need to show how loose pieces become a finished object.",
        "All five projects launched on Kickstarter. Each example links to the original Kickstarter campaign and the artwork in my portfolio. My role was campaign presentation. The projects and funding results belong to their creators. The suggestions for what to show next are ideas for your own page.",
      ],
      table: {
        headers: ["Backer question", "Example", "Detail to study"],
        rows: [
          ["What does it do?", "RaceBox", "The two timing modes on the screen"],
          ["What am I reading?", "A World Without Men", "The title, cover image and author"],
          ["Will this suit my group?", "Cryptic Explorers", "Player count, time and age"],
          ["What can I build?", "FutureProof Terrain", "Loose parts beside a finished building"],
          ["How big is it?", "TubRing", "The ring held between fingers"],
        ],
      },
      source: 5,
    },
    {
      id: "racebox",
      artwork: artwork.find(item => item.image === "racebox"),
      title: "1. RaceBox lets the screen explain the device",
      paragraphs: [
        "Cover the words on the right of the [RaceBox campaign image](/work/racebox). The screen still says Lap Timer and Drag Meter. Those two menu entries explain why a driver would want the device, even if the reader knows nothing about GPS specifications.",
        "I designed the campaign page for this model. If you're launching a gadget, photograph your working prototype with its most useful function visible. Follow the menu with one real result. For a timer, that could be the screen a driver checks after a lap. A menu alone leaves that part to the imagination.",
      ],
      source: 0,
    },
    {
      id: "a-world-without-men",
      artwork: artwork.find(item => item.image === "a-world-without-men"),
      title: "2. A World Without Men gives the cover room",
      paragraphs: [
        "On the [hardcover of A World Without Men](/work/a-world-without-men), the Earth appears in the iris of an eye. The title sits above it and Shay Horch's name below. Even with the leaves and objects around the book, you can read the entire cover.",
        "For a novel, I'd put a short passage directly below the cover. Let a reader hear the narrator before asking them to choose an edition. If the reward is a paperback, give it its own picture and label so nobody has to guess which binding arrives. The [book launch guide](/guides/how-to-launch-a-book-on-kickstarter) covers edition planning.",
      ],
      source: 1,
    },
    {
      id: "cryptic-explorers",
      artwork: artwork.find(item => item.image === "cryptic-explorers"),
      title: "3. Cryptic Explorers helps a group decide",
      paragraphs: [
        "A horned figure and a black box set the mood in the [Cryptic Explorers header](/work/cryptic-explorers). Under the logo, the game lists 2 to 4 players, 1 to 3 hours and ages 13 and up. A group of five can answer its first question before reading a single rule.",
        "I worked on the page design using artwork from Tempest Tome Games. The portfolio image includes funding announcements added during the campaign. For a first launch, use the space for facts you can confirm today. Then show [one playable turn](/guides/board-game-kickstarter-gameplay-rulebook) so people can picture an evening with the game.",
      ],
      source: 2,
    },
    {
      id: "futureproof-terrain",
      artwork: artwork.find(item => item.image === "futureproof"),
      title: "4. FutureProof Terrain connects parts to a build",
      paragraphs: [
        "Look at the walls and floors above the building in the [original FutureProof Terrain artwork](/work/futureproof-terrain). You can trace the corners of the finished structure back to the loose parts. I arranged the presentation around that connection using Snot Goblin Gaming's product images.",
        "For a kit, lay out the contents of one reward, then photograph what you can build with just those pieces. If the scene uses two sets or extra figures, put that detail beside the picture. A beautiful scene can leave an expensive misunderstanding about the quantity a backer needs.",
      ],
      source: 3,
    },
    {
      id: "tubring",
      artwork: artwork.find(item => item.image === "tubring"),
      title: "5. TubRing gives a small object scale",
      paragraphs: [
        "In the TubRing campaign image, the pink drain protector is in focus and the person holding it is blurred. You can see the opening in the middle and judge the rough size from the fingers holding the rim.",
        "I designed the campaign page. For a product that needs to fit something people already own, I'd pair that hand shot with an installed view and measurements. A backer looking at a bathtub stopper needs to know where to measure it and which sizes fit. A hand gives context, but it cannot settle compatibility.",
      ],
      source: 4,
    },
    {
      id: "phone-test",
      title: "Test your opening image on a phone",
      paragraphs: [
        "Send the first screen of your draft to someone who has never heard your pitch. Ask them to describe the reward in a voice note. Listen for the first detail they have to invent.",
        "Suppose you're selling a sewing kit and they expect a finished bag. Move the fabric, thread and pattern into the opening photo. Put the finished bag beside them with the caption “What you can make with one kit.” Show the revision to a new reader and ask the same question.",
      ],
      visual: {
        kind: "tips",
        title: "What to change after the first reply",
        tips: [
          { label: "They name the wrong object", text: "Show the reward on its own before adding props." },
          { label: "They guess the quantity", text: "Show one complete reward and list what comes with it." },
          { label: "They understand the object but miss its purpose", text: "Show a person using it and the result of that action." },
        ],
        caption: "Use the reader's own words to choose the next photo.",
      },
    },
  ],
  faqs: [
    {
      question: "Where can I find real Kickstarter campaign examples?",
      answer: "Each example above links to the original Kickstarter project. Compare its public page with the portfolio image. A project that has already launched may show updates or funding announcements that did not exist on its first day.",
    },
    {
      question: "Should I use the biggest campaign in my category as a model?",
      answer: "Start with one that has to explain a similar reward. A large campaign total cannot tell you how many readers arrived from an existing audience or which image helped them decide. Look for a decision you can test with your own readers.",
    },
    {
      question: "What if I have only one good photo for my Kickstarter page?",
      answer: "Use it to show the main reward. Add a short caption stating what is included and what is still a prototype. Ask a reader what they need to see next before spending time on a second shot.",
    },
  ],
};
