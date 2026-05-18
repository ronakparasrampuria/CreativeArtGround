"use client";

import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CartSidebar() {
  const { state, closeCart, removeItem, updateQuantity, totalItems, totalPrice } =
    useCart();

  return (
    <>
      {/* Overlay */}
      {state.isOpen && (
        <div
          className="fixed inset-0 z-50"
          onClick={closeCart}
          style={{ backgroundColor: "rgba(26,16,40,0.5)" }}
        />
      )}

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[420px] flex flex-col shadow-2xl transition-transform duration-400"
        style={{
          backgroundColor: "var(--color-off-white)",
          transform: state.isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Brand stripe */}
        <div className="brand-stripe w-full" />

        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: "var(--color-light-gray)" }}
        >
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} style={{ color: "var(--color-pink)" }} />
            <span className="font-serif text-xl font-semibold" style={{ color: "var(--color-dark)" }}>
              Your Cart
            </span>
            {totalItems > 0 && (
              <span
                className="ml-1 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
              >
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full transition-colors"
            style={{ backgroundColor: "var(--color-light)" }}
            aria-label="Close cart"
          >
            <X size={20} style={{ color: "var(--color-dark)" }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
              >
                <ShoppingBag size={32} style={{ color: "var(--color-pink)" }} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold" style={{ color: "var(--color-dark)" }}>
                  Your cart is empty
                </h3>
                <p className="text-sm mt-1" style={{ color: "var(--color-body)" }}>
                  Discover our handcrafted art pieces
                </p>
              </div>
              <Link href="/products" onClick={closeCart} className="btn-primary mt-2">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 rounded-2xl"
                  style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4
                      className="font-medium text-sm leading-tight line-clamp-2"
                      style={{ color: "var(--color-dark)" }}
                    >
                      {item.product.name}
                    </h4>
                    <p className="text-xs mt-0.5" style={{ color: "var(--color-pink)" }}>
                      {item.product.category}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                          style={{ backgroundColor: "var(--color-light)" }}
                        >
                          <Minus size={12} style={{ color: "var(--color-dark)" }} />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center" style={{ color: "var(--color-dark)" }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                          style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
                        >
                          <Plus size={12} color="white" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm" style={{ color: "var(--color-dark)" }}>
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="p-1 rounded-lg hover:bg-red-50 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={13} style={{ color: "#dc2626" }} />
                        </button>
                      </div>
                    </div>
                    {item.customNote && (
                      <p className="text-xs mt-1 italic" style={{ color: "var(--color-body)" }}>
                        Note: {item.customNote}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div
            className="px-6 py-5 border-t"
            style={{ borderColor: "var(--color-light-gray)", backgroundColor: "white" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium" style={{ color: "var(--color-body)" }}>
                Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
              </span>
              <span className="font-serif text-xl font-semibold" style={{ color: "var(--color-dark)" }}>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-xs text-center mb-3" style={{ color: "var(--color-body)" }}>
              Shipping calculated at checkout
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full justify-center"
            >
              Checkout <ArrowRight size={16} />
            </Link>
            <button
              onClick={closeCart}
              className="w-full text-center text-sm mt-3 py-2 hover:underline transition-colors"
              style={{ color: "var(--color-body)" }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
