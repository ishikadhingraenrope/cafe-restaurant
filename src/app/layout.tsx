import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmokeyCursor from "@/components/lightswind/smokey-cursor";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});
export const metadata: Metadata = {
  title: "Candore | Restaurant & Wine Bar",
  description: "Restaurant & Wine Bar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
  className={`${playfair.variable} ${montserrat.variable}`}
      >
<SmokeyCursor
  densityDissipation={4}
  velocityDissipation={2}
  curl={2}
  splatRadius={0.18}
  splatForce={5000}
  enableShading={true}
  autoColors={false}
/>
        <Navbar/>
      
        {children}
      </body>
    </html>
  );
}
