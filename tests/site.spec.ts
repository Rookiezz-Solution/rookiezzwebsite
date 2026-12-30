import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", h1: "Build the software" },
  { path: "/services", h1: "Everything your business needs" },
  { path: "/products", h1: "Software we built" },
  { path: "/products/clinic-management", h1: "Your clinic, patients" },
  { path: "/products/retail-erp", h1: "Your shop's stock" },
  { path: "/work", h1: "Built with passion" },
  { path: "/about", h1: "From college freelancers" },
  { path: "/contact", h1: "Let's build something incredible" },
  { path: "/privacy-policy", h1: "Privacy Policy" },
  { path: "/terms-and-conditions", h1: "Terms & Conditions" },
  { path: "/cancellation-refund-policy", h1: "Cancellation & Refund Policy" },
  { path: "/delivery-policy", h1: "Delivery Policy" },
];

for (const p of pages) {
  test(`${p.path} loads with one heading and no sideways scroll`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(p.h1);
    await expect(page.getByRole("img", { name: "Rookiezz Solutions" }).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("clicking to another page shows its content without a refresh", async ({ page, isMobile }) => {
  test.skip(isMobile, "uses the desktop nav links");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Work", exact: true }).first().click();
  await expect(page).toHaveURL(/\/work\/$/);
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toContainText("Built with passion");
  await expect(heading).toHaveCSS("opacity", "1");
});

test("homepage has its main sections and no Odoo", async ({ page }) => {
  await page.goto("/");
  for (const id of ["services", "case-studies", "process", "clients", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("body")).not.toContainText("Odoo");
});

test("the problem picker opens one problem at a time and keeps it on screen", async ({ page }) => {
  await page.goto("/");
  const picker = page.locator(".pp");
  const first = picker.getByRole("button", { name: "Customers can't find us online" });
  const last = picker.getByRole("button", { name: "Customers want an app" });
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(picker.getByRole("link", { name: "SEO" })).toHaveCount(1);
  await last.click();
  await expect(last).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(picker.getByRole("link", { name: "Mobile apps" })).toHaveAttribute("href", "/services/mobile-app-development/");
  await expect(last).toBeInViewport();
  await last.click();
  await expect(last).toHaveAttribute("aria-expanded", "false");
});

test("the team section shows the numbers and each client once to screen readers", async ({ page }) => {
  await page.goto("/");
  const team = page.locator(".tn");
  await expect(team.locator("dd")).toHaveText(["1L+", "150+", "10+", "2+"]);
  await expect(team.getByRole("img", { name: "Raji Fancy", exact: true })).toHaveCount(1);
  await expect(team.getByRole("link", { name: "Read our story" })).toHaveAttribute("href", "/about/#our-name");
});

test("reduced motion keeps hero cards still while scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(300);
  const moved = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("[data-depth]")).some((c) => c.style.translate !== ""),
  );
  expect(moved).toBe(false);
});

test("contact form requires the key fields", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  const invalid = await page.evaluate(() => document.querySelectorAll("form :invalid").length);
  expect(invalid).toBe(3); // name, phone and message
  await expect(page.getByLabel("Your name")).toBeFocused();
});

test("contact form shows the email fallback if sending fails", async ({ page }) => {
  await page.route("https://formsubmit.co/**", (r) => r.fulfill({ status: 500, body: "{}" }));
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Phone or WhatsApp").fill("9999999999");
  await page.getByLabel("Service (optional)").selectOption("Website");
  await page.getByLabel("What do you need?").fill("Testing the form");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "didn" })).toContainText("sales@rookiezzsolutions.com");
});

test("phone bar offers WhatsApp and Call from the second screen, and leaves at the contact panel", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/work");
  const bar = page.locator(".pb");
  await expect(bar).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2));
  await expect(bar.getByRole("link", { name: "WhatsApp" })).toBeVisible();
  await expect(bar.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+919894501379");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(bar).toBeHidden();
});

test("phone menu opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("product pages link to the apps", async ({ page }) => {
  await page.goto("/products/retail-erp");
  await expect(page.getByRole("link", { name: "Try the live demo" })).toHaveAttribute("href", "https://erp-for-retail-business.netlify.app/");
  await page.goto("/products/clinic-management");
  await expect(page.getByRole("link", { name: "Sign in" }).first()).toHaveAttribute("href", "https://cms.rookiezzsolutions.com/login");
  await expect(page.getByRole("link", { name: "Create a clinic account" })).toHaveAttribute("href", "https://cms.rookiezzsolutions.com/signup");
});

test("careers application posts to the HR inbox with the CV attached", async ({ page }) => {
  let posted: { url: string; body: string } | null = null;
  await page.route("https://formsubmit.co/**", async (r) => {
    posted = { url: r.request().url(), body: (r.request().postDataBuffer() ?? Buffer.from("")).toString("latin1") };
    await r.fulfill({ status: 302, headers: { location: "http://localhost:3000/careers/thanks/" } });
  });
  await page.goto("/careers");
  await page.getByRole("link", { name: "Apply now" }).first().click();
  await expect(page.getByLabel(/Role you/)).toHaveValue("Full-stack developer");
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Phone or WhatsApp").fill("9999999999");
  await page
    .locator("#apply input[type=file]")
    .setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4") });
  await page.getByLabel(/Tell us a little/).fill("Testing the form");
  await page.getByRole("button", { name: "Send application" }).click();
  await page.waitForURL("**/careers/thanks/");
  expect(posted!.url).toBe("https://formsubmit.co/hr@rookiezzsolutions.com");
  expect(posted!.body).toContain('filename="cv.pdf"');
});

test("Aishwarya answers from the website and hands unknown questions to WhatsApp", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Ask Aishwarya/ }).click();
  const chat = page.getByRole("dialog", { name: "Chat with Aishwarya" });
  const input = chat.getByLabel("Your question");

  // A detail that only appears on the video production page.
  await input.fill("can I reschedule a shoot");
  await input.press("Enter");
  await expect(chat.locator(".fc-bot").last()).toContainText("24 hours");

  // A detail from the legal pages.
  await input.fill("what happens if I cancel the project midway");
  await input.press("Enter");
  await expect(chat.locator(".fc-bot").last()).toContainText("cancel");

  await input.fill("what is the weather today");
  await input.press("Enter");
  await expect(chat.locator(".fc-bot").last().getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
    "href",
    /wa\.me\/919894501379/,
  );
});
test("contact page shows the office on a lazy-loaded Google map with directions", async ({ page }) => {
  await page.goto("/contact");
  const map = page.locator('iframe[title*="Rookiezz Solutions office"]');
  await expect(map).toHaveAttribute("loading", "lazy");
  await expect(map).toHaveAttribute("src", /maps\.google\.com\/maps\?.*output=embed/);
  const directions = page.getByRole("link", { name: /Get directions/ }).first();
  await expect(directions).toHaveAttribute("href", /google\.com\/maps\/dir\/\?api=1&destination=12\.8480702/);
});

test("Google reviews show the rating, real reviews and review links", async ({ page }) => {
  await page.goto("/testimonials");
  const section = page.locator("#google-reviews");
  await expect(section.getByRole("heading", { name: /Rated \d\.\d on Google/ })).toBeVisible();
  await expect(section.getByText(/\d+ reviews on Google/)).toBeVisible();
  expect(await section.locator("li").count()).toBeGreaterThanOrEqual(10);
  await expect(section.getByRole("link", { name: /Write a review/ })).toHaveAttribute("href", /writereview\?placeid=ChIJ/);
  await expect(section.getByRole("link", { name: /Read all/ })).toHaveAttribute("href", /search\.google\.com\/local\/reviews/);

  await page.goto("/");
  await expect(page.locator("#google-reviews li")).toHaveCount(6);
});

test("the pawn section names nine services and lets keyboard users reach them", async ({ page }) => {
  await page.goto("/");
  const roof = page.locator("#services");
  await expect(roof.locator(".or-label")).toHaveCount(9);
  await roof.scrollIntoViewIfNeeded();
  await expect(roof).toHaveClass(/is-live|is-still/, { timeout: 20_000 });
  const seo = roof.getByRole("link", { name: "SEO" });
  await seo.focus();
  await expect(seo).toBeInViewport();
  await expect(seo).toHaveCSS("opacity", "1", { timeout: 10_000 });
  await expect(roof.locator(".or-note")).not.toContainText("Pick one");
});

test("the hero's 3D starts, follows the theme, and hands over to the next section", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#top"), roof = page.locator("#services");
  await expect(hero.getByRole("link", { name: "WhatsApp us" })).toHaveAttribute("href", /wa\.me\/919894501379/);
  await expect(hero).toHaveClass(/is-live|is-still/, { timeout: 20_000 });
  await expect(roof.locator(".st-stage")).toHaveCSS("opacity", "0"); // the next section is still hidden, so the hero can be clicked
  await page.getByRole("button", { name: "Switch to light theme" }).first().click();
  await expect(hero.getByRole("heading")).toHaveCSS("color", "rgb(23, 10, 46)");
  await hero.getByRole("link", { name: "See our work" }).click({ trial: true });
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.9, behavior: "instant" as ScrollBehavior }));
  await expect(roof.locator(".st-stage")).toHaveCSS("opacity", "1");
  await expect(roof.locator(".st-stage")).toHaveCSS("transform", "none", { timeout: 15_000 });
});

test("the words on the latest work cards stay inside their card", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [[1362, 560], [1362, 620], [1362, 768], [390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height });
    const outside = await page.locator(".cs-card").evaluateAll((cards) =>
      cards.flatMap((card) => {
        const text = card.querySelector(".cs-text")!;
        const edge = text.getBoundingClientRect().right - parseFloat(getComputedStyle(text).paddingRight) + 1;
        return [...text.querySelectorAll("strong, b, small")]
          .filter((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return range.getBoundingClientRect().right > edge;
          })
          .map((el) => el.textContent);
      }),
    );
    expect(outside, `at ${width}x${height}`).toEqual([]);
  }
});

test("the latest work row moves sideways and reaches every case study", async ({ page, isMobile }) => {
  await page.goto("/");
  const row = page.locator(".cs-row");
  const last = row.getByRole("link", { name: /Healthy Grow/ });
  await expect(row.getByRole("link")).toHaveCount(6);
  await expect(last).toHaveAttribute("href", /\/work\/healthy-grow/);
  await page.locator("#case-studies").evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" }));
  await expect(row.getByRole("link").first()).toBeInViewport({ ratio: 0.5 });
  await expect(last).not.toBeInViewport();
  if (isMobile) await row.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
  else await page.locator("#case-studies").evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, behavior: "instant" }));
  await expect(page.locator(".cs-note")).toBeInViewport({ ratio: 0.9 });
  await expect(page.locator(".cs-bar i")).toHaveCSS("transform", /matrix\((1|0\.99\d*), 0, 0, 1, 0, 0\)/);
});

test("the products section shows both rooms, with nothing over the buttons", async ({ page, isMobile }) => {
  if (!isMobile) await page.setViewportSize({ width: 1366, height: 600 }); // a short window once put a switch over the buttons
  await page.goto("/");
  const section = page.locator(".rm");
  for (const [name, href] of [
    ["See Clinic Management", /\/products\/clinic-management/],
    ["Create an account", /cms\.rookiezzsolutions\.com\/signup/],
    ["See Retail ERP", /\/products\/retail-erp/],
    ["Try the live demo", /erp-for-retail-business/],
  ] as const) {
    const link = section.getByRole("link", { name });
    await expect(link).toHaveAttribute("href", href);
    await link.click({ trial: true }); // fails if anything covers it
  }
  await expect(section.getByRole("img")).toHaveCount(2);
});

test("the product rooms are plain pictures with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const room = page.locator(".rm-room").first();
  await room.scrollIntoViewIfNeeded();
  await expect.poll(() => room.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".rm")).not.toHaveClass(/is-live/);
});

test("the websites fly past, can be reached by keyboard, and end at the work page", async ({ page }) => {
  await page.goto("/");
  const flight = page.locator(".tw");
  await expect(flight.getByRole("heading")).toHaveText(/200\+ websites launched/);
  await flight.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" }));
  const sites = flight.locator(".tw-cards a");
  await expect(sites.first()).toHaveAttribute("href", "https://rajifancy.com/");
  // Tab to a website that is still far away: it comes up close.
  await sites.nth(9).focus();
  await page.keyboard.press("Tab");
  await expect(sites.nth(10)).toBeFocused();
  await expect(flight.locator("li").nth(10)).toHaveCSS("opacity", "1");
  await flight.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight, behavior: "instant" }));
  await expect(flight).toHaveClass(/is-end/);
  await flight.getByRole("link", { name: "See all our work" }).click();
  await expect(page).toHaveURL(/\/work\/?$/);
});

test("the Why Rookiezz rows open under the mouse, and by tap or keyboard", async ({ page, isMobile }) => {
  await page.goto("/");
  const rows = page.locator(".why-row");
  await rows.first().scrollIntoViewIfNeeded();
  await expect(rows.first()).toHaveAttribute("open", "");
  const third = rows.nth(2).locator("summary");
  if (isMobile) await third.tap();
  else {
    await third.hover();
    await expect(rows.nth(2)).toHaveAttribute("open", "");
    await page.mouse.down();
    await page.mouse.up(); // a click leaves it open
  }
  await expect(rows.nth(2)).toHaveAttribute("open", "");
  await expect(rows.first()).not.toHaveAttribute("open", "");
  await third.focus();
  await page.keyboard.press("Tab");
  await expect(rows.nth(3)).toHaveAttribute("open", "");
});

test("the general FAQ is on the About page, not the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#faq-title")).toHaveCount(0);
  await page.goto("/about");
  await expect(page.locator("#faq-title")).toBeVisible();
});

test("reduced motion shows the hero as one still screen above the next section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const [hero, roof] = await Promise.all(["#top", "#services"].map((s) => page.locator(s).boundingBox()));
  expect(hero!.height).toBeLessThanOrEqual(page.viewportSize()!.height + 1);
  expect(roof!.y).toBeGreaterThanOrEqual(hero!.y + hero!.height - 1);
});

test("how we work moves through its four steps, and the step buttons go to each", async ({ page }) => {
  await page.goto("/");
  const steps = page.locator(".hw");
  await steps.scrollIntoViewIfNeeded();
  await expect(steps).toHaveClass(/is-live/, { timeout: 20_000 });
  const cards = steps.locator("article");
  for (const [i, name] of [[3, "Publish"], [1, "Prepare"], [0, "Plan"]] as const) {
    await steps.getByRole("button", { name }).click();
    await expect(cards.nth(i)).toHaveCSS("opacity", "1");
    await expect(steps.getByRole("button", { name })).toHaveAttribute("aria-current", "step");
    await expect(cards.nth((i + 1) % 4)).toHaveCSS("opacity", "0");
  }
});

test("reduced motion shows how we work as four cards with pictures", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const cards = page.locator(".hw article");
  await expect(cards).toHaveCount(4);
  for (const card of await cards.all()) {
    await expect(card).toHaveCSS("opacity", "1");
    await expect(card.locator(".hw-still")).toBeVisible();
  }
});

test("client feedback is a wall of nine cards, with stars only on the Google reviews", async ({ page }, info) => {
  await page.goto("/");
  const wall = page.locator("#clients .fw-wall");
  await expect(wall.locator("figure")).toHaveCount(9);
  await expect(wall.getByRole("img", { name: "5 out of 5 stars" })).toHaveCount(3);
  await expect(wall.locator('a[href^="https://www.google.com/maps/reviews/"]')).toHaveCount(3);
  // The section below doesn't repeat them.
  await expect(page.locator("#google-reviews").getByText("Ham Orge")).toHaveCount(0);
  const [content, box] = await wall.evaluate((el) => [el.scrollWidth, el.clientWidth]);
  if (info.project.name === "phone") {
    expect(content).toBeGreaterThan(box * 3);
    await wall.evaluate((el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      el.scrollTo({ left: el.scrollWidth, behavior: "instant" });
    });
    await expect(wall.getByText("Uolo delivery app: fast")).toBeInViewport();
  }
});

test("reduced motion shows the pawn section as a still picture with all nine links", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const roof = page.locator("#services");
  await expect(roof.locator(".or-poster")).toBeVisible();
  await expect(roof.getByRole("link", { name: "AI & automation" })).toBeVisible();
  const screens = await roof.evaluate((el) => (el as HTMLElement).offsetHeight / window.innerHeight);
  expect(screens).toBeLessThan(2.5);
});

test.describe("theme", () => {
  test.use({ colorScheme: "light" });

  test("opens dark even on a light-mode device, and remembers a switch to light", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Switch to light theme" }).first().click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "light");
  });
});

test("both phone numbers show in the footer and on the contact page, main number first", async ({ page }) => {
  await page.goto("/contact");
  for (const area of [page.locator("footer"), page.locator("main aside")]) {
    const calls = area.locator('a[href^="tel:"]');
    await expect(calls.nth(0)).toHaveAttribute("href", "tel:+919894501379");
    await expect(calls.nth(1)).toHaveAttribute("href", "tel:+919894112826");
  }
});

test.describe("services page", () => {
  test("lists nine services, each with a picture and a link to its own page", async ({ page }) => {
    await page.goto("/services");
    const cards = page.locator(".sv-list article");
    await expect(cards).toHaveCount(9);
    const links = await cards.locator("a").evaluateAll((all) => all.map((a) => a.getAttribute("href")!));
    expect(new Set(links).size).toBe(9);
    for (const href of [...links, ...(await cards.locator("img").evaluateAll((all) => all.map((i) => i.getAttribute("src")!)))]) {
      expect((await page.request.get(href)).status(), href).toBe(200);
    }
  });

  test("the jump buttons and links with a # bring up their service", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("navigation", { name: "Jump to a service" }).getByRole("link", { name: "Brand" }).click();
    const seen = (slug: string) => page.locator(`#${slug}`).getByRole("link", { name: "Explore service" });
    await expect(seen("branding")).toBeInViewport({ timeout: 10_000 });
    await expect(seen("branding")).toHaveCSS("opacity", "1");
    await page.goto("about:blank"); // a fresh visit, not a jump within the open page
    await page.goto("/services#seo");
    await expect(seen("seo")).toBeInViewport({ timeout: 10_000 });
    await expect(seen("seo")).toHaveCSS("opacity", "1");
  });

  test("keyboard users see the service they have reached", async ({ page, isMobile }) => {
    test.skip(isMobile, "the services are not pinned on phones");
    await page.goto("/services");
    const links = page.locator(".sv-list article a");
    await links.nth(4).focus();
    await page.keyboard.press("Tab");
    await expect(links.nth(5)).toBeFocused();
    await expect(links.nth(5)).toHaveCSS("opacity", "1");
    await expect(links.nth(4)).toHaveCSS("opacity", "0");
  });

  test("reduced motion shows everything at once, without the long scroll", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/services");
    for (const step of await page.locator(".sv-steps li").all()) await expect(step).toHaveCSS("opacity", "1");
    for (const link of await page.locator(".sv-list article a").all()) await expect(link).toHaveCSS("opacity", "1");
  });
});

test("the home page ends on its own footer, and other pages keep the shared one", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer).toHaveCount(1);
  await expect(footer.locator('a[href^="tel:"]').nth(0)).toHaveAttribute("href", "tel:+919894501379");
  await expect(footer.locator('a[href^="tel:"]').nth(1)).toHaveAttribute("href", "tel:+919894112826");
  await expect(footer.getByRole("link", { name: "Careers" })).toHaveAttribute("href", "/careers/");
  await expect(footer.getByRole("link", { name: "Refunds" })).toHaveAttribute("href", "/cancellation-refund-policy/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "/contact/");
  await expect(contact.getByRole("link", { name: "WhatsApp us" })).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  await footer.getByRole("link", { name: "Careers" }).click();
  await expect(page).toHaveURL(/\/careers\/$/);
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(page.locator("footer")).not.toHaveClass(/cl-foot/);
});

test("with reduced motion the rocket at the end of the home page is already standing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator(".cl-rocket")).toBeVisible();
  await expect(page.locator("#contact")).not.toHaveClass(/is-/);
});
