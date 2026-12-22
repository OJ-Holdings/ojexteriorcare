import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Public pages arrive prerendered; /admin and the dev server start from an empty root
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
