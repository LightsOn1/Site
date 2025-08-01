import type { Metadata } from "next";
import Navbar from "@/components/navbar/navbar";
import "../styles/globals.css";
import { Footer } from "@/components/footer";


export const metadata: Metadata = {
  title: "LightsOn Consultoria",
  description: "Created by: Nexus Jr.",
  icons: {
    icon: '/assets/images/Favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth overflow-x-hidden">
      <body>
        <Navbar />  
        <div className="container mx-auto px-4">
          <main className="flex flex-col items-center">{children}</main>
          <Footer />
        </div>
      </body>

    </html>
  );
}