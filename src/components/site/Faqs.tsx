import { Plus } from "lucide-react";
import { SMS } from "@/config/business";
import type { Faq } from "@/content/services";

const Faqs = ({ items, title = "Good questions", tone = "tone-paper" }: { items: Faq[]; title?: string; tone?: string }) => (
  <section id="faq" className={`${tone} band`}>
    <div className="container grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-8 lg:gap-20">
      <div>
        <h2 className="h-lg">{title}</h2>
        <p className="txt mt-4">
          Something else on your mind?{" "}
          <a href={SMS} className="a">
            Text us
          </a>
          .
        </p>
      </div>
      <div className="border-t-2 border-fg">
        {items.map((f) => (
          <details key={f.q} className="q border-b rule">
            <summary className="flex items-start justify-between gap-6 py-5 min-h-[44px]">
              <h3 className="h-sm">{f.q}</h3>
              <Plus className="plus w-6 h-6 shrink-0 mt-0.5 hot" aria-hidden />
            </summary>
            <p className="txt pb-6 pr-10 max-w-[62ch]">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faqs;
