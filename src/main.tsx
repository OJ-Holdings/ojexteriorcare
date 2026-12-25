import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { loaded, loadPage, pageKey } from "./pages/table";
import "./index.css";
import "./components/quote/quote.css"; // here, not in the form, so the page is its full height before any script runs

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Public pages arrive prerendered; /admin and the dev server start from an empty root.
// The page's own code has to be here first, so React's first render matches the prerendered HTML.
// If it can't load, the prerendered page stays up as it is, with working links and phone number.
const key = pageKey(window.location.pathname);
loadPage(key)
  .then((m) => {
    loaded[key] = m.default;
    if (root.hasChildNodes()) hydrateRoot(root, app);
    else createRoot(root).render(app);
  })
  .catch((e) => console.error("Page code failed to load:", e));
