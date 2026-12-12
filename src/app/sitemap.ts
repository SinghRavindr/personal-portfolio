import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL;

  if (!baseUrl) {
    return [];
  }

  const projects = [
    "ai-leetcode-debugger",
    "weatheriq",
    "lecturegoal",
    "calcify",
  ];

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },

    {
      url: `${baseUrl}/resume`,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    ...projects.flatMap((slug) => [
      {
        url: `${baseUrl}/projects/${slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
      {
        url: `${baseUrl}/projects/${slug}/details`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      },
    ]),
  ];
}