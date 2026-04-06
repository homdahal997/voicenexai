import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VoiceNex AI | White-Label AI Voice Automation",
  description:
    "VoiceNex AI helps businesses deploy white-label AI voice agents for inbound calls, lead qualification, appointment booking, and scalable customer communication.",
  keywords:
    "VoiceNex AI, AI voice agents, white-label voice AI, appointment booking, lead qualification, voice automation",
  openGraph: {
    title: "VoiceNex AI | White-Label AI Voice Automation",
    description:
      "Launch white-label AI voice automation for sales, support, bookings, and customer communications with VoiceNex AI.",
    type: "website",
    url: "https://voicenexai.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
