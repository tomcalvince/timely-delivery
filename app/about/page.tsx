import { PAGE_META, WAYS } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { ContentImage } from "@/components/site/content-image";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const [title, description] = PAGE_META.about;
export const metadata = buildPageMetadata(title, description, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A logistics partner built around your business."
        lead="Behind every completed delivery are stock records, order details, customer communication, careful handling, dispatch coordination and timely information. We bring them together."
      />
      <Section variant="muted">
        <Container size="wide" className="mb-16">
          <ContentImage imageKey="dark" aspect="wide" priority />
        </Container>
        <Container size="narrow" className="space-y-8">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Our story</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From receiving and registering stock to preparing orders, coordinating delivery
              and reporting on outcomes, we give businesses a clearer and more organised
              logistics process.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">More than a delivery handover</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Managing logistics across different providers can create gaps in communication
              and visibility. Timely supports a connected workflow that takes an order from
              stock to customer, arranged around your requirements: selected fulfilment
              activities or a broader operation.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Our experience</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Timely brings practical last-mile logistics experience to delivery operations:
              routing, customer communication, delivery updates and exception handling.
            </p>
          </div>
        </Container>
      </Section>
      <Section>
        <Container size="wide">
          <h2 className="mb-12 text-3xl font-semibold md:text-4xl">How we work</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map(([h, p]) => (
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
      <Section variant="muted">
        <Container size="narrow" className="flex flex-col items-center gap-5 text-center">
          <h2 className="text-3xl font-semibold md:text-4xl">Our markets</h2>
          <p className="text-lg text-muted-foreground">
            Service availability varies by location and service type. We help assess your
            destinations, volumes and requirements before recommending an arrangement.
          </p>
          <LinkButton href="/contact" size="lg" className="rounded-full">
            Discuss your logistics needs
          </LinkButton>
        </Container>
      </Section>
    </>
  );
}