"use client";

import Image from "next/image";
import { useTheme } from "@/components/theme-provider";
import { useEffect, useState } from "react";

export function BrandLogo() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const src =
    mounted && resolvedTheme === "dark"
      ? "/img/logo.dark.jpeg"
      : "/img/logo.light.jpeg";
  return (
    <Image
      src={src}
      alt="Timely Delivery and Fulfilment"
      width={160}
      height={36}
      className="h-9 w-auto"
      priority
    />
  );
}