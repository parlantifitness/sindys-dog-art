import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { FaqList } from "@/components/FaqList";
import { BreadcrumbJsonLd, JsonLdGraph } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { PricingGrid } from "@/components/PricingTable";
import { MARKET_PRICES, formatPrice } from "@/lib/pricing";
import { FAQ_GROUPS } from "@/lib/faq";
import {
  FINAL_PAYMENT,
  PAYMENT_SPLIT,
  REVISIONS,
  LOWEST_PRICE,
  RUSH_NOTE,
  SHIPPING,
  priceSummary,
} from "@/lib/policies";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { COMMISSION_HREF, COMMISSION_LABEL } from "@/lib/site";
import { MAX_PHOTOS } from "@/lib/commission";

export const metadata = pageMetadata({
  title: `Pet Portrait Prices UK, from ${formatPrice(LOWEST_PRICE)}`,
  description: `Hand-painted oil dog portraits from ${priceSummary()}. Painted from your photos, with a sketch approved before painting. See what's included, how payment works and how this compares across the UK.`,
  path: "/pricing",
});

const pricingFaqs = FAQ_GROUPS.find((g) => g.title === "Pricing & payment")!.items;

export default function PricingPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title="Prices & sizes">
        <p>
          Four sizes, from a small keepsake to a statement wall piece.{" "}
          Every price shown is a starting point, and Sindy confirms the
          final figure before any painting begins.
        </p>
      </PageHeader>

      <Container narrow className="py-16">
        <PricingGrid />

        <section className="mt-14" aria-labelledby="from-photos-heading">
          <h2 id="from-photos-heading" className="mb-3 text-4xl font-semibold">
            Portraits painted from your photos
          </h2>
          <p className="text-ink-soft">
            Every portrait is painted from the photos you send, so you don&apos;t
            need a professional photograph. The enquiry form takes up to{" "}
            {MAX_PHOTOS} photos, and Sindy will tell you if she needs a better
            one. Our guide to the{" "}
            <Link
              href="/guides/best-photos-for-a-dog-portrait"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              best photos for a dog portrait
            </Link>{" "}
            shows what to look for, and{" "}
            <Link
              href="/guides/how-to-commission-a-dog-portrait-from-a-photo"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              how to commission a portrait from a photo
            </Link>{" "}
            walks through the whole process.
          </p>
        </section>

        <section className="mt-14" aria-labelledby="included-heading">
          <h2 id="included-heading" className="mb-4 text-4xl font-semibold">
            What&apos;s included
          </h2>
          <ul className="ml-5 list-disc space-y-2 text-ink-soft">
            <li>A hand-painted oil portrait, painted by Sindy from your photos</li>
            <li>A sketch or outline for your approval before painting starts. {REVISIONS}</li>
            <li>{PAYMENT_SPLIT} {FINAL_PAYMENT}</li>
          </ul>
          <p className="mt-4 text-ink-soft">{SHIPPING}</p>
        </section>

        <section className="mt-12" aria-labelledby="compare-heading">
          <h2 id="compare-heading" className="mb-3 text-4xl font-semibold">
            How this compares across the UK
          </h2>
          <p className="mb-5 text-ink-soft">
            &ldquo;Pet portrait&rdquo; covers very different kinds of artwork, which is why prices
            vary so much. These are general UK market ranges, not quotes from any
            particular artist.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Typical UK pet portrait prices by type</caption>
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.16em] text-sage-deep">
                  <th scope="col" className="py-3 pr-4 font-medium">Type</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Typical UK price</th>
                  <th scope="col" className="py-3 font-medium">What you get</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink-soft">
                {MARKET_PRICES.map((m) => (
                  <tr key={m.id}>
                    <th scope="row" className="py-3 pr-4 font-medium text-ink">{m.label}</th>
                    <td className="py-3 pr-4">{m.range}</td>
                    <td className="py-3">{m.note}</td>
                  </tr>
                ))}
                <tr className="bg-sage-soft/50">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">Sindy: hand-painted oil dog portrait</th>
                  <td className="py-3 pr-4">From {formatPrice(LOWEST_PRICE)}</td>
                  <td className="py-3">A one-of-a-kind oil painting, with a sketch approved first.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-ink-soft">
            For the full breakdown, see our guide:{" "}
            <Link
              href="/guides/pet-portrait-prices-uk"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              how much do pet portraits cost in the UK?
            </Link>
          </p>
        </section>

        <section className="mt-12" aria-labelledby="rush-heading">
          <h2 id="rush-heading" className="mb-3 text-4xl font-semibold">
            Need it sooner?
          </h2>
          <p className="text-ink-soft">
            Mention your deadline in your enquiry and Sindy will let you know
            what&apos;s possible. {RUSH_NOTE}. See our guide to{" "}
            <Link
              href="/guides/how-much-does-a-custom-oil-dog-portrait-cost"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              what affects the price
            </Link>{" "}
            for more detail.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="multi-pet-heading">
          <h2 id="multi-pet-heading" className="mb-3 text-4xl font-semibold">
            More than one dog?
          </h2>
          <p className="text-ink-soft">
            There isn&apos;t a separate multi-pet price list: the cost
            depends on the size you choose, and Sindy will advise on the
            best size and price for your photos. See our{" "}
            <Link
              href="/multi-pet-dog-portraits"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              multi-pet portraits
            </Link>{" "}
            page, or our guide to{" "}
            <Link
              href="/guides/photographing-multiple-dogs-for-a-portrait"
              className="underline decoration-sage underline-offset-4 hover:text-sage-deep"
            >
              photographing multiple dogs together
            </Link>
            .
          </p>
        </section>

        <section className="mt-14" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" className="mb-6 text-4xl font-semibold sm:text-5xl">
            Pricing questions
          </h2>
          <FaqList faqs={pricingFaqs} />
        </section>

        <div className="mt-16 text-center">
          <ButtonLink href={COMMISSION_HREF}>{COMMISSION_LABEL}</ButtonLink>
        </div>
      </Container>

      <JsonLdGraph nodes={[serviceSchema(), faqSchema(pricingFaqs)]} />
      <BreadcrumbJsonLd trail={[{ name: "Pricing", path: "/pricing" }]} />
    </>
  );
}
