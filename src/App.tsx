import { lazy, Suspense, type ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import PageTitle from "@/components/PageTitle";
import { FILES, loaded, loadPage } from "@/pages/table";

const lazyPages: Record<string, ComponentType> = {};
const View = ({ page }: { page: string }) => {
  const Component = loaded[page] ?? (lazyPages[page] ??= lazy(() => loadPage(page)));
  return <Component />;
};

// The addresses come from src/pages/table.ts. A new page also goes in src/seo/routes.ts; the tests fail if one is missing.
const App = () => (
  <>
    <PageTitle />
    <Suspense fallback={null}>
      <Routes>
        {Object.keys(FILES).map((path) => (
          <Route key={path} path={path} element={<View page={path} />} />
        ))}
      </Routes>
    </Suspense>
  </>
);

export default App;
