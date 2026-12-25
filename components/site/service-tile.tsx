import Link from "next/link";
import type { Service } from "@/lib/content/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceTile({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.k}`} className="group block h-full">
      <Card className="flex h-full min-h-[250px] flex-col gap-3 rounded-3xl border-0 bg-card p-6 shadow-none transition-transform duration-300 group-hover:scale-[1.01]">
        <CardHeader className="p-0">
          <CardTitle className="text-xl font-semibold">{service.t}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3 p-0">
          <p className="text-base text-muted-foreground">{service.short}</p>
          <span className="mt-auto text-lg text-primary">Learn more ›</span>
        </CardContent>
      </Card>
    </Link>
  );
}