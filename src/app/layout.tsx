import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "SC Bebbi United Basel",
  description:
    "Nachwuchsfussball in Basel. Entdecke die Juniorinnen und Junioren des SC Bebbi United, finde Spieltermine und frag ein Probetraining an.",
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de-CH">
      <head>
        <link
          rel="preload"
          href="/club/anton.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
