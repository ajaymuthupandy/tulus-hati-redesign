import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// taste-skill-ignore: Poppins is the brand face (the logo wordmark is set in it).
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tulus-hati.com"),
  title: "Ubud Retreat Venue | Tulus Hati Ubud Retreat Hotel",
  description:
    "Ubud Retreat Hotel - In the heart of the authentic Balinese countryside, about 15 minutes from the center of UBUD. Eight garden rooms, a yoga shala over the rice fields, pool and spa.",
  openGraph: {
    title: "Tulus Hati Ubud Retreat",
    description: "Be happy, be healthy, be yourself. A private boutique yoga retreat in Pejeng, near Ubud, Bali.",
    url: "https://www.tulus-hati.com",
    siteName: "Tulus Hati",
    images: [{ url: "/images/pool-garden.jpg", width: 2400, height: 1508 }],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#2a3623",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('th-seen'))document.documentElement.classList.add('th-seen')}catch(e){}" }} />
      </head>
      <body id="top">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
