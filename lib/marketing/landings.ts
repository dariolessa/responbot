import type { Metadata } from "next"

import { paidPlanIds, plans } from "@/lib/billing/plans"
import { brand } from "@/lib/brand"

/*
 * Landings de búsqueda orgánica (SEO). Cada una tiene su URL, su intención
 * y su keyword principal. Los textos viven en lib/marketing/content/*.ts y solo
 * usan lo que la home ya dice del producto.
 */

export type Faq = { q: string; a: string }
export type RelatedLink = { href: string; text: string }
export type Bubble = { from: "client" | "bot"; text: string; time: string }

export type LandingContent = {
  path: string
  /** Título sin la marca (la marca se agrega al final). Máx. 48 caracteres. */
  seoTitle: string
  /** Meta description, máx. 155 caracteres, con CTA. */
  description: string
  /** Keyword principal: aparece en el H1 y al inicio del título. */
  keyword: string
  h1: string
  lead: string
  problem: { h2: string; paragraphs: string[] }
  steps: { title: string; text: string }[]
  chat: { h2: string; text: string; businessName: string; bubbles: Bubble[] }
  agenda: { h2: string; text: string }
  benefits: { h2: string; items: { title: string; text: string }[] }
  midCta: { h2: string; text: string }
  pricing: { h2: string; text: string }
  faq: Faq[]
  related: RelatedLink[]
}

export type ArticleSection = {
  h2: string
  paragraphs?: string[]
  /** Pasos numerados (sin el número, lo pone el HTML). */
  steps?: string[]
  /** Ejemplo de texto que el negocio puede copiar. */
  example?: { label: string; text: string }
}

export type ArticleContent = {
  path: string
  seoTitle: string
  description: string
  keyword: string
  h1: string
  intro: string[]
  sections: ArticleSection[]
  midCta: { h2: string; text: string }
  faq: Faq[]
  related: RelatedLink[]
}

/** Landings de intención (una URL por búsqueda). Las usan el sitemap y el bloque "Para tu rubro" de la home. */
export const landingLinks: { href: string; text: string }[] = [
  { href: "/mensajes-automaticos-whatsapp-business", text: "Mensajes automáticos de WhatsApp Business" },
  { href: "/software-para-peluquerias", text: "Software para peluquerías" },
  { href: "/software-para-barberias", text: "Software para barberías" },
  { href: "/turnero-online-whatsapp", text: "Turnero online por WhatsApp" },
  { href: "/chatbot-whatsapp-para-peluquerias-y-barberias", text: "Chatbot de WhatsApp para peluquerías y barberías" },
  { href: "/software-para-salon-de-belleza-y-unas", text: "Software para salón de belleza y uñas" },
]

export const landingPaths = landingLinks.map((link) => link.href)

export const TRIAL_CTA = "Probar 14 días gratis"

/** Título final: el de la página seguido de la marca. Queda dentro de 60 caracteres. */
export function fullTitle(seoTitle: string): string {
  return `${seoTitle} · ${brand.name}`
}

export function landingMetadata(content: { path: string; seoTitle: string; description: string }): Metadata {
  const title = fullTitle(content.seoTitle)
  return {
    title: { absolute: title },
    description: content.description,
    alternates: { canonical: content.path },
    openGraph: {
      title,
      description: content.description,
      url: content.path,
      siteName: brand.name,
      locale: "es_UY",
      type: "website",
    },
  }
}

export function faqJsonLd(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}

/** SoftwareApplication con los tres planes como ofertas (solo en las landings de producto). */
export function softwareJsonLd(description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description,
    url: `${brand.siteUrl}${path}`,
    offers: paidPlanIds.map((id) => ({
      "@type": "Offer",
      name: plans[id].name,
      description: plans[id].audience,
      price: (plans[id].monthlyPriceUsd / 100).toFixed(0),
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: (plans[id].monthlyPriceUsd / 100).toFixed(0),
        priceCurrency: "USD",
        unitCode: "MON",
      },
    })),
  }
}
