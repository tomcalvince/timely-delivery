"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { SERVICES } from "@/lib/content";
import { quoteSchema, type QuoteFormValues } from "@/lib/validations/quote";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
  FieldError,
} from "@/components/ui/field";

const orderOptions = [
  "Under 500",
  "500 to 2,000",
  "2,000 to 10,000",
  "Over 10,000",
];

export function QuoteForm() {
  const [done, setDone] = useState(false);
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      country: "Kenya",
      services: [],
    },
  });

  async function onSubmit(values: QuoteFormValues) {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      toast.error(data.error ?? "Could not send enquiry. Try again or contact us.");
      return;
    }
    setDone(true);
    toast.success("Enquiry received");
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-card p-10">
      <h2 className="text-3xl font-semibold tracking-tight">Enquiry received.</h2>
      <p className="mt-3 text-muted-foreground">
        Thank you for contacting Timely Delivery & Fulfilment. Our team will
        review the information and contact you using the details provided.
      </p>
    </div>
    );
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = form;
  const selectedServices = watch("services") ?? [];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-10">
      <FieldSet>
        <FieldLegend className="text-2xl font-semibold">Business details</FieldLegend>
        <FieldGroup className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="q-name">Full name</FieldLabel>
            <Input id="q-name" autoComplete="name" {...register("name")} />
            <FieldError>{errors.name?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="q-biz">Business name</FieldLabel>
            <Input id="q-biz" autoComplete="organization" {...register("business")} />
            <FieldError>{errors.business?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="q-mail">Work email</FieldLabel>
            <Input id="q-mail" type="email" autoComplete="email" {...register("email")} />
            <FieldError>{errors.email?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="q-tel">Phone or WhatsApp</FieldLabel>
            <Input id="q-tel" type="tel" autoComplete="tel" {...register("phone")} />
            <FieldError>{errors.phone?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel>Country</FieldLabel>
            <Select
              defaultValue="Kenya"
              onValueChange={(v) => setValue("country", v as QuoteFormValues["country"])}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Kenya">Kenya</SelectItem>
                <SelectItem value="Uganda">Uganda</SelectItem>
                <SelectItem value="Both">Both</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="q-loc">Operating or pickup location</FieldLabel>
            <Input id="q-loc" {...register("location")} />
          </Field>
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend className="text-2xl font-semibold">Services required</FieldLegend>
        <FieldGroup className="grid gap-2 md:grid-cols-2">
          {SERVICES.map((s) => {
            const checked = selectedServices.includes(s.t);
            return (
              <Field key={s.k} orientation="horizontal">
                <Checkbox
                  id={`svc-${s.k}`}
                  checked={checked}
                  onCheckedChange={(c) => {
                    const next = c
                      ? [...selectedServices, s.t]
                      : selectedServices.filter((x) => x !== s.t);
                    setValue("services", next, { shouldValidate: true });
                  }}
                />
                <FieldLabel htmlFor={`svc-${s.k}`} className="font-normal">
                  {s.t}
                </FieldLabel>
              </Field>
            );
          })}
        </FieldGroup>
        <FieldError>{errors.services?.message}</FieldError>
      </FieldSet>

      <FieldSet>
        <FieldLegend className="text-2xl font-semibold">Volumes and products</FieldLegend>
        <FieldGroup className="grid gap-4 md:grid-cols-2">
          <Field>
            <FieldLabel>Estimated monthly orders</FieldLabel>
            <Select onValueChange={(v) => setValue("monthlyOrders", String(v))}>
              <SelectTrigger>
                <SelectValue placeholder="Select volume" />
              </SelectTrigger>
              <SelectContent>
                {orderOptions.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="q-peak">Average parcels per day, and peak</FieldLabel>
            <Input id="q-peak" {...register("peak")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="q-prod">Product type and handling needs</FieldLabel>
            <Input id="q-prod" {...register("productType")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="q-stor">Storage requirement</FieldLabel>
            <Input id="q-stor" {...register("storage")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="q-dest">Delivery destinations</FieldLabel>
            <Input id="q-dest" {...register("destinations")} />
          </Field>
          <Field>
            <FieldLabel htmlFor="q-sys">Current systems or ecommerce platform</FieldLabel>
            <Input id="q-sys" {...register("systems")} />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Field>
        <FieldLabel htmlFor="q-more">Anything else we should know</FieldLabel>
        <Textarea id="q-more" rows={4} {...register("more")} />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" className="rounded-full" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Submit quote request"}
        </Button>
        <p className="text-sm text-muted-foreground">
          We will discuss availability, procedures, reporting, pricing and onboarding.
        </p>
      </div>
    </form>
  );
}