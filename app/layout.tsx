import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "Creative Art Ground — Handcrafted Art by Pradnya Barwade",
    template: "%s | Creative Art Ground",
  },
  description:
    "Discover unique handmade art by Pradnya Barwade — hand-painted tote bags, stone art, Spotify plaques, greeting cards, bookmarks and more. Shop now or commission a custom piece.",
  keywords: [
    "handmade art",
    "hand painted",
    "tote bags",
    "stone art",
    "Spotify plaque",
    "custom art",
    "Pradnya Barwade",
    "Creative Art Ground",
    "Pune artist",
    "Indian handcraft",
    "personalised gifts",
    "watercolour cards",
  ],
  authors: [{ name: "Pradnya Barwade" }],
  creator: "Pradnya Barwade",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://creativeartground.com",
    siteName: "Creative Art Ground",
    title: "Creative Art Ground — Handcrafted Art by Pradnya Barwade",
    description:
      "Unique handmade art pieces crafted with love. Custom orders welcome.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format",
        width: 1200,
        height: 630,
        alt: "Creative Art Ground — Handcrafted Art",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Art Ground — Handcrafted Art by Pradnya Barwade",
    description: "Unique handmade art pieces crafted with love.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://creativeartground.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: "var(--color-cream)" }}
      >
        <CartProvider>
          <Header />
          <CartSidebar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="bottom-right" />
        </CartProvider>
      </body>
    </html>
  );
}
