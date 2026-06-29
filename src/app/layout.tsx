import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "8090's Biggest Opportunity | A Strategic Communications Brief",
  description: "8090 is redefining how enterprises build software with AI. Here's how to make that story impossible to ignore.",
  openGraph: {
    title: "8090's Biggest Opportunity",
    description: "A strategic communications brief: the product is already revolutionary. The narrative can be just as big.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
