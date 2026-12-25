import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(1, "Name is required"),
  business: z.string().min(1, "Business name is required"),
  email: z.string().email("Valid work email required"),
  phone: z.string().min(1, "Phone or WhatsApp required"),
  country: z.enum(["Kenya", "Uganda", "Both"]),
  location: z.string().optional(),
  services: z.array(z.string()).min(1, "Select at least one service"),
  monthlyOrders: z.string().optional(),
  peak: z.string().optional(),
  productType: z.string().optional(),
  storage: z.string().optional(),
  destinations: z.string().optional(),
  systems: z.string().optional(),
  more: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;