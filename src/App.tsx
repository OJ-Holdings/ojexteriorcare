import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import PageTitle from "@/components/PageTitle";
import { loaded, loadPage } from "@/pages/table";

const lazyPages: Record<string, ComponentType> = {};
const View = ({ page }: { page: string }) => {
  const Component = loaded[page] ?? (lazyPages[page] ??= lazy(() => loadPage(page)));
  return <Component />;
};

/** Pop-up messages, only used when a form fails to send. Loaded after the page is up. */
const Toasts = () => {
  const [Toaster, setToaster] = useState<ComponentType>();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      import("@/components/ui/sonner").then((m) => setToaster(() => m.Toaster as ComponentType)).catch(() => {});
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);
  return Toaster ? <Toaster /> : null;
};

// Add a page here, in src/pages/table.ts and in src/seo/routes.ts. The tests fail if one is missing.
const App = () => (
  <>
    <PageTitle />
    <Toasts />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<View page="/" />} />
        <Route path="/admin" element={<View page="/admin" />} />
        <Route path="/our-work" element={<View page="/our-work" />} />
        <Route path="/about" element={<View page="/about" />} />
        <Route path="/commercial" element={<View page="/commercial" />} />
        <Route path="/privacy-policy" element={<View page="/privacy-policy" />} />
        <Route path="/terms-of-service" element={<View page="/terms-of-service" />} />
        <Route path="/pressure-washing-kenosha" element={<View page="/pressure-washing-kenosha" />} />
        <Route path="/pressure-washing-racine" element={<View page="/pressure-washing-racine" />} />
        <Route path="/pressure-washing-milwaukee" element={<View page="/pressure-washing-milwaukee" />} />
        <Route path="/pressure-washing-waukesha" element={<View page="/pressure-washing-waukesha" />} />
        <Route path="/pressure-washing-zion-il" element={<View page="/pressure-washing-zion-il" />} />
        <Route path="/services/house-washing" element={<View page="/services/house-washing" />} />
        <Route path="/services/driveway-pressure-washing" element={<View page="/services/driveway-pressure-washing" />} />
        <Route path="/services/window-cleaning" element={<View page="/services/window-cleaning" />} />
        <Route path="/services/patio-cleaning" element={<View page="/services/patio-cleaning" />} />
        <Route path="/services/deck-cleaning" element={<View page="/services/deck-cleaning" />} />
        <Route path="*" element={<View page="*" />} />
      </Routes>
    </Suspense>
  </>
);

export default App;
