
import "./globals.css";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Provider from "./providers/Provider";

import WhatsappFloatWrapper from "./common/WhatsappFloatWrapper";


const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"] });

/** Site-wide defaults only — page-level routes set their own title/canonical via generateMetadata */
export const metadata: Metadata = {
  metadataBase: new URL("https://cybrom.com"),
  title: {
    default: "Cybrom Technology",
    template: "%s | Cybrom",
  },
  description:
    "Cybrom Technology — Central India's job-oriented IT training institute.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} ${montserrat.className} bg-white`}>
        <Provider>
          {children}
          
          <WhatsappFloatWrapper />
        </Provider>
      </body>
    </html>
  );
}
