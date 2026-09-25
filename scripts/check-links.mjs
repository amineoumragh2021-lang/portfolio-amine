import { portfolio as p } from "../src/data/portfolio.js";
import { writeFile } from "node:fs/promises";
const urls = [
  p.github,
  p.linkedin,
  p.whatsapp,
  ...p.projects.map((p) => p.github),
];
const results = await Promise.all(
  urls.map(async (url) => {
    try {
      let response = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 405)
        response = await fetch(url, {
          redirect: "follow",
          signal: AbortSignal.timeout(15000),
        });
      return { url, status: response.status };
    } catch (error) {
      return { url, error: error.message };
    }
  }),
);
await writeFile(".qa/links.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
