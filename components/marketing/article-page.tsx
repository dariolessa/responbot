import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Pricing } from "@/components/marketing/pricing"
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome"
import { Button } from "@/components/ui/button"
import { faqJsonLd, TRIAL_CTA, type ArticleContent } from "@/lib/marketing/landings"

/** Plantilla de la guía: texto de artículo, pasos numerados, CTA a mitad y al final, precios y FAQ. */
export function ArticlePage({ content }: { content: ArticleContent }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 md:py-20">
          <p className="text-sm font-medium text-primary">{content.keyword}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{content.h1}</h1>
          <div className="mt-6 grid gap-4 text-lg text-muted-foreground">
            {content.intro.map((text) => (
              <p key={text.slice(0, 40)}>{text}</p>
            ))}
          </div>

          {content.sections.slice(0, 3).map((section) => (
            <Section key={section.h2} section={section} />
          ))}

          <CtaBlock h2={content.midCta.h2} text={content.midCta.text} />

          {content.sections.slice(3).map((section) => (
            <Section key={section.h2} section={section} />
          ))}

          <section className="mt-16">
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

          <CtaBlock h2="Que tu WhatsApp trabaje mientras vos atendés." text="Empezá con la prueba gratis, sin tarjeta, y mirá cómo se ve con tus servicios." />

          <nav className="mt-12 border-t pt-10" aria-label="Páginas relacionadas">
            <h2 className="text-lg font-semibold">Seguí leyendo</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" href="/">
                  Responbot: el asistente de WhatsApp para tu negocio
                </Link>
              </li>
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" href="/precios">
                  Precios y planes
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
        </article>

        <section id="precios" className="scroll-mt-20 border-t bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
            <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">Precios simples</h2>
            <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-muted-foreground">
              Empezá con la prueba gratis y elegí el plan cuando veas que funciona.
            </p>
            <Pricing />
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(content.faq)) }} />
    </div>
  )
}

function Section({ section }: { section: NonNullable<ArticleContent["sections"]>[number] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{section.h2}</h2>
      {section.paragraphs?.map((text) => (
        <p key={text.slice(0, 40)} className="mt-4 text-muted-foreground">
          {text}
        </p>
      ))}
      {section.steps ? (
        <ol className="mt-5 grid list-decimal gap-3 pl-5 text-muted-foreground marker:font-medium marker:text-foreground">
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
      {section.example ? (
        <figure className="mt-6 rounded-[10px] border bg-muted/40 p-5">
          <figcaption className="text-sm font-medium">{section.example.label}</figcaption>
          <blockquote className="mt-2 text-sm text-muted-foreground">{section.example.text}</blockquote>
        </figure>
      ) : null}
    </section>
  )
}

function CtaBlock({ h2, text }: { h2: string; text: string }) {
  return (
    <aside className="mt-14 grid gap-4 rounded-[10px] border bg-muted/30 p-6 sm:p-8">
      <h2 className="text-xl font-semibold tracking-tight">{h2}</h2>
      <p className="text-muted-foreground">{text}</p>
      <div>
        <Button asChild size="lg">
          <Link href="/login">
            {TRIAL_CTA}
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">Sin tarjeta. Configurás todo en minutos.</p>
    </aside>
  )
}
