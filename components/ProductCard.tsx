"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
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

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="card-base relative overflow-hidden">
        {/* Image */}
        <div className="relative h-60 overflow-hidden" style={{ backgroundColor: "var(--color-light)" }}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isBestseller && (
              <span
                className="text-white text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-pink-dark))" }}
              >
                Bestseller
              </span>
            )}
            {product.isNew && (
              <span
                className="text-white text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "linear-gradient(135deg, var(--color-teal), var(--color-teal-dark))" }}
              >
                New
              </span>
            )}
            {product.originalPrice && (
              <span
                className="text-white text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "linear-gradient(135deg, var(--color-lavender), var(--color-lavender-dark))" }}
              >
                Sale
              </span>
            )}
          </div>
          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setWished((v) => !v);
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 hover:scale-110"
            aria-label="Add to wishlist"
          >
            <Heart
              size={15}
              style={{
                color: wished ? "#dc2626" : "var(--color-dark)",
                fill: wished ? "#dc2626" : "none",
              }}
            />
          </button>
          {/* Quick Add overlay */}
          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="btn-primary w-full justify-center text-sm py-2.5"
              style={{ borderRadius: "12px" }}
            >
              <ShoppingBag size={15} /> Add to Cart
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="tag">{product.category}</span>
            <div className="flex items-center gap-1">
              <Star size={12} fill="var(--color-teal)" style={{ color: "var(--color-teal)" }} />
              <span className="text-xs font-medium" style={{ color: "var(--color-dark)" }}>
                {product.rating}
              </span>
              <span className="text-xs" style={{ color: "var(--color-body)" }}>
                ({product.reviews})
              </span>
            </div>
          </div>
          <h3
            className="font-serif font-semibold text-base mt-2 leading-snug line-clamp-2 transition-colors"
            style={{ color: "var(--color-dark)" }}
          >
            {product.name}
          </h3>
          <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--color-body)" }}>
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-baseline gap-2">
              <span
                className="font-serif text-xl font-semibold"
                style={{ color: "var(--color-dark)" }}
              >
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-sm line-through" style={{ color: "var(--color-mid-gray)" }}>
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            {product.customizable && (
              <span className="tag-teal text-xs">
                Customisable
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
