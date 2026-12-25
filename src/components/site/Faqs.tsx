import type { Faq } from "@/content/services";

/** The answers stay in the page while closed, so search engines and find-in-page can read them. */
const Faqs = ({ items, title = "Before you ask" }: { items: Faq[]; title?: string }) => (
  <div>
    <h2>{title}</h2>
    <div className="price-list one">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  </div>
);

export default Faqs;
