import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "The Explorer — Your Neighborhood Guide", description: "Find the little places that make your neighborhood feel like yours." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
