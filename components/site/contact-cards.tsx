import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_HOURS } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const cards = [
  {
    title: "Kenya enquiries",
    lines: [
      { label: "Phone", href: "tel:+254742796052", text: "+254742796052" },
      { label: "Email", href: `mailto:${CONTACT_EMAIL}`, text: CONTACT_EMAIL },
      { label: "Location", text: "CBD Green Court Building, opposite Odeon Cinema" },
      { label: "Hours", text: CONTACT_HOURS },
    ],
  },
  {
    title: "Uganda enquiries",
    lines: [
      { label: "Phone", href: "tel:+256759824262", text: "+256759824262" },
      { label: "Email", href: `mailto:${CONTACT_EMAIL}`, text: CONTACT_EMAIL },
      { label: "Location", text: "Along Bombo Road, Kampala City" },
      { label: "Hours", text: CONTACT_HOURS },
    ],
  },
  {
    title: "Prefer WhatsApp?",
    lines: [
      {
        label: "WhatsApp",
        href: "https://wa.me/254742796052",
        text: "+254 742 796 052",
      },
    ],
    footer:
      "Send your business name, the service you need and the locations you want to serve.",
  },
] as const;

export function ContactCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.title} className="rounded-3xl border-0 bg-card p-6 shadow-none">
          <CardHeader className="p-0">
            <CardTitle className="text-2xl">{card.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 p-0 pt-3 text-base">
            {card.lines.map((line) => (
              <div key={line.label}>
                <span className="text-muted-foreground">{line.label}: </span>
                {"href" in line && line.href ? (
                  <Link href={line.href} className="text-primary hover:underline">
                    {line.text}
                  </Link>
                ) : (
                  <span>{line.text}</span>
                )}
              </div>
            ))}
            {"footer" in card && card.footer ? (
              <p className="mt-2 text-sm text-muted-foreground">{card.footer}</p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}