import Footertwo from "@/components/Footertwo";
import "./globals.css";
import { HeroHeader } from "@/components/hero6-header2";
import ConditionalLayout from "@/components/ConditionalLayout";
import LanguageToggle from "@/components/LanguageToggle";
// import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { SITE_URL } from "@/lib/site";
import { Poppins } from "next/font/google";
// import Loader from "@/components/Loader";
const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MH Social Media | Digital Marketing Agency in Dubai",
  description:
    "MH Social Media is a digital marketing agency in Dubai. We help brands across the UAE and GCC grow with social media, ads, SEO, branding and web development.",
  icons: {
    icon: "/faveicon.png",
  },
  other: {
    // "facebook-domain-verification": "xv4lsoin59roqaw6a5rdm9hq9jdoml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.className}>
      <body>
        {/* <SmoothScrollProvider> */}
        {/* <Loader /> */}
        <LanguageToggle />
        <ConditionalLayout
          header={<HeroHeader />}
          footer={<Footertwo />}
        >
          {children}
        </ConditionalLayout>
        {/* </SmoothScrollProvider> */}
      </body>
    </html>
  );
}
