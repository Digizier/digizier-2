import { buildPageMetadata, BRAND_NAME } from "@/lib/utils";

const base = buildPageMetadata({
  title: "Client Case Studies & Selected Work",
  description:
    "Review client case studies: Meta ad funnels, WhatsApp AI bots, automated booking workflows, and sub-second Next.js e-commerce builds.",
  path: "/portfolio/",
});

export const metadata = {
  ...base,
  title: {
    default: "Client Case Studies & Selected Work",
    template: `%s | ${BRAND_NAME}`,
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
