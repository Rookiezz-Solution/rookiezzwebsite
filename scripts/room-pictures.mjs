// Saves the two product rooms on the home page as pictures, for visitors who don't get the 3D.
// Run it after changing src/components/room-scene.ts: start the site (npm run dev), then
//   node scripts/room-pictures.mjs [http://localhost:3000]
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const site = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();
// At this width a room is 800 wide, drawn at 1.5 times that: 1200 pixels.
const page = await browser.newPage({ viewport: { width: 1569, height: 1000 }, deviceScaleFactor: 1.5 });
await page.goto(site);
await page.locator(".rm").scrollIntoViewIfNeeded();
await page.locator(".rm.is-live").waitFor({ timeout: 60_000 });
mkdirSync("public/products", { recursive: true });
for (const room of ["clinic", "shop"]) {
  const canvas = page.locator(`.rm-${room} canvas`);
  await canvas.evaluate((c) => c.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(3000);
  const data = await canvas.evaluate((c) => c.toDataURL("image/webp", 0.86));
  writeFileSync(`public/products/${room}-room.webp`, Buffer.from(data.split(",")[1], "base64"));
}
await browser.close();
