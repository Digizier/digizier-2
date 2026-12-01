import { buildPageMetadata } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "AI Studio & Image Prompt Composer",
  description:
    "Interactive AI Studio prompt composer for marketing creatives, aspect ratios, and visual campaign concepts.",
  path: "/image-generator/",
  noindex: true,
});

export default function ImageGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
