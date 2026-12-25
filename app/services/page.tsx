import Link from "next/link";
import { SERVICES, PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Section, Container } from "@/components/site/section";
import { ServiceTile } from "@/components/site/service-tile";
import { ContentImage } from "@/components/site/content-image";
import { LinkButton } from "@/components/ui/link-button";

const [title, description] = PAGE_META.services;
export const metadata = buildPageMetadata(title, description, "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Logistics and fulfilment services for growing businesses."
        lead="A reliable delivery operation starts well before a parcel leaves the warehouse. Choose the support you need today and combine services as you grow."
      />
      <Section variant="muted" className="pt-0">
        <Container size="wide">
          <ContentImage imageKey="box" aspect="wide" priority className="mb-8" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceTile key={s.k} service={s} />
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container size="narrow" className="flex flex-col items-center gap-5 text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">An arrangement that fits.</h2>
          <p className="text-lg text-muted-foreground">
            We start with what you sell, how many orders you process, where your customers are
            and how products are handled, then agree services, process, reporting and terms.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <LinkButton href="/quote" size="lg" className="rounded-full">
              Request a quote
            </LinkButton>
            <Link href="/contact" className="text-lg text-primary hover:underline">
              Tell us about your business ›
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}