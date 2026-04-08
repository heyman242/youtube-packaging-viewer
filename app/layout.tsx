import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "YouTube Packaging Viewer",
  description:
    "Preview how your YouTube thumbnail and title look across Desktop Home, Mobile Browse, Suggested, and Search — in dark and light mode.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${roboto.variable}`}>
      <body
        className="min-h-full"
        style={{ fontFamily: "var(--font-roboto), 'Roboto', Arial, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
