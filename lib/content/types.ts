export type ServicePoint = [title: string, body: string];

export type Service = {
  k: string;
  t: string;
  short: string;
  title: string;
  desc: string;
  h1: string;
  sub: string;
  p1: string;
  p2: string;
  pts: ServicePoint[];
  note: string;
  cta: string;
};

export type Market = {
  n: string;
  title: string;
  desc: string;
  h1: string;
  p1: string;
  p2: string;
  svc: string[];
  cov: string;
  ct: string;
  cd: string;
  c1: string;
  c2: string;
};

export type Step = [label: string, description: string];
export type FaqItem = [question: string, answer: string];
export type Industry = [title: string, body: string];
export type ResourceArticle = [category: string, title: string, relatedKey: string];
export type NavItem = [key: string, label: string];
export type FooterColumn = [heading: string, links: [key: string, label: string][]];

export type ImageKey = "van" | "dark" | "box" | "data";