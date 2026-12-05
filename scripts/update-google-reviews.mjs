// Refreshes src/content/google-reviews.json with the latest reviews from the
// Rookiezz Solutions Google Maps listing.
//
//   APIFY_TOKEN=apify_api_xxx npm run reviews:update
//
// It runs Apify's "Google Maps Reviews Scraper" (compass/Google-Maps-Reviews-Scraper),
// which costs well under 1 US cent per run on Apify's free plan. The site itself
// makes no calls to Google or Apify: reviews are baked in when the site is built.
import { writeFile } from "node:fs/promises";

const PLACE_URL =
  "https://www.google.com/maps/place/Rookiezz+Solutions/@12.8480702,80.2123218,17z/data=!4m6!3m5!1s0x876b747c120b09cd:0xfc4105218622f989!8m2!3d12.8480702!4d80.2123218!16s%2Fg%2F11y9_xh6br";
const OUT = new URL("../src/content/google-reviews.json", import.meta.url);

const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error("Set APIFY_TOKEN (Apify > Settings > API & Integrations) and run again.");
  process.exit(1);
}

const res = await fetch(
  "https://api.apify.com/v2/acts/compass~Google-Maps-Reviews-Scraper/run-sync-get-dataset-items?clean=true",
  {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      startUrls: [{ url: PLACE_URL }],
      maxReviews: 200,
      reviewsSort: "newest",
      language: "en",
      reviewsOrigin: "google",
      personalData: true,
    }),
  },
);
if (!res.ok) throw new Error(`Apify answered ${res.status}: ${await res.text()}`);
const items = await res.json();
if (!items.length) throw new Error("No reviews came back; leaving the file as it is.");

const first = items[0];
const reviews = items
  .filter((r) => r.text && r.text.trim())
  .map((r) => ({
    name: r.name,
    stars: r.stars,
    date: r.publishedAtDate.slice(0, 10),
    text: r.text.replace(/<br\s*\/?>/gi, "\n").trim(),
    url: r.reviewUrl.replace(/\?hl=.*$/, ""),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

const data = {
  source:
    'Google Maps listing "Rookiezz Solutions", Navalur. Text is exactly as written on Google. Refresh with: APIFY_TOKEN=... npm run reviews:update',
  updated: new Date().toISOString().slice(0, 10),
  placeId: first.placeId,
  rating: first.totalScore,
  count: first.reviewsCount,
  reviews,
};
await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`Saved ${reviews.length} written reviews (${data.rating} from ${data.count} on Google).`);
