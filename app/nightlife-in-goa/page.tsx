import { TravelGuidePage } from "@/components/TravelGuidePage";
import { getTravelGuide } from "@/data/travel-guides";
import { pageMetadata } from "@/lib/seo";

const guide = getTravelGuide("/nightlife-in-goa")!;

export const metadata = pageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.slug,
  image: guide.image
});

export default function NightlifeInGoaPage() {
  return <TravelGuidePage guide={guide} />;
}
