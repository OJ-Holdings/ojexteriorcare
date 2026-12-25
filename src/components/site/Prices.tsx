import { PRICES } from "@/content/services";

const Prices = () => (
  <section className="part wrap" id="pricing" aria-labelledby="pricing-h">
    <h2 id="pricing-h">All our prices</h2>
    <p className="say">The minimum is $150 per visit. If your job comes to less, the visit is still $150, so add a walkway or the front steps. The quote is free, and we never charge more than we quote.</p>
    <div className="price-list">
      {PRICES.map((p) => (
        <details key={p.name}>
          <summary>
            {p.name} <b>{p.price}</b>
          </summary>
          <ul>
            {p.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
            {p.href && (
              <li>
                <a className="more" href={p.href}>
                  More about {p.name === "Windows" ? "window cleaning" : p.name === "House washing" ? "house washing" : `${p.name.toLowerCase()} cleaning`}
                </a>
              </li>
            )}
          </ul>
        </details>
      ))}
    </div>
  </section>
);

export default Prices;
