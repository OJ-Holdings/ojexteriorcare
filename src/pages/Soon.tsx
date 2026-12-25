import { useLocation } from "react-router-dom";
import { SITE_URL } from "@/config/business";
import { Acts } from "@/components/site/Bits";
import Page from "@/components/site/Page";
import Quote from "@/components/site/Quote";
import { findPage, headline } from "@/seo/routes";

/** Holds the address while version 3 is in review. The build won't go live while any page uses this. */
const Soon = () => {
  const { pathname } = useLocation();
  const page = findPage(pathname)!;
  const isNew = ["/services/walkway-cleaning", "/pressure-washing-pleasant-prairie", "/pressure-washing-antioch-il"].includes(page.path);
  return (
    <Page>
      <section className="plain">
        <div className="wrap">
          <h1>{headline(page.path)}</h1>
          <p>
            This page isn’t rebuilt yet. It’s next, once the first three are approved.
            {!isNew && (
              <>
                {" "}
                <a href={`${SITE_URL}${page.path}`}>See the one that’s live now</a>.
              </>
            )}
          </p>
          <Acts />
        </div>
      </section>
      <Quote business={page.path === "/commercial"} />
    </Page>
  );
};

export default Soon;
