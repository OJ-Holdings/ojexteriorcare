import { AREAS, CITY_PAGES } from "@/config/business";

const Towns = () => (
  <div>
    <h2>Where we wash</h2>
    <ul className="links">
      {CITY_PAGES.map((c) => (
        <li key={c.href}>
          <a href={c.href}>{c.label}</a>
        </li>
      ))}
    </ul>
    <details>
      <summary>Every town we go to</summary>
      <div>
        {AREAS.map((a) => (
          <p key={a.name}>
            <b>{a.name}.</b> {a.towns.join(", ")}.
          </p>
        ))}
      </div>
    </details>
  </div>
);

export default Towns;
