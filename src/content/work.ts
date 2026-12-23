// Every before and after and every clip on the site. All are untouched photos and video from our own
// jobs. The town is only filled in where the photo itself confirms it, so keep it that way when adding more.

export type WorkKind = "house" | "driveway" | "patio" | "deck" | "walkway" | "windows";

export type Pair = {
  slug: string;
  kind: WorkKind;
  title: string;
  town: string;
  /** width / height of both photos */
  ratio: number;
  /** What each photo shows, for people who can't see it */
  before: string;
  after: string;
  beforeLabel?: string;
  /** The camera moved between the two, so show them next to each other instead of as a slider */
  sideBySide?: boolean;
  commercial?: boolean;
};

export type ClipInfo = { slug: string; title: string; town?: string; alt: string };

const list: Pair[] = [
  { slug: "siding-meter", kind: "house", title: "Algae on vinyl siding", town: "Salem Lakes, WI", ratio: 1, before: "gray siding covered in green algae around the electric meter", after: "the same siding, clean" },
  { slug: "driveway-oil", kind: "driveway", title: "Stained driveway", town: "Pleasant Prairie, WI", ratio: 1, before: "concrete driveway with dark stains", after: "the same concrete, washed and even in color" },
  { slug: "patio-pergola", kind: "patio", title: "Patio under a pergola", town: "Kenosha, WI", ratio: 4 / 3, before: "patio dark with dirt and algae", after: "the same patio, bright again" },
  { slug: "deck-il", kind: "deck", title: "Gray, green deck boards", town: "Northern Illinois", ratio: 4 / 3, before: "deck boards covered in green and gray buildup", after: "the same boards, clean" },
  { slug: "walk-brick", kind: "walkway", title: "Front walk", town: "Kenosha, WI", ratio: 4 / 5, before: "walkway dark with buildup", after: "the same walkway, clean" },
  { slug: "siding-corner", kind: "house", title: "Shaded corner of the house", town: "Salem Lakes, WI", ratio: 1, before: "corner of a house with green siding", after: "the same corner, clean" },
  { slug: "siding-roofline", kind: "house", title: "Siding up to the roofline", town: "Salem Lakes, WI", ratio: 1, before: "algae on siding below the roofline", after: "the same siding, clean" },
  { slug: "house-front", kind: "house", title: "Front of a two-story home", town: "Antioch, IL", ratio: 4 / 5, sideBySide: true, before: "white two-story home with green algae on the siding", after: "the front of the same home, clean" },
  { slug: "shed-kenosha", kind: "house", title: "Backyard shed", town: "Kenosha, WI", ratio: 1, before: "shed siding with green algae", after: "the same shed, clean" },
  { slug: "shed-prairie", kind: "house", title: "Shed siding", town: "Pleasant Prairie, WI", ratio: 1, before: "shed with dirty siding", after: "the same shed, clean" },
  { slug: "driveway-moss", kind: "driveway", title: "Driveway along the garage", town: "Kenosha, WI", ratio: 4 / 5, sideBySide: true, before: "driveway with moss, dirt and dark spots", after: "the driveway after washing" },
  { slug: "patio-round", kind: "patio", title: "Round patio", town: "Kenosha, WI", ratio: 4 / 3, before: "round patio dark with buildup", after: "the same patio, clean" },
  { slug: "patio-aggregate", kind: "patio", title: "Aggregate patio", town: "Kenosha, WI", ratio: 4 / 3, before: "stone aggregate patio with dark buildup", after: "the same patio with the stone showing again" },
  { slug: "patio-antioch", kind: "patio", title: "Backyard patio", town: "Antioch, IL", ratio: 4 / 5, beforeLabel: "Cleaner soaking in", before: "patio with cleaner soaking into the algae", after: "the same patio, rinsed and clean" },
  { slug: "deck-kenosha", kind: "deck", title: "Deck and railing", town: "Kenosha, WI", ratio: 4 / 5, before: "deck with dirt and algae", after: "the same deck, clean" },
  { slug: "deck-steps", kind: "deck", title: "Deck steps", town: "Kenosha, WI", ratio: 4 / 5, before: "deck steps with green buildup", after: "the same steps, clean" },
  { slug: "walk-ac", kind: "walkway", title: "Side yard walkway", town: "Kenosha, WI", ratio: 4 / 5, before: "concrete walk dark with algae", after: "the same walk, clean" },
  { slug: "walk-side", kind: "walkway", title: "Walk along the house", town: "Kenosha, WI", ratio: 4 / 5, before: "narrow concrete walk with buildup", after: "the same walk, clean" },
  { slug: "office-window", kind: "windows", title: "Office windows", town: "Union Grove, WI", ratio: 4 / 5, sideBySide: true, commercial: true, before: "office window with a cloudy film across the glass", after: "the same office windows, clear" },
];

export const PAIRS = list;
export const pair = (slug: string): Pair => {
  const found = list.find((p) => p.slug === slug);
  if (!found) throw new Error(`No before and after called ${slug}`);
  return found;
};

export const KIND_LABEL: Record<WorkKind, string> = {
  house: "House washing",
  driveway: "Driveways",
  patio: "Patios",
  deck: "Decks",
  walkway: "Walkways",
  windows: "Windows",
};

export type ClipName = "house-rinse" | "window-high" | "office-glass" | "driveway-cleaner" | "deck-wash" | "storefront" | "steps" | "oak-creek" | "racine";
export const CLIPS: Record<ClipName, ClipInfo> = {
  "house-rinse": { slug: "house-rinse", title: "Rinsing siding", town: "Kenosha", alt: "One of us rinsing gray siding from the ground" },
  "window-high": { slug: "window-high", title: "Second-story windows, from the ground", town: "Pleasant Prairie", alt: "A long pole brushing a second-story window" },
  "office-glass": { slug: "office-glass", title: "Office glass", town: "Union Grove", alt: "One of us washing a tall office window" },
  "driveway-cleaner": { slug: "driveway-cleaner", title: "Surface cleaner on a driveway", town: "Kenosha", alt: "A round surface cleaner leaving a clean path across a driveway" },
  "deck-wash": { slug: "deck-wash", title: "Washing a deck", town: "Kenosha", alt: "One of us washing a dark deck" },
  storefront: { slug: "storefront", title: "Storefront windows", town: "Kenosha", alt: "One of us washing a storefront window with a pole" },
  steps: { slug: "steps", title: "Dirt coming off concrete steps", alt: "Water stripping dark dirt off concrete steps" },
  "oak-creek": { slug: "oak-creek", title: "Washing siding", town: "Oak Creek", alt: "One of us washing the side of a cream-colored house" },
  racine: { slug: "racine", title: "Washing siding", town: "Racine", alt: "A spray wand washing white siding above a garage door" },
};
