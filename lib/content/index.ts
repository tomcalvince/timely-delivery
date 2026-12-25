import svcJson from "./svc.json";
import ctyJson from "./cty.json";
import stepsJson from "./steps.json";
import waysJson from "./ways.json";
import indJson from "./ind.json";
import faqJson from "./faq.json";
import artJson from "./art.json";
import metaJson from "./meta.json";
import navJson from "./nav.json";
import footJson from "./foot.json";
import contactEmailJson from "./contact_email.json";
import contactHoursJson from "./contact_hours.json";
import svcimgJson from "./svcimg.json";
import imgJson from "./img.json";
import type {
  Service,
  Market,
  Step,
  FaqItem,
  Industry,
  ResourceArticle,
  NavItem,
  FooterColumn,
  ImageKey,
} from "./types";

export const SERVICES = svcJson as Service[];
export const MARKETS = ctyJson as Record<"kenya" | "uganda", Market>;
export const STEPS = stepsJson as Step[];
export const WAYS = waysJson as Industry[];
export const INDUSTRIES = indJson as Industry[];
export const FAQ = faqJson as FaqItem[];
export const ARTICLES = artJson as ResourceArticle[];
export const PAGE_META = metaJson as unknown as Record<
  string,
  [title: string, description: string]
>;
export const NAV = navJson as NavItem[];
export const FOOT = footJson as FooterColumn[];
export const CONTACT_EMAIL = contactEmailJson as string;
export const CONTACT_HOURS = contactHoursJson as string;
export const SERVICE_HERO_IMAGE = svcimgJson as Record<string, ImageKey>;
export const IMAGES = imgJson as Record<ImageKey, [path: string, alt: string]>;

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.k === slug);
}

export function getServiceSlugs(): string[] {
  return SERVICES.map((s) => s.k);
}

export function imageSrc(key: ImageKey): { src: string; alt: string } {
  const [path, alt] = IMAGES[key];
  return { src: path.replace(/^img\//, "/img/"), alt };
}