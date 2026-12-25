import Link from "next/link";
import { ARTICLES, PAGE_META } from "@/lib/content";
import { pathFromKey } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/site/page-hero";
import { Container, Section } from "@/components/site/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const [title, description] = PAGE_META.resources;
export const metadata = buildPageMetadata(title, description, "/resources");

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        title="Logistics insights for growing businesses."
        lead="Practical guidance on fulfilment, stock management, delivery coordination and the processes behind customer orders."
      />
      <Section variant="muted">
        <Container size="wide">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map(([category, articleTitle, relatedKey]) => (
              <Link
                key={articleTitle}
                href={pathFromKey(relatedKey)}
                className="group block h-full"
              >
                <Card className="flex h-full min-h-[230px] flex-col rounded-3xl border-0 bg-card p-6 shadow-none transition-transform group-hover:scale-[1.01]">
                  <CardHeader className="p-0">
                    <p className="text-sm font-semibold text-muted-foreground">{category}</p>
                    <CardTitle className="text-xl">{articleTitle}</CardTitle>
                  </CardHeader>
                  <CardContent className="mt-auto p-0 pt-4 text-lg text-primary">
                    Related service ›
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}