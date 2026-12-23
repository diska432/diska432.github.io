import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const templatePath = resolve(dist, "index.html");
const template = readFileSync(templatePath, "utf8");

if (!template.includes("<!--app-->")) {
  throw new Error("dist/index.html is missing the <!--app--> placeholder");
}

const serverEntry = pathToFileURL(resolve(dist, "server/entry-server.js")).href;
const { render } = (await import(serverEntry)) as { render: () => string };
const html = template.replace("<!--app-->", render());

if (!html.includes("Iskander Dauletov") || html.includes("<!--app-->")) {
  throw new Error("Prerender did not inject the app HTML");
}

writeFileSync(templatePath, html);
rmSync(resolve(dist, "server"), { recursive: true, force: true });
