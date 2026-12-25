import Link from "next/link";
import { Container } from "@/components/site/section";
import { FOOT } from "@/lib/content";
import { pathFromKey } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <Container size="wide" className="py-10">
        <p className="mb-7 max-w-2xl text-xs text-muted-foreground">
          Timely Delivery & Fulfilment helps businesses coordinate warehousing,
          ecommerce fulfilment, order management and last-mile delivery across
          supported locations in Kenya and Uganda.
        </p>
        <div className="grid grid-cols-2 gap-6 border-b border-border pb-6 md:grid-cols-4">
          {FOOT.map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-2">
              <strong className="text-xs font-semibold">{heading}</strong>
              {links.map(([key, label]) => (
                <Link
                  key={key + label}
                  href={pathFromKey(key)}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          © 2026 Timely Delivery & Fulfilment ·{" "}
          <a href="https://timelydelivery.africa" className="hover:underline">
            timelydelivery.africa
          </a>
        </p>
      </Container>
    </footer>
  );
}