import { AREAS, CITY_PAGES } from "@/config/business";
import { useClientValue } from "@/hooks/use-client-value";

const Towns = () => {
  const wide = useClientValue(() => window.matchMedia("(min-width: 1024px)").matches, false); // there’s room to show the list
  return (
  <div>
    <h2>Where we wash</h2>
    <ul className="links">
      {CITY_PAGES.map((c) => (
        <li key={c.href}>
          <a href={c.href}>{c.label}</a>
        </li>
      ))}
    </ul>
    <details open={wide}>
      <summary>Towns we go to</summary>
      <div>
        {AREAS.map((a) => (
          <p key={a.name}>
            <b>{a.name}.</b> {a.towns.join(", ")}.
          </p>
        ))}
        <p>Don’t see yours? Ask anyway.</p>
      </div>
    </details>
  </div>
  );
};

export default Towns;
