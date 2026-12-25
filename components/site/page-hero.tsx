import Link from "next/link";
import { Container } from "@/components/site/section";
import { LinkButton } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lead,
  className,
  titleClassName,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  className?: string;
  titleClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn("pb-12 pt-10 md:pb-16 md:pt-14", className)}>
      <Container className="flex flex-col items-center gap-6 text-center">
        {eyebrow ? (
          <p className="text-sm font-semibold text-muted-foreground">{eyebrow}</p>
        ) : null}
        <h1
          className={cn(
            "text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl",
            titleClassName,
          )}
        >
          {title}
        </h1>
        {lead ? (
          <p className="max-w-2xl text-lg font-medium text-pretty text-muted-foreground md:text-xl">
            {lead}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}

export function HeroActions() {
  return (
    <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
      <LinkButton href="/quote" size="lg" className="rounded-full px-6">
        Request a quote
      </LinkButton>
      <Link href="/contact" className="text-lg text-primary hover:underline">
        Talk to our team ›
      </Link>
    </div>
  );
}