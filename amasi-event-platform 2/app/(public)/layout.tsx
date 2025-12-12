import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AMASI - Address Collection",
  description: "Submit your address for FMAS certificate delivery",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
