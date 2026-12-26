/**
 * Single source of truth: work list + case study content.
 * Sorted newest → oldest (year, then sortOrder).
 */

const baseProjects = [
  {
    slug: "audio-twin",
    name: "Audio Twin Finder",
    year: "2026",
    sortOrder: 0,
    discipline: "Side project · Consumer",
    liveUrl: "https://audiotwins.vercel.app/",
    liveLabel: "Live app",
    thumbnail: "/images/work/audio-twin/cover.webp",
    heroImage: "/images/work/audio-twin/cover.webp",
    tileBg: "#F7F3EE",
    card: {
      contribution: "Design and build · live",
      category: "Side project",
      subtitle: "Helps Wrapped listeners find their anonymous Audio Twin",
      tags: ["Consumer", "Mobile web"],
      gradient: "linear-gradient(135deg, #1a1a1a 0%, #cdf564 100%)",
    },
    caseStudy: {
      headline: "Wrapped gave everyone a twin. Then it kept them anonymous.",
      summary:
        "Spotify Wrapped 2026 paired every listener with an anonymous Audio Twin. Audio Twin Finder is an independent fan project that helps the two of you find each other. I designed and built it end to end, from idea to live app in 24 hours, then made the launch reels and kept shipping.",
      meta: [
        { label: "Role", value: "Product design · Front-end" },
        { label: "Type", value: "Side project" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Mobile web" },
        { label: "First version", value: "24 hours" },
      ],
      gallery: [
        {
          src: "/images/work/audio-twin/cover.webp",
          alt: "Audio Twin Finder on three phones: the intro, the twin's card and the match",
        },
      ],
      blocks: [
        {
          type: "text",
          label: "The idea",
          title: "Wrapped gave everyone a twin. Then it kept them anonymous.",
          body: [
            "Wrapped 2026 paired every listener with an Audio Twin: someone who listens just like them. The card shows the twin's city, age, star sign, when they usually listen, the year they joined Spotify and a song from their library. It doesn't show a name, and there's no way to reach them.",
            "Audio Twin Finder closes that loop. You add what Wrapped showed about your twin, plus the same things about you. When your twin does the same, your two cards describe each other and the app connects you.",
          ],
        },
        {
          type: "statement",
          text: "Two strangers, two cards. A match only counts when each card describes the other person.",
        },
        {
          type: "phones",
          label: "The flow",
          caption:
            'From "you have a twin" to the twin\'s card to the match, with the story image to share at the end.',
          images: [
            {
              src: "/images/work/audio-twin/intro.jpg",
              width: 1170,
              height: 2532,
              alt: "Intro screen: Don't freak out, but you have a twin, above a glowing globe",
            },
            {
              src: "/images/work/audio-twin/card.jpg",
              width: 1170,
              height: 2532,
              alt: "The twin's card: close to Vienna, Austria, 42, Capricorn, listens in the afternoon, joined Spotify in 2013",
            },
            {
              src: "/images/work/audio-twin/match.jpg",
              width: 1170,
              height: 2532,
              alt: "Match screen with confetti: How you're connected, a handle to say hi, and a line drawn between two cities on the globe",
            },
            {
              src: "/images/work/audio-twin/share.jpg",
              width: 1170,
              height: 2532,
              alt: "Share sheet with a story image of the twin's card and an 'Is it you?' button",
            },
          ],
        },
        {
          type: "text",
          label: "Decision 01",
          title: "One question per screen.",
          body: [
            "The first version was one long form: your card and your twin's card side by side, every field at once. It worked, but it felt like paperwork, and the moment it was copying from is a story you tap through.",
            "So I rebuilt it as a story. One question per screen, and answers auto-advance. Ages are typed big or tapped, star signs are a grid of symbols, and there's a thin progress bar on top with a single control at the bottom. At the end the twin's answers come back as their card, which doubles as the review screen: tap any value to change it.",
          ],
        },
        {
          type: "phones",
          label: "Questions",
          caption:
            "Each answer is one tap, and the first screen offers to read the whole card from a screenshot instead.",
          images: [
            {
              src: "/images/work/audio-twin/city.jpg",
              width: 1170,
              height: 2532,
              alt: "Where's your twin? A city search, or upload your Audio Twin screenshot",
            },
            {
              src: "/images/work/audio-twin/age.jpg",
              width: 1170,
              height: 2532,
              alt: "How old are they? The age typed in large lime numerals",
            },
            {
              src: "/images/work/audio-twin/sign.jpg",
              width: 1170,
              height: 2532,
              alt: "Their star sign? A grid of twelve signs with Capricorn selected",
            },
            {
              src: "/images/work/audio-twin/time.jpg",
              width: 1170,
              height: 2532,
              alt: "When do they usually listen? A list from early morning to late night with Afternoon selected",
            },
          ],
        },
        {
          type: "text",
          label: "Decision 02",
          title: "Read the screenshot, on the phone.",
          body: [
            "Most people already have their Audio Twin card as a screenshot. Upload it and the app fills in every answer, using text recognition that runs on the phone itself, so the screenshot is never uploaded.",
            'The same rule runs through the rest: only the card details and the handle you choose are saved, and "Remove me" deletes them. The info sheet says all of this in three short paragraphs instead of a policy page.',
          ],
        },
        {
          type: "text",
          label: "Decision 03",
          title: "A match has to work both ways.",
          body: [
            "Your twin's card has to describe someone, and their card about their twin has to describe you. People mistype, so an age can be a year off and one detail can miss. When someone only fits one way, the app says someone's close but doesn't share any contact details.",
            "A handle is only revealed when both cards agree. That's what makes it safe to leave one: the only person who can see it is someone whose Wrapped described you.",
          ],
        },
        {
          type: "text",
          label: "Visual language",
          title: "Wrapped's world, without pretending to be Spotify.",
          body: [
            "It had to feel like the next slide of Wrapped. I went through several directions: bright full-screen colour pages, then a dark ground with neon contour lines, before settling on the closest match to the Audio Twin story itself: film grain, a lime expanded typeface and a thermal globe with real continents.",
            "The globe carries the story. It turns to your twin's city when their card comes together, and draws a line between your two cities when you match. Then I calmed everything else down: one idea per screen, a smaller, softer globe and a single control at the bottom.",
          ],
        },
        {
          type: "reels",
          label: "Characters",
          caption:
            "The second round of reels follows two little listener characters through three stories: a nature documentary, a 3D globe and a voiceover. Tap Sound to listen.",
          videos: [
            {
              src: "/Video/audio-twin/documentary.mp4",
              poster: "/Video/audio-twin/documentary-poster.jpg",
              title: "A match. In Vienna.",
            },
            {
              src: "/Video/audio-twin/3d.mp4",
              poster: "/Video/audio-twin/3d-poster.jpg",
              title: "Found you",
            },
            {
              src: "/Video/audio-twin/voiceover.mp4",
              poster: "/Video/audio-twin/voiceover-poster.jpg",
              title: "Is it you?",
            },
          ],
        },
        {
          type: "reels",
          label: "Launch",
          caption:
            "It only works if both twins hear about it. I made four vertical reels for social, each ending on the short link. Tap Sound to listen.",
          videos: [
            {
              src: "/Video/audio-twin/promo.mp4",
              poster: "/Video/audio-twin/promo-poster.jpg",
              title: "Here's how it works",
            },
            {
              src: "/Video/audio-twin/found.mp4",
              poster: "/Video/audio-twin/found-poster.jpg",
              title: "Found them",
            },
            {
              src: "/Video/audio-twin/built.mp4",
              poster: "/Video/audio-twin/built-poster.jpg",
              title: "That's your twin",
            },
            {
              src: "/Video/audio-twin/globe.mp4",
              poster: "/Video/audio-twin/globe-poster.jpg",
              title: "Found each other",
            },
          ],
        },
        {
          type: "text",
          label: "Sharing",
          title: "Every result ends in a story.",
          body: [
            "Whatever the result, the app draws a story-sized image of your twin's card on the phone: their city, the four details, the globe, an \"Is it you?\" button and the link. Share opens the phone's share sheet, and Save image covers the apps that don't accept one.",
            "With no match yet, the app says you're on the map and asks you to share your story so your twin can find you. Every story posted is how the next match gets found.",
          ],
        },
        {
          type: "text",
          label: "Constraints",
          title: "A fan project, and it says so.",
          body: [
            "Spotify and Wrapped are Spotify's trademarks, so the info sheet says plainly that this is an independent fan project, not affiliated with or endorsed by Spotify. And because Spotify keeps twins anonymous, a match is a strong guess from what two people typed, never proof. The song from the twin's library is there to double-check.",
          ],
        },
        {
          type: "text",
          label: "After launch",
          title: "Live in 24 hours, then shipped in small steps.",
          body: [
            "The first version went from idea to live link in 24 hours. Once people were adding their cards, I kept shipping small releases on top of it.",
            "Match notifications, through web push and a home-screen flow on iPhone, so nobody has to keep checking. Near twins: people close to your twin's card in their city, and how many are looking for a twin in yours. Whole-country matching for people who only know their twin's country. An editable card, a view of who's looking for someone like you, and \"That's me\" waves that send your handle to someone whose card describes you. Plus a logo and app icon, better song search, and a move to cheaper storage.",
          ],
        },
        {
          type: "statement",
          text: "130 people added their cards in the first two days.",
        },
        {
          type: "todo",
          title: "Matches and what's next",
          note: "Add the number of mutual matches (and one-way near matches) from the private stats view, plus the future features list. Until then this block is hidden on the live site.",
        },
      ],
      sections: [],
    },
  },
  {
    slug: "flash-longevity",
    name: "Flash Longevity",
    year: "2026",
    sortOrder: 1,
    discipline: "Product design · Healthcare",
    liveUrl: "https://longevity-pk75.vercel.app/#longevity",
    liveLabel: "Live site",
    thumbnail: "/images/work/scenes/flash-longevity.webp",
    heroImage: "/images/work/scenes/flash-longevity.webp",
    tileBg: "#d4e8f6",
    card: {
      contribution: "Design and front-end · live",
      category: "Flash Pharmacy",
      subtitle: "Biological-age program landing page with calm glass UI",
      tags: ["Healthcare", "Web"],
      gradient: "linear-gradient(135deg, #b8d4f0 0%, #7eb8e8 100%)",
    },
    caseStudy: {
      headline: "A blood test is intimidating. A benefit nobody opens is worse.",
      summary:
        "Flash Longevity is Flash Pharmacy's biological-age program, sold to employers as a benefit: a 40+ biomarker lab panel, a doctor and pharmacist-built plan, and same-day delivery of whatever the plan recommends. I designed the landing page that has to explain it, and built its front-end.",
      meta: [
        { label: "Role", value: "Product design · Front-end" },
        { label: "Client", value: "Flash Pharmacy" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Marketing web · Responsive" },
      ],
      gallery: [
        {
          src: "/images/work/scenes/flash-longevity.webp",
          alt: "Flash Longevity on a laptop and phone",
        },
      ],
      blocks: [
        {
          type: "text",
          label: "The brief",
          title: "Sell a lab panel to HR, then get employees to actually use it.",
          body: [
            "Flash Pharmacy already ran online doctors and same-day medication delivery. Longevity adds a blood panel that estimates biological age and turns it into a plan, sold to companies as an employee benefit and to individuals directly.",
            "That gives the page two audiences with opposite worries. The employer is asking what it costs, how rollout works and whether they'll see anyone's health data. The employee is asking whether a blood test is going to scare them. Most longevity sites answer neither: they lead with a lab-coat wall of markers or with a wellness-retreat mood board.",
          ],
        },
        {
          type: "statement",
          text: "The goal: make proactive health feel like a clear sky, not a hospital corridor.",
        },
        {
          type: "image",
          src: "/images/work/flash-longevity/hero.jpg",
          width: 2400,
          height: 1500,
          alt: "Flash Longevity hero: headline 'The healthcare benefit your team will actually use' beside a smiling woman outdoors under a blue sky",
          caption:
            'The hero puts the employer promise first ("a benefit your team will actually use"), with the three things it bundles visible before any scroll.',
          frame: "browser",
        },
        {
          type: "split",
          label: "Decision 01",
          title: "Forty biomarkers, browsed by body system instead of dumped in a table.",
          body: [
            "A full panel is 40+ results, and a table of acronyms is exactly what makes people close the tab. I grouped them into six systems people already have words for (metabolic, heart, kidney and liver, inflammation, nutrients, hormones) and pinned the section so scrolling walks through one system at a time.",
            'Every marker gets one plain-language line ("ApoB: primary driver of arterial plaque"), a trend sparkline and a single amber flag when it falls out of range. Calm by default, specific when something needs attention.',
          ],
          images: [
            {
              src: "/images/work/flash-longevity/biomarkers-heart.jpg",
              width: 2400,
              height: 1500,
              alt: "Biomarker explorer showing the Heart & vessels system with ApoB flagged out of range",
            },
            {
              src: "/images/work/flash-longevity/biomarkers-nutrients.jpg",
              width: 2400,
              height: 1500,
              alt: "Biomarker explorer showing Vitamins & nutrients with Vitamin D flagged out of range",
            },
          ],
        },
        {
          type: "split",
          label: "Decision 02",
          title: "Three steps, one at a time.",
          body: [
            '"How it works" is where benefit pages usually lose HR buyers: six icons, twelve bullet points. I cut it to three steps (enroll your team, complete labs and sync wearables, get a strategy) and showed them as a pinned stepper, so only one step is ever on screen with a progress bar underneath.',
          ],
          images: [
            {
              src: "/images/work/flash-longevity/how-step-1.jpg",
              width: 2400,
              height: 1500,
              alt: "How it works, step 1: Enroll your team",
            },
            {
              src: "/images/work/flash-longevity/how-step-3.jpg",
              width: 2400,
              height: 1500,
              alt: "How it works, step 3: Get a strategy",
            },
          ],
          reverse: true,
        },
        {
          type: "split",
          label: "Decision 03",
          title: "Trust before the commitment.",
          body: [
            "Before the page asks anyone to commit, it answers the questions that block a health purchase: who reads my results (a licensed Canadian pharmacist, not an algorithm alone), who builds my plan (physicians), and what my employer sees (anonymized, aggregate trends, never individual results).",
            'That last line is for the employee as much as the buyer. Without it, "benefit" reads as "surveillance".',
          ],
          images: [
            {
              src: "/images/work/flash-longevity/clinical.jpg",
              width: 2400,
              height: 903,
              alt: "Clinical trust section: reviewed by licensed pharmacists, doctor-guided care, your data stays private",
            },
          ],
        },
        {
          type: "text",
          label: "Visual language",
          title: "Spa-calm, still clinical.",
          body: [
            'One continuous sky runs behind the whole page, with frosted-glass cards floating on it. A serif with italic accents ("actually use", "made simple") carries warmth; a mono face carries the numbers, so lab values always read as data. Teal is the only accent and amber is reserved for out-of-range markers, so colour never cries wolf.',
            "Motion follows the same rule: slow fades, scroll-linked depth and ambient particles in the hero. Nothing bounces at you while you're reading about your kidneys.",
          ],
        },
        {
          type: "phones",
          label: "Mobile",
          caption: "On phones the biomarker explorer un-pins into a normal scroll.",
          images: [
            {
              src: "/images/work/flash-longevity/mobile-biomarkers.jpg",
              width: 1170,
              height: 2532,
              alt: "Biomarker explorer on mobile",
            },
          ],
        },
        {
          type: "text",
          label: "Constraints",
          title: "Health claims are regulated. The copy had to know that.",
          body: [
            "Canadian rules limit what you can promise about health outcomes, so biological age is framed as an estimate that a doctor and pharmacist interpret, never a diagnosis. The sample biomarker values on the page are illustrative and labelled for compliance review before launch.",
          ],
        },
        {
          type: "todo",
          title: "Process: research, flows, early iterations",
          note: "Add 2–4 images here: research notes or HR interviews, the page flow or wireframes, and an early version next to the final one. Drop them in public/images/work/flash-longevity/process/.",
        },
        {
          type: "todo",
          title: "Outcome",
          note: "Add 1–3 real numbers: e.g. demo bookings or conversion from the page, employers or employees enrolled, launch date. Until then this block is hidden on the live site.",
        },
        {
          type: "image",
          src: "/images/work/flash-longevity/cta.jpg",
          width: 2400,
          height: 1061,
          alt: "Closing call to action: Give your team the healthcare experience they deserve",
          frame: "plain",
        },
      ],
      sections: [],
    },
  },
  {
    slug: "life360",
    name: "Life360",
    year: "2026",
    sortOrder: 2,
    discipline: "Growth design · Proposal",
    liveUrl: "https://paras2sadeghi.github.io/life360/",
    liveLabel: "Live prototype",
    thumbnail: "/images/work/scenes/life360.webp",
    heroImage: "/images/work/scenes/life360.webp",
    tileBg: "#cfe6f5",
    card: {
      contribution: "Self-initiated proposal · live prototype",
      category: "Growth",
      subtitle: "Five experiments to grow paying Circles",
      tags: ["Growth", "Mobile & web"],
      gradient: "linear-gradient(135deg, #bfe0f5 0%, #6d3ff0 130%)",
    },
    caseStudy: {
      headline: "Five experiments to grow paying Circles.",
      summary:
        "A revenue design proposal I made for Life360 while applying there: five experiments mapped to the subscription funnel, sized with Life360's own numbers and designed to be tested. It's self-initiated and wasn't used by Life360, so this is the proposal as I sent it.",
      meta: [
        { label: "Role", value: "Product design · Growth" },
        { label: "Type", value: "Self-initiated proposal" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Web & mobile" },
      ],
      gallery: [],
      blocks: [
        {
          type: "text",
          label: "The opportunity",
          title: "Small lifts in conversion are worth millions.",
          body: [
            "Life360 had 2.7 million paying Circles in Q3 2025, at $137.63 of revenue per paying Circle per year. That makes every extra 1% of paying Circles worth about $3.7 million a year.",
            "So instead of one big redesign, I mapped the path to a paid Circle (Tile buyers, free users, the plans page, checkout, the free trial) and proposed one testable experiment at each step, each with a primary metric and a guardrail.",
          ],
        },
        {
          type: "statement",
          text: "Five experiments, one funnel, every one designed to be tested.",
        },
        {
          type: "text",
          label: "Experiment 01 · Plans page",
          title: "Show annual prices per month.",
          body: [
            "Insight: the annual plan showed $159.99 with no /yr, and monthly was the default.",
            "Bet: annual by default, framed per month ($13.33/mo, billed $159.99/yr), lifts the annual share. Primary metric: annual share of new paid starts. Guardrail: plans → checkout click-through.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/plans.webp",
          width: 1800,
          height: 1353,
          alt: "Life360 plans page today, and the proposed version: annual by default, each plan priced per month with the yearly bill and saving underneath",
          caption: "Today (left) and proposed: annual by default, priced per month, one currency.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Experiment 02 · Checkout",
          title: "Show the plan and trial dates before the form.",
          body: [
            "Insight: step 1 of checkout asked for a phone number before showing any terms.",
            "Bet: putting the plan, today's $0.00 and the dates of the reminder and first charge beside the form raises step-1 completion. Primary metric: checkout step 1 completion. Guardrail: trial → paid.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/checkout.webp",
          width: 1800,
          height: 1353,
          alt: "Checkout today, and the proposed version with a plan summary showing today, the reminder date and the date the plan starts, next to the account form",
          caption: "A plan summary with every date, before anyone types a phone number.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Experiment 03 · Trial",
          title: "End the trial with a recap of what Gold did.",
          body: [
            "Insight: reviews mention unexpected charges after trials. Peak-end rule: people judge an experience by its end.",
            "Bet: a value recap before billing (drives protected, arrivals and departures, a risky drive flagged) cuts refunds. Primary metric: refunds per 1,000 trials. Guardrail: trial → paid.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/trial-recap.webp",
          width: 1800,
          height: 1353,
          alt: "Three phone screens: a day 5 reminder notification, a weekly recap of what Gold did for the family, and a confirmation screen",
          caption: "Day 5 reminder → weekly recap → confirmed.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Experiment 04 · Free users",
          title: "Offer Gold when history is about to expire.",
          body: [
            "Insight: free keeps 2 days of location history, Gold keeps 30. Loss aversion: the moment a drive is about to disappear is the moment it matters most.",
            "Bet: an offer at expiry lifts free → trial. Primary metric: trials per 1,000 History opens. Guardrail: next-week History opens.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/history.webp",
          width: 1800,
          height: 1353,
          alt: "Four phone screens: an expiry banner on the map, an offer to keep a drive for 30 days, annual selected by default, and a trial timeline",
          caption: "Expiry banner → route offer → annual default → trial timeline.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Experiment 05 · Tile buyers",
          title: "Turn every tracker into a path to membership.",
          body: [
            "Insight: new Tiles activate in the Life360 app, so every buyer joins a Circle.",
            "Bet: a bundle with a clear saving lifts order size, then a Gold trial. Primary metric: tracker buyers who start a Gold trial. Guardrail: hardware margin per order.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/tile-bundle.webp",
          width: 1800,
          height: 1353,
          alt: "A Tile shop grid with four trackers, a pet GPS card and The Essentials Pack bundle at a saving",
          caption: "Single trackers, pet GPS and a bundle with the saving up front.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Put together",
          title: "The landing page, redesigned.",
          body: [
            "Annual by default, priced per month. A trial timeline beside every plan. One currency and one comparison table. Mobile first.",
          ],
        },
        {
          type: "image",
          src: "/images/work/life360/landing.webp",
          width: 1800,
          height: 1227,
          alt: "The redesigned Life360 landing page: Know your people are safe, without asking, beside a phone showing a family on a map",
          caption: "The landing page, with the experiments folded in.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Roadmap",
          title: "What I'd ship, and when.",
          body: [
            "Now: 01, annual framing, plus one currency on the plans page. Next: 02 checkout summary, 03 trial recap and 05 Tile bundle. Later: 04 history moment, after a usage-data check.",
            "The next step would be to size experiment 01 with Data Science.",
          ],
        },
        {
          type: "text",
          label: "A note",
          title: "Independent work.",
          body: [
            "This is an unsolicited proposal. I'm not affiliated with Life360, and Life360 and Tile are its trademarks. The \"today\" screens are Life360's own, shown for comparison.",
          ],
        },
      ],
      sections: [],
    },
  },
  {
    slug: "connected-health-pitch",
    name: "Connected Health",
    year: "2026",
    sortOrder: 2,
    discipline: "Pitch deck · Healthcare",
    liveUrl: null,
    liveLabel: null,
    thumbnail: "/images/work/mockups/connected-health-transparent.png",
    heroImage: "/images/work/mockups/connected-health-mockup-v2.png",
    tileBg: "#03070b",
    card: {
      contribution: "Confidential investor pitch",
      category: "Under NDA",
      subtitle: "Series A pitch for a connected care platform",
      tags: ["Pitch", "Healthcare"],
      gradient: "linear-gradient(135deg, #00d4a8 0%, #03070b 85%)",
    },
    caseStudy: {
      headline: "Investor narrative for a connected health platform at Series A.",
      summary:
        "Under NDA. A visual story for AI-assisted clinical workflows, distributed care, and verified patient signals.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Format", value: "Pitch deck + UI concepts" },
        { label: "Year", value: "2026" },
        { label: "Status", value: "Confidential" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/connected-health-mockup.png",
          alt: "Connected Health product mockup",
        },
        {
          src: "/assets/connected-health-pitch/wearable-app.jpg",
          alt: "Connected wearable band beside the phone app: health score 92, heart rate, sleep and recovery",
        },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "The deck needed to show how fragmented care becomes a coherent system, for clinicians, patients, and investors evaluating platform risk.",
            "Each chapter paired a business claim with a concrete interface moment so the story felt buildable, not hypothetical.",
          ],
        },
      ],
    },
  },
  {
    slug: "transit",
    name: "Transit",
    year: "2026",
    sortOrder: 3,
    discipline: "Concept · Mobile",
    liveUrl: null,
    thumbnail: "/images/work/mockups/transit-transparent.png",
    heroImage: "/images/work/mockups/transit-mockup-v2.png",
    tileBg: "#ffffff",
    card: {
      contribution: "Self-initiated concept",
      category: "Concept",
      subtitle: "Honest ETAs that rebuild rider trust",
      tags: ["Transit", "Research"],
      gradient: "linear-gradient(135deg, #fff 0%, #d81e05 140%)",
    },
    caseStudy: {
      headline: "Transit apps lie politely. Riders stop believing them.",
      summary:
        "A Swiss-influenced mobile concept that shows uncertainty honestly: ranges, delays, and why the ETA changed.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Scope", value: "Research → UI" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Mobile" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/transit-mockup.png",
          alt: "Transit product mockup in use",
        },
      ],
      sections: [
        {
          title: "Problem",
          body: [
            "Riders plan around single-minute ETAs that refresh into worse news at the stop. Trust erodes faster than accuracy improves.",
          ],
        },
        {
          title: "Approach",
          body: [
            "Show confidence bands, delay reasons, and historical reliability for a line. Design for skepticism, not delight loops.",
          ],
        },
      ],
    },
  },
  {
    slug: "huddle",
    name: "Huddle",
    year: "2026",
    sortOrder: 4,
    discipline: "Concept · B2B SaaS",
    liveUrl: null,
    thumbnail: "/images/work/mockups/huddle-transparent.png",
    heroImage: "/images/work/mockups/huddle-mockup-v2.png",
    tileBg: "#0c0c0e",
    card: {
      contribution: "Self-initiated concept",
      category: "Concept",
      subtitle: "Async video feedback that replaces the meeting",
      tags: ["SaaS", "Web"],
      gradient: "linear-gradient(135deg, #3e63dd 0%, #0c0c0e 100%)",
    },
    caseStudy: {
      headline: "“Can we hop on a call” shouldn’t be the default.",
      summary:
        "Async video feedback with comments pinned to the timeline, built for design and product reviews across time zones.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Scope", value: "Research → Prototype" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Web" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/huddle-mockup.png",
          alt: "Huddle product mockup in a design studio",
        },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "Remote teams default to live calls for nuance. Huddle explores recording, timeline comments, and clear reply status so async actually works.",
          ],
        },
      ],
    },
  },
  {
    slug: "wavelength",
    name: "Wavelength",
    year: "2026",
    sortOrder: 5,
    discipline: "Concept · Consumer",
    liveUrl: null,
    thumbnail: "/images/work/mockups/wavelength-transparent.png",
    heroImage: "/images/work/mockups/wavelength-mockup-v2.png",
    tileBg: "#c2456b",
    card: {
      contribution: "Self-initiated concept",
      category: "Concept",
      subtitle: "Music queued around your mood",
      tags: ["Mobile", "Glass UI"],
      gradient: "linear-gradient(135deg, #ffb454 0%, #c2456b 100%)",
    },
    caseStudy: {
      headline: "A music player that queues around how you feel, not what you typed.",
      summary:
        "Glass UI exploration for mood-first listening: fewer menus, more context from time of day and recent saves.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Mobile" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/wavelength-mockup.png",
          alt: "Wavelength music app product mockup",
        },
        { src: "/wavelength-art/good-to-be.svg", alt: "Wavelength mood screen" },
        { src: "/wavelength-art/half-awake.svg", alt: "Half awake playlist art" },
        { src: "/wavelength-art/coffee-light.svg", alt: "Coffee light mood" },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "Streaming apps optimize for search and charts. Wavelength asks what if the first screen reflected emotional context instead of catalogs.",
          ],
        },
      ],
    },
  },
  {
    slug: "fang-rung",
    name: "Fang & Rung",
    year: "2026",
    sortOrder: 6,
    discipline: "Concept · Game UX",
    liveUrl: null,
    thumbnail: "/images/work/mockups/fang-rung-transparent.png",
    heroImage: "/images/work/mockups/fang-rung-mockup-v2.png",
    tileBg: "#8b6bff",
    card: {
      contribution: "Self-initiated concept",
      category: "Concept",
      subtitle: "Snakes and ladders, redesigned with craft",
      tags: ["Game", "Mobile"],
      gradient: "linear-gradient(135deg, #ffe14d 0%, #8b6bff 100%)",
    },
    caseStudy: {
      headline: "Classic board game energy without casino anxiety.",
      summary:
        "Memphis-influenced mobile game UX: tactile boards, clear turns, and illustration-led delight.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Mobile game" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/fang-rung-mockup.png",
          alt: "Fang and Rung game product mockup",
        },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "Reframed snakes and ladders as a cozy session game: short rounds, readable boards, and motion that celebrates progress without punishment.",
          ],
        },
      ],
    },
  },
  {
    slug: "bloom",
    name: "Bloom",
    year: "2026",
    sortOrder: 7,
    discipline: "Concept · Wellbeing",
    liveUrl: null,
    thumbnail: "/images/work/mockups/bloom-transparent.png",
    heroImage: "/images/work/mockups/bloom-mockup-v2.png",
    tileBg: "#c9a2ff",
    card: {
      contribution: "Self-initiated concept",
      category: "Concept",
      subtitle: "Workplace check-ins people answer honestly",
      tags: ["Wellbeing", "Mobile"],
      gradient: "linear-gradient(135deg, #ffb3c6 0%, #c9a2ff 100%)",
    },
    caseStudy: {
      headline: "Workplace check-ins people answer honestly.",
      summary:
        "Mobile concept for workplace wellbeing check-ins: low-pressure prompts and anonymous team insights, without the surveillance vibes.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Mobile" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/bloom-mockup.png",
          alt: "Bloom wellbeing product mockup",
        },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "Most HR tools feel like performance monitoring. Bloom explores anonymous pulse checks and manager summaries that protect psychological safety.",
          ],
        },
      ],
    },
  },
  {
    slug: "flash-pharmacy",
    name: "Flash Pharmacy",
    year: "2026",
    sortOrder: 0,
    discipline: "Product design · Health platform",
    // Pre-launch build; swap for the production domain once it's live.
    liveUrl: "https://pari-workspace-git-ecom-main-flash-pharmacy.vercel.app/",
    liveLabel: "Preview the build",
    thumbnail: "/images/work/mockups/flash-pharmacy-transparent.png",
    heroImage: "/images/work/mockups/flash-pharmacy-mockup.jpg",
    tileBg: "#dceee8",
    card: {
      contribution: "Lead designer · launching soon",
      category: "Flash Pharmacy",
      subtitle: "One platform for the pharmacy shop, online doctors, refills and Longevity",
      tags: ["Healthcare", "E-commerce", "Telehealth"],
      gradient: "linear-gradient(135deg, #dceee8 0%, #9fd0c0 100%)",
    },
    caseStudy: {
      headline: "One front door for everything a pharmacy does.",
      summary:
        "Making shopping, prescriptions and care work as one platform: a same-day pharmacy shop, online doctor visits, refills with a smart-pharmacist assistant, and the Longevity+ membership. I led the design for desktop and phone, from first concept to the launch build.",
      meta: [
        { label: "Role", value: "Head of design & front-end" },
        { label: "Client", value: "Flash Pharmacy" },
        { label: "Year", value: "2026" },
        { label: "Platform", value: "Web · Phone · E-commerce + telehealth" },
        { label: "Status", value: "Launching soon" },
      ],
      gallery: [],
      blocks: [
        {
          type: "text",
          label: "The brief",
          title: "Four products that had to feel like one pharmacy.",
          body: [
            "Flash Pharmacy sells medicine, vitamins and beauty with same-day delivery, runs online doctor visits, fills and refills prescriptions, and offers Longevity+, a biological-age membership. That's four products with four different jobs, for customers who often need two of them at once.",
            "The redesign had to hold all of it in one system without turning into a cluttered portal: browse like a beauty store, trust it like a pharmacy, and reach a professional from anywhere.",
            "The obvious alternative was a separate site per product, the way most pharmacies bolt on telehealth. It's easier to build, but it hands the joining-up to the customer: buying a cold remedy and asking a pharmacist about it become two logins and two carts. One catalogue, with care reachable from every page, was harder to design, and that was the point.",
          ],
        },
        {
          type: "text",
          label: "My role",
          title: "Head of design and front-end, from first concept to the launch build.",
          body: [
            "I owned the design of the platform and built its front-end: the flows, prototypes and web and phone interfaces, the Figma design system all four products share, and the code that implements it. I worked alongside Flash's engineers, and with its pharmacists on the clinical flows (prescriptions, refills, symptom checks, and what the assistant may and may not say), so the line between helpful guidance and medical advice was drawn with the people who carry that responsibility.",
          ],
        },
        {
          type: "statement",
          text: "Shop like a beauty store. Trust it like a pharmacy. Reach a pharmacist from anywhere.",
        },
        {
          type: "image",
          src: "/images/work/flash-pharmacy/home.jpg",
          width: 2400,
          height: 1500,
          alt: "Flash Pharmacy home: Healthcare for your whole family, with Fill a prescription and Talk to a doctor actions",
          caption:
            "The home page leads with the two things only a pharmacy can do (fill a prescription, talk to a doctor) and lets the shop, Glow Points and Longevity+ follow below.",
          frame: "browser",
        },
        {
          type: "split",
          label: "Decision 01",
          title: "A catalogue that browses like a beauty store.",
          body: [
            "Fourteen categories, from Cold & Flu to Makeup & Beauty, share one template: a visual subcategory rail, an editorial banner, and product cards that show shade swatches before you click.",
            'Product pages put the decisions people actually make up top: shade or size, Delivery or Pickup with a same-day cut-off ("Order within 4 hr 51 min to get it today"), and an Auto-replenish price for things you buy every month.',
          ],
          images: [
            {
              src: "/images/work/flash-pharmacy/category-makeup.jpg",
              width: 2400,
              height: 1500,
              alt: "Makeup & Beauty category page with a subcategory icon rail, editorial banner and product cards with shade swatches",
            },
            {
              src: "/images/work/flash-pharmacy/product-detail.jpg",
              width: 2400,
              height: 1500,
              alt: "CeraVe cleanser product page with size options, Add to bag, delivery and pickup tabs and auto-replenish",
            },
          ],
        },
        {
          type: "split",
          label: "Decision 02",
          title: "A pharmacist on every product page.",
          body: [
            'The question that stalls a beauty purchase ("which shade suits my skin tone?") opens Ask about this product, a smart-pharmacist chat that already knows which product you\'re looking at and answers from shade reviews.',
            'It\'s scoped honestly: every answer carries "General guidance, not a diagnosis", and clinical questions hand off to a person.',
          ],
          images: [
            {
              src: "/images/work/flash-pharmacy/product-makeup.jpg",
              width: 1200,
              height: 750,
              alt: "NARS Insatiable Liquid Blush product page with named shade swatches",
            },
            {
              src: "/images/work/flash-pharmacy/shade-guidance.jpg",
              width: 1200,
              height: 750,
              alt: "Ask about this product dialog answering which shade suits my skin tone",
            },
          ],
          reverse: true,
        },
        {
          type: "phones",
          label: "Care, as a conversation",
          caption:
            "Ask Flash is one hub for booking a doctor, uploading a prescription, checking a symptom or refilling. People rarely arrive knowing which of those they need, so the entry point is a question rather than a menu, and every path still ends in a plain, form-like step (a time slot, a body area) rather than open-ended chat. The assistant explains and organises; a doctor reviews anything clinical.",
          images: [
            {
              src: "/images/work/flash-pharmacy/mobile-ask-flash.jpg",
              width: 530,
              height: 1147,
              alt: "Ask Flash hub: Book a doctor, Upload a prescription, Check a symptom, Refill a medicine",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-book-doctor.jpg",
              width: 530,
              height: 1147,
              alt: "Doctor booking inside the chat with earliest available and date and time choices",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-symptom-check.jpg",
              width: 530,
              height: 1147,
              alt: "Symptom check, step 1 of 3: where is it?",
            },
          ],
        },
        {
          type: "pair",
          label: "Decision 03",
          title: "Same-day, made concrete.",
          body: [
            "Fast delivery only feels real when it's specific. Delivery or Pickup is a toggle on the product page and at checkout, with a cut-off countdown and a chosen pharmacy instead of a vague promise.",
            "The bag opens as a panel over the page you're on, so adding a cleanser never throws you out of browsing, and it shows the Glow Points you're about to earn right at the subtotal.",
          ],
          images: [
            {
              src: "/images/work/flash-pharmacy/cart.jpg",
              width: 2400,
              height: 1500,
              alt: "Bag panel over the product page with subtotal, Glow Points earned and Checkout",
            },
            {
              src: "/images/work/flash-pharmacy/checkout.jpg",
              width: 2400,
              height: 1500,
              alt: "Checkout with contact, delivery or pickup, payment and order summary",
            },
          ],
        },
        {
          type: "phones",
          label: "When things go wrong",
          caption:
            "The unhappy paths got the same care as the happy ones. Out of stock says when it's coming back, takes an email in one step and shows what's in stock now. A broken link stays on-brand and points to search. Prescriptions ask you to sign in and say why (allergies and insurance). An empty bag always offers a way back.",
          images: [
            {
              src: "/images/work/flash-pharmacy/mobile-out-of-stock.jpg",
              width: 530,
              height: 1147,
              alt: "Out-of-stock product with restock timing, Notify me when it’s back, and in-stock alternatives",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-404.jpg",
              width: 530,
              height: 1147,
              alt: "Error 404 page: This page is out of stock, with search and pharmacy details",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-rx-sign-in.jpg",
              width: 530,
              height: 1147,
              alt: "Fill a prescription asks you to sign in so your pharmacist can check allergies and bill insurance",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-empty-bag.jpg",
              width: 530,
              height: 1147,
              alt: "Empty bag with Continue shopping",
            },
          ],
        },
        {
          type: "phones",
          label: "Phone",
          caption:
            "On phones the platform becomes an app: a bottom bar (Me, Shop, Orders, Doctors, Account), filters and sorting as sheets, and delivery choices as a bottom sheet.",
          images: [
            {
              src: "/images/work/flash-pharmacy/mobile-home.jpg",
              width: 1170,
              height: 2532,
              alt: "Flash Pharmacy home on a phone with the bottom tab bar",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-filters.jpg",
              width: 530,
              height: 1147,
              alt: "Filters sheet with Brand, Availability and Price",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-product.jpg",
              width: 650,
              height: 1407,
              alt: "Product page on a phone with shade swatches and Add to bag",
            },
            {
              src: "/images/work/flash-pharmacy/mobile-delivery.jpg",
              width: 530,
              height: 1147,
              alt: "Delivery or pickup bottom sheet with same-day cut-off",
            },
          ],
        },
        {
          type: "pair",
          label: "Decision 04",
          title: "Loyalty and membership, part of the same system.",
          body: [
            "Glow Points earns on every OTC and beauty purchase and climbs through three tiers (Soft, Lux and Supernova Glow), each a card you can picture in your wallet. Longevity+ appears as a preview of your own health dashboard behind a single, clear unlock rather than a separate sales site.",
          ],
          images: [
            {
              src: "/images/work/flash-pharmacy/glow-points.jpg",
              width: 1200,
              height: 750,
              alt: "Glow Points section with Soft Glow, Lux Glow and Supernova Glow tier cards",
            },
            {
              src: "/images/work/flash-pharmacy/longevity.jpg",
              width: 2400,
              height: 1500,
              alt: "Flash for Teams Longevity page: The healthcare benefit your team will actually use",
            },
          ],
        },
        {
          type: "text",
          label: "One system",
          title: "Four products, one design language.",
          body: [
            'A deep pharmacy teal for every primary action, a serif display with an italic accent word ("your whole family", "actually use") shared with Longevity, and a mono face for numbers. The Ask Flash button floats on every screen, so help is always one tap away, whatever you\'re doing.',
          ],
        },
        {
          type: "text",
          label: "What I'll measure",
          title: "The questions launch has to answer.",
          body: [
            "It hasn't launched yet, so there are no results to show. These are the signals I'll watch first, because each tests a core bet: how many shoppers also use a care service (does one platform actually join things up?), how many bookings started in Ask Flash get completed (does a question beat a menu?), and how often a same-day promise at checkout is kept (is the cut-off honest?).",
          ],
        },
        {
          type: "text",
          label: "Where it stands",
          title: "Built, and launching soon.",
          body: [
            'The platform is built and in final pre-launch checks; you can open the build from the top of this page. Until launch, checkout runs as a demo and says so ("no payment is taken"), the legal pages are drafts awaiting legal review, and the assistant is scoped to explain and organise, never to diagnose or prescribe.',
          ],
        },
        {
          type: "todo",
          title: "Process: research, flows, early iterations",
          note: "Add 2–4 images: research or customer interviews, the information architecture across shop, doctors and Longevity, wireframes, and an early version next to the final. Drop them in public/images/work/flash-pharmacy/process/.",
        },
        {
          type: "todo",
          title: "Outcome",
          note: "Add 1–3 real numbers (launch date, conversion, bookings, refills, Glow Points sign-ups). The figures shown inside the design (1.5M+ customers, reviews, prices) are page content, not results, so don't use them here.",
        },
      ],
      sections: [],
    },
  },
  {
    slug: "roobinium",
    name: "Roobinium",
    year: "2024",
    sortOrder: 1,
    discipline: "Product design · AI agents",
    liveUrl: null,
    liveLabel: null,
    thumbnail: "/images/work/mockups/roobinium-transparent.png",
    heroImage: "/images/work/mockups/roobinium-mockup-v2.png",
    tileBg: "#1a0f0a",
    card: {
      contribution: "Designer at Sadax Studio",
      category: "Real project",
      subtitle: "AI agent builder for crypto and DeFi, driven by voice or text",
      tags: ["AI", "Mobile"],
      gradient: "linear-gradient(135deg, #ff7a2e 0%, #c22a1f 100%)",
    },
    caseStudy: {
      headline: "Building and running autonomous agents, by voice or by text.",
      summary:
        "Roobinium at Sadax: an AI agent builder for crypto and DeFi workflows with a bold, terminal-adjacent mobile UI.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Company", value: "Sadax" },
        { label: "Year", value: "2024" },
        { label: "Platform", value: "Mobile" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/roobinium-mockup.png",
          alt: "Roobinium AI-agent product mockup",
        },
        { src: "/assets/roobinium/home.png", alt: "Roobinium home screen" },
        { src: "/assets/roobinium/chat.png", alt: "Agent chat interface" },
        { src: "/assets/roobinium/voice.png", alt: "Voice agent control" },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "Users needed to spin up agents, monitor tasks, and recover from failure without reading dense docs. The UI balances power-user density with clear status at a glance.",
          ],
        },
        {
          title: "Outcomes",
          body: [
            "Shipped flows for agent creation, chat, and voice control for the Sadax Studio product line.",
          ],
        },
      ],
    },
  },
  {
    slug: "safes-family",
    name: "Safes Family",
    year: "2022",
    sortOrder: 1,
    discipline: "Product design · Mobile",
    // safes.so returned an SSL error (HTTP 526) on 2026-10-22, so the "View
    // live" link is off until the site is back: the showcase falls back to
    // "Check me out" and the case-study page drops its live button.
    // Restore: liveUrl "https://www.safes.so/", liveLabel "Visit Safes".
    liveUrl: null,
    liveLabel: null,
    thumbnail: "/images/work/mockups/safes-family-transparent.png",
    heroImage: "/images/work/mockups/safes-family-mockup-v2.png",
    tileBg: "#0c1a3a",
    card: {
      contribution: "Designer at SternX · shipped on iOS and Android",
      category: "Shipped",
      subtitle: "Location, screen time and safe-arrival alerts that don't feel like surveillance",
      tags: ["Mobile", "Safety"],
      gradient: "linear-gradient(135deg, #151f46 0%, #f8b400 130%)",
    },
    caseStudy: {
      headline: "Balancing a child's independence with their safety.",
      summary:
        "Safes Family is SternX's parental-control app: parents see where their child is, set safe places and manage screen time from their own phone. I designed its onboarding, geofencing and Smart Screen flows for iOS and Android, across more than forty shipped screens.",
      meta: [
        { label: "Role", value: "UI/UX Designer" },
        { label: "Company", value: "SternX" },
        { label: "Year", value: "2022" },
        { label: "Platform", value: "iOS & Android" },
        { label: "Status", value: "Shipped" },
      ],
      gallery: [],
      blocks: [
        {
          type: "text",
          label: "The brief",
          title: "Safety, without it feeling like surveillance.",
          body: [
            "A parental-control app sits in the middle of a family negotiation. Parents want reassurance, children want independence, and an app that feels like a tracker makes both sides dig in.",
            "So every control had to be explicit, bounded and easy to change: a parent sets a rule once, then gets on with their day instead of checking the phone.",
          ],
        },
        {
          type: "statement",
          text: "Set a rule once, then stop checking.",
        },
        {
          type: "text",
          label: "Flow 01 · Onboarding",
          title: "Explain the promise before asking for anything.",
          body: [
            "Four short cards cover what a worried parent actually wants to know: it keeps their child safe online, it guides healthier habits, it installs once on the child's device, and it works whether that device runs iOS, Android, Mac or Windows. Skip is visible on every card, because a parent who already knows why they're here shouldn't have to sit through it.",
          ],
        },
        {
          type: "image",
          src: "/images/work/safes-family/onboarding-flow.jpg",
          width: 1720,
          height: 530,
          alt: "Onboarding: splash screen, then four cards: Keep your child safe on digital space, Light your child's way to digital wellbeing, Install one time monitor all the time, Digital safety no matter what",
          caption:
            "Splash, then four cards with a persistent Skip and a single Let's Go at the end.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Flow 02 · Geofences",
          title: "A safe place you draw, rather than type.",
          body: [
            'The flow starts from an empty state that explains what a geofence is and offers one action. Parents search an address, name the place, and set its radius with a slider from 50 to 500 metres while the circle grows on the map, so they can see exactly where "arrived" begins.',
            'The slider is the decision that matters. "200 metres" means little to most parents; a circle around the school gates means everything. Saved places can be edited or deleted from one list, and each keeps a dated log of check-in and check-out times, so an alert becomes a record a parent can glance at later rather than a ping to react to.',
          ],
        },
        {
          type: "image",
          src: "/images/work/safes-family/geofence-flow.jpg",
          width: 1720,
          height: 530,
          alt: "Geofence flow: empty state with Add geofence, map with address search and radius slider, the radius enlarged, list of saved places with edit and delete, and Sarah's School check-in and check-out history",
          caption:
            "Empty state → name and place → radius on the map → saved places → check-in history.",
          frame: "plain",
        },
        {
          type: "text",
          label: "Flow 03 · Smart Screen",
          title: "Screen time you can read in a second, then act on.",
          body: [
            "Smart Screen opens on a weekly bar chart split by app category, with the most-used apps one tap away. Each app shows its daily average, category and age rating, and can be given a daily limit, always blocked or always allowed.",
            "Routines like homework hours become a named schedule with a start, an end and a usage limit, and Instant Block sits on the overview for the moment a parent needs it now, not after three screens.",
          ],
        },
        {
          type: "image",
          src: "/images/work/safes-family/smart-screen-flow.jpg",
          width: 860,
          height: 270,
          alt: "Smart Screen flow: weekly screen-time chart with Add Smart Screen and Instant Block, most used apps, Instagram detail with daily average and age rating, set usage limit picker, add Smart Screen schedule",
          caption: "Overview → most-used apps → app detail → daily limit → scheduled Smart Screen.",
          frame: "plain",
        },
        {
          type: "text",
          label: "One system",
          title: "Forty screens, one family of components.",
          body: [
            "The same cards, list rows, primary button and bottom sheet carry every flow, so a parent who learns geofences already knows how screen time works. The child's avatar sits in the middle of the tab bar on every screen: in a family with more than one child, the most important thing to know is whose phone you're managing.",
          ],
        },
        {
          type: "text",
          label: "Where it stands",
          title: "Shipped on iOS and Android.",
          body: [
            "Safes Family shipped as part of Safes by SternX, a parental-control app on iOS and Android.",
          ],
        },
        {
          type: "text",
          label: "Looking back",
          title: "What I'd change today.",
          body: [
            "Give the child a view too. Showing them what's shared and when would make the rules feel agreed rather than imposed, which is the whole premise of the product.",
            "Make the radius honest about GPS. Fifty metres is tighter than phone location is reliable in a dense city, so the minimum should reflect accuracy, not just preference.",
            'Attach a reason to every limit. A short note a parent can share ("phones off for homework until 6") turns a block into a conversation.',
          ],
        },
      ],
      sections: [],
    },
  },
  {
    slug: "greengenie",
    name: "GreenGenie",
    year: "2021",
    sortOrder: 1,
    discipline: "Product design · Mobile",
    liveUrl: null,
    thumbnail: "/images/work/mockups/greengenie-transparent.png",
    heroImage: "/images/work/mockups/greengenie-mockup-v2.png",
    tileBg: "#2f6b4f",
    card: {
      contribution: "Personal project",
      category: "First app",
      subtitle: "Plant care companion end to end",
      tags: ["Mobile", "Lifestyle"],
      gradient: "linear-gradient(135deg, #69b48c 0%, #2f6b4f 100%)",
    },
    caseStudy: {
      headline: "The app that taught me to design an app end to end.",
      summary:
        "GreenGenie: identify plants, get care instructions, and receive reminders before they wilt.",
      meta: [
        { label: "Role", value: "Product Designer" },
        { label: "Type", value: "Personal project" },
        { label: "Year", value: "2021" },
        { label: "Platform", value: "iOS" },
      ],
      gallery: [
        {
          src: "/images/work/mockups/greengenie-mockup.png",
          alt: "GreenGenie plant care app product mockup",
        },
        {
          src: "/assets/greengenie/onboarding-hero.png",
          alt: "GreenGenie onboarding",
        },
        {
          src: "/assets/greengenie/home-dashboard.png",
          alt: "Home dashboard",
        },
        {
          src: "/assets/greengenie/plant-scan-result.png",
          alt: "Plant scan result",
        },
      ],
      sections: [
        {
          title: "Overview",
          body: [
            "My first full product loop: onboarding, core habit, and edge cases like unknown species. GreenGenie is where I learned to justify every screen.",
          ],
        },
      ],
    },
  },
];

export const projects = [...baseProjects].sort((a, b) => {
  const y = Number(b.year) - Number(a.year);
  if (y !== 0) return y;
  return a.sortOrder - b.sortOrder;
});

export const workPortfolio = projects.map((p) => ({
  slug: p.slug,
  name: p.name,
  year: p.year,
  discipline: p.discipline,
  thumbnail: p.thumbnail,
  tileBg: p.tileBg,
  card: p.card,
  liveUrl: p.liveUrl,
}));

/**
 * Home showcase: shipped work, in the order a recruiter should meet it.
 * Concepts and older pieces stay on the /work page.
 */
// Three different hiring signals first (platform scope, a shipped mobile
// product, AI tooling), then the related deep dive and supporting work.
const FEATURED_ORDER = [
  "flash-pharmacy",
  "safes-family",
  "roobinium",
  "flash-longevity",
  "connected-health-pitch",
];

export const featuredProjects = FEATURED_ORDER.flatMap((slug) =>
  projects.filter((p) => p.slug === slug),
);

const isConcept = (p) => p.discipline.startsWith("Concept");

/** /work, first group: featured order, then any other shipped work. */
export const shippedProjects = [
  ...featuredProjects,
  ...projects.filter((p) => !isConcept(p) && !FEATURED_ORDER.includes(p.slug)),
];

/** /work, second group: self-initiated concepts. */
export const conceptProjects = projects.filter(isConcept);

export const WORK_PORTFOLIO_COUNT = workPortfolio.length;

/** Four newest projects by date (year + sort order). */
export const homeWorkPortfolio = workPortfolio.slice(0, 4);

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function workHref(slug) {
  return `/work/${slug}`;
}

/** Prev/next follow the /work page order: shipped work, then explorations. */
export function getAdjacentProject(slug) {
  const order = [...shippedProjects, ...conceptProjects];
  const i = order.findIndex((p) => p.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: order[i - 1] ?? null,
    next: order[i + 1] ?? null,
  };
}
