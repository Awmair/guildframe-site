import { beyondTabletop } from "./past-work";
import { contentDates } from "./content-dates";

function project(image: "racebox" | "a-world-without-men", creator: string) {
  const item = beyondTabletop.find(work => work.image === image);
  if (!item) throw new Error(`Missing campaign credit for ${image}`);
  return {
    ...item, slug: image, published: contentDates.featuredWork, updated: contentDates.featuredWork,
    imageWidth: 1400, imageHeight: 788, imageNote: "Campaign image", testimonial: undefined,
    result: { total: item.result, creator },
  };
}

export const featuredWork = [
  {
    ...project("racebox", "RaceBox"),
    title: "A GPS drag meter and lap timer",
    category: "Consumer technology",
    seoTitle: "RaceBox Kickstarter Page Design Case Study",
    description: "How the RaceBox Kickstarter page explains a GPS timer through two screen labels. See the original product image, page design and campaign credits.",
    brief: "RaceBox measures acceleration and lap times. A visitor should be able to tell those two jobs apart before reading a list of GPS specifications. The opening image puts the display within reading distance.",
    contributionSummary: "Kickstarter campaign page design",
    role: "I designed the campaign page. Here I focus on how the product photograph and the screen labels work together. The enclosure, software and measurements belong to RaceBox.",
    credit: "Original device and campaign imagery belong to RaceBox. The figures shown are for the original timer. RaceBox Micro was a separate campaign.",
    proofLabel: "What the display tells a driver",
    proofIntro: "Compare these two details from the same image. One identifies the useful feature. The other shows the controls a driver will use.",
    proofViews: [
      { title: "Two ways to time a run", copy: "Lap Timer and Drag Meter take the first two rows. A driver can recognize a track session or an acceleration test in the labels.", alt: "The two timing modes on the RaceBox display", position: "29% 43%", scale: 1.38 },
      { title: "Physical controls", copy: "The button beside the screen and the red trim give the menu a physical context. The photograph also shows how much space the screen takes up on the device.", alt: "The RaceBox casing and button beside its screen", position: "14% 58%", scale: 1.22 },
    ],
    headline: "What to show before the specifications",
    decisions: [
      {title: "Open on the job",copy: "A technical term like GPS can describe a tracker, a map or a timer. The two menu options narrow that list in a glance."},
      {title: "Keep the interface readable",copy: "The display takes up most of the front of the unit. At phone width, the white lettering still separates the two timing modes."},
      {title: "Show a result next",copy: "For a similar campaign, record the real device from the start of one test to the saved result. A menu can identify the feature. Only a demonstration can show what the prototype does."},
    ],
    lesson: "Give a new reader the first photograph for five seconds. Ask what they would use the device for and what result they would expect. If they can name only a component, lead with a different view.",
    imageContext: "Original RaceBox campaign image showing the two main timers, history and settings.",
    servicePath: "/kickstarter-product-campaign-design", serviceLabel: "Plan a product campaign",
    guide: "kickstarter-prototype-rules", guideLabel: "What to show in a prototype demonstration",
  },
  {
    ...project("a-world-without-men", "Shay Horch"),
    title: "A novel by Shay Horch",
    category: "Publishing",
    seoTitle: "A World Without Men Kickstarter Book Campaign",
    description: "See how the hardcover of Shay Horch’s novel anchors its Kickstarter presentation and how to distinguish a book cover, a reading sample and a reward.",
    brief: "The cover of A World Without Men shows Earth inside an eye. The photograph puts a physical book around that image. A reader can see the title, author and binding in a single view.",
    contributionSummary: "Book campaign presentation",
    role: "My work here concerns the book’s campaign presentation. This study looks at how the image introduces the hardcover and which details a reader still needs before choosing an edition.",
    credit: "A World Without Men is a novel by Shay Horch. The book, cover illustration and campaign materials remain with their respective creators.",
    proofLabel: "A book shown at two scales",
    proofIntro: "Both views come from the same campaign image. Look first at the cover and then at the objects surrounding the book.",
    proofViews: [
      {title:"An unmistakable cover",copy:"The globe in the iris sits between the title and the author. A visitor can recognize that central image again in a smaller reward thumbnail.",alt:"An eye with the Earth in its iris on the book cover",position:"50% 47%",scale:1.3},
      {title:"A physical edition",copy:"The props stay outside the cover. They set the scene while leaving the book legible. The reward description still needs to say which items come with it.",alt:"The hardcover against the surrounding leaves and objects",position:"55% 73%",scale:1.08},
    ],
    headline: "Help a reader choose an edition",
    decisions: [
      {title:"Protect the title",copy:"The cover already carries the title and author. Adding a second headline across the photograph would make those details harder to read."},
      {title:"Offer a reading sample",copy:"For a first novel, follow the cover with a short passage. That lets a new reader decide whether the voice of the story suits them before comparing prices."},
      {title:"Separate the editions",copy:"Give the digital file, paperback and hardcover their own labels if you offer them. Confirm the binding and any extras in text beside the price."},
    ],
    lesson: "Ask someone to describe what will arrive in the parcel using the opening image alone. If a prop looks like a reward, make the contents explicit in the caption and the pledge description.",
    imageContext: "A World Without Men by Shay Horch, shown as a hardcover.",
    servicePath: "/kickstarter-product-campaign-design#books", serviceLabel: "Plan a book campaign",
    guide: "how-to-launch-a-book-on-kickstarter", guideLabel: "Plan editions and costs for a first book",
  },
] as const;
