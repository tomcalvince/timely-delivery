import { MARKETS } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { MarketPageContent } from "@/components/site/market-page";

const market = MARKETS.uganda;
export const metadata = buildPageMetadata(market.title, market.desc, "/uganda");

export default function UgandaPage() {
  return <MarketPageContent market={market} />;
}