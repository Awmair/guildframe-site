import type { LaunchGuide } from "./launch-guides";
import { contentDates } from "./content-dates";
export const marketingGuides: LaunchGuide[] = [
  {
    "slug": "board-game-kickstarter-marketing-plan",
    "title": "How to Market a Board Game on Kickstarter: A Phased Plan",
    "seoTitle": "Board Game Kickstarter Marketing Plan: 5 Phases",
    "description": "How to market a board game on Kickstarter, phase by phase: the pitch, a prelaunch audience, ad tests, reviewer previews, launch week and the live campaign.",
    "tag": "Launch marketing",
    "answer": "To market a board game on Kickstarter, work through five phases in order: settle a one sentence pitch and priced rewards, grow an email list from at least 3 months out, then open the Kickstarter prelaunch page 6 to 12 weeks before launch while you test capped ads and line up reviewer previews. Launch to that warm audience first, switch ads on to the checked live page, and keep updates, add ons and community posts going until the campaign closes.",
    "sections": [
      {
        "id": "positioning",
        "title": "Start with a one sentence pitch for the game",
        "paragraphs": [
          "Every board game marketing channel repeats the same pitch, so we write it before choosing any channel. A new visitor needs to know what players do, how long a game takes and why they would pick this one.",
          "New to Kickstarter marketing? If you have never promoted a campaign before, start with [how to market a Kickstarter](/guides/how-to-market-a-kickstarter), which explains the channels in plain terms. This page is the schedule for when you are ready to commit to a date.",
          "Playtest feedback is the best source, because players already use words for what they enjoyed. A quick party deck, a solo strategy game and a miniatures campaign ask for very different attention. Your landing page and ads should make that difference obvious in the first line.",
          "These four notes are enough to brief every channel that follows."
        ],
        "list": [
          "The player count, session length and confirmed reward contents.",
          "The strongest gameplay hook you can show on video or in a photo.",
          "The art and prototype parts that are still unfinished.",
          "The audiences that already know your work and the ones that need an introduction."
        ]
      },
      {
        "id": "readiness",
        "title": "Check the offer and the numbers before buying traffic",
        "paragraphs": [
          "Tabletop game marketing only pays when the offer underneath it works. So before any money goes into ads, confirm what each reward contains and which countries you can ship to.",
          "Then work out the costs behind each tier, including production, packaging, platform fees, delivery and advertising. Our guides to [pricing Kickstarter rewards](/guides/board-game-kickstarter-reward-pricing) and [setting a funding goal](/guides/board-game-kickstarter-funding-goal) walk through the sums. An attractive pledge total can still leave too little to deliver the game.",
          "If a core component is still changing, label it clearly as a prototype or settle it before promotion starts. The other guides you will want at this stage, from reward pricing to launch day, are collected on our [tabletop Kickstarter campaigns](/tabletop-kickstarter-campaigns) hub."
        ]
      },
      {
        "id": "phases",
        "title": "The plan in five phases",
        "paragraphs": [
          "We run board game marketing in five phases, and each one has a check before the next begins. This eight week example covers the last eight weeks before launch, and it assumes you already have a playable prototype, usable artwork, reward cost estimates and an email signup that opened a month or more earlier. It fits our house timeline, where the email list starts 3 months or more before launch, the prelaunch page opens 6 to 12 weeks out and the project goes to review at least 2 weeks before the date. If those inputs are missing, move the dates instead of skipping the checks.",
          "Give each row an owner and a review date. You can do the work in house or bring in help for single stages. The useful question at each review is whether the next phase has what it needs.",
          "Kickstarter's own advice is to start planning promotion as soon as you decide to run a project, beginning with the community you already have."
        ],
        "visual": {
          "kind": "steps",
          "title": "Each marketing phase ends with a check before money moves to the next",
          "steps": [
            {
              "label": "Foundation",
              "detail": "Pitch, rewards, costs and email signup settled before week 8"
            },
            {
              "label": "Audience",
              "detail": "Weeks 8 to 5: prelaunch page, list growth and followers"
            },
            {
              "label": "Proof",
              "detail": "Weeks 4 to 1: capped ad tests, review submission and the final page"
            },
            {
              "label": "Launch",
              "detail": "Warm audience first, then ads to the checked live page"
            },
            {
              "label": "Momentum",
              "detail": "Updates, add ons and a final days push until close"
            }
          ],
          "caption": "Guildframe's working plan. The week numbers are an example, not a required lead time."
        },
        "table": {
          "headers": [
            "Example period",
            "Work to finish",
            "Check before moving on"
          ],
          "rows": [
            [
              "Weeks 8 to 7",
              "Confirm the pitch, rewards, costs, artwork and missing assets",
              "Can someone new explain the game and the offer?"
            ],
            [
              "Weeks 6 to 5",
              "Open the prelaunch page and point the landing page, signup route and welcome email at it",
              "Does a real test signup receive the promised material?"
            ],
            [
              "Weeks 4 to 3",
              "Run capped creative tests, finish page copy and reward graphics, then submit for Kickstarter review",
              "Do visitors engage, and are the campaign facts settled?"
            ],
            [
              "Weeks 2 to 1",
              "Answer any review changes, then check the platform preview, launch email, spending rules and support plan",
              "Are publishing, budget and open risks approved?"
            ],
            [
              "Launch to close",
              "Check the live page, report spend and prepare approved updates",
              "What needs changing, and who approves it?"
            ]
          ]
        },
        "source": 0
      },
      {
        "id": "channels",
        "title": "Which board game marketing channels do what",
        "paragraphs": [
          "No single channel carries a board game launch, so we plan four side by side. Each one does a different job, and each one needs a different check.",
          "Your own email list is the channel you control. Kickstarter followers get a launch notification email when you go live, but you cannot message them directly, only through prelaunch updates. Paid social ads reach players who have never heard of you, and reviewers and communities show the game being played.",
          "The comparison below is how we decide what each channel is for before we spend on it."
        ],
        "visual": {
          "kind": "compare",
          "title": "Each channel does a different job, so plan all four rather than picking one",
          "columns": [
            {
              "name": "Your email list",
              "points": [
                "You can message it any time",
                "Needs consent, a welcome email and testing",
                "Your most direct launch day reach"
              ],
              "verdict": "Build it first",
              "highlight": true
            },
            {
              "name": "Kickstarter followers",
              "points": [
                "Kickstarter emails them at launch",
                "No direct messages, only prelaunch updates",
                "Count shows once 10 people follow"
              ],
              "verdict": "Collect alongside email"
            },
            {
              "name": "Paid social ads",
              "points": [
                "Reach players new to your game",
                "Need a spending cap and tracking",
                "Only as good as the page they land on"
              ],
              "verdict": "Test small, then scale on margin"
            },
            {
              "name": "Reviewers and communities",
              "points": [
                "Show the game being played",
                "Ask about fees and dates early",
                "Forums, Discord and conventions take time"
              ],
              "verdict": "Book months ahead"
            }
          ],
          "caption": "Guildframe's channel plan. Follower rules come from the Kickstarter Help Center.",
          "source": "Kickstarter Help Center, prelaunch page"
        },
        "source": 1
      },
      {
        "id": "worked-budget",
        "title": "Worked budget: release ad spend in stages",
        "paragraphs": [
          "A board game marketing strategy needs a spending rule as much as a channel list. In this hypothetical USD example, a publisher sets aside $1,000 for paid media. Campaign design, ad management, email software and production have separate budgets. The amounts are invented planning inputs, not a Guildframe quote, an industry average or a recommended minimum.",
          "Suppose the first $250 test produces 50 valid signups. That is $5 per signup and leaves $750 unspent. It does not tell you what a backer will cost, so we check that the welcome email arrived and subscribers used the game material before approving another test. The [advertising budget guide](/guides/kickstarter-advertising-budget-board-games) shows how to set the ceiling from your reward margin."
        ],
        "table": {
          "headers": [
            "Example allocation",
            "Media cap",
            "Release condition"
          ],
          "rows": [
            [
              "First prelaunch test, week 4",
              "$250",
              "The page, signup event and welcome email pass a real test."
            ],
            [
              "Revised test, week 3",
              "$250",
              "The first results are reviewed and the specific issue is fixed."
            ],
            [
              "Live campaign test",
              "$300",
              "The campaign is live, reward economics are checked and pledge reporting works."
            ],
            [
              "Unassigned reserve",
              "$200",
              "The publisher approves a defined use, or it stays unspent."
            ],
            [
              "Total media allowance",
              "$1,000",
              "A ceiling across these stages, separate from service fees and other launch costs."
            ]
          ]
        },
        "source": 3
      },
      {
        "id": "audience",
        "title": "Give people something to play or read",
        "paragraphs": [
          "People sign up for a game they can picture at their table, so we lead with something useful. A gameplay video, a downloadable rulebook or a print and play sample gives a visitor a reason to stay.",
          "Ask permission to email, then use each message to explain one part of the game or share a real change. The [prelaunch email list guide](/guides/kickstarter-prelaunch-email-list) has a five message sequence you can adapt. A subscriber who has played a sample round is far easier to convert on launch day than one who only saw a box render."
        ]
      },
      {
        "id": "measure",
        "title": "Measure the actions that decide the next step",
        "paragraphs": [
          "Measurement is there to answer one question at each review, which is whether to spend more. So we record traffic, signups, email clicks, campaign visits and attributable pledges where the tools can show them.",
          "Give every link a consistent name so you know which email or ad it came from. Kickstarter referral reports show attributed pledges and amounts rather than clicks, which our [referral tags guide](/guides/kickstarter-referral-tags-tracking) explains. A signup count is useful for testing interest, but it is not a promise of a future pledge."
        ],
        "source": 2
      },
      {
        "id": "launch",
        "title": "Decide to launch, revise or wait",
        "paragraphs": [
          "Before you announce a fixed date, we put the rules, reward contents, manufacturing assumptions, shipping approach, campaign page and signup test in one review. Unresolved issues get an owner. A large follower count cannot fix an unfinished reward or a delivery plan you cannot afford. A short runway is a common reason to wait too, because a month can finish the page but cannot build a new audience, so moving the date is usually cheaper than a weak launch.",
          "When the answer is launch, the [launch checklist](/guides/board-game-kickstarter-launch-day-checklist) covers the final week and the first hour. Check the live campaign link, email links and ad destinations before promoting, and keep a draft update ready for the first common backer questions."
        ],
        "table": {
          "headers": [
            "Decision",
            "Reason",
            "Next action"
          ],
          "rows": [
            [
              "Launch",
              "The product facts, page, budget and support owners are approved",
              "Publish using the checklist and verify the live links"
            ],
            [
              "Revise",
              "A specific page, offer or tracking problem can be fixed",
              "Name the fix and review it before more promotion"
            ],
            [
              "Wait",
              "Costs, assets or delivery assumptions are still open",
              "Reset the date and finish the missing work"
            ]
          ]
        }
      },
      {
        "id": "help",
        "title": "Marketing your board game with us",
        "paragraphs": [
          "We plan and run tabletop game marketing for a living, from the first landing page to the last day of the campaign. You can run every phase above yourself. The honest limit is that the audience, the ads and the page all peak in the same weeks, and one person rarely has the hours for all three.",
          "Our Creator Launch package is $2,500 and covers the launch strategy, the campaign page and the campaign video; Founder Launch is $3,500 and adds branding and a website. Prelaunch emails, ads and live campaign management are quoted separately on top of either package. See [Kickstarter launch services for tabletop games](/kickstarter-launch-services) for the scope, or [prelaunch marketing](/kickstarter-prelaunch-marketing) if the audience phase is the gap."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How long should I market a board game before Kickstarter?",
        "answer": "We start the email list 3 months or more before launch, once the pitch, rewards and costs are settled, and open the prelaunch page 6 to 12 weeks out. That makes about 90 days or more for a first game. Existing audience, assets and testing needs change that, so set review checks before committing to a public date."
      },
      {
        "question": "What is the best way to market a board game on Kickstarter?",
        "answer": "Use several channels with different jobs. Build your own email list first, collect Kickstarter followers alongside it, test paid ads on a capped budget and line up reviewer previews. Then launch to the warm audience before switching ads on."
      },
      {
        "question": "Can a good campaign page replace prelaunch marketing?",
        "answer": "No. The page explains the offer, but people still need a way to find it. Plan the audience, emails and promotion alongside the creative."
      },
      {
        "question": "Do I need a large email list to launch?",
        "answer": "List size alone does not answer that. Check whether contacts asked to hear from you, engage with the game and understand the offer. Use a cautious budget rather than assuming a fixed percentage will pledge."
      },
      {
        "question": "What if I only have a month before launch?",
        "answer": "A month is enough to finish the page, run one capped ad test and tell the people who already know your game. It is not enough to build a new audience from nothing, because we plan 3 months or more for that alone. If your list and followers are still small, moving the date is usually cheaper than a weak launch."
      }
    ],
    "sources": [
      {
        "label": "When and how to start planning your promotion strategy",
        "publisher": "Kickstarter Help Center",
        "href": "https://help.kickstarter.com/en-us/articles/16236407-when-and-how-should-i-start-planning-my-promotion-strategy"
      },
      {
        "label": "Setting up a Kickstarter prelaunch page",
        "publisher": "Kickstarter",
        "href": "https://help.kickstarter.com/en-us/articles/16236379-setting-up-your-project-s-pre-launch-page"
      },
      {
        "label": "Custom referral tags and pledge reports",
        "publisher": "Kickstarter",
        "href": "https://help.kickstarter.com/en-us/articles/16236548-how-do-i-create-a-custom-referral-tag-and-track-referral-stats"
      },
      {
        "label": "Kickstarter advertising budget and acquisition cost example",
        "publisher": "Guildframe",
        "href": "/guides/kickstarter-advertising-budget-board-games"
      }
    ],
    "relatedSlugs": [
      "kickstarter-prelaunch-email-list",
      "kickstarter-advertising-budget-board-games",
      "board-game-kickstarter-launch-day-checklist",
      "choose-board-game-kickstarter-marketing-agency"
    ],
    "servicePath": "/kickstarter-launch-services",
    "serviceLabel": "Kickstarter launch services for tabletop games",
    "published": "2026-10-03",
    "updated": contentDates.seoFixDecember
  },
  {
    "slug": "kickstarter-prelaunch-email-list",
    "title": "Kickstarter Prelaunch Email List: Signup Page to Launch Sequence",
    "seoTitle": "Kickstarter Prelaunch Email List: Board Games",
    "description": "Plan a tabletop Kickstarter email signup page, welcome email and prelaunch sequence. Test delivery and explain how your list differs from platform followers.",
    "tag": "Email & prelaunch",
    "answer": "Build a Kickstarter prelaunch email list from one signup page that explains the game and says exactly what subscribers will receive, a welcome email that delivers it, and a short sequence that ends with the launch email. Test the form, welcome email and unsubscribe link before you promote it. Kickstarter followers only get platform notifications, so your own list needs its own consent and software, and you should count the two audiences separately.",
    "servicePath": "/kickstarter-prelaunch-marketing",
    "serviceLabel": "Kickstarter prelaunch marketing for board games",
    "sources": [
      {
        "label": "Setting up a Kickstarter prelaunch page",
        "publisher": "Kickstarter",
        "href": "https://help.kickstarter.com/en-us/articles/16236379-setting-up-your-project-s-pre-launch-page"
      },
      {
        "label": "Planning Kickstarter promotion",
        "publisher": "Kickstarter",
        "href": "https://www.kickstarter.com/help/handbook/promotion"
      },
      {
        "label": "Campaign URL parameters and reporting",
        "publisher": "Google Analytics",
        "href": "https://support.google.com/analytics/answer/10917952"
      }
    ],
    "relatedSlugs": [
      "kickstarter-followers-before-launch",
      "kickstarter-prelaunch-page-guide",
      "board-game-kickstarter-marketing-plan",
      "kickstarter-live-campaign-updates"
    ],
    "sections": [
      {
        "id": "signup",
        "title": "Make the reason to sign up clear",
        "paragraphs": [
          "Explain the game in a few lines and show a product image or a readable sample. Say what people will receive: gameplay previews, progress notes and the launch announcement. Keep the form short enough to use on a phone.",
          "For a card game, show a few cards and a sample round. For an RPG, offer a sample spread or a short playable scene. A miniatures project can show scale and exactly which physical products or files are planned. Match the signup promise to material you can actually provide.",
          "If you are building the list from nothing, start with the people who have already played the game, such as playtesters and anyone who asked about it at a game night. Send them all to this one signup page, and give them a reason to join, like a sample round or a print and play file. Our guide on [how to get Kickstarter backers](/guides/how-to-get-kickstarter-backers) covers where the next people come from, one source at a time.",
          "Any mainstream email tool will do if it can run a signup form, send the welcome email automatically and export your contacts. We do not name one best tool, because the list matters more than the software. What matters is that the account is in your name, so the list stays yours after the campaign."
        ]
      },
      {
        "id": "followers",
        "title": "Plan platform followers and email contacts separately",
        "paragraphs": [
          "The Kickstarter prelaunch page lets people request a launch notification. Kickstarter sends that message and provides prelaunch updates; creators cannot directly message followers through that follower list.",
          "Your own signup page creates a different relationship. You choose the email software, explain the messages and confirm permission through the flow you use. A platform follow never adds someone to your external mailing list, so plan the two audiences as separate channels."
        ],
        "visual": {
          "kind": "compare",
          "title": "Kickstarter followers and your email list are two separate audiences",
          "source": "Kickstarter Help Center, prelaunch pages",
          "columns": [
            { "name": "Kickstarter followers", "points": ["Kickstarter sends the launch notification", "Prelaunch updates can reach them by email", "You cannot message them directly"], "verdict": "Platform owned" },
            { "name": "Your email list", "points": ["You choose the software and messages", "Needs its own signup and consent", "Gameplay, reward and launch emails"], "verdict": "Creator owned", "highlight": true }
          ]
        },
        "source": 0
      },
      {
        "id": "sequence",
        "title": "Write messages around the questions a player has",
        "paragraphs": [
          "The sequence below is a planning example, not a required number of emails. Adjust it to the game, launch date and material you have. Several useful messages are better than repeated countdowns that add nothing.",
          "Keep one clear action in each message. Let someone read the sample, watch the turn or visit the campaign without searching past several unrelated links."
        ],
        "table": {
          "headers": [
            "Message",
            "What it explains",
            "Useful next action"
          ],
          "rows": [
            [
              "Welcome",
              "What the game is and what messages to expect",
              "Read or view a short gameplay sample."
            ],
            [
              "Gameplay",
              "A turn, decision or scene that shows the experience",
              "See the rules sample or playable preview."
            ],
            [
              "Rewards",
              "The confirmed editions, contents and relevant differences",
              "Compare the planned rewards."
            ],
            [
              "Launch date",
              "The date, platform and current project status",
              "Follow the platform prelaunch page."
            ],
            [
              "Campaign live",
              "That funding is open, with the correct campaign link",
              "Visit the live campaign."
            ]
          ]
        }
      },
      {
        "id": "test",
        "title": "Run a real signup before promoting the page",
        "paragraphs": [
          "Submit the form on desktop and mobile with an address you control. Check that the contact appears in the intended list, the welcome email arrives and every link opens the right page. Repeat the check when the form or email integration changes.",
          "Check failure states too. A broken submission should show a useful message and preserve what the visitor entered. Verify sender details, reply handling and the unsubscribe path before sending messages to the audience."
        ],
        "list": [
          "Record where the signup came from without collecting unnecessary personal details.",
          "Confirm the contact is added once rather than duplicated.",
          "Check the message on a phone and with images hidden.",
          "Make it easy to leave the list.",
          "Keep the launch URL current if the schedule changes."
        ]
      },
      {
        "id": "engagement",
        "title": "Review clicks and intent alongside the list count",
        "paragraphs": [
          "Track successful signups, email delivery and clicks to useful game material. Opens alone are a weak measure of interest because email software and privacy features affect them. A reply about the gameplay or a visit to the reward comparison can give more context.",
          "Use consistent campaign links in emails. Google Analytics documents source, medium, campaign and content parameters for identifying traffic and creative variants. Keep names stable so one message does not appear under several labels in reporting."
        ],
        "source": 2
      },
      {
        "id": "handoff",
        "title": "Keep the accounts and messages organized",
        "paragraphs": [
          "The creator should own the landing page, contact list and email account. Agree who drafts messages, who confirms product facts and who presses send. Store the approved sequence and reporting definitions with the launch brief.",
          "At campaign close, review what the contacts expected to receive before changing the email plan. Backer updates, new project announcements and store promotions may need different audiences and expectations."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I email Kickstarter prelaunch followers directly?",
        "answer": "Kickstarter does not provide a direct messaging route for that follower list. It sends launch notifications and notifications for prelaunch updates. An external mailing list needs a separate signup flow."
      },
      {
        "question": "What should the welcome email say?",
        "answer": "Explain the game, remind the reader what they signed up for and give them one useful sample or next step. Keep the sender and reply details clear."
      },
      {
        "question": "How many prelaunch emails should I send?",
        "answer": "Use the messages needed to explain the game and the offer. The right frequency depends on the schedule and audience response; there is no required universal sequence."
      },
      {
        "question": "How do I build an email list from nothing?",
        "answer": "Start with the people who have already played the game, such as playtesters and anyone who asked about it at a game night. Send them to one signup page with a clear reason to join, like a sample round or a print and play file. Then add new sources one at a time, so you can see which ones actually bring signups."
      },
      {
        "question": "What email tool should I use for my Kickstarter list?",
        "answer": "Any mainstream email tool will do if it can run a signup form, send the welcome email automatically and export your contacts. We do not name one best tool, because the list matters more than the software. Make sure the account is in your name, so the list stays yours after the campaign."
      }
    ],
    "published": "2026-10-03",
    "updated": "2026-11-25"
  },
  {
    "slug": "kickstarter-advertising-budget-board-games",
    "title": "How Much Should You Spend on Kickstarter Ads? A Board Game Budget",
    "seoTitle": "How Much to Spend on Kickstarter Ads: Board Game Budget",
    "description": "Cap ad spend per backer at what one reward leaves after costs. Kickstarter says a backer from ads costs $15 to $50. Test small, then scale what works.",
    "tag": "Paid advertising",
    "answer": "Spend no more on Kickstarter ads per backer than one reward leaves after production, delivery, fees, fixed costs and a reserve, multiply that by the backers you need from paid traffic, and start with a small capped test before you scale. Kickstarter's tabletop marketing guide says a backer won through ads can cost $15 to $50, and that many successful campaigns aim for a 2.5x return on ad spend. In our board game example below, a $60 reward leaves only $12 to win a backer. Keep the management fee, media spend and platform fees on separate lines, because ROAS measures attributed revenue, not campaign profit.",
    "servicePath": "/kickstarter-advertising",
    "serviceLabel": "Kickstarter advertising for board games and TTRPGs",
    "sources": [
      {
        "label": "Custom referral tags and pledge reports",
        "publisher": "Kickstarter",
        "href": "https://help.kickstarter.com/en-us/articles/16236548-how-do-i-create-a-custom-referral-tag-and-track-referral-stats"
      },
      {
        "label": "Campaign URL parameters and reporting",
        "publisher": "Google Analytics",
        "href": "https://support.google.com/analytics/answer/10917952"
      },
      {
        "label": "Kickstarter fee information by creator country",
        "publisher": "Kickstarter",
        "href": "https://www.kickstarter.com/help/fees"
      },
      {
        "label": "How to market a tabletop game in 7 steps (February 20, 2025)",
        "publisher": "Kickstarter",
        "href": "https://updates.kickstarter.com/how-to-market-a-tabletop-game-in-7-steps/"
      }
    ],
    "relatedSlugs": [
      "kickstarter-fees",
      "board-game-kickstarter-marketing-plan",
      "kickstarter-prelaunch-email-list",
      "board-game-kickstarter-campaign-design-cost"
    ],
    "sections": [
      {
        "id": "budget",
        "title": "Put each cost in its own budget line",
        "paragraphs": [
          "A quote for ad management is not the same as the amount spent on ads. List the management fee, creative production, media spend and any software separately. Decide who pays the advertising platform and who can change the spending limit.",
          "Keep reward production, packaging, delivery obligations, platform fees and relevant taxes in the campaign cost model. Check the platform fee schedule for your creator country instead of using one payment processing figure for every country.",
          "Ads are optional, so the first budget question is whether you need them at all. A small goal with a real community behind it, such as an email list, a Discord or a group of playtesters, can fund without paid traffic. The honest ceiling is that without ads you mostly reach people who already know you, so the goal has to fit that audience."
        ],
        "source": 2
      },
      {
        "id": "economics",
        "title": "Work backwards from the amount left to deliver the reward",
        "paragraphs": [
          "Illustrative example: a reward brings in $60 and its non-ad costs are $42. That leaves $18 before advertising, fixed project costs and reserves. Paying $18 to acquire the pledge would use all of that remainder. A practical limit needs room for the other costs and uncertainty.",
          "Use your actual supplier quotes and reward mix. A deluxe bundle can have a higher pledge value and higher production cost at the same time. Do not assume every reward supports the same acquisition cost. The example is arithmetic, not a recommended budget or a forecast."
        ],
        "table": {
          "headers": [
            "Illustrative item",
            "Amount",
            "Meaning"
          ],
          "rows": [
            [
              "Pledge revenue",
              "$60",
              "Revenue from one example reward."
            ],
            [
              "Non-ad reward costs",
              "$42",
              "Example production, delivery and fee allocation."
            ],
            [
              "Remainder before ads and other costs",
              "$18",
              "An upper arithmetic limit before fixed costs and reserves, not a spending target."
            ]
          ]
        }
      },
      {
        "id": "test",
        "title": "Set a test that can answer a specific question",
        "paragraphs": [
          "Decide what you want to learn: which gameplay message gets attention, whether visitors understand the offer or which creative brings qualified signups. Keep enough of the setup consistent to compare the thing you are testing.",
          "Agree the maximum spend and review points before starting. Do not increase the budget just because an image gets clicks. Check that the landing page works, the offer is clear and the next action is measured before making that decision."
        ],
        "list": [
          "Name the message or creative being tested.",
          "Define the audience and destination page.",
          "Record the media limit and who approves changes.",
          "Specify the events the setup can actually track.",
          "Write down what would trigger a revision or stop."
        ]
      },
      {
        "id": "leads",
        "title": "Keep prelaunch lead cost separate from backing behavior",
        "paragraphs": [
          "If an illustrative test spends $500 and records 100 valid signups, its cost per signup is $5. That does not establish a cost per backer. Some contacts will never pledge, some may arrive through other channels and some may choose different rewards.",
          "Review consent, delivery, engagement and campaign visits alongside cost. A large list with little interest can be less useful than a smaller group that understands the game. Avoid applying an assumed lead to backer conversion rate as though it were measured evidence."
        ]
      },
      {
        "id": "attribution",
        "title": "Agree which reports you will use",
        "paragraphs": [
          "Kickstarter custom referral tags report attributed pledges and amounts, not link clicks. Use consistent campaign links and document the reporting source. Your advertising platform and Kickstarter may count results differently.",
          "For your own landing page, Google Analytics campaign parameters identify the traffic source, medium, campaign and creative. They are labels, not proof that a later pledge was caused by the ad. Explain the attribution window and avoid adding overlapping reports together."
        ],
        "source": 0
      },
      {
        "id": "profit",
        "title": "Read ROAS as revenue, then check the costs",
        "paragraphs": [
          "Illustrative example: $2,000 of attributed pledge revenue on $1,000 of media spend is a ROAS of 2.0. Production, delivery, platform fees, taxes, refunds where relevant and service fees still need to be paid. The ratio alone cannot tell you whether the campaign is profitable.",
          "During the live campaign, review spend, reward mix and attributable pledges against the cost model. Increase, change or pause spend under the approval rules you agreed. When results are unclear, state the uncertainty instead of treating the highest report as the answer. That's how we report on every campaign we run ads for, with media spend kept apart from our fee."
        ],
        "visual": {
          "kind": "stats",
          "title": "A 2.0 ROAS doubles the ad spend in revenue, not in profit",
          "caption": "Illustrative example from the paragraph above. Replace every figure with your own campaign numbers.",
          "stats": [
            { "value": "$1,000", "label": "Media spend", "note": "Example figure" },
            { "value": "$2,000", "label": "Attributed pledges", "note": "Revenue, before any costs" },
            { "value": "2.0", "label": "ROAS", "note": "Still owes production, delivery, platform fees and service fees" }
          ]
        }
      }
    ],
    "faqs": [
      {
        "question": "Is there one recommended ad budget for a board game Kickstarter?",
        "answer": "No. Reward economics, existing audience, channels, creative and test needs determine a sensible budget. Agree a capped test and review it before scaling."
      },
      {
        "question": "Does a low cost per signup mean the campaign will fund?",
        "answer": "No. Signup cost measures the prelaunch action. Funding also depends on engagement, the offer, reward economics and the number of contacts who later back the campaign."
      },
      {
        "question": "Does ROAS include the agency fee or production costs?",
        "answer": "The usual revenue to ad spend ratio does not include those costs. State the calculation used and evaluate campaign profit separately."
      },
      {
        "question": "Are Facebook ads worth it for a board game Kickstarter?",
        "answer": "They can be, when one reward leaves enough room after production, delivery and fees to pay for a backer. Run a capped test with a clear stop rule first, and judge it on signups and attributable pledges rather than clicks."
      },
      {
        "question": "Can Guildframe manage the ads?",
        "answer": "Yes. Umair manages paid advertising at Guildframe. The scope defines channels, creative, account access, spend limits and reporting, with media spend separate from the service fee."
      },
      {
        "question": "Can I run a Kickstarter without ads?",
        "answer": "Yes, if the goal is small and a real community already wants the game, such as an email list, a Discord or a group of playtesters. The honest ceiling is that without ads you mostly reach people who already know you. If the numbers only work once strangers back the game, plan a capped ad test instead."
      }
    ],
    "published": "2026-10-03",
    "updated": contentDates.seoFixDecember
  },
  {
    "slug": "kickstarter-live-campaign-updates",
    "title": "Kickstarter Campaign Updates: A Practical Plan for Tabletop Creators",
    "seoTitle": "Kickstarter Campaign Updates: How Often to Post",
    "description": "How often to post Kickstarter campaign updates, a 30 day update rhythm, a delay update template and the monthly minimum Kickstarter expects after funding.",
    "tag": "Campaign management",
    "answer": "During a 30 day Kickstarter campaign, we recommend a useful update every three to five days, plus posts at launch, on funding and in the final two days. After funding, post at least once a month, because that is the minimum Kickstarter says it expects from creators.",
    "servicePath": "/kickstarter-campaign-management",
    "serviceLabel": "Kickstarter campaign management",
    "sources": [
      {
        "label": "Communicating with backers",
        "publisher": "Kickstarter",
        "href": "https://www.kickstarter.com/help/handbook/updates"
      },
      {
        "label": "Planning Kickstarter promotion",
        "publisher": "Kickstarter",
        "href": "https://www.kickstarter.com/help/handbook/promotion"
      },
      {
        "label": "What should I post an update about, and how often?",
        "publisher": "Kickstarter Help Center",
        "href": "https://help.kickstarter.com/en-us/articles/16236488-what-should-i-post-an-update-about-and-how-often"
      },
      {
        "label": "What is a Project Update Request?",
        "publisher": "Kickstarter Help Center",
        "href": "https://help.kickstarter.com/en-us/articles/16236555-what-is-a-project-update-request"
      },
      {
        "label": "How to overcome the mid campaign slump (February 4, 2025)",
        "publisher": "Kickstarter",
        "href": "https://updates.kickstarter.com/overcome-the-mid-campaign-slump/"
      }
    ],
    "relatedSlugs": [
      "kickstarter-stretch-goals-planning",
      "board-game-pledge-manager-checklist",
      "board-game-kickstarter-launch-day-checklist",
      "board-game-kickstarter-marketing-plan"
    ],
    "sections": [
      {
        "id": "how-often",
        "title": "How often to post Kickstarter updates",
        "paragraphs": [
          "Kickstarter does not set a required frequency during the campaign. Its Help Center says some creators post every day and some post more sporadically. After funding, it expects at least one new update a month until rewards are delivered.",
          "There is also a backstop. Once a project goes more than four weeks without an update and rewards are not yet fulfilled, backers can send an anonymous update request, and Kickstarter emails the creator. So the monthly rhythm after funding is the floor, not a target.",
          "During the campaign we plan one useful update every three to five days, with extra posts around the moments backers care about. The timeline below is the rhythm we use for a 30 day campaign. Skip a slot rather than post filler, because an update that says nothing teaches backers to stop opening them."
        ],
        "source": 2,
        "visual": {
          "kind": "timeline",
          "title": "Guildframe's recommended update rhythm for a 30 day campaign",
          "events": [
            { "when": "Day 1", "label": "We're live", "detail": "The live link, a reward overview and any early backer offer", "highlight": true },
            { "when": "Day 2 or 3", "label": "Thank you and first answers", "detail": "The top questions from the comments, answered once" },
            { "when": "Funding day", "label": "We funded", "detail": "What it means for production and the next stretch goal", "highlight": true },
            { "when": "Days 5 to 10", "label": "Show the game", "detail": "A sample turn, a component close up or a rules preview" },
            { "when": "Days 11 to 24", "label": "Every 3 to 5 days", "detail": "A stretch goal, a review, a production note or a recurring question" },
            { "when": "Days 25 to 28", "label": "Last week plan", "detail": "Add ons, the pledge manager plan and what is still unlocked" },
            { "when": "Final 2 days", "label": "Final call", "detail": "What backers get, what closes and when the campaign ends" },
            { "when": "Close", "label": "Thank you and next steps", "detail": "The result, the survey plan and the next update date", "highlight": true },
            { "when": "After funding", "label": "At least monthly", "detail": "Kickstarter's minimum until rewards are delivered" }
          ],
          "caption": "Guildframe's recommendation, not a Kickstarter rule. The monthly minimum after funding comes from Kickstarter's Help Center.",
          "source": "Kickstarter Help Center"
        }
      },
      {
        "id": "owners",
        "title": "Agree the support period and who can publish",
        "paragraphs": [
          "A rhythm only works if someone owns it. Before launch, name the person who checks comments, the person who confirms product facts and the person who publishes updates. In a small project they may be the same person, but the responsibilities still need to be clear.",
          "If you hire campaign support, write down the live dates, working hours, approval route and response expectations. An agency cannot accurately answer a manufacturing or shipping question unless the creator supplies the current facts, so the approval route matters more than the drafting."
        ]
      },
      {
        "id": "calendar",
        "title": "Prepare useful messages before the campaign is busy",
        "paragraphs": [
          "Launch week leaves little time for writing, so we draft early. Prepare the launch announcement and collect material for a gameplay example, a reward explanation and a project progress note. The table below is a Guildframe planning example, and each message should answer a real question rather than fill the calendar.",
          "Kickstarter treats updates as a way to show progress and the work behind a project. Its handbook also recommends checking messages and comments and addressing frequent questions in updates. If a stretch goal is coming, plan its graphic and wording with the [stretch goals guide](/guides/kickstarter-stretch-goals-planning) before it unlocks."
        ],
        "table": {
          "headers": [
            "Moment",
            "Useful update",
            "Approval needed"
          ],
          "rows": [
            [
              "Launch",
              "The campaign is live, with the correct link and reward overview.",
              "Campaign owner confirms the live page."
            ],
            [
              "Repeated question",
              "A gameplay, edition or shipping explanation.",
              "Person responsible for those facts."
            ],
            [
              "Approved milestone",
              "Confirmed stretch goal contents and any effect on delivery.",
              "Product and production owner."
            ],
            [
              "A delay or change",
              "What changed, why it matters and when more information will follow.",
              "Creator and relevant supplier."
            ],
            [
              "Campaign close",
              "Current outcome, next communication and planned handoff.",
              "Campaign owner and post campaign lead."
            ]
          ]
        },
        "source": 0
      },
      {
        "id": "quiet-middle",
        "title": "Expect the middle weeks to go quiet",
        "paragraphs": [
          "A quiet stretch can feel like failure on a first campaign, so it helps to know what normal looks like. Kickstarter says pledges come rolling in during the first few days, then momentum slows into a mid campaign plateau, and it calls that plateau completely normal.",
          "So we plan the quiet weeks instead of waiting them out. Use the slots in the rhythm above for a sample turn, a review, a recurring question answered or a stretch goal, and ask early backers to share the project with friends who play. If the first days were slow as well, our guide on [why Kickstarter campaigns fail](/guides/why-kickstarter-campaigns-fail) walks through whether to push on or relaunch."
        ],
        "source": 4
      },
      {
        "id": "delay-template",
        "title": "Use this template when something is late",
        "paragraphs": [
          "Delay updates are the hardest to write, and silence is what worries backers most. Kickstarter's handbook says backers worry when they don't hear from you, and it encourages creators to share delays or changes to the plan. We use the same six part structure for every delay update so nothing important is left out.",
          "Here is a short example for a card game. \"Our card proofs came back with a color shift on the night deck, so the printer is running a second proof. That moves our delivery estimate from March to April or May. Everything else is on schedule. We'll post photos of the new proofs next Friday, even if the fix isn't final.\" Send it as soon as the facts are confirmed, then keep the promise about when backers will hear next."
        ],
        "list": [
          "What happened, in one sentence, and which rewards it affects",
          "Why, using the confirmed cause in plain words",
          "What it changes, with the new estimate given as a range",
          "What stays the same, so backers know the rest is on track",
          "What happens next and who is handling it",
          "The date of the next update, even if nothing has changed by then"
        ],
        "source": 0
      },
      {
        "id": "questions",
        "title": "Keep one record of recurring questions",
        "paragraphs": [
          "Most mid campaign updates start as a comment someone asked twice. Save the question, the current answer and the person who confirmed it. A question about sleeved card storage needs checked dimensions, and a question about an RPG supplement needs the correct system requirements. A generic answer can create a new problem.",
          "When several people ask the same thing, improve the campaign page or publish an update so the answer is easier to find. Use consistent reward names and product descriptions across comments, emails and the page."
        ]
      },
      {
        "id": "changes",
        "title": "Review new promises before they become campaign copy",
        "paragraphs": [
          "A new sculpt, extra deck or upgraded box changes more than a graphic. Confirm its cost, production impact, reward eligibility and delivery implications before announcing it. Keep the approved details with the campaign brief.",
          "Tell the designer and ad operator when the offer changes. The campaign page, reward chart, email and live ads should not describe different bundles. Remove obsolete creative from the active plan rather than leaving it to compete with the corrected version."
        ]
      },
      {
        "id": "reporting",
        "title": "Use a report that supports the next action",
        "paragraphs": [
          "The live report can cover spend, attributable pledges, current reward mix, email activity, recurring questions and unfinished tasks. Put the reporting date and source beside each figure. Different tools may have different attribution rules.",
          "End a review with decisions and owners: which creative changes, whether spend stays within the limit and which backer question needs an update. A report full of numbers is less useful if no one knows what happens next."
        ]
      },
      {
        "id": "close",
        "title": "Hand over communication after the campaign",
        "paragraphs": [
          "The close is where the monthly rhythm begins. Prepare an update explaining what is known and what comes next, and keep manufacturing, surveys, shipping charges and delivery dates tied to the facts confirmed by the creator and suppliers. The [pledge manager checklist](/guides/board-game-pledge-manager-checklist) covers the survey side.",
          "Hand over approved assets, the FAQ record, reports and the next update schedule. We run live updates as part of [Kickstarter campaign management](/kickstarter-campaign-management), and the monthly updates after funding sit with [post campaign support](/post-campaign-support). Either way, backers should know where to find the next message while production details are still being confirmed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How often should I post Kickstarter updates?",
        "answer": "During a 30 day campaign, we recommend a useful update every three to five days, plus posts at launch, on funding and in the final two days. After funding, Kickstarter expects at least one update a month until rewards are delivered."
      },
      {
        "question": "What should a Kickstarter delay update say?",
        "answer": "Say what happened and which rewards it affects, the confirmed cause, the new estimate as a range, what stays the same, what happens next and the date of the next update."
      },
      {
        "question": "What happens if I stop posting updates after funding?",
        "answer": "Once a project goes more than four weeks without an update and rewards are not fulfilled, backers can send an anonymous update request. Kickstarter then emails the creator to say backers want a new update."
      },
      {
        "question": "Should I wait until I have good news to update backers?",
        "answer": "No. Explain delays or changes clearly using confirmed facts. If a detail is still uncertain, say what is being checked and when you expect to share more."
      },
      {
        "question": "Can a campaign manager approve shipping or manufacturing promises?",
        "answer": "Those facts need confirmation from the creator and relevant suppliers. The campaign manager can draft the communication and follow the agreed approval process."
      },
      {
        "question": "What should be handed over when live support ends?",
        "answer": "The agreed files, approved copy, reporting definitions, FAQ answers, outstanding tasks and next communication dates, with owners for each remaining job."
      },
      {
        "question": "My campaign has gone quiet in the middle. Is that normal?",
        "answer": "Yes. Kickstarter says pledges come rolling in during the first few days, then momentum slows into a mid campaign plateau that is completely normal. Use the quiet weeks for useful updates, such as a sample turn, a review or a stretch goal, and ask early backers to share the project."
      }
    ],
    "published": "2026-10-03",
    "updated": "2026-11-25"
  }

];
