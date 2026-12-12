
import { chromium } from "playwright";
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

const output = path.join(
  process.cwd(),
  "public",
  "images",
  "projects"
);

fs.mkdirSync(output, { recursive: true });

const browser = await chromium.launch({
  headless: true,
});

try {
  const context = await browser.newContext({
    viewport: {
      width: 1440,
      height: 1100,
    },
    deviceScaleFactor: 2,
    colorScheme: "dark",
    reducedMotion: "reduce",
  });

  const page = await context.newPage();

  for (const project of projects) {
    console.log(`Generating ${project.title}...`);

    const response = await page.goto(
      `http://localhost:3000/projects/${project.id}`,
      {
        waitUntil: "networkidle",
        timeout: 60000,
      }
    );

    if (!response?.ok()) {
      throw new Error(
        `Unable to open ${project.title}: ${response?.status()}`
      );
    }

    await page.evaluate(() => document.fonts.ready);

    const frame = page.locator("[data-project-demo]");

    await frame.waitFor({
      state: "visible",
      timeout: 30000,
    });

    await frame.evaluate((element, project) => {
      const content = element.querySelector(
        "[data-cover-content]"
      );

      if (!content) {
        throw new Error("Project content not found");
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
            ellipse at 50% 40%,
            ${project.color}19,
            transparent 65%
          ),
          linear-gradient(
            135deg,
            #15151e,
            #08080c
          )
        `,
      });

      const grid = document.createElement("div");

      Object.assign(grid.style, {
        position: "absolute",
        inset: "0",
        pointerEvents: "none",
        zIndex: "-1",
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
        backgroundSize: "40px 40px",
        maskImage:
          "radial-gradient(ellipse at center, black, transparent 85%)",
      });

      element.prepend(grid);

      Object.assign(content.style, {
        position: "absolute",
        width: "600px",
        maxWidth: "none",
        margin: "0",
        left: "50%",
        top: "46%",
        transformOrigin: "center",
        borderRadius: "12px",
        boxShadow: `
          0 25px 70px rgba(0,0,0,.55),
          0 0 50px ${project.color}12
        `,
      });

      const contentHeight = content.offsetHeight;

      const scale = Math.min(
        1,
        410 / Math.max(contentHeight, 1)
      );

      content.style.transform =
        `translate(-50%, -50%) scale(${scale})`;

      const bottomLabel =
        document.createElement("div");

      Object.assign(bottomLabel.style, {
        position: "absolute",
        bottom: "24px",
        left: "0",
        right: "0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        color: project.color,
        fontFamily: "monospace",
        fontSize: "11px",
        letterSpacing: "3px",
        textTransform: "uppercase",
      });

      const dot = document.createElement("span");

      Object.assign(dot.style, {
        width: "5px",
        height: "5px",
        background: project.color,
        borderRadius: "100%",
        boxShadow: `0 0 15px ${project.color}`,
      });

      const label = document.createElement("span");
      label.textContent = "Interactive Portfolio Preview";

      bottomLabel.append(dot, label);
      element.append(bottomLabel);
    }, project);

    await page.waitForTimeout(800);

    await frame.screenshot({
      path: path.join(output, `${project.id}.png`),
      animations: "disabled",
      scale: "device",
    });

    console.log(`Saved ${project.id}.png`);
  }

  await context.close();

  console.log("\nAll project covers generated successfully.");
} finally {
  await browser.close();
}
