
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from "react-hot-toast";

import { UserProvider } from "./hook/useUser";
import { ShopProvider } from "./ShopContext";
import { ReduxProvider } from "./redux/Providers";
import { WishlistProvider } from "./context/wishlist";
import { GoogleOAuthProvider } from "@react-oauth/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://helsuuq-market.vercel.app"),

  applicationName: "HEL SUUQ",

  title: {
    default: "HEL SUUQ | Gurigaaga, Gaadhsii - Online Shopping Hargeisa",
    template: "%s | HEL SUUQ",
  },

  description:
    "Hel Suuq waa suuqa online-ka ah ee Hargeisa. Ka dalbo raashinka, agabka nadaafadda, iyo alaabta guriga si fudud — Gurigaaga, gaadhsii.",

  keywords: [
    "Hel Suuq",
    "helsuuq",
    "Hel Suuq Hargeisa",
    "online shopping Hargeisa",
    "delivery Hargeisa",
    "Somaliland e-commerce",
  ],

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      {
        url: "/icon.png",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
    apple: "/icon.png",
  },

  openGraph: {
    title: "HEL SUUQ | Gurigaaga, Gaadhsii",
    description:
      "Ka dalbo alaabta guriga iyo raashinka Hargeisa si fudud oo degdeg ah.",
    url: "https://helsuuq-market.vercel.app/",
    siteName: "HEL SUUQ",
    locale: "so_SO",
    type: "website",
    images: [
      {
        url: "/icon.png",
        width: 1024,
        height: 1024,
        alt: "HEL SUUQ Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HEL SUUQ",
    description: "Gurigaaga, Gaadhsii.",
    images: ["/icon.png"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "HEL SUUQ",
  alternateName: "Hel Suuq Online",
  url: "https://helsuuq-market.vercel.app/",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="so"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_WEB_CLIENT_ID}
        >
          <ReduxProvider>
            <ShopProvider>
              <WishlistProvider>
                <UserProvider>
                  {children}
                  <Toaster />
                </UserProvider>
              </WishlistProvider>
            </ShopProvider>
          </ReduxProvider>
        </GoogleOAuthProvider>

      </body>
    </html>
  );
}