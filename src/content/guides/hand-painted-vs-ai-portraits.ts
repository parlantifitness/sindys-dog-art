import { cta, h3, p, painting, ul, type Guide } from "@/lib/guide-types";
import {
  PAYMENT_SPLIT,
  REVISIONS,
  SHIPPING,
  TURNAROUND_TEXT,
  priceSummary,
} from "@/lib/policies";
import { EXPERIENCE_YEARS } from "@/lib/site";

const TODAY = "2026-12-18";

export const guide: Guide = {
  slug: "hand-painted-vs-ai-dog-portraits",
  title: "Hand-painted vs AI dog portraits: what's the difference?",
  metaTitle: "Hand-Painted vs AI Dog Portraits",
  description:
    "What you actually get from an AI-generated dog portrait compared with a hand-painted oil portrait: speed, price, and what ends up in your hands.",
  quickAnswer:
    "An AI dog portrait is a digital image generated from your photo in minutes, usually for £5\u2013£50. A hand-painted oil portrait is an original piece of art, painted by hand over several weeks, built to last as a physical object rather than a file. Sindy paints exclusively in oils, by hand, and doesn't offer AI or digital portraits.",
  published: TODAY,
  updated: TODAY,
  status: "published",
  related: [
    "pet-portrait-prices-uk",
    "how-much-does-a-custom-oil-dog-portrait-cost",
    "how-to-commission-a-dog-portrait-from-a-photo",
  ],
  sections: [
    {
      id: "why-this-comes-up",
      title: "Why this comes up",
      blocks: [
        p(
          "AI-generated pet portraits have become common over the last couple of years: upload a photo, pick a style, and get a digital image back in minutes. If you're weighing that up against commissioning a hand-painted portrait, it's a fair question to ask what the real difference is, beyond price."
        ),
      ],
    },
    {
      id: "what-each-actually-is",
      title: "What each actually is",
      blocks: [
        h3("An AI-generated portrait"),
        p(
          "A piece of software analyses your photo and generates a new image in a chosen style. It's produced in minutes, usually costs very little, and what you get back is a digital file, which you then print yourself if you want a physical copy. No two people see quite the same result twice, since the output comes from a model rather than a person's hand."
        ),
        h3("A hand-painted oil portrait"),
        p(
          `A person sits down with a brush, oil paint and your reference photos, and builds the portrait up in layers over several weeks. ${TURNAROUND_TEXT} What you end up with is one physical, original painting, not a file, and not something that can be regenerated or reprinted.`
        ),
      ],
    },
    {
      id: "what-you-get-at-the-end",
      title: "What you get at the end",
      blocks: [
        p("The practical differences mostly come down to this:"),
        ul(
          "**Speed.** An AI portrait is ready in minutes. A hand-painted portrait takes weeks, because it's being painted, not generated.",
          "**What you hold.** AI gives you a digital file to print or share. A hand-painted portrait is a single physical piece, so if it's lost or damaged, it can't be reprinted.",
          "**Price.** AI portraits are typically cheaper, since there's no artist's time involved. Hand-painted portraits cost more, reflecting the hours spent painting.",
          "**Involvement.** With AI, you pick a style and the result is generated for you. With a hand-painted portrait, you approve a sketch before any painting begins, and can ask for specific details to be included."
        ),
        p(
          "Neither is a wrong choice, it depends what you're after. An AI portrait can be a quick, inexpensive way to see your dog as art. A hand-painted portrait suits an occasion where a one-of-a-kind, lasting piece matters more than speed: a memorial, a significant birthday, or simply wanting the real thing rather than a print."
        ),
      ],
    },
    {
      id: "where-sindy-fits",
      title: "Where Sindy fits",
      blocks: [
        p(
          `Sindy paints exclusively in oils, by hand, from your photos, and she doesn't offer AI-generated or digital portraits. Every portrait is an original piece, and her from-prices are ${priceSummary()}.`
        ),
        painting(
          "hand-painted-fawn-dog-gold-background-oil-portrait-gift",
          "A hand-painted oil portrait, built up in layers by hand."
        ),
        h3("What's included"),
        ul(
          "A one-of-a-kind, hand-painted oil portrait, not a print or a digital file",
          REVISIONS,
          PAYMENT_SPLIT,
          SHIPPING
        ),
        p(
          `Sindy, a UK artist with over ${EXPERIENCE_YEARS} years of experience painting dogs, paints each portrait by hand from your photos. See our [full pricing page](/pricing) or our guide to [pet portrait prices in the UK](/guides/pet-portrait-prices-uk) for more on cost across different mediums.`
        ),
        cta("Have a photo in mind? Get a price for your dog's portrait."),
      ],
    },
  ],
  faqs: [
    {
      question: "Is a hand-painted portrait better than an AI one?",
      answer:
        "It depends what you want. An AI portrait is quick and inexpensive, and a fine choice for a fun, low-cost piece. A hand-painted portrait is slower and costs more, but gives you a single original piece of art rather than a printable file.",
    },
    {
      question: "Does Sindy use AI at any stage of painting?",
      answer:
        "No. Every portrait is painted entirely by hand in oils, from your photos, with no AI-generated or digital step.",
    },
    {
      question: "How much longer does a hand-painted portrait take compared to an AI one?",
      answer: `An AI portrait is typically ready in minutes. ${TURNAROUND_TEXT}`,
    },
    {
      question: "Why does a hand-painted oil portrait cost more than an AI-generated one?",
      answer:
        "The price reflects the time spent: a hand-painted portrait is built up over several weeks by an artist, rather than generated in moments, and you receive a single original piece rather than a reproducible file.",
    },
  ],
};
