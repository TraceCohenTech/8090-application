import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Why I Want to Help Build 8090 | Trace Cohen",
  description: "I build with AI every day. 8090 is building the platform I wish existed. Here's what I'd bring to the team.",
  openGraph: {
    title: "Why I Want to Help Build 8090",
    description: "An AI-native operator's case for joining the team redefining how enterprises build software.",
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
