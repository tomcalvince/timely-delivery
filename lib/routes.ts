const SERVICE_SLUGS = new Set([
  "warehousing",
  "fulfilment",
  "last-mile",
  "order-management",
  "cod",
  "returns",
  "upcountry",
]);

/** Map legacy hash keys to App Router paths */
export function pathFromKey(key: string): string {
  if (key === "home") return "/";
  if (SERVICE_SLUGS.has(key)) return `/services/${key}`;
  return `/${key}`;
}