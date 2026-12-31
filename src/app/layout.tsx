import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Footer from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SoundProvider } from "@/components/sound-provider";

const logoPath = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/royal-logo.jpg`;

export const metadata: Metadata = {
  title: "ROYAL VISUALS & ADS",
  description: "A portfolio for the modern cinematographer.",
  icons: {
    icon: logoPath,
    apple: logoPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-[#050505] text-white selection:bg-[#E11D2E] selection:text-white">
        <SoundProvider>
          {children}
          <Footer />
          <Toaster />
          <WhatsAppButton />
        </SoundProvider>
      </body>
    </html>
  );
}
