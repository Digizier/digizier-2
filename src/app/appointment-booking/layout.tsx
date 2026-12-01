import { buildPageMetadata } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Book a Free 30-Min Strategy Call",
  description:
    "Schedule a free 30-minute discovery call with Nadir Habib in Karachi to audit your ad funnel, WhatsApp workflows, and automation needs.",
  path: "/appointment-booking/",
});

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
