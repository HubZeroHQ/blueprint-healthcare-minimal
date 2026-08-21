import "./globals.css";

import { metadata } from "@/config/metadata";
import { site } from "@/config/site";
import { AppProvider } from "@/providers/AppProvider";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkipLink } from "@/components/shared/SkipLink";
import { SiteShell } from "@/components/layout/SiteShell";
import { organizationJsonLd, websiteJsonLd } from "@/seo/jsonLd";

export { metadata };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={site.locale}>
      <head>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </head>
      <body>
        <SkipLink />
        <AppProvider>
          <SiteShell>{children}</SiteShell>
        </AppProvider>
      </body>
    </html>
  );
}
