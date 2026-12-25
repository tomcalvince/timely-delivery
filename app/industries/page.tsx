import Link from "next/link";
import { INDUSTRIES, PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const [title, description] = PAGE_META.industries;
export const metadata = buildPageMetadata(title, description, "/industries");

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Logistics solutions for different industries."
        lead="Different businesses have different fulfilment pressures. We learn your products, order patterns and destinations, then agree a practical workflow."
      />
      <Section variant="muted">
        <Container size="wide">
          <div className="grid gap-4 md:grid-cols-2">
            {INDUSTRIES.map(([h, p]) => (
              <Card key={h} className="rounded-3xl border-0 bg-card p-8 shadow-none">
                <CardHeader className="p-0">
                  <CardTitle className="text-2xl">{h}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-3 text-muted-foreground">{p}</CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <LinkButton href="/contact" size="lg" className="rounded-full">
              Discuss your industry requirements
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}