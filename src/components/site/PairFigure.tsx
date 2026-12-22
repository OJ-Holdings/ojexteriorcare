import type { Pair } from "@/content/work";
import Compare from "./Compare";
import Photo from "./Photo";

/** A before and after with its caption: a slider when the photos line up, two photos when they don't. */
const PairFigure = ({ pair, sizes = "(min-width: 1024px) 400px, 90vw", ratio, hideTown }: { pair: Pair; sizes?: string; ratio?: number; hideTown?: boolean }) => (
  <figure>
    {pair.sideBySide ? (
      <div className="grid grid-cols-2 gap-1 rounded-xl overflow-hidden" style={{ aspectRatio: ratio ?? 1 }}>
        {(["before", "after"] as const).map((when) => (
          <div key={when} className="relative overflow-hidden bg-carbon-3">
            <Photo name={`${pair.slug}-${when}`} alt={`${when === "before" ? "Before" : "After"}: ${pair[when]}`} ratio={pair.ratio} sizes={sizes} className="absolute inset-0 w-full h-full object-cover" />
            <span className={`tag ${when === "before" ? "tag-before" : "tag-after"} absolute left-3 top-3`}>{when === "before" ? "Before" : "After"}</span>
          </div>
        ))}
      </div>
    ) : (
      <Compare pair={pair} sizes={sizes} ratio={ratio} />
    )}
    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
      <span className="h-sm">{pair.title}</span>
      {!hideTown && <span className="small">{pair.town}</span>}
    </figcaption>
  </figure>
);

export default PairFigure;
