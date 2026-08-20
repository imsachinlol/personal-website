import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PacmanCursor from "@/components/cursor/pacman-cursor";
import { CursorProvider } from "@/components/interactions/cursor-provider";
import { FieldProvider } from "@/components/interactions/field-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sachin — Software Engineer",
  description: "Personal website of Sachin Rajpurohit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CursorProvider>
          <FieldProvider>
            <PacmanCursor />
            {children}
          </FieldProvider>
        </CursorProvider>
      </body>
    </html>
  );
}