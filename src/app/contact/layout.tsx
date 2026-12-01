import { buildPageMetadata } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Contact Digizier Karachi — Project Inquiry",
  description:
    "Contact Digizier in Karachi for Meta/Google Ads, WhatsApp AI chatbots, or n8n automation. Direct WhatsApp (+92 322 2685868) and inquiry form.",
  path: "/contact/",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
