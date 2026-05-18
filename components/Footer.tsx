import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Heart } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-dark)" }}>
      {/* Top brand stripe */}
      <div className="brand-stripe w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex-shrink-0 group inline-block mb-5">
              <Image
                src="/logo.png"
                alt="Creative Art Ground"
                width={180}
                height={64}
                className="h-12 w-auto object-contain opacity-95"
                style={{
                  filter: "drop-shadow(0 2px 16px rgba(196,23,122,0.65)) drop-shadow(0 0 28px rgba(0,155,173,0.45)) drop-shadow(0 1px 4px rgba(0,0,0,0.8))",
                }}
              />
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>
              Handcrafted with love in Pune, India. Every piece tells a story,
              carries emotion, and is made just for you.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/creativeartground"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: "rgba(196,23,122,0.2)", color: "var(--color-pink-light)" }}
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: "rgba(0,155,173,0.2)", color: "var(--color-teal-light)" }}
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="mailto:hello@creativeartground.com"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ backgroundColor: "rgba(160,120,192,0.2)", color: "var(--color-lavender-light)" }}
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Pradnya" },
                { href: "/products", label: "Shop All Products" },
                { href: "/gallery", label: "Art Gallery" },
                { href: "/custom-order", label: "Custom Order" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200 footer-link"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-5">Our Products</h4>
            <ul className="space-y-2.5">
              {[
                "Tote Bags",
                "Bookmarks",
                "Greeting Cards",
                "Stone Art",
                "Fridge Magnets",
                "Spotify Plaques",
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="text-sm transition-colors duration-200 footer-link"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} style={{ color: "var(--color-pink)", marginTop: 2, flexShrink: 0 }} />
                <a
                  href="mailto:hello@creativeartground.com"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  hello@creativeartground.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} style={{ color: "var(--color-teal)", marginTop: 2, flexShrink: 0 }} />
                <a
                  href="tel:+919876543210"
                  className="text-sm transition-colors"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} style={{ color: "var(--color-lavender)", marginTop: 2, flexShrink: 0 }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Pune, Maharashtra, India
                </span>
              </li>
            </ul>

            <div
              className="mt-6 p-4 rounded-xl"
              style={{ backgroundColor: "rgba(196,23,122,0.12)", borderLeft: "3px solid var(--color-pink)" }}
            >
              <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                All products are 100% handmade. Delivery takes 5-10 working
                days. Custom orders: 10-15 working days.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} Creative Art Ground by Pradnya Barwade. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            Made with <Heart size={11} style={{ color: "var(--color-pink)" }} fill="var(--color-pink)" /> in Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
}
