import Image from "next/image";
import type { ImageKey } from "@/lib/content/types";
import { imageSrc } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ContentImage({
  imageKey,
  className,
  priority = false,
  aspect = "photo",
}: {
  imageKey: ImageKey;
  className?: string;
  priority?: boolean;
  aspect?: "photo" | "wide";
}) {
  const { src, alt } = imageSrc(imageKey);
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={aspect === "wide" ? 800 : 1067}
      className={cn(
        "w-full rounded-3xl object-cover",
        aspect === "wide" ? "aspect-2/1" : "aspect-3/2",
        className,
      )}
      priority={priority}
      sizes="(max-width: 1240px) 100vw, 1240px"
    />
  );
}