import type { MetadataRoute } from "next";

import { careServices, doctors, locations, resources } from "@/config/content";
import { site } from "@/config/site";

import { seoDefaults } from "./defaults";

const staticRoutes = [
  "",
  "/about",
  "/accessibility",
  "/appointments",
  "/care",
  "/careers",
  "/contact",
  "/doctors",
  "/insurance",
  "/locations",
  "/patients",
  "/privacy",
  "/resources",
  "/telehealth",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes,
    ...careServices.map((item) => `/care/${item.slug}`),
    ...doctors.map((item) => `/doctors/${item.slug}`),
    ...locations.map((item) => `/locations/${item.slug}`),
    ...resources.map((item) => `/resources/${item.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route || "/", seoDefaults.url).toString(),
    lastModified: new Date(site.contentUpdated),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.split("/").length === 2 ? 0.8 : 0.7,
  }));
}
