"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function TrackForm() {
  const [shown, setShown] = useState(false);
  return (
    <div className="space-y-6">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setShown(true);
        }}
      >
        <div className="min-w-[260px] flex-1 space-y-2">
          <Label htmlFor="t-no">Tracking number</Label>
          <Input id="t-no" placeholder="Enter your tracking number" required />
        </div>
        <Button type="submit" size="lg" className="rounded-full">
          Track shipment
        </Button>
      </form>
      {shown ? (
        <p className="rounded-3xl bg-card p-5 text-base" role="status">
          Live tracking is not connected on this site yet. No sample results are shown.
        </p>
      ) : null}
      <Card className="rounded-3xl border-0 bg-card p-6 shadow-none">
        <CardHeader className="p-0">
          <CardTitle className="text-xl">Need help with a delivery?</CardTitle>
        </CardHeader>
        <CardContent className="p-0 pt-2 text-sm text-muted-foreground">
          If your number is not recognised or you need help with an update, contact support
          with your reference number. Do not share payment details, passwords or sensitive
          personal information in a public enquiry.
        </CardContent>
      </Card>
    </div>
  );
}

export function LoginForm() {
  const [shown, setShown] = useState(false);
  return (
    <form
      className="flex max-w-md flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setShown(true);
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="l-user">Email</Label>
        <Input id="l-user" type="email" autoComplete="username" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="l-pass">Password</Label>
        <Input id="l-pass" type="password" autoComplete="current-password" />
      </div>
      <Button type="submit" size="lg" className="rounded-full">
        Log in
      </Button>
      {shown ? (
        <p className="text-sm text-muted-foreground" role="status">
          The client portal is not connected on this site yet.
        </p>
      ) : null}
      <p className="text-sm text-muted-foreground">
        Need access? Contact your account representative or our support team.
      </p>
    </form>
  );
}