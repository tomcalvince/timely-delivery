import type { FaqItem } from "@/lib/content/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion className="w-full">
      {items.map(([q, a], i) => (
        <AccordionItem key={q} value={`faq-${i}`}>
          <AccordionTrigger className="text-left text-lg font-semibold">
            {q}
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}