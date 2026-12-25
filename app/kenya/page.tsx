import { MARKETS } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { MarketPageContent } from "@/components/site/market-page";

const market = MARKETS.kenya;
export const metadata = buildPageMetadata(market.title, market.desc, "/kenya");

export default function KenyaPage() {
  return <MarketPageContent market={market} />;
}