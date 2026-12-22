import SiteShell, { siteMetadata } from "@/components/SiteShell";

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell ads={true}>{children}</SiteShell>;
}
