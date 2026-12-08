import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dust Land - Open Beta Test",
  description:
    "Dust Land is a third-person looter-shooter set in a post-apocalyptic world. Join the open beta test .",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
