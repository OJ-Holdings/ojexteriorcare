import type { Faq } from "./services";
import type { ReviewKind } from "./reviews";
import type { ClipName } from "./work";

/** A job we can prove was in this area: the original photo or video carries the town. */
export type Nearby =
  | { pair: string; text: string }
  | { clip: ClipName; text: string }
  | { photo: string; ratio: number; alt: string; town: string; text: string };

export type CityContent = {
  path: string;
  city: string;
  h1: string;
  lede: string;
  /** First thing next to the headline. Only a job from this area, or one labeled with where it was. */
  hero: { pair: string } | { clip: ClipName };
  homesTitle: string;
  homesIntro: string;
  homes: { title: string; text: string }[];
  workTitle: string;
  workIntro: string;
  /** Only jobs from this area. Leave it empty rather than stretch it. */
  nearby: Nearby[];
  /** Where we have no proven job yet: jobs from other towns, each shown with its own town */
  elsewhere?: Nearby[];
  /** Service page paths in the order people here ask for them, with a line about this area */
  services: { path: string; note: string }[];
  /** Which review comes up first */
  review: ReviewKind;
  areasTitle: string;
  areas: { name: string; places: string }[];
  faqs: Faq[];
};

export const CITIES: CityContent[] = [
  {
    path: "/pressure-washing-milwaukee",
    city: "Milwaukee",
    h1: "House washing and pressure washing, serving Milwaukee",
    lede: "Duplexes, bungalows, storefronts and the walks between them. We come up from Kenosha and serve the city and all of Milwaukee County.",
    hero: { clip: "oak-creek" },
    homesTitle: "What Milwaukee houses need",
    homesIntro: "City lots are tight and the houses have some years on them. That changes how we wash.",
    homes: [
      { title: "Duplexes and Polish flats", text: "Two full stories with a narrow gangway down the side. That strip barely sees sun, so it's where the algae sits. We wash the whole building in one visit, upper and lower." },
      { title: "Cream City brick", text: "The old yellow brick is soft, and high pressure can take the face right off it. If you have it, say so in your request. We'll look at it before we quote, and if washing isn't right for it we'll tell you." },
      { title: "Bungalows with concrete steps", text: "Front steps, stoops and the walk to the alley go nearly black after enough winters. Most of that is dirt and algae, and it comes off." },
      { title: "Glass near busy streets", text: "Bus routes and freeway traffic leave a gray film on windows and sills. If you're near one, get the outside glass done along with the siding." },
    ],
    workTitle: "Our closest jobs so far",
    workIntro: "Just south of the city in Oak Creek, and just north in Grafton. Each one is marked with its town.",
    nearby: [
      { clip: "oak-creek", text: "Rinsing tan siding in Oak Creek, in August." },
      { photo: "oak-creek-front-window", ratio: 4 / 3, town: "Oak Creek", alt: "Large front window in Oak Creek reflecting trees and the street", text: "The front window at the same place. Those trees are a reflection." },
      { clip: "grafton", text: "A patio up in Grafton, in June. The pale strip is one pass." },
    ],
    services: [
      { path: "/services/house-washing", note: "Two-story duplexes start at $400." },
      { path: "/services/window-cleaning", note: "Upper flats too, washed from the ground." },
      { path: "/services/driveway-pressure-washing", note: "Garage slabs and alley aprons count by car width." },
      { path: "/services/patio-cleaning", note: "Small city patios start at $99." },
    ],
    review: "house",
    areasTitle: "Neighborhoods and suburbs we serve",
    areas: [
      { name: "South side", places: "Bay View, Tippecanoe, Jackson Park, Morgan Park" },
      { name: "West side", places: "Washington Heights, Story Hill, Sherman Park, Enderis Park" },
      { name: "East side and Riverwest", places: "Upper East Side, Murray Hill, Riverwest, Brewers Hill" },
      { name: "South suburbs", places: "Oak Creek, Franklin, Greenfield" },
      { name: "West and north suburbs", places: "Wauwatosa, Shorewood, Whitefish Bay, Fox Point" },
    ],
    faqs: [
      { q: "Are you based in Milwaukee?", a: "No. We're two owners from Kenosha, and we serve all of Milwaukee County. When you call or text, you get one of us." },
      { q: "How much does it cost to wash a Milwaukee duplex?", a: "Most duplexes are two stories, and two-story house washing starts at $400. A third-story attic flat puts it in the three-story range, which starts at $500. The quote is free." },
      { q: "Can you pressure wash Cream City brick?", a: "Not with high pressure. It's soft, and blasting can ruin the face of the brick for good. Send us a photo and we'll tell you honestly if a gentle wash makes sense." },
      { q: "My house is only a few feet from the neighbor's. Can you still wash that side?", a: "Usually, if we can walk through it. Tell us about the gap in your quote request, or text us a photo." },
      { q: "I own the building but don't live there. Can you still do it?", a: "Yes. We need a working outdoor spigot and a heads-up to your tenants to close the windows." },
    ],
  },
  {
    path: "/pressure-washing-waukesha",
    city: "Waukesha",
    h1: "House washing and pressure washing, serving Waukesha",
    lede: "Tall vinyl siding, three-car driveways and decks under big oaks. We serve Waukesha and the communities around it.",
    hero: { pair: "siding-corner" },
    homesTitle: "What builds up on Waukesha homes",
    homesIntro: "Bigger lots mean more shade, more concrete and more sprinkler heads. Here's what that does to a house.",
    homes: [
      { title: "Two-story vinyl in the subdivisions", text: "The side facing away from the sun turns green first, and on a two-story home it's too high for a brush and a bucket. A soft wash clears it without forcing water behind the panels." },
      { title: "White spots from hard water", text: "Plenty of homes in the county run sprinklers on well water. Where the spray hits glass, it dries into chalky rings. We can treat most of them, and the sooner the better, because old deposits etch." },
      { title: "Wide driveways", text: "A three-car driveway is a lot of concrete to look at when it's stained. At $50 per car width, that's $150, which is also our visit minimum." },
      { title: "Decks under the trees", text: "Oaks and maples keep boards damp and drop leaves that stain. If you're planning to restain in spring, wash first." },
    ],
    workTitle: "Same kind of houses, same kind of dirt",
    workIntro: "We don't have photos from Waukesha County yet, so these are from other towns. Each one says where.",
    nearby: [],
    elsewhere: [
      { pair: "deck-il", text: "Gray, green boards. Under two hours between photos." },
      { pair: "siding-meter", text: "The shaded side of a house, around the electric meter." },
      { pair: "driveway-moss", text: "Moss and dirt along the garage, gone the same day." },
    ],
    services: [
      { path: "/services/house-washing", note: "Two-story homes start at $400." },
      { path: "/services/driveway-pressure-washing", note: "Three cars wide is $150." },
      { path: "/services/deck-cleaning", note: "Large decks run $250 to $400." },
      { path: "/services/window-cleaning", note: "Full homes run $150 to $250. Ask about hard water spots." },
    ],
    review: "house",
    areasTitle: "Where we go in Waukesha County",
    areas: [
      { name: "City of Waukesha", places: "The older homes around downtown and Carroll University, out to the subdivisions by Minooka Park and Pebble Valley" },
      { name: "East", places: "Brookfield, Elm Grove, New Berlin" },
      { name: "North", places: "Pewaukee, Menomonee Falls" },
      { name: "South", places: "Muskego" },
    ],
    faqs: [
      { q: "Do you charge extra to come to Waukesha?", a: "There's no trip fee on top of your quote, and we never charge more than we quote. The $150 minimum per visit is the same one everybody has." },
      { q: "What does a three-car driveway cost?", a: "Three car widths at $50 each is $150. Oil spots, heavy staining or a long approach can add to the quote, never to the bill." },
      { q: "Can you get sprinkler spots off my windows?", a: "Most of them. Those are minerals from hard water. If they've been baking on for years, they may need a specialty treatment at an extra cost, and etched glass can't be cleaned back." },
      { q: "Is soft washing safe for vinyl siding?", a: "Yes. It uses low pressure and cleaner. High pressure is what cracks vinyl and pushes water behind it." },
      { q: "Can you do the house and driveway in one day?", a: "Usually. Most jobs take 2 to 4 hours, and a driveway is 1 to 2 of that. We'll give you a time with your quote." },
    ],
  },
  {
    path: "/pressure-washing-kenosha",
    city: "Kenosha",
    h1: "Pressure washing and house washing in Kenosha",
    lede: "This is home for us. OJ started here, and more of the before and afters on this site come from Kenosha than anywhere else.",
    hero: { pair: "curve" },
    homesTitle: "What we clean most in Kenosha",
    homesIntro: "We grew up around these houses. After a couple of seasons washing them, the same things keep coming up.",
    homes: [
      { title: "Lake air and north walls", text: "Damp air off Lake Michigan keeps shaded siding wet longer. The closer you are to the water, the faster the north side goes green." },
      { title: "Aggregate and stamped patios", text: "There's a lot of pebbled concrete in Kenosha backyards. Dirt packs in between the stones until the whole thing looks black. There's one we did below." },
      { title: "Side walks nobody looks at", text: "The strip between the house and the fence, by the AC unit, stays wet and gets slick. It's a quick add to a driveway or patio job." },
      { title: "Decks and steps", text: "Rails and steps hold algae in the corners. We clean those along with the boards, not just the flat part." },
    ],
    workTitle: "Kenosha before and afters",
    workIntro: "All in Kenosha, plus one next door in Somers. Slide them up.",
    nearby: [
      { pair: "patio-aggregate", text: "Pebbled patio, about half an hour between the two photos." },
      { pair: "curve", text: "A front walk with years of dark stains." },
      { clip: "pole-house", text: "Oscar on second-story glass, feet on the ground." },
      { pair: "deck-kenosha", text: "Deck boards, rails and steps in about three hours." },
      { photo: "somers-house", ratio: 4 / 5, town: "Somers", alt: "Green-sided house in Somers with white shutters and a planting bed", text: "A house we finished up in Somers, in May." },
    ],
    services: [
      { path: "/services/patio-cleaning", note: "Small patios start at $99." },
      { path: "/services/driveway-pressure-washing", note: "$50 per car width, $150 minimum per visit." },
      { path: "/services/house-washing", note: "Ranches start at $300." },
      { path: "/services/window-cleaning", note: "Up to 10 windows is $75 to $125." },
    ],
    review: "concrete",
    areasTitle: "Around Kenosha County",
    areas: [
      { name: "In the city", places: "Allendale, Southport, Library Park, Uptown, Forest Park, Strawberry Creek" },
      { name: "Pleasant Prairie and Somers", places: "Carol Beach, Prairie Ridge, the neighborhoods near Parkside" },
      { name: "Out west", places: "Bristol, Paddock Lake, Salem Lakes, Twin Lakes" },
    ],
    faqs: [
      { q: "Are you really from Kenosha?", a: "Yes. Oscar and Jacob both are, and the business is based here. Call or text and one of us answers." },
      { q: "How much does pressure washing cost in Kenosha?", a: "Driveways are $50 per car width, patios are $99 to $250, walkways are $75 to $175 and house washing starts at $300. There's a $150 minimum per visit." },
      { q: "My aggregate patio is black. Can it be saved?", a: "Most likely. The pebbled patio on this page was dull and dark before we washed it. We put cleaner down, let it work, then rinse at a pressure that won't pop the stones loose." },
      { q: "Do you go out to Salem Lakes and Twin Lakes?", a: "Yes, all of Kenosha County. The green siding on our home page is from Salem Lakes." },
      { q: "Do you clean storefronts here?", a: "Yes, we've done storefront glass in Kenosha. See our commercial page for what we offer and how scheduling works." },
    ],
  },
  {
    path: "/pressure-washing-racine",
    city: "Racine",
    h1: "House washing and pressure washing, serving Racine",
    lede: "One county up from home. We wash siding, concrete and glass in Racine, Caledonia, Mount Pleasant and out to Union Grove.",
    hero: { clip: "racine" },
    homesTitle: "What Racine siding is up against",
    homesIntro: "Racine has a lot of older painted and aluminum siding, and it doesn't clean up the same way as new vinyl.",
    homes: [
      { title: "Chalky aluminum", text: "Rub your siding. If your hand comes away white, that's oxidation, not dirt. Washing takes off the loose chalk and grime, but it can't bring back faded paint. We'd rather tell you now than after." },
      { title: "White siding by the lake", text: "White shows everything. Near the water it picks up mildew under the eaves and around the garage first. The clip at the top is a white house we washed in Racine." },
      { title: "Detached garages", text: "Garages get skipped, then look worse once the house is clean. Have us price both at once." },
      { title: "Field dust out west", text: "Around Union Grove and Sturtevant, dust blows in off the fields and sticks to windows and sills. We washed the office glass below in Union Grove." },
    ],
    workTitle: "Jobs in Racine County",
    workIntro: "The city, Caledonia and Union Grove.",
    nearby: [
      { pair: "caledonia", text: "Look at the downspout. Same afternoon, in July." },
      { clip: "racine", text: "Rinsing white siding above a garage in the city of Racine." },
      { pair: "glass", text: "Office glass in Union Grove, six minutes apart." },
      { photo: "caledonia-house", ratio: 4 / 5, town: "Caledonia", alt: "Blue house in Caledonia with a round window and an arched window", text: "The rest of that Caledonia house." },
    ],
    services: [
      { path: "/services/house-washing", note: "Tell us if it's aluminum, vinyl or painted wood." },
      { path: "/services/window-cleaning", note: "Homes, storefronts and offices." },
      { path: "/services/driveway-pressure-washing", note: "Don't forget the garage apron." },
      { path: "/services/deck-cleaning", note: "Small decks start at $150." },
    ],
    review: "windows",
    areasTitle: "Where we go in Racine County",
    areas: [
      { name: "In and near the city", places: "West Racine, the Southside Historic District, North Bay, Wind Point" },
      { name: "Suburbs", places: "Mount Pleasant, Caledonia, Sturtevant" },
      { name: "West", places: "Union Grove, Burlington" },
    ],
    faqs: [
      { q: "Can you make old aluminum siding look new?", a: "We can make it clean. Dirt, mildew and loose chalk wash off. If the paint itself has faded, only paint fixes that, and washing first is the right step before painting." },
      { q: "How much does house washing cost in Racine?", a: "One story starts at $300, two stories at $400 and three at $500. A detached garage gets added to the quote. It's free to ask." },
      { q: "Do you clean office and store windows in Racine County?", a: "Yes. We've cleaned office glass in Union Grove. We can come once or on a monthly or quarterly schedule." },
      { q: "Are you a Racine company?", a: "We're from Kenosha, right next door, and Racine County is a regular part of our area." },
      { q: "Can you wash the house before we paint?", a: "Yes. Tell us it's for paint. The siding needs time to dry before your painter starts." },
    ],
  },
  {
    path: "/pressure-washing-zion-il",
    city: "Zion",
    h1: "House washing and pressure washing, serving Zion, IL",
    lede: "Zion is just over the state line from us. We do houses, driveways, decks and windows there and across Lake County, with no upcharge for crossing the border.",
    hero: { pair: "patio-antioch" },
    homesTitle: "What we see south of the border",
    homesIntro: "Same lake, same weather, a few differences.",
    homes: [
      { title: "Shady lots", text: "Big trees keep roofs, siding and decks damp. Algae shows up on the shaded side and spreads from there." },
      { title: "Light two-story siding", text: "On cream or white siding the green shows from the street. The two photos below, from Antioch, were taken about an hour apart." },
      { title: "Older concrete", text: "Walks and patios that look gray for good usually aren't. Let the cleaner soak in and the color comes back." },
    ],
    workTitle: "Jobs near Zion",
    workIntro: "All in Lake County: Antioch and Round Lake Park.",
    nearby: [
      { pair: "front", text: "Two-story front in Antioch, about an hour between photos." },
      { pair: "townhome", text: "A townhome entry, also in Antioch." },
      { clip: "brush", text: "Brushing a porch window in Round Lake Park." },
      { pair: "patio-antioch", text: "An Antioch patio, back in March." },
      { photo: "round-lake-sign", ratio: 4 / 5, town: "Round Lake Park", alt: "Jacob holding an OJ Exterior Care yard sign next to the loaded SUV", text: "Jacob at the end of a fall window job in Round Lake Park." },
    ],
    services: [
      { path: "/services/house-washing", note: "From $300 for one story." },
      { path: "/services/patio-cleaning", note: "Heavy algae adds $50." },
      { path: "/services/deck-cleaning", note: "$150 to $400 by size." },
      { path: "/services/window-cleaning", note: "Inside and outside available." },
    ],
    review: "house",
    areasTitle: "Where we go in northern Illinois",
    areas: [
      { name: "Near the state line", places: "Zion, Winthrop Harbor, Antioch" },
      { name: "Central Lake County", places: "Waukegan, Gurnee, Libertyville" },
      { name: "North Shore", places: "Lake Forest, Lake Bluff, Highland Park, Glencoe" },
    ],
    faqs: [
      { q: "Do you charge more to come to Illinois?", a: "No. The rates are the same as Wisconsin, with the same $150 minimum per visit." },
      { q: "How far into Illinois do you go?", a: "All of Lake County, and down to Glencoe. If you're a little past that, ask." },
      { q: "How do I get a quote?", a: "Fill out the form, or call or text (262) 515-3083. We usually answer within the hour." },
    ],
  },
];

export const city = (path: string) => CITIES.find((c) => c.path === path)!;
