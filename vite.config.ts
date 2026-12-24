import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";

const devStylesheets = [
  "/node_modules/@fontsource-variable/archivo/wdth.css",
  "/node_modules/@fontsource-variable/ibm-plex-sans/index.css",
  "/node_modules/@fontsource/ibm-plex-mono/400.css",
  "/node_modules/@fontsource/ibm-plex-mono/500.css",
  "/src/styles/tokens.css",
  "/src/styles/global.css",
];

function ssrDevHtml(): Plugin {
  return {
    name: "ssr-dev-html",
    apply: "serve",
    transformIndexHtml: {
      order: "pre",
      async handler(html, ctx) {
        if (!ctx.server) return html;
        const { render } = await ctx.server.ssrLoadModule("/src/entry-server.tsx");
        const links = devStylesheets
          .map((href) => `    <link rel="stylesheet" href="${href}" />`)
          .join("\n");
        return html.replace("<!--app-->", render()).replace("</head>", `${links}\n  </head>`);
      },
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), imagetools(), ssrDevHtml()],
});
