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
  name: string;
  /** One sentence with the price, next to the headline. The headline itself is in src/seo/routes.ts. */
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

/** The list on the home page, in the order people ask for them */
export const HOME_SERVICES: { name: string; text: string; price: string; href: string; photo: string; alt: string; ratio: number }[] = [
  { name: "House washing", text: "Green siding, dirty trim and soffits. We soft wash it, so nothing gets blasted.", price: "From $300", href: "/services/house-washing", photo: "siding-roofline-after", alt: "Clean gray siding up to the roofline in Salem Lakes", ratio: 1 },
  { name: "Driveways", text: "Dirt, algae, tire marks and oil spots, priced by how many cars wide it is.", price: "$50 per car width", href: "/services/driveway-pressure-washing", photo: "driveway-work", alt: "A surface cleaner leaving a clean path across a dirty driveway", ratio: 4 / 3 },
  { name: "Walkways and steps", text: "Front walks, side yards, sidewalks and the steps up to the door.", price: "$75 to $175", href: "/services/walkway-cleaning", photo: "walk-side-after", alt: "A clean concrete walk along the side of a house in Kenosha", ratio: 4 / 5 },
  { name: "Patios", text: "Concrete, pavers, stone and aggregate, with the pressure set for what you have.", price: "$99 to $250", href: "/services/patio-cleaning", photo: "patio-round-after", alt: "A clean round patio in Kenosha", ratio: 4 / 3 },
  { name: "Decks", text: "Wood and composite. Boards, rails and steps, gentle enough to leave the grain alone.", price: "$150 to $400", href: "/services/deck-cleaning", photo: "deck-steps-after", alt: "Clean red deck steps in Kenosha", ratio: 4 / 5 },
  { name: "Windows", text: "Outside, or inside and out. We wipe the sills down too.", price: "$75 to $250", href: "/services/window-cleaning", photo: "sill-after", alt: "A clean window with a clean white sill in Round Lake Park", ratio: 1 },
];

export const SERVICES: ServiceContent[] = [
  {
    path: "/services/house-washing",
    kind: "washer",
    name: "House washing",
    lede: "We soft wash siding, trim and soffits, from $300 for one story, $400 for two and $500 for three.",
    priceRow: "House washing",
    pick: "House Washing",
    ask: "Get a price for your house.",
    hero: { pair: "siding-meter" },
    problem: {
      title: "Why we don’t blast siding",
      text: [
        "The green on your siding is algae. It likes shade and damp, so the north side and anything behind a tree goes first.",
        "High pressure can push water behind siding and knock paint loose. So we put cleaner on first, to kill what’s growing, and then rinse it off gently. That’s a soft wash, and it’s what you see in the photos here.",
      ],
    },
    includes: ["Siding, trim and soffits", "Cleaner that lifts algae, dirt and mildew", "Low pressure rinse, top to bottom", "A walk around the house when we’re done, with you if you’re home"],
    pairs: ["front", "caledonia", "townhome", "siding-roofline"],
    clips: ["house-rinse"],
    review: "house",
    faqs: [
      { q: "How much does it cost to wash a house?", a: "House washing starts at $300 for one story, $400 for two stories and $500 for three. Size, buildup and access set your quote. Once we quote it, that’s the most you’ll pay." },
      { q: "Will it damage my siding?", a: "We soft wash siding, which means low pressure and cleaner instead of a hard blast. If something looks loose or cracked, we’ll tell you before we start." },
      { q: "How long does it take?", a: "Most homes take 2 to 4 hours. We’ll give you a time estimate with your quote." },
      { q: "Do I need to be home?", a: "No, not for outside work. We just need to reach an outdoor water spigot. If yours is hard to get to, tell us and we’ll work it out when we quote." },
      { q: "What if I’m not happy with it?", a: "Tell us. We come back and fix it free." },
      { q: "Can you do the windows on the same visit?", a: "Yes. Plenty of people have us do both. Tap Add or change in the quote form and pick windows too." },
    ],
  },
  {
    path: "/services/driveway-pressure-washing",
    kind: "washer",
    name: "Driveways",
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
      { q: "How long does it take?", a: "30 minutes to 2 hours, depending on the size and the stains." },
      { q: "What do I need to do first?", a: "Move the cars and make sure we can get to an outdoor water spigot. That’s it." },
    ],
  },
  {
    path: "/services/window-cleaning",
    kind: "windows",
    name: "Windows",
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
    includes: ["Every outside pane we can safely reach", "Sills and frames wiped down", "Upstairs windows too", "Inside glass, if you want it", "Screens, if you ask"],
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
  { q: "What’s a fair price for pressure washing?", a: "Here’s what we charge. A driveway is $50 per car width, a patio is $99 to $250, a walkway is $75 to $175 and a deck is $150 to $400. There’s a $150 minimum per visit. You get the price before we start, and we never charge more than we quote." },
  { q: "What does it cost to wash a house like mine?", a: "One story starts at $300, two stories at $400 and three stories at $500. Size, buildup and access set your quote. Send us an address or a photo and we’ll give you the number." },
  { q: "How long does a driveway take?", a: "30 minutes to 2 hours, depending on the size and the stains." },
  { q: "Do I need to be home?", a: "No, not for outside work, as long as we can reach an outdoor water spigot. If you want the inside of your windows done, we do need to be let in." },
  { q: "Will pressure washing hurt my siding?", a: "High pressure can. It can push water behind siding and knock paint loose, so we don’t wash siding that way. We soft wash it: cleaner first, then a gentle rinse." },
  { q: "Do you clean the inside of windows too?", a: "Yes, as an add-on. Tell us when you ask for your quote and we’ll price both sides." },
  { q: "Is there a deposit, and how do I pay?", a: "No deposit for homeowners. You can pay with cash, check, card, Venmo, Zelle, Cash App, Apple Pay or Google Pay." },
];

export const COMMERCIAL_FAQS: Faq[] = [
  { q: "What does it cost?", a: "It depends on how much glass or concrete there is, how high it goes and how often you want it done. Tell us about the building and you’ll get a price for that building. We never charge more than we quote." },
  { q: "Do you clean taller buildings?", a: "Taller commercial buildings are quoted one at a time, with the right coverage in place before we start." },
  { q: "Are you insured?", a: "Yes. We carry $1M in general liability and anyone can be named on our certificate. Just ask." },
  { q: "We have more than one building. Can you do them all?", a: "Tell us about every one. Put the first address in the form and the others in the notes." },
  { q: "Do you need water on site?", a: "For washing entryways and walks, yes, we need an outdoor spigot we can use." },
];
