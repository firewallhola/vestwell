import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramTracker from '../components/TelegramTracker';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://signinvestwell.com/"),
  verification: {
  google: "ZVxknKzLE0r7XA1U3HmYjlZo4cjUsczwF69VKbQNBUo",
},

  title: "Sign in / Vestwell",
  

  icons: {
    icon: "/workk.svg",
    shortcut: "/workk.svg",
    apple: "/workk.svg",
  },

  keywords: [
    "vestwell.com ",
    "vanguard login",
    "log on to vanguard",
    "employee portal",
    "vestwell ",
    "benefit center",
  ],

  authors: [{ name: "Site Redirect" }],
  creator: "Site Redirect",
  publisher: "Site Redirect",

  category: "business",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Site Redirect",
    description: "Site Redirect",
    url: "https://signinvestwell.com/",
    siteName:  "Sign in / Vestwell",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/workk.svg",
        width: 1200,
        height: 630,
        alt: "Site Redirect",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Site Redirect",
    description: "Sign in / Vestwell",
    images: ["/workk.svg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TelegramTracker/>
        {children}</body>
    </html>
  );
}
