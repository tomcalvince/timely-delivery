import { cn } from "@/lib/utils";

export function Section({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "muted" | "dark";
}) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        variant === "muted" && "bg-muted",
        variant === "dark" && "bg-[#1d1d1f] text-[#f5f5f7]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  children,
  size = "default",
}: {
  className?: string;
  children: React.ReactNode;
  size?: "default" | "wide" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6",
        size === "default" && "max-w-[1080px]",
        size === "wide" && "max-w-[1240px]",
        size === "narrow" && "max-w-[780px]",
        className,
      )}
    >
      {children}
    </div>
  );
}