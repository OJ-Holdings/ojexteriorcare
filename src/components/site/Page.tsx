import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PhoneBar from "@/components/PhoneBar";
import PromoBanner from "@/components/PromoBanner";

/** The seasonal line, header, footer and phone bar around every page that has a quote form */
const Page = ({ children }: { children: ReactNode }) => (
  <>
    <a className="skip" href="#main">
      Skip to the page
    </a>
    <PromoBanner />
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <PhoneBar />
  </>
);

export default Page;
