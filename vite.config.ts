import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { getSeasonPhase } from "./src/config/season";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  define: {
    // See src/build-info.ts
    __BUILD_PHASE__: JSON.stringify(getSeasonPhase()),
    __BUILD_YEAR__: new Date().getFullYear(),
  },
  // scripts/prerender.mjs reads the manifest to preload each page's own code
  build: {
    manifest: !isSsrBuild,
    // The prerender build loads every page at once on purpose, so its "won't be split" notes are noise
    rollupOptions: isSsrBuild
      ? { onwarn: (w, warn) => (w.plugin === "vite:reporter" ? undefined : warn(w)) }
      : {},
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: [
      // The Supabase client needs a browser, so the prerender build swaps in a stand-in
      ...(isSsrBuild
        ? [
            {
              find: "@/integrations/supabase/client",
              replacement: path.resolve(__dirname, "./src/integrations/supabase/client.prerender.ts"),
            },
          ]
        : []),
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
