import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: "Ronan Antoque | AI Software Engineer",
  description: "Security-minded developer and aspiring AI software engineer from Cebu. Useful tools, thoughtful interfaces, and ideas worth exploring.",
  openGraph: { title: "Ronan Antoque | AI Software Engineer", description: "Curious by nature. Builder by choice.", images: ["/images/developer.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
