"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Star,
  Truck,
  Shield,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  Heart,
  Share2,
  CheckCircle,
} from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import toast from "react-hot-toast";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetail({ product, related }: Props) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [note, setNote] = useState("");
  const [wished, setWished] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product, qty, note || undefined);
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: "var(--color-pink)",
        color: "white",
        borderRadius: "12px",
        fontFamily: "Nunito, sans-serif",
      },
      iconTheme: { primary: "white", secondary: "var(--color-pink)" },
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!", { style: { borderRadius: "12px" } });
    }
  };

  const savings = product.originalPrice
    ? product.originalPrice - product.price
    : null;
  const savingsPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <>
      <section className="pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--color-body)" }}>
          <Link href="/products" className="flex items-center gap-1 hover:text-pink transition-colors" style={{ color: "var(--color-body)" }}>
            <ArrowLeft size={14} /> Products
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="transition-colors"
            style={{ color: "var(--color-body)" }}
          >
            {product.category}
          </Link>
          <span>/</span>
          <span style={{ color: "var(--color-dark)" }}>{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-square shadow-xl" style={{ backgroundColor: "var(--color-light)" }}>
              <Image
                src={product.images[activeImg] || product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {product.isBestseller && (
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-sm text-white font-semibold"
                  style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-pink-dark))" }}
                >
                  Bestseller
                </div>
              )}
              {product.isNew && (
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm text-white font-semibold"
                  style={{ background: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dark))" }}
                >
                  New
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 transition-all"
                    style={{
                      opacity: activeImg === i ? 1 : 0.6,
                      outline: activeImg === i ? "2px solid var(--color-pink)" : "2px solid transparent",
                    }}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="tag mb-3 inline-block">{product.category}</span>
                <h1 className="font-serif text-3xl md:text-4xl font-semibold leading-tight" style={{ color: "var(--color-dark)" }}>
                  {product.name}
                </h1>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => setWished((v) => !v)}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{
                    backgroundColor: wished ? "rgba(220,38,38,0.1)" : "var(--color-light)",
                  }}
                  aria-label="Wishlist"
                >
                  <Heart
                    size={18}
                    style={{
                      color: wished ? "#dc2626" : "var(--color-dark)",
                      fill: wished ? "#dc2626" : "none",
                    }}
                  />
                </button>
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-light)" }}
                  aria-label="Share"
                >
                  <Share2 size={18} style={{ color: "var(--color-dark)" }} />
                </button>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.round(product.rating) ? "var(--color-teal)" : "none"}
                    style={{
                      color:
                        i < Math.round(product.rating)
                          ? "var(--color-teal)"
                          : "var(--color-light-gray)",
                    }}
                  />
                ))}
              </div>
              <span className="font-semibold text-sm" style={{ color: "var(--color-dark)" }}>
                {product.rating}
              </span>
              <span className="text-sm" style={{ color: "var(--color-body)" }}>
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-serif text-4xl font-bold" style={{ color: "var(--color-dark)" }}>
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl line-through" style={{ color: "var(--color-mid-gray)" }}>
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-sm font-semibold text-white"
                    style={{ background: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dark))" }}
                  >
                    Save {savingsPct}% (₹{savings?.toLocaleString("en-IN")})
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="leading-relaxed mb-6" style={{ color: "var(--color-body)" }}>
              {product.longDescription}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            {/* Custom note */}
            {product.customizable && (
              <div className="mb-6">
                <label className="label">
                  Personalisation note <span className="opacity-50">(optional)</span>
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="E.g. I&apos;d love pink flowers with the name 'Meera'..."
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-6">
              <div
                className="flex items-center rounded-xl overflow-hidden"
                style={{ backgroundColor: "var(--color-light)" }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-lg font-medium transition-colors"
                  style={{ color: "var(--color-dark)" }}
                >
                  −
                </button>
                <span className="px-4 font-semibold" style={{ color: "var(--color-dark)" }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-3 text-lg font-medium transition-colors"
                  style={{ color: "var(--color-dark)" }}
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="btn-primary flex-1 justify-center"
              >
                <ShoppingBag size={18} />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>

            {/* Custom order link */}
            {product.customizable && (
              <div
                className="flex items-center gap-3 p-4 rounded-2xl mb-6"
                style={{ background: "linear-gradient(135deg, var(--color-teal-soft), var(--color-lavender-soft))" }}
              >
                <CheckCircle size={18} style={{ color: "var(--color-teal)" }} />
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--color-dark)" }}>
                    This item can be customised!
                  </p>
                  <Link
                    href="/custom-order"
                    className="text-sm hover:underline"
                    style={{ color: "var(--color-pink)" }}
                  >
                    Submit a custom design request →
                  </Link>
                </div>
              </div>
            )}

            {/* Shipping badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: "5-10 Day Delivery", color: "var(--color-teal)" },
                { icon: Shield, label: "Secure Payment", color: "var(--color-pink)" },
                { icon: RefreshCw, label: "Easy Returns", color: "var(--color-lavender)" },
              ].map((b) => (
                <div
                  key={b.label}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                  style={{ backgroundColor: "var(--color-light)" }}
                >
                  <b.icon size={18} style={{ color: b.color }} />
                  <span className="text-xs font-medium" style={{ color: "var(--color-body)" }}>
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section
          className="py-20 px-4 sm:px-6"
          style={{ backgroundColor: "var(--color-light)" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="section-subtitle">You may also like</span>
                <h2 className="font-serif text-3xl font-semibold" style={{ color: "var(--color-dark)" }}>
                  More from {product.category}
                </h2>
              </div>
              <Link
                href={`/products?category=${encodeURIComponent(product.category)}`}
                className="hidden sm:flex items-center gap-1 text-sm font-medium hover:underline"
                style={{ color: "var(--color-pink)" }}
              >
                See all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
