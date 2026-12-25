import Link from "next/link";
import { Container } from "@/components/site/section";
import { LinkButton } from "@/components/ui/link-button";

export function CtaBand() {
  return (
    <section className="bg-muted py-16 md:py-20">
      <Container size="narrow" className="flex flex-col items-center gap-5 text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Ready to simplify your logistics?
        </h2>
        <p className="text-lg font-medium text-muted-foreground">
          Tell us what you sell, where your customers are and what support you
          need. We will discuss an arrangement that fits your volumes.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <LinkButton href="/quote" size="lg" className="rounded-full px-6">
            Request a business quote
          </LinkButton>
          <Link
            href="https://wa.me/254742796052"
            className="text-lg text-primary hover:underline"
            rel="noopener noreferrer"
          >
            Message us on WhatsApp ›
          </Link>
        </div>
      </Container>
    </section>
  );
}