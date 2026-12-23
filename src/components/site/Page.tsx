import type { ReactNode } from "react";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { useReveal } from "@/hooks/use-reveal";

/** Shell for every public page. quoteHref is where the "free quote" buttons go. */
const Page = ({ children, quoteHref = "#contact", banner, floating = true }: { children: ReactNode; quoteHref?: string; banner?: ReactNode; floating?: boolean }) => {
  useReveal();
  return (
    <div className="min-h-screen tone-dark">
      <div className="fixed top-0 inset-x-0 z-50">
        {banner}
        <Header quoteHref={quoteHref} />
      </div>
      <main>{children}</main>
      <Footer />
      {floating && <FloatingCTA href={quoteHref} />}
    </div>
  );
};

export default Page;
