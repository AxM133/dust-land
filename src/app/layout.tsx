import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import { Header } from "@/widgets/header";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "Dust Land - Open Beta Test",
  description:
    "Dust Land is a third-person looter-shooter set in a post-apocalyptic world. Join the open beta test.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={syne.variable}>
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
