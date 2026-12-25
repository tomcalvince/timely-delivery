"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Container } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { LinkButton } from "@/components/ui/link-button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV } from "@/lib/content";
import { pathFromKey } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  const navLinks = (
    <>
      {NAV.map(([key, label]) => {
        const href = pathFromKey(key);
        const active =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={key}
            href={href}
            className={cn(
              "text-sm text-foreground/80 transition-opacity hover:opacity-100",
              active && "opacity-100",
            )}
          >
            {label}
          </Link>
        );
      })}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <Container size="wide" className="flex h-14 items-center justify-between gap-3">
        <Link href="/" className="flex min-h-11 items-center" aria-label="Timely Delivery and Fulfilment, home">
          <BrandLogo />
        </Link>
        <nav className="hidden items-center gap-3 lg:flex" aria-label="Main">
          {navLinks}
        </nav>
        <div className="flex items-center gap-2">
          <LinkButton
            href="/quote"
            className="hidden rounded-full lg:inline-flex"
          >
            Request a quote
          </LinkButton>
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "secondary", size: "icon" }),
                "size-11 rounded-full lg:hidden",
              )}
              aria-label="Menu"
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-4">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-8 flex flex-col gap-4 text-lg font-semibold">
                {NAV.map(([key, label]) => (
                  <Link key={key} href={pathFromKey(key)}>
                    {label}
                  </Link>
                ))}
              </nav>
              <LinkButton href="/quote" className="mt-auto rounded-full">
                Request a quote
              </LinkButton>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}