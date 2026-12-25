// Every before and after and every clip on the site. All are photos and video from our own
// jobs. They're cropped, lined up and have house numbers blurred, but nothing is recolored or painted
// out. The town is only filled in where the photo itself confirms it, so keep it that way.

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
  /** How far down the slider rests, in %, so the dirt in the before photo shows. 52 when not set. */
  rest?: number;
  /** The two days, when they weren't the same one */
  days?: { from: string; to: string };
  /** A line for the caption, in place of the date */
  note?: string;
  /** Camera times of the two photos, all in 2026. Only filled in when both originals were checked. */
  when?: { day: string; from: string; to: string };
};

export type ClipInfo = { slug: string; title: string; town?: string; alt: string; /** A second cut for wide screens */ wide?: string };

const list: Pair[] = [
  { slug: "curve", kind: "walkway", title: "Curved front walk", town: "Kenosha, WI", ratio: 4 / 5, before: "front walk with years of dark stains", after: "the same walk, bright and even", when: { day: "Apr 17", from: "3:33 PM", to: "5:50 PM" } },
  { slug: "siding-meter", kind: "house", title: "Algae on vinyl siding", town: "Salem Lakes, WI", ratio: 1, rest: 70, before: "gray siding with green algae next to the electric meter", after: "the same siding, clean", when: { day: "Sep 16", from: "1:09 PM", to: "3:52 PM" } },
  { slug: "glass", kind: "windows", title: "Office window, one pane done", town: "Union Grove, WI", ratio: 4 / 5, commercial: true, before: "two office window panes covered in white water spots", after: "the left pane clear with trees reflected in it, the right pane still spotted", when: { day: "Nov 21", from: "11:26 AM", to: "11:32 AM" } },
  { slug: "sill", kind: "windows", title: "Window, frame and sill", town: "Round Lake Park, IL", ratio: 1, rest: 90, before: "home window with green growth on the sill and dirt in the frame", after: "the same window with a clean white sill and frame", when: { day: "Oct 23", from: "4:29 PM", to: "4:35 PM" } },
  { slug: "caledonia", kind: "house", title: "Speckled siding above a roofline", town: "Caledonia, WI", ratio: 1, before: "blue siding and a white downspout speckled with dark algae", after: "the same siding and downspout, clean", when: { day: "Jul 28", from: "12:36 PM", to: "3:01 PM" } },
  { slug: "patio-pergola", kind: "patio", title: "Patio under a pergola", town: "Kenosha, WI", ratio: 4 / 3, rest: 72, before: "patio dark with dirt and algae", after: "the same patio, bright again" },
  { slug: "deck-il", kind: "deck", title: "Gray, green deck boards", town: "Northern Illinois", ratio: 4 / 3, rest: 58, before: "deck boards covered in green and gray buildup", after: "the same boards, clean", when: { day: "Oct 6", from: "4:23 PM", to: "6:07 PM" } },
  { slug: "driveway-moss", kind: "driveway", title: "Driveway along the garage", town: "Kenosha, WI", ratio: 4 / 5, sideBySide: true, before: "driveway with moss, dirt and dark spots", after: "the driveway after washing", when: { day: "May 3", from: "1:06 PM", to: "4:31 PM" } },
  { slug: "townhome", kind: "house", title: "Townhome entry", town: "Antioch, IL", ratio: 1, rest: 64, before: "gray siding with dark streaks around the front door", after: "the same entry, clean", when: { day: "Jun 3", from: "4:34 PM", to: "6:51 PM" } },
  { slug: "front", kind: "house", title: "Front of a two-story home", town: "Antioch, IL", ratio: 2 / 3, before: "cream siding between two white windows, streaked with green algae", after: "the same wall, clean", when: { day: "Oct 6", from: "1:50 PM", to: "2:52 PM" } },
  { slug: "patio-aggregate", kind: "patio", title: "Aggregate patio", town: "Kenosha, WI", ratio: 4 / 3, rest: 74, before: "stone aggregate patio with dark buildup", after: "the same patio with the stone showing again", when: { day: "Jun 2", from: "10:27 AM", to: "11:02 AM" } },
  { slug: "patio-antioch", kind: "patio", title: "Backyard patio", town: "Antioch, IL", ratio: 4 / 5, rest: 72, beforeLabel: "Cleaner soaking in", before: "patio with cleaner soaking into the algae", after: "the same patio, rinsed and clean", when: { day: "Mar 28", from: "2:04 PM", to: "3:20 PM" } },
  { slug: "patio-round", kind: "patio", title: "Round patio", town: "Kenosha, WI", ratio: 4 / 3, rest: 76, before: "round patio dark with buildup", after: "the same patio, clean", when: { day: "Jul 16", from: "2:01 PM", to: "2:41 PM" } },
  { slug: "siding-corner", kind: "house", title: "Shaded corner of the house", town: "Salem Lakes, WI", ratio: 1, before: "corner of a house with green siding", after: "the same corner, clean", when: { day: "Sep 16", from: "1:09 PM", to: "3:52 PM" } },
  { slug: "siding-roofline", kind: "house", title: "Siding up to the roofline", town: "Salem Lakes, WI", ratio: 1, before: "algae on siding below the roofline", after: "the same siding, clean", when: { day: "Sep 16", from: "1:09 PM", to: "3:52 PM" } },
  { slug: "driveway-oil", kind: "driveway", title: "Stained driveway", town: "Pleasant Prairie, WI", ratio: 1, rest: 82, before: "concrete driveway with dark spots and drips", after: "the same concrete with the dark spots gone and a little rust left", days: { from: "Mar 29", to: "Apr 21" }, note: "A little rust is still there." },
  { slug: "deck-kenosha", kind: "deck", title: "Deck boards", town: "Kenosha, WI", ratio: 1, before: "deck with dirt and algae", after: "the same deck, clean", when: { day: "Jul 7", from: "9:33 AM", to: "12:30 PM" } },
  { slug: "deck-steps", kind: "deck", title: "Deck steps", town: "Kenosha, WI", ratio: 4 / 5, rest: 62, before: "deck steps with green buildup", after: "the same steps, clean", when: { day: "Jul 7", from: "9:33 AM", to: "12:28 PM" } },
  { slug: "walk-ac", kind: "walkway", title: "Side yard walkway", town: "Kenosha, WI", ratio: 4 / 5, rest: 62, before: "concrete walk dark with algae", after: "the same walk, clean", when: { day: "Jul 8", from: "2:33 PM", to: "2:52 PM" } },
  { slug: "walk-brick", kind: "walkway", title: "Front walk", town: "Kenosha, WI", ratio: 4 / 5, before: "walkway dark with buildup", after: "the same walkway, clean", when: { day: "Apr 17", from: "3:33 PM", to: "5:50 PM" } },
  { slug: "walk-side", kind: "walkway", title: "Walk along the house", town: "Kenosha, WI", ratio: 4 / 5, rest: 64, before: "narrow concrete walk with buildup", after: "the same walk, clean", when: { day: "Jun 18", from: "6:12 PM", to: "6:55 PM" } },
  { slug: "shed-kenosha", kind: "house", title: "Backyard shed", town: "Kenosha, WI", ratio: 1, before: "shed siding with green algae", after: "the same shed, clean", when: { day: "Jun 18", from: "5:59 PM", to: "6:02 PM" } },
  { slug: "shed-prairie", kind: "house", title: "Shed siding", town: "Pleasant Prairie, WI", ratio: 1, before: "shed with dirty siding", after: "the same shed, clean", when: { day: "Jul 29", from: "9:49 AM", to: "11:26 AM" } },
];

/** One morning at one office in Union Grove, Nov 21. The times are the camera's. */
export const OFFICE_MORNING = [
  { at: "7:43 AM", photo: "office-building", ratio: 4 / 3, alt: "A long two-story office building in early light, with a full row of ground floor windows", text: "The whole row, first thing." },
  { at: "10:12 AM", photo: "office-half-clean", ratio: 4 / 3, alt: "Cleaning an office window: the left pane is clear, the right one still has a hazy film", text: "Scrubbing one of the row." },
  { at: "11:32 AM", photo: "glass-after", ratio: 4 / 5, alt: "An office window with the left pane clear, yellow chairs inside and trees reflected in it", text: "Left pane done. The right one was next." },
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

export type ClipName = "film" | "house-rinse" | "window-high" | "office-glass" | "driveway-cleaner" | "deck-wash" | "storefront" | "steps" | "oak-creek" | "racine" | "inside" | "pole-house" | "brush" | "stripe" | "stripe-scrub" | "grafton";
export const CLIPS: Record<ClipName, ClipInfo> = {
  film: { slug: "windows-tall", wide: "windows-wide", title: "Washing windows", alt: "Oscar in an orange shirt washing a second-story window from the driveway with a long pole" },
  "house-rinse": { slug: "house-rinse", title: "Rinsing siding", town: "Kenosha", alt: "One of us rinsing gray siding from the ground" },
  "window-high": { slug: "window-high", title: "Second-story windows, from the ground", town: "Pleasant Prairie", alt: "A long pole brushing a second-story window" },
  "office-glass": { slug: "office-glass", title: "Office glass", town: "Union Grove", alt: "One of us washing a tall office window" },
  "driveway-cleaner": { slug: "driveway-cleaner", title: "Surface cleaner on a driveway", town: "Kenosha", alt: "A round surface cleaner leaving a clean path across a driveway" },
  "deck-wash": { slug: "deck-wash", title: "Washing a deck", town: "Kenosha", alt: "One of us washing a dark deck" },
  storefront: { slug: "storefront", title: "Storefront windows", town: "Kenosha", alt: "One of us washing a storefront window with a pole" },
  steps: { slug: "steps", title: "Dirt coming off concrete steps", alt: "Water stripping dark dirt off concrete steps" },
  "oak-creek": { slug: "oak-creek", title: "Washing siding", town: "Oak Creek", alt: "One of us washing the side of a cream-colored house" },
  racine: { slug: "racine", title: "Washing siding", town: "Racine", alt: "A spray wand washing white siding above a garage door" },
  inside: { slug: "inside", title: "Seen from inside", alt: "Seen from inside a house: Jacob, outside in the sun, washing the window with a pink scrubber and smiling" },
  "pole-house": { slug: "pole-house", title: "Second-story windows, no ladder", town: "Kenosha", alt: "Oscar in an orange shirt reaching a second-story window with a long pole on a sunny day" },
  brush: { slug: "brush", title: "Brushing a porch window", town: "Round Lake Park", alt: "A green brush sweeping across a window with water running down the glass" },
  stripe: { slug: "stripe", title: "Clean stripe in a driveway", alt: "A round surface cleaner leaving a pale clean stripe through dark concrete" },
  grafton: { slug: "grafton", title: "One pass across a patio", town: "Grafton", alt: "A round surface cleaner leaving a pale clean strip across a dark, wet patio" },
  "stripe-scrub": { slug: "stripe-scrub", title: "Clean stripe, frame by frame", alt: "A round surface cleaner leaving a pale clean stripe through dark concrete" },
};
