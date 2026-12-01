import { buildPageMetadata, BRAND_NAME } from "@/lib/utils";

const base = buildPageMetadata({
  title: "Karachi Cost Guides & AI Blog",
  description:
    "PKR pricing guides and playbooks on WhatsApp AI chatbots, Meta & Google Ads, n8n workflow automation, and fast Next.js websites in Karachi.",
  path: "/blog/",
});

export const metadata = {
  ...base,
  title: {
    default: "Karachi Cost Guides & AI Blog",
    template: `%s | ${BRAND_NAME}`,
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
