import type { MetadataRoute } from "next"

import { brand } from "@/lib/brand"
import { verticals } from "@/lib/marketing/verticals"
import { landingPaths } from "@/lib/marketing/landings"

/** Páginas públicas para Google. Las del panel y la API no entran. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const fixed = ["/", "/precios", "/terminos", "/privacidad"].map((path) => ({
    url: `${brand.siteUrl}${path}`,
    lastModified: now,
  }))
  const pages = verticals.map((v) => ({ url: `${brand.siteUrl}/${v.slug}`, lastModified: now }))
  const landings = landingPaths.map((path) => ({ url: `${brand.siteUrl}${path}`, lastModified: now }))
  return [...fixed, ...pages, ...landings]
}
