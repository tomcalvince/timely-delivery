import Link from "next/link";
import type { Market } from "@/lib/content/types";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MarketPageContent({ market }: { market: Market }) {
  return (
    <>
      <PageHero
        eyebrow={market.n}
        title={market.h1}
        lead={market.p1}
      >
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/quote" size="lg" className="rounded-full px-6">
            {market.c1}
          </LinkButton>
          <Link href="/contact" className="text-lg text-primary hover:underline">
            {market.c2} ›
          </Link>
        </div>
      </PageHero>
      <Section variant="muted">
        <Container size="narrow" className="mb-16">
          <p className="text-xl leading-relaxed">{market.p2}</p>
        </Container>
        <Container size="wide" className="flex flex-wrap gap-14">
          <div className="min-w-0 flex-1 basis-[360px]">
            <h2 className="mb-6 text-3xl font-semibold md:text-4xl">
              Services in {market.n}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {market.svc.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-1 basis-[360px] space-y-4">
            <h2 className="text-3xl font-semibold md:text-4xl">Coverage and planning</h2>
            <p className="text-muted-foreground">{market.cov}</p>
            <Card className="rounded-3xl border-0 bg-card p-6 shadow-none">
              <CardHeader className="p-0">
                <CardTitle className="text-xl">{market.ct}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 pt-2 text-sm text-muted-foreground">
                {market.cd}
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}