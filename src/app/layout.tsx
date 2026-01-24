import { Sora } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UrWorld - Learn. Build. Grow.",
  description: "Learn. Build. Grow.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Title */}
        <title>{metadata.title as string}</title>

        {/* Meta description */}
        <meta name="description" content={metadata.description||""} />

        {/* External CSS */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@2.5.0/fonts/remixicon.css"
        />
      </head>
        <body className={`h-screen ${sora?.className} antialiased bg-linear-to-b from-[#050611] to-[#04000c] text-white relative`}>
        {children}
      </body>
    </html>
  );
}
