// import "./globals.css";
// import type { Metadata } from "next";
// import { Inter, Montserrat } from "next/font/google";
// import Provider from "./providers/Provider";

// import WhatsappFloatWrapper from "./common/WhatsappFloatWrapper";

// const inter = Inter({ subsets: ["latin"] });
// const montserrat = Montserrat({ subsets: ["latin"] });

// /** Site-wide defaults only — page-level routes set their own title/canonical via generateMetadata */
// export const metadata: Metadata = {
//   metadataBase: new URL("https://cybrom.com"),
//   title: {
//     default: "Cybrom Technology",
//     template: "%s | Cybrom",
//   },
//   description:
//     "Cybrom Technology — Central India's job-oriented IT training institute.",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <meta charSet="utf-8" />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//       </head>
//       <body className={`${inter.className} ${montserrat.className} bg-white`}>
//         <Provider>
//           {children}

//           <WhatsappFloatWrapper />
//         </Provider>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";
import Provider from "./providers/Provider";

import WhatsappFloatWrapper from "./common/WhatsappFloatWrapper";

const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"] });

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

        {/* Meta / Facebook Pixel */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '1245503494147360');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1245503494147360&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}