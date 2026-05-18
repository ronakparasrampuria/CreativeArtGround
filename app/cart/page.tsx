"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { state, removeItem, updateQuantity, totalItems, totalPrice } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-24">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
          style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
        >
          <ShoppingBag size={40} style={{ color: "var(--color-pink)" }} />
        </div>
        <h1
          className="font-serif text-3xl font-semibold mb-3"
          style={{ color: "var(--color-dark)" }}
        >
          Your cart is empty
        </h1>
        <p className="mb-8 text-center max-w-xs" style={{ color: "var(--color-body)" }}>
          Looks like you haven&apos;t added any handcrafted art yet. Let&apos;s
          change that!
        </p>
        <Link href="/products" className="btn-primary">
          Browse the Collection <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const shipping = totalPrice >= 1500 ? 0 : 149;
  const grandTotal = totalPrice + shipping;

  return (
    <section className="pt-24 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm hover:underline"
          style={{ color: "var(--color-body)" }}
        >
          <ArrowLeft size={14} /> Continue Shopping
        </Link>
        <h1
          className="font-serif text-4xl font-semibold mt-4"
          style={{ color: "var(--color-dark)" }}
        >
          Your Cart
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--color-body)" }}>
          {totalItems} item{totalItems !== 1 ? "s" : ""} in your cart
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {state.items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-5 p-5 rounded-2xl"
              style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
            >
              <div className="relative w-28 h-28 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="tag text-xs">{item.product.category}</span>
                    <h3
                      className="font-serif text-lg font-semibold mt-1 leading-snug"
                      style={{ color: "var(--color-dark)" }}
                    >
                      {item.product.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0"
                    aria-label="Remove"
                  >
                    <Trash2 size={16} style={{ color: "#dc2626" }} />
                  </button>
                </div>
                {item.customNote && (
                  <p className="text-xs italic mt-1" style={{ color: "var(--color-body)" }}>
                    Note: {item.customNote}
                  </p>
                )}
                <div className="flex items-center justify-between mt-4">
                  <div
                    className="flex items-center rounded-xl overflow-hidden"
                    style={{ backgroundColor: "var(--color-light)" }}
                  >
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="px-3 py-2 transition-colors"
                      style={{ color: "var(--color-dark)" }}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 font-semibold" style={{ color: "var(--color-dark)" }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="px-3 py-2 transition-colors"
                      style={{ color: "var(--color-dark)" }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div>
                    <span
                      className="font-serif text-xl font-bold"
                      style={{ color: "var(--color-dark)" }}
                    >
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                    {item.quantity > 1 && (
                      <span className="text-xs ml-1" style={{ color: "var(--color-body)" }}>
                        (₹{item.product.price.toLocaleString("en-IN")} each)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div
            className="rounded-2xl p-6 sticky top-24"
            style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
          >
            <h2
              className="font-serif text-xl font-semibold mb-5"
              style={{ color: "var(--color-dark)" }}
            >
              Order Summary
            </h2>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm" style={{ color: "var(--color-body)" }}>
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm" style={{ color: "var(--color-body)" }}>
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span style={{ color: "var(--color-teal)" }}>FREE</span>
                  ) : (
                    `₹${shipping}`
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs" style={{ color: "var(--color-body)" }}>
                  Free shipping on orders above ₹1,500
                </p>
              )}
            </div>
            <div
              className="border-t pt-4 mb-6"
              style={{ borderColor: "var(--color-light-gray)" }}
            >
              <div className="flex justify-between">
                <span className="font-semibold" style={{ color: "var(--color-dark)" }}>
                  Total
                </span>
                <span
                  className="font-serif text-2xl font-bold"
                  style={{ color: "var(--color-dark)" }}
                >
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
            <Link href="/checkout" className="btn-primary w-full justify-center mb-3">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <Link
              href="/products"
              className="w-full text-center text-sm py-2 block hover:underline"
              style={{ color: "var(--color-body)" }}
            >
              Continue Shopping
            </Link>

            <div
              className="mt-6 p-4 rounded-xl text-xs leading-relaxed"
              style={{ backgroundColor: "var(--color-light)", color: "var(--color-body)" }}
            >
              🎨 All items are <strong>handcrafted to order</strong>. Delivery
              takes 5-10 working days after payment confirmation.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
