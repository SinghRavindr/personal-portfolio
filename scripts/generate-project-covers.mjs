
import { chromium } from "playwright";
import sharp from "sharp";

import fs from "node:fs";
import path from "node:path";

const projects = [
  {
    id: "ai-leetcode-debugger",
    title: "AI LeetCode Debugger",
    color: "#a78bfa",
  },
  {
    id: "weatheriq",
    title: "WeatherIQ",
    color: "#5eead4",
  },
  {
    id: "lecturegoal",
    title: "LectureGoal",
    color: "#f0abfc",
  },
  {
    id: "calcify",
    title: "Calcify",
    color: "#86efac",
  },
];

const baseUrl =
  process.env.PORTFOLIO_URL ||
  "http://localhost:3000";

const output = path.join(
  process.cwd(),
  "public",
  "images",
  "projects"
);

fs.mkdirSync(output, {
  recursive: true,
});

const browser = await chromium.launch({
  headless: true,
});

try {
  const context = await browser.newContext({
    viewport: {
      width: 1440,
      height: 1200,
    },

    deviceScaleFactor: 3,

    colorScheme: "dark",

    reducedMotion: "reduce",
  });

  const page = await context.newPage();

  for (const project of projects) {
    console.log(
      `Generating ${project.title}...`
    );

    const response = await page.goto(
      `${baseUrl}/projects/${project.id}`,
      {
        waitUntil: "load",
        timeout: 60000,
      }
    );

    if (!response?.ok()) {
      throw new Error(
        `${project.title}: HTTP ${response?.status()}`
      );
    }

    await page.evaluate(
      () => document.fonts.ready
    );

    const frame = page.locator(
      "[data-project-demo]"
    );

    await frame.waitFor({
      state: "visible",
      timeout: 30000,
    });

    await frame.evaluate((element, project) => {
      const content = element.querySelector(
        "[data-cover-content]"
      );

      if (!content) {
        throw new Error(
          "Demo content element not found."
        );
      }

      Object.assign(element.style, {
        width: "800px",

        height: "500px",

        maxWidth: "none",

        position: "relative",

        overflow: "hidden",

        borderRadius: "0",

        isolation: "isolate",

        background: `
          radial-gradient(
            ellipse at 50% 45%,
            ${project.color}22,
            transparent 67%
          ),
          linear-gradient(
            145deg,
            #15151e 0%,
            #09090e 65%,
            #08080b 100%
          )
        `,
      });

      // Background grid

      const grid =
        document.createElement("div");

      Object.assign(grid.style, {
        position: "absolute",

        inset: "0",

        zIndex: "-1",

        pointerEvents: "none",

        backgroundImage: `
          linear-gradient(
            rgba(255,255,255,.035) 1px,
            transparent 1px
          ),
          linear-gradient(
            90deg,
            rgba(255,255,255,.035) 1px,
            transparent 1px
          )
        `,

        backgroundSize: "32px 32px",

        maskImage: `
          radial-gradient(
            ellipse at center,
            black,
            transparent 90%
          )
        `,
      });

      element.prepend(grid);

      // Main software window

      Object.assign(content.style, {
        position: "absolute",

        width: "650px",

        maxWidth: "none",

        margin: "0",

        left: "50%",

        top: "46%",

        transformOrigin: "center",

        borderRadius: "15px",

        backgroundColor: "#101014",

        border: "1px solid rgba(255,255,255,.1)",

        boxShadow: `
          0 28px 70px rgba(0,0,0,.6),
          0 0 65px ${project.color}18
        `,
      });

      const contentHeight =
        content.offsetHeight;

      const scale = Math.min(
        1,
        410 / Math.max(contentHeight, 1)
      );

      content.style.transform =
        `translate(-50%, -50%) scale(${scale})`;

      // Small bottom caption

      const caption =
        document.createElement("div");

      Object.assign(caption.style, {
        position: "absolute",

        bottom: "23px",

        left: "0",

        right: "0",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        gap: "11px",

        fontFamily: "monospace",

        fontSize: "11px",

        fontWeight: "500",

        letterSpacing: "3px",

        color: project.color,
      });

      const dot =
        document.createElement("span");

      Object.assign(dot.style, {
        width: "5px",

        height: "5px",

        borderRadius: "50%",

        backgroundColor: project.color,

        boxShadow:
          `0 0 12px ${project.color}`,
      });

      const text =
        document.createElement("span");

      text.textContent =
        "INTERACTIVE PORTFOLIO PREVIEW";

      caption.append(dot, text);

      element.append(caption);
    }, project);

    await page.waitForTimeout(700);

    const screenshot =
      await frame.screenshot({
        animations: "disabled",
        scale: "device",
        type: "png",
      });

    const filename = path.join(
      output,
      `${project.id}.webp`
    );

    const result = await sharp(screenshot)
      .resize(2400, 1500, {
        fit: "contain",
        background: "#09090e",
      })
      .webp({
        quality: 94,
        effort: 6,
        smartSubsample: true,
      })
      .toFile(filename);

    console.log(
      `Saved ${project.id}.webp`
    );

    console.log(
      `Resolution: ${result.width} x ${result.height}`
    );

    console.log(
      `File size: ${(result.size / 1024).toFixed(1)} KB\n`
    );
  }

  await context.close();

  console.log(
    "All four high-resolution project covers generated successfully."
  );

} finally {
  await browser.close();
}
