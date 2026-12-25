import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getService,
  getServiceSlugs,
  SERVICES,
  SERVICE_HERO_IMAGE,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container, Section } from "@/components/site/section";
import { ContentImage } from "@/components/site/content-image";
import { LinkButton } from "@/components/ui/link-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ImageKey } from "@/lib/content/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildPageMetadata(service.title, service.desc, `/services/${slug}`);
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const heroKey = (SERVICE_HERO_IMAGE[slug] ?? "van") as ImageKey;

  return (
    <>
      <Section className="pb-12 pt-10">
        <Container className="flex flex-col items-center gap-5 text-center">
          <Link href="/services" className="text-sm text-primary hover:underline">
            ‹ All services
          </Link>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            {service.h1}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">{service.sub}</p>
          <LinkButton href="/quote" size="lg" className="mt-2 rounded-full">
            {service.cta}
          </LinkButton>
        </Container>
        <Container size="wide" className="mt-12">
          <ContentImage imageKey={heroKey} aspect="wide" priority />
        </Container>
      </Section>

      <Section variant="muted">
        <Container size="narrow" className="mb-14 space-y-6">
          <p className="text-xl leading-relaxed">{service.p1}</p>
          <p className="text-lg text-muted-foreground">{service.p2}</p>
        </Container>
        <Container size="wide">
          <h2 className="mb-10 text-3xl font-semibold md:text-4xl">What&apos;s included</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.pts.map(([title, body]) => (
              <Card key={title} className="rounded-3xl border-0 bg-card p-6 shadow-none">
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-2 text-sm text-muted-foreground">{body}</CardContent>
              </Card>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-sm text-muted-foreground">{service.note}</p>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <h2 className="mb-5 text-2xl font-semibold">Related services</h2>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.k}
                href={`/services/${s.k}`}
                className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "rounded-full")}
              >
                {s.t}
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}