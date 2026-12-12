import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE_URL = "http://localhost:3000";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "tablet-landscape", width: 1024, height: 768 },
  { name: "tablet-portrait", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small-mobile", width: 320, height: 667 },
];

const routes = [
  "/",
  "/resume",
  "/projects/ai-leetcode-debugger",
  "/projects/weatheriq",
  "/projects/lecturegoal",
  "/projects/calcify",
  "/projects/ai-leetcode-debugger/details",
  "/projects/weatheriq/details",
  "/projects/lecturegoal/details",
  "/projects/calcify/details",
];

const results = [];

await fs.mkdir("screenshots/responsive", {
  recursive: true,
});

const browser = await chromium.launch({
  headless: true,
});

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: {
        width: viewport.width,
        height: viewport.height,
      },
      deviceScaleFactor: 1,
      isMobile: viewport.width < 768,
      hasTouch: viewport.width < 768,
      reducedMotion: "reduce",
    });

    const page = await context.newPage();

    for (const route of routes) {
      const errors = [];

      const onError = (error) => {
        errors.push(error.message);
      };

      page.on("pageerror", onError);

      try {
        const response = await page.goto(
          `${BASE_URL}${route}`,
          {
            waitUntil: "domcontentloaded",
            timeout: 60000,
          }
        );

        await page.evaluate(() =>
          document.fonts.ready
        );

        await page.waitForTimeout(800);

        // Trigger sections that reveal on scroll.
        await page.evaluate(async () => {
          const delay = (ms) =>
            new Promise((resolve) =>
              setTimeout(resolve, ms)
            );

          const height =
            document.documentElement.scrollHeight;

          for (
            let y = 0;
            y < height;
            y += window.innerHeight * 0.8
          ) {
            window.scrollTo(0, y);
            await delay(100);
          }

          window.scrollTo(0, 0);
        });

        await page.waitForTimeout(400);

        const dimensions = await page.evaluate(() => ({
          viewportWidth: window.innerWidth,
          documentWidth:
            document.documentElement.scrollWidth,
          pageHeight:
            document.documentElement.scrollHeight,
        }));

        const overflow =
          dimensions.documentWidth >
          dimensions.viewportWidth + 2;

        const status = response?.status() ?? 0;

        const filename =
          route === "/"
            ? "home"
            : route.slice(1).replaceAll("/", "-");

        if (
          viewport.name === "desktop" ||
          viewport.name === "mobile"
        ) {
          await page.screenshot({
            path: `screenshots/responsive/${viewport.name}-${filename}.png`,
            fullPage: true,
            animations: "disabled",
          });
        }

        const passed =
          status >= 200 &&
          status < 400 &&
          !overflow &&
          errors.length === 0;

        results.push({
          device: viewport.name,
          route,
          status,
          overflow,
          errors: [...errors],
          result: passed ? "PASS" : "FAIL",
        });

        console.log(
          `${passed ? "PASS" : "FAIL"} | ` +
          `${viewport.name} | ${route} | ` +
          `HTTP ${status}` +
          `${overflow ? " | Horizontal overflow" : ""}` +
          `${errors.length ? ` | ${errors.join("; ")}` : ""}`
        );
      } catch (error) {
        results.push({
          device: viewport.name,
          route,
          result: "FAIL",
          errors: [String(error)],
        });

        console.log(
          `FAIL | ${viewport.name} | ${route} | ${error.message}`
        );
      } finally {
        page.off("pageerror", onError);
      }
    }

    await context.close();
  }
} finally {
  await browser.close();
}

const passed = results.filter(
  (result) => result.result === "PASS"
).length;

const failed = results.length - passed;

await fs.writeFile(
  "screenshots/responsive/report.json",
  JSON.stringify(results, null, 2)
);

console.log("\n=================================");
console.log(`Total tests: ${results.length}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log("=================================");

if (failed > 0) {
  process.exitCode = 1;
}