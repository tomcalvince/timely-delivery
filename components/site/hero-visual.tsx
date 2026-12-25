import Image from "next/image";
import { STEPS } from "@/lib/content";
import type { ImageKey } from "@/lib/content/types";
import { imageSrc } from "@/lib/content";

export function HeroVisual({ imageKey = "van" }: { imageKey?: ImageKey }) {
  const { src, alt } = imageSrc(imageKey);
  return (
    <div className="hero-visual mt-10 md:mt-14">
      <div className="hero-visual-inner">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={800}
          className="hero-visual-photo"
          priority
          sizes="(max-width: 1240px) 100vw, 1240px"
        />
        <div className="hero-visual-fade" aria-hidden />
        <div className="step-strip" role="list" aria-label="Fulfilment process">
          {STEPS.map(([label], i) => (
            <div key={label} className="step-cell" role="listitem">
              <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="step-t">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}