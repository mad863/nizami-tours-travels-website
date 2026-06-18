import { TravelGuidePage } from "@/components/TravelGuidePage";
import { getTravelGuide } from "@/data/travel-guides";
import { pageMetadata } from "@/lib/seo";

const guide = getTravelGuide("/best-hidden-beaches-in-goa")!;

export const metadata = pageMetadata({
  title: guide.metaTitle,
  description: guide.metaDescription,
  path: guide.slug,
  image: guide.image
});

export default function BestHiddenBeachesInGoaPage() {
  return <TravelGuidePage guide={guide} />;
}
