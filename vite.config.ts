import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";

function ssrDevHtml(): Plugin {
  return {
    name: "ssr-dev-html",
    apply: "serve",
    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        if (!ctx.server) return html;
        const { render } = await ctx.server.ssrLoadModule("/src/entry-server.tsx");
        return html.replace("<!--app-->", render());
      },
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), imagetools(), ssrDevHtml()],
});
