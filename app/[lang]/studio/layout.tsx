import type { Metadata } from "next";

export const metadata: Metadata = { title: "Studio · LadyCreAItive", robots: { index: false, follow: false } };

export default function StudioRoot({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
