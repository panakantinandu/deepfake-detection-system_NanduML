import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "AI Multimodal Deepfake Detection System By Nandu",
  description: "Advanced detection system combining computer vision, NLP, and audio analysis to combat synthetic media and misinformation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Navigation />
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'white',
              border: '1px solid #e2e8f0',
              color: '#0f172a',
            },
          }}
        />
      </body>
    </html>
  );
}
