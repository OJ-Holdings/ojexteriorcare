import type { ServiceKind } from "@/config/season";
import type { ClipName } from "./work";
import type { ReviewKind } from "./reviews";

export type Faq = { q: string; a: string };
export type PriceRow = { name: string; price: string; lines: string[]; href?: string };

/** Our rates. Change a price here and it changes on every page. */
export const PRICES: PriceRow[] = [
  { name: "House washing", price: "From $300", lines: ["1 story from $300", "2 story from $400", "3 story from $500"], href: "/services/house-washing" },
  { name: "Driveway", price: "$50 per car", lines: ["$50 per car width", "$150 minimum per visit, so one, two or three cars wide is $150"], href: "/services/driveway-pressure-washing" },
  { name: "Windows", price: "$75 to $250", lines: ["Up to 10 windows: $75 to $125", "Full home: $150 to $250", "Insides are an add-on"], href: "/services/window-cleaning" },
  { name: "Patio", price: "$99 to $250", lines: ["Small: $99 to $150", "Large: $150 to $250", "Heavy algae: add $50"], href: "/services/patio-cleaning" },
  { name: "Deck", price: "$150 to $400", lines: ["Small: $150 to $225", "Large: $250 to $400", "Wood and composite are priced differently"], href: "/services/deck-cleaning" },
  { name: "Sidewalk and walkway", price: "$75 to $175", lines: ["Short run: $75 to $100", "Full perimeter: $125 to $175", "Staining: add $30 to $50"] },
  { name: "Oil stains", price: "$75 to $200", lines: ["Added to another job: $50 to $100", "On its own: $75 to $150", "Severe: $150 to $200"] },
  { name: "Rust stains", price: "$75 to $175", lines: ["Priced per area", "Concrete and pavers", "On its own or added to a job"] },
];

export type ServiceContent = {
  path: string;
  kind: ServiceKind;
  /** Short name used on cards */
  name: string;
  card: string;
  from: string;
  photo: { name: string; alt: string; ratio: number };
  h1: string;
  lede: string;
  priceRow: string;
  /** What the quote form starts with on this page, and its headline */
  pick: string;
  ask: string;
  hero: { pair: string } | { clip: ClipName };
  problem: { title: string; text: string[] };
  includes: string[];
  pairs: string[];
  clips: ClipName[];
  review: ReviewKind;
  faqs: Faq[];
};

export const SERVICES: ServiceContent[] = [
  {
    path: "/services/house-washing",
    kind: "washer",
    name: "House washing",
    card: "Green siding, dirty trim and soffits. We soft wash it off without blasting the house.",
    from: "From $300",
    photo: { name: "siding-corner-after", alt: "Clean gray siding on a home in Salem Lakes", ratio: 1 },
    h1: "House washing that gets the green off",
    lede: "Algae and mildew grow on the side of the house that never gets sun. We soft wash siding, trim and soffits, so it comes clean without high pressure.",
    priceRow: "House washing",
    pick: "House Washing",
    ask: "Get a price for your house.",
    hero: { pair: "siding-meter" },
    problem: {
      title: "Why siding turns green",
      text: [
        "The green on your siding is algae. It likes shade and damp, which is why the north side and anything behind a tree goes first.",
        "High pressure can push water behind siding and knock paint loose. A soft wash uses cleaner to kill what’s growing, then a gentle rinse to take it away. That’s what you see in the photos here.",
      ],
    },
    includes: ["Siding, trim and soffits", "Cleaner that lifts algae, dirt and mildew", "Low pressure rinse, top to bottom", "A walk around the house with you when we’re done"],
    pairs: ["caledonia", "siding-corner", "front", "townhome"],
    clips: ["house-rinse", "oak-creek"],
    review: "house",
    faqs: [
      { q: "How much does it cost to wash a house?", a: "House washing starts at $300 for one story, $400 for two stories and $500 for three. Size, buildup and access set your quote. Once we quote it, that’s the most you’ll pay." },
      { q: "Will it damage my siding?", a: "We soft wash siding, which means low pressure and cleaner instead of a hard blast. If something looks loose or cracked before we start, we’ll show you first." },
      { q: "How long does it take?", a: "Most homes take 2 to 4 hours. We’ll give you a time estimate with your quote." },
      { q: "Do I need to provide water?", a: "We typically use your outdoor water spigot. If access is limited, tell us and we’ll work it out when we quote." },
      { q: "Can you do the windows on the same visit?", a: "Yes. Plenty of people have us do both. Tap Add or change in the quote form and pick windows too." },
    ],
  },
  {
    path: "/services/driveway-pressure-washing",
    kind: "washer",
    name: "Driveways",
    card: "Dirt, algae, tire marks and oil spots, priced by the car width.",
    from: "$50 per car",
    photo: { name: "driveway-work", alt: "A surface cleaner leaving a clean path across a dirty driveway", ratio: 4 / 3 },
    h1: "Driveway pressure washing",
    lede: "Years of dirt, algae, tire marks and oil drips, off your concrete. $50 per car width, $150 minimum per visit.",
    priceRow: "Driveway",
    pick: "Driveway Cleaning",
    ask: "Get a price for your driveway.",
    hero: { pair: "driveway-moss" },
    problem: {
      title: "What a garden hose leaves behind",
      text: [
        "Concrete is full of tiny holes. Dirt, algae and oil settle into them, and a hose only wets the top.",
        "We run a surface cleaner across the slab. It’s the round machine below. It keeps the pressure even, so you don’t get the zebra stripes a wand leaves.",
      ],
    },
    includes: ["Heavy stains and oil spots treated first", "The whole surface washed, not just the bad spots", "Detail work on edges and cracks", "Rinse and a final look with you", "Oil stain treatment available as an add-on, $50 to $100"],
    pairs: ["driveway-oil", "walk-side", "walk-ac"],
    clips: ["driveway-cleaner", "steps"],
    review: "concrete",
    faqs: [
      { q: "How much does driveway cleaning cost?", a: "We charge $50 per car width, with a $150 minimum per visit. Size, condition and access set your quote. Once we quote it, that’s the most you’ll pay." },
      { q: "Can you remove oil stains?", a: "We can remove most of them. Severe or very old stains may need a second pass, and some leave a faint shadow. We’ll tell you what to expect when we see it." },
      { q: "How long does it take?", a: "Most driveways take 1 to 2 hours. Big ones, or ones with heavy staining, can take 2 to 3." },
      { q: "What do I need to do first?", a: "Move the cars and make sure we can get to an outdoor water spigot. That’s it." },
    ],
  },
  {
    path: "/services/window-cleaning",
    kind: "windows",
    name: "Windows",
    card: "Outside, or inside and out. Sills wiped down. Second-story glass reached from the ground.",
    from: "From $75",
    photo: { name: "office-half-clean", alt: "A window half cleaned, with the clean side clear and the dirty side hazy", ratio: 4 / 3 },
    h1: "Window cleaning, inside and out",
    lede: "Streak-free glass for homes and storefronts. Up to 10 windows is $75 to $125, and a full home is $150 to $250. Insides are an add-on.",
    priceRow: "Windows",
    pick: "Window Cleaning",
    ask: "Get a price for your windows.",
    hero: { clip: "window-high" },
    problem: {
      title: "The part you can’t see until it’s gone",
      text: [
        "Pollen, rain spots and road dust build up so slowly that you stop noticing. Then half the window gets cleaned and you can see it.",
        "Leave hard water on glass long enough and the minerals start to etch it. Cleaning once or twice a year keeps that from setting in.",
      ],
    },
    includes: ["Every outside pane we can safely reach", "Sills and frames wiped down", "Second-story windows, washed from the ground with a pole", "Inside glass, if you want it", "Screens, if you ask"],
    pairs: ["sill"],
    clips: ["brush", "window-high", "storefront", "office-glass"],
    review: "windows",
    faqs: [
      { q: "How much does window cleaning cost?", a: "Up to 10 windows is $75 to $125. A full home is $150 to $250. Inside and outside is available, so tell us which you want and we’ll quote it." },
      { q: "Do you clean the inside too?", a: "Yes, as an add-on. Mention it when you ask for your quote." },
      { q: "How often should windows be cleaned?", a: "Most people do it once or twice a year. Spring, after the pollen, and fall, before winter, are the popular times." },
      { q: "Can you get hard water stains off?", a: "We can treat most mineral deposits. Severe buildup may need a specialty treatment at an extra cost." },
      { q: "Do you clean screens?", a: "Yes. Mention it when you book." },
    ],
  },
  {
    path: "/services/patio-cleaning",
    kind: "washer",
    name: "Patios",
    card: "Concrete, pavers, stone and aggregate. Algae off, color back.",
    from: "From $99",
    photo: { name: "patio-round-after", alt: "Clean round patio in Kenosha", ratio: 4 / 3 },
    h1: "Patio cleaning",
    lede: "Algae makes a patio dark and slick. We take it off concrete, pavers, stone and aggregate, with the pressure set for what you have.",
    priceRow: "Patio",
    pick: "Patio Cleaning",
    ask: "Get a price for your patio.",
    hero: { pair: "patio-antioch" },
    problem: {
      title: "It’s not old, it’s dirty",
      text: [
        "Most of the gray and black on a patio is algae, wet leaves and a few winters. Under it, the stone is usually still the color you picked.",
        "Pavers and natural stone get lower pressure than poured concrete. Where there’s heavy algae we put cleaner down first and let it soak, then rinse.",
      ],
    },
    includes: ["A look at the surface before we start", "Algae treatment where it needs it", "Pressure set for your patio, not one setting for all", "Edges and borders", "Rinse and a walk-through with you"],
    pairs: ["patio-aggregate", "patio-round"],
    clips: ["grafton", "steps"],
    review: "concrete",
    faqs: [
      { q: "How much does patio cleaning cost?", a: "Small patios are $99 to $150 and large ones are $150 to $250. Heavy algae adds $50. There’s a $150 minimum per visit, so a small patio pairs well with a walkway." },
      { q: "Is pressure washing safe for pavers?", a: "Yes, when it’s done right. Pavers and natural stone get lower pressure than poured concrete." },
      { q: "Can you remove black algae spots?", a: "Most of them. Black algae that has grown deep into porous stone may take more than one treatment." },
      { q: "Should I seal my patio afterward?", a: "It’s a good idea, and right after a cleaning is the time to do it. We don’t offer sealing, but we’ll leave you with a surface that’s ready for it." },
    ],
  },
  {
    path: "/services/deck-cleaning",
    kind: "washer",
    name: "Decks",
    card: "Wood and composite, boards, rails and steps, without chewing up the grain.",
    from: "From $150",
    photo: { name: "deck-crew", alt: "One of us washing a deck in Kenosha", ratio: 4 / 5 },
    h1: "Deck cleaning for wood and composite",
    lede: "Green boards are slippery and look ten years older than they are. We clean decks, railings and steps gently enough for wood.",
    priceRow: "Deck",
    pick: "Deck Cleaning",
    ask: "Get a price for your deck.",
    hero: { pair: "deck-il" },
    problem: {
      title: "Too much pressure ruins a deck",
      text: [
        "A washer held too close leaves fuzzy, gouged boards, and you can’t undo that. Wood gets gentle pressure from us. Composite is different again, so it’s priced and cleaned its own way.",
        "If you plan to stain in spring, have it washed first and give the boards time to dry. Stain over algae peels.",
      ],
    },
    includes: ["Boards, railings and steps", "Gentle pressure matched to wood or composite", "Green and gray buildup lifted", "Rinse and a final look with you"],
    pairs: ["deck-kenosha", "deck-steps"],
    clips: ["deck-wash"],
    review: "concrete",
    faqs: [
      { q: "How much does deck cleaning cost?", a: "Small decks are $150 to $225 and large ones are $250 to $400. Wood and composite are priced differently, so tell us which you have." },
      { q: "Will pressure washing hurt the wood?", a: "Not at the pressure we use. Damage comes from too much pressure held too close." },
      { q: "Do you stain or seal decks?", a: "No, we clean them. A clean, dry deck is what your stain needs, so book us first." },
      { q: "Can you clean the patio on the same visit?", a: "Yes. The $150 minimum is per visit, not per surface." },
    ],
  },
];

export const service = (path: string) => SERVICES.find((s) => s.path === path)!;

export const HOME_FAQS: Faq[] = [
  { q: "How much does driveway cleaning cost?", a: "Driveway cleaning is $50 per car width, with a $150 minimum per visit. Size, condition and access set your quote. Once we quote it, that’s the most you’ll pay." },
  { q: "Can you remove oil stains?", a: "Yes. We can remove most oil stains from concrete and asphalt surfaces." },
  { q: "Can you remove rust stains?", a: "Yes. We use treatments made for rust on concrete, pavers and stone. It’s $75 to $175 depending on the area." },
  { q: "Do I need to provide water?", a: "We typically use your outdoor water spigot. If access is limited, we can discuss alternatives during the quoting process." },
  { q: "How long does a typical job take?", a: "Most residential jobs are completed in 2 to 4 hours depending on size and scope. Larger or more detailed projects may take longer. We’ll provide a time estimate with your quote." },
  { q: "Do you offer free quotes?", a: "Yes. Every quote is free with no obligation. Fill out the form, call, or text us and we’ll get back to you, usually within the hour." },
];

export const COMMERCIAL_FAQS: Faq[] = [
  { q: "What does it cost?", a: "It depends on how much glass or concrete there is, how high it goes and how often you want it done. Tell us about the building and you’ll get a price for that building. We never charge more than we quote." },
  { q: "Can you clean third-floor windows?", a: "We’d look first, then tell you yes or no. Second-story glass we reach from the ground with a pole, and we wash siding up to three stories. We’re not a high-rise company." },
  { q: "Are you insured?", a: "Yes. We carry $1M in general liability and can send a certificate of insurance when you ask." },
  { q: "We have more than one building. Can you do them all?", a: "Tell us about every one. Put the first address in the form and the others in the notes." },
  { q: "Do you need water on site?", a: "For washing entryways and walks, yes, we need an outdoor spigot we can use." },
];
