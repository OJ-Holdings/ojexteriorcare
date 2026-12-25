import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PhoneBar from "@/components/PhoneBar";
import PromoBanner from "@/components/PromoBanner";

/** Shell for every public page. quoteHref is where the quote buttons go. */
const Page = ({ children, quoteHref = "#quote", promo = true, current }: { children: ReactNode; quoteHref?: string; promo?: boolean; current?: string }) => (
  <div className="page">
    <a className="skip" href="#main">
      Skip to the page
    </a>
    {promo && <PromoBanner />}
    <div className="stick">
      <Header quoteHref={quoteHref} current={current} />
    </div>
    <main id="main">{children}</main>
    <Footer />
    <PhoneBar href={quoteHref} list={current !== "/commercial"} />
  </div>
);

export default Page;
