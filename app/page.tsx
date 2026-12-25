import Link from "next/link";
import { SERVICES, STEPS, WAYS, FAQ, PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/site/section";
import { PageHero, HeroActions } from "@/components/site/page-hero";
import { HeroVisual } from "@/components/site/hero-visual";
import { ServiceTile } from "@/components/site/service-tile";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ContentImage } from "@/components/site/content-image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const [title, description] = PAGE_META.home;
export const metadata = buildPageMetadata(title, description, "/");

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Kenya · Uganda"
        title={
          <>
            Your business.
            <br />
            Delivered.
          </>
        }
        lead="Warehousing, order processing, fulfilment and delivery coordination, together in one coordinated service. From the moment your stock arrives to the moment an order reaches your customer."
      >
        <HeroActions />
      </PageHero>
      <Container size="wide" className="mb-16">
        <HeroVisual />
      </Container>

      <Section variant="muted">
        <Container>
          <div className="mb-14 max-w-3xl">
            <p className="text-sm font-semibold text-muted-foreground">Why Timely</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Logistics that move your business forward.
            </h2>
            <p className="mt-4 text-lg font-medium text-muted-foreground">
              Warehousing, order processing, fulfilment and delivery coordination in one
              service—from stock arrival to the moment an order reaches your customer.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Running a business is demanding enough without coordinating every stock
              movement, customer confirmation, package and delivery separately. Use one
              service for a single step, or let them work together end to end.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.slice(0, 4).map(([h, p]) => (
              <Card key={h} className="rounded-3xl border-0 bg-card p-6 shadow-none">
                <CardHeader className="p-0">
                  <CardTitle className="text-lg">{h}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-2 text-sm text-muted-foreground">{p}</CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <h2 className="mb-12 text-3xl font-semibold md:text-4xl">
            Everything behind every order.
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceTile key={s.k} service={s} />
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="dark">
        <Container size="wide">
          <p className="text-sm font-semibold text-white/70">How it works</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold md:text-4xl">
            One connected fulfilment process.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {STEPS.map(([name, body], i) => (
              <div key={name} className="border-t border-white/20 pt-5">
                <p className="text-sm font-semibold text-white/60">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{name}</h3>
                <p className="mt-2 text-base text-white/75">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="wide" className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-muted-foreground">For growing businesses</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">More than a delivery contact.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Reliable fulfilment also depends on accurate stock records, clear order
              information, responsive communication and accountable reporting. We bring these
              moving parts into one organised operation.
            </p>
            <Link href="/about" className="mt-4 inline-block text-lg text-primary hover:underline">
              About Timely ›
            </Link>
          </div>
          <ContentImage imageKey="data" />
        </Container>
      </Section>

      <Section variant="muted">
        <Container size="wide">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-3xl font-semibold md:text-4xl">Serving Kenya and Uganda.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Coverage, delivery options and transit times depend on the destination, the
              service selected and operational availability. Contact us to confirm the right
              arrangement for your locations.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/kenya"
              className="flex min-h-[280px] flex-col gap-3 rounded-3xl bg-card p-8 transition-transform hover:scale-[1.01]"
            >
              <h3 className="text-4xl font-semibold">Kenya</h3>
              <p className="text-muted-foreground">
                Warehousing, fulfilment, order confirmation, last-mile delivery, COD and returns
                for businesses serving customers in Kenya.
              </p>
              <span className="mt-auto text-lg text-primary">Logistics in Kenya ›</span>
            </Link>
            <Link
              href="/uganda"
              className="flex min-h-[280px] flex-col gap-3 rounded-3xl bg-card p-8 transition-transform hover:scale-[1.01]"
            >
              <h3 className="text-4xl font-semibold">Uganda</h3>
              <p className="text-muted-foreground">
                Inventory coordination, ecommerce fulfilment and delivery coordination in
                supported Ugandan locations.
              </p>
              <span className="mt-auto text-lg text-primary">Logistics in Uganda ›</span>
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <h2 className="mb-10 text-3xl font-semibold md:text-4xl">Questions, answered.</h2>
          <FaqAccordion items={FAQ.slice(0, 5)} />
          <Link href="/faq" className="mt-6 inline-block text-lg text-primary hover:underline">
            See all questions ›
          </Link>
        </Container>
      </Section>
    </>
  );
}