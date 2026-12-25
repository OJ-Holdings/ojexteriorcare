import { AREAS, CITY_PAGES } from "@/config/business";

/** Every town by county. The ones with their own page are links. */
const Towns = () => (
  <div className="towns">
    {AREAS.map((a) => (
      <div key={a.name}>
        <h3>{a.name}</h3>
        <ul>
          {[...a.towns]
            .sort((x, y) => Number(CITY_PAGES.some((c) => c.town === y)) - Number(CITY_PAGES.some((c) => c.town === x)))
            .map((t) => {
              const page = CITY_PAGES.find((c) => c.town === t);
              return <li key={t}>{page ? <a href={page.href}>{t}</a> : t}</li>;
            })}
        </ul>
      </div>
    ))}
  </div>
);

export default Towns;
