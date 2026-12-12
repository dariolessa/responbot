import { ArrowRight, CalendarCheck } from "lucide-react"
import Link from "next/link"

import { AgendaMock } from "@/components/marketing/agenda-mock"
import { ChatMock } from "@/components/marketing/chat-mock"
import { Pricing } from "@/components/marketing/pricing"
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome"
import { Button } from "@/components/ui/button"
import { TRIAL_DAYS } from "@/lib/billing/plans"
import { faqJsonLd, softwareJsonLd, TRIAL_CTA, type LandingContent } from "@/lib/marketing/landings"

/** Plantilla de las landings de producto: problema, pasos, chat, agenda, beneficios, precios y FAQ. */
export function LandingPage({ content }: { content: LandingContent }) {
  const description = content.description
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Titular */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm font-medium text-primary">{content.keyword}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{content.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{content.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link href="/login">
                  {TRIAL_CTA}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#precios">Ver precios</Link>
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Sin tarjeta. Configurás todo en minutos.</p>
          </div>
          <ChatMock bubbles={content.chat.bubbles} businessName={content.chat.businessName} />
        </section>

        {/* Problema */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{content.problem.h2}</h2>
            <div className="mt-6 grid gap-4 text-muted-foreground">
              {content.problem.paragraphs.map((text) => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Cómo funciona en 3 pasos</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {content.steps.map((step, index) => (
              <li key={step.title} className="grid content-start gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-mono text-primary">
                  {index + 1}
                </span>
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Conversación de reserva */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{content.chat.h2}</h2>
            <p className="mt-4 text-muted-foreground">{content.chat.text}</p>
          </div>
        </section>

        {/* Agenda */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{content.agenda.h2}</h2>
            <p className="mt-4 text-muted-foreground">{content.agenda.text}</p>
          </div>
          <AgendaMock />
        </section>

        {/* Beneficios */}
        <section className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{content.benefits.h2}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {content.benefits.items.map((item) => (
                <div key={item.title} className="grid content-start gap-2 rounded-[10px] border bg-background p-6">
                  <CalendarCheck className="size-5 text-primary" strokeWidth={1.75} />
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA a mitad */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{content.midCta.h2}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{content.midCta.text}</p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/login">
              {TRIAL_CTA}
              <ArrowRight />
            </Link>
          </Button>
        </section>

        {/* Precios */}
        <section id="precios" className="scroll-mt-20 border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">{content.pricing.h2}</h2>
            <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-muted-foreground">{content.pricing.text}</p>
            <Pricing />
          </div>
        </section>

        {/* Preguntas */}
        <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Preguntas frecuentes</h2>
          <div className="mt-8 divide-y rounded-[10px] border bg-background">
            {content.faq.map((item) => (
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
        </section>

        {/* Enlaces internos */}
        <section className="border-t">
          <nav className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6" aria-label="Más sobre Responbot">
            <h2 className="text-lg font-semibold">Seguí leyendo</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" href="/">
                  Responbot: el asistente de WhatsApp para tu negocio
                </Link>
              </li>
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" href="/precios">
                  Precios y planes, con {TRIAL_DAYS} días gratis
                </Link>
              </li>
              {content.related.map((link) => (
                <li key={link.href}>
                  <Link className="text-primary underline-offset-4 hover:underline" href={link.href}>
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd(description, content.path)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(content.faq)) }} />
    </div>
  )
}
