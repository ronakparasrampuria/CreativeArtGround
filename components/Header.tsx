"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          backgroundColor: transparent ? "transparent" : "rgba(255,255,255,0.97)",
          backdropFilter: transparent ? "none" : "blur(16px)",
          boxShadow: transparent ? "none" : "0 1px 30px rgba(26,16,40,0.08)",
        }}
      >
        {/* Brand stripe at very top */}
        {!transparent && <div className="brand-stripe w-full h-0.5" />}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 group">
              <Image
                src="/logo.png"
                alt="Creative Art Ground"
                width={200}
                height={70}
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                style={{
                  filter: transparent
                    ? "drop-shadow(0 2px 12px rgba(196,23,122,0.65)) drop-shadow(0 0 24px rgba(0,155,173,0.45)) drop-shadow(0 1px 3px rgba(0,0,0,0.7))"
                    : "drop-shadow(0 1px 4px rgba(26,16,40,0.12))",
                }}
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-700 font-semibold tracking-wide transition-colors duration-200"
                    style={{
                      color: active
                        ? "var(--color-pink)"
                        : transparent
                        ? "rgba(255,255,255,0.92)"
                        : "var(--color-dark)",
                    }}
                  >
                    {link.label}
                    {active && (
                      <span
                        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                        style={{ background: "linear-gradient(90deg, var(--color-pink), var(--color-lavender))" }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Cart */}
              <button
                onClick={toggleCart}
                className="relative p-2.5 rounded-full transition-all duration-200"
                style={{ backgroundColor: transparent ? "rgba(255,255,255,0.15)" : "rgba(196,23,122,0.08)" }}
                aria-label="Open cart"
              >
                <ShoppingBag
                  size={21}
                  style={{ color: transparent ? "white" : "var(--color-pink)" }}
                />
                {totalItems > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              {/* CTA */}
              <Link
                href="/custom-order"
                className="hidden md:flex btn-primary text-sm px-5 py-2.5"
              >
                Custom Order ✦
              </Link>

              {/* Mobile burger */}
              <button
                className="md:hidden p-2.5 rounded-full transition-all"
                style={{ backgroundColor: transparent ? "rgba(255,255,255,0.15)" : "rgba(196,23,122,0.08)" }}
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {mobileOpen
                  ? <X size={21} style={{ color: transparent ? "white" : "var(--color-dark)" }} />
                  : <Menu size={21} style={{ color: transparent ? "white" : "var(--color-dark)" }} />
                }
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(26,16,40,0.5)", backdropFilter: "blur(4px)" }} />
          <div
            className="absolute top-0 right-0 bottom-0 w-72 flex flex-col shadow-2xl"
            style={{ backgroundColor: "var(--color-off-white)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile header */}
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: "var(--color-light-gray)" }}>
              <Image src="/logo.png" alt="Creative Art Ground" width={140} height={50} className="h-10 w-auto" />
              <button onClick={() => setMobileOpen(false)} className="p-2">
                <X size={20} style={{ color: "var(--color-dark)" }} />
              </button>
            </div>
            {/* Brand stripe */}
            <div className="brand-stripe" />
            <nav className="flex flex-col p-5 gap-1 flex-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center px-4 py-3.5 rounded-2xl font-semibold text-sm transition-all"
                    style={{
                      backgroundColor: active ? "rgba(196,23,122,0.1)" : "transparent",
                      color: active ? "var(--color-pink)" : "var(--color-dark)",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--color-light-gray)" }}>
                <Link href="/custom-order" className="btn-primary w-full justify-center">
                  Custom Order ✦
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
