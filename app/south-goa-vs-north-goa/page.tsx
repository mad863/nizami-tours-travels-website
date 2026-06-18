import { TravelGuidePage } from "@/components/TravelGuidePage";
import { getTravelGuide } from "@/data/travel-guides";
import { pageMetadata } from "@/lib/seo";

const guide = getTravelGuide("/south-goa-vs-north-goa")!;

export const metadata = pageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.slug,
  image: guide.image
});

export default function SouthGoaVsNorthGoaPage() {
  return <TravelGuidePage guide={guide} />;
}
