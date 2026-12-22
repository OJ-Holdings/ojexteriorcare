import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ADMIN_META, NOT_FOUND_META, findPage } from "@/seo/routes";

/** Built pages carry their own title in the HTML. This covers the dev server, which has no build step. */
const PageTitle = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = findPage(pathname) ?? (pathname.startsWith("/admin") ? ADMIN_META : NOT_FOUND_META);
    document.title = meta.title;
  }, [pathname]);
  return null;
};

export default PageTitle;
