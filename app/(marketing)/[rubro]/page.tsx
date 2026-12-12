import { ArrowRight, CalendarCheck, MessageCircle } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { faq as genericFaq, Pricing } from "@/components/marketing/pricing"
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome"
import { Button } from "@/components/ui/button"
import { TRIAL_DAYS } from "@/lib/billing/plans"
import { brand } from "@/lib/brand"
import { getVertical, verticals } from "@/lib/marketing/verticals"

export const dynamicParams = false

export function generateStaticParams() {
  return verticals.map((v) => ({ rubro: v.slug }))
}

type Props = { params: Promise<{ rubro: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rubro } = await params
  const vertical = getVertical(rubro)
  if (!vertical) return {}
  return {
    title: { absolute: `${vertical.seoTitle} · ${brand.name}` },
    description: vertical.seoDescription,
    alternates: { canonical: `/${vertical.slug}` },
    openGraph: { title: vertical.seoTitle, description: vertical.seoDescription, url: `/${vertical.slug}` },
  }
}

export default async function RubroPage({ params }: Props) {
  const { rubro } = await params
  const vertical = getVertical(rubro)
  if (!vertical) notFound()

  const faqItems = [...vertical.faq, ...genericFaq.slice(0, 2)]
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 md:py-24">
          <p className="text-sm font-medium text-primary">Para tu {vertical.rubro}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{vertical.h1}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{vertical.lead}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/login">
                Probar {TRIAL_DAYS} días gratis
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#como-funciona">Cómo funciona</Link>
            </Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Sin tarjeta. Configurás todo en minutos.</p>
        </section>

        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Qué hace Responbot en tu {vertical.rubro}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {vertical.pains.map((item) => (
                <div key={item.title} className="grid content-start gap-2 rounded-[10px] border bg-background p-6">
                  <CalendarCheck className="size-5 text-primary" strokeWidth={1.75} />
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">Precios simples</h2>
          <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-muted-foreground">
            Empezá con la prueba gratis y elegí el plan cuando veas que funciona.
          </p>
          <Pricing />
        </section>

        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Preguntas frecuentes</h2>
            <div className="mt-8 divide-y rounded-[10px] border bg-background">
              {faqItems.map((item) => (
                <details key={item.q} className="group px-4 sm:px-5">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 text-sm text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 md:py-24">
          <MessageCircle className="mx-auto size-8 text-primary" strokeWidth={1.75} />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Que tu WhatsApp trabaje mientras vos atendés.
          </h2>
          <Button asChild size="lg" className="mt-8">
            <Link href="/login">
              Empezar gratis
              <ArrowRight />
            </Link>
          </Button>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  )
}
