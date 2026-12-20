export const dynamic = "force-static";
import { MetadataRoute } from "next";
import { FIELD_NOTES, THOUGHTS } from "./lib/articles";
import { INSTAGRAM_POSTS } from "./lib/instagram";
import { X_POSTS } from "./lib/x";
import { MEDIUM_ARTICLES } from "./lib/medium";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://joshbuilds.me";

  const routes = [
    "",
    "/work",
    "/work/prometheus",
    "/work/tellbreak",
    "/thoughts",
    ...THOUGHTS.map((article) => `/thoughts/${article.slug}`),
    "/field-notes",
    ...FIELD_NOTES.map((article) => `/field-notes/${article.slug}`),
    ...INSTAGRAM_POSTS.map((post) => `/instagram/${post.slug}`),
    ...X_POSTS.map((post) => `/x/${post.account}/${post.statusId}`),
    ...MEDIUM_ARTICLES.map((article) => `/medium/${article.slug}`),
    "/lab",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/work") ? 0.8 : 0.6,
  }));
}
