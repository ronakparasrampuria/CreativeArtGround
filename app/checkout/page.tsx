"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CreditCard,
  Shield,
  CheckCircle,
  Truck,
} from "lucide-react";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
];

export default function CheckoutPage() {
  const { state, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<"shipping" | "payment" | "success">("shipping");
  const [processing, setProcessing] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: "",
  });

  const shippingFee = totalPrice >= 1500 ? 0 : 149;
  const grandTotal = totalPrice + shippingFee;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setProcessing(false);
    setStep("success");
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (state.items.length === 0 && step !== "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 px-4">
        <h1 className="font-serif text-3xl font-semibold mb-4" style={{ color: "var(--color-dark)" }}>
          Your cart is empty
        </h1>
        <Link href="/products" className="btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 text-center">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
          style={{ background: "linear-gradient(135deg, var(--color-teal-soft), var(--color-lavender-soft))" }}
        >
          <CheckCircle size={52} style={{ color: "var(--color-teal)" }} />
        </div>
        <h1 className="font-serif text-4xl font-semibold mb-4" style={{ color: "var(--color-dark)" }}>
          Order Placed! 🎨
        </h1>
        <p className="max-w-md leading-relaxed mb-4" style={{ color: "var(--color-body)" }}>
          Thank you, <strong>{shipping.firstName}</strong>! Your handcrafted
          art is now being prepared with love by Pradnya. You&apos;ll receive
          a confirmation email at <strong>{shipping.email}</strong>.
        </p>
        <div
          className="rounded-2xl p-5 mb-8 text-left max-w-sm w-full"
          style={{ backgroundColor: "var(--color-light)" }}
        >
          <div className="flex items-center gap-3 mb-3">
            <Truck size={18} style={{ color: "var(--color-teal)" }} />
            <span className="font-medium" style={{ color: "var(--color-dark)" }}>
              Estimated Delivery
            </span>
          </div>
          <p className="text-sm" style={{ color: "var(--color-body)" }}>
            5-10 working days to {shipping.city}, {shipping.state}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/products" className="btn-primary">
            Continue Shopping
          </Link>
          <Link href="/gallery" className="btn-outline">
            Explore Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="pt-24 pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm hover:underline"
          style={{ color: "var(--color-body)" }}
        >
          <ArrowLeft size={14} /> Back to Cart
        </Link>
        <h1 className="font-serif text-4xl font-semibold mt-4" style={{ color: "var(--color-dark)" }}>
          Checkout
        </h1>
        {/* Steps */}
        <div className="flex items-center gap-3 mt-4">
          {["Shipping", "Payment"].map((s, i) => {
            const isActive = (i === 0 && step === "shipping") || (i === 1 && step === "payment");
            const isDone = i === 0 && step === "payment";
            return (
              <div key={s} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: isDone
                        ? "linear-gradient(135deg, var(--color-teal), var(--color-teal-dark))"
                        : isActive
                        ? "linear-gradient(135deg, var(--color-pink), var(--color-lavender))"
                        : "var(--color-light-gray)",
                      color: isDone || isActive ? "white" : "var(--color-body)",
                    }}
                  >
                    {isDone ? "✓" : i + 1}
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: isActive ? "var(--color-dark)" : "var(--color-body)" }}
                  >
                    {s}
                  </span>
                </div>
                {i === 0 && (
                  <div className="w-8 h-px" style={{ backgroundColor: "var(--color-light-gray)" }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === "shipping" && (
            <form
              onSubmit={handleShippingSubmit}
              className="rounded-2xl p-6 md:p-8"
              style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
            >
              <h2 className="font-serif text-xl font-semibold mb-6" style={{ color: "var(--color-dark)" }}>
                Shipping Address
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">First Name *</label>
                  <input
                    required
                    value={shipping.firstName}
                    onChange={(e) => setShipping((p) => ({ ...p, firstName: e.target.value }))}
                    placeholder="Sneha"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Last Name *</label>
                  <input
                    required
                    value={shipping.lastName}
                    onChange={(e) => setShipping((p) => ({ ...p, lastName: e.target.value }))}
                    placeholder="Kulkarni"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={shipping.email}
                    onChange={(e) => setShipping((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={shipping.phone}
                    onChange={(e) => setShipping((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="input-field"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Street Address *</label>
                  <input
                    required
                    value={shipping.address}
                    onChange={(e) => setShipping((p) => ({ ...p, address: e.target.value }))}
                    placeholder="Flat / House No., Street, Area"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">City *</label>
                  <input
                    required
                    value={shipping.city}
                    onChange={(e) => setShipping((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Pune"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">State *</label>
                  <select
                    required
                    value={shipping.state}
                    onChange={(e) => setShipping((p) => ({ ...p, state: e.target.value }))}
                    className="input-field"
                  >
                    <option value="">Select state...</option>
                    {indianStates.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">PIN Code *</label>
                  <input
                    required
                    value={shipping.pincode}
                    onChange={(e) => setShipping((p) => ({ ...p, pincode: e.target.value }))}
                    placeholder="411001"
                    maxLength={6}
                    className="input-field"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary mt-6 w-full justify-center">
                Continue to Payment
              </button>
            </form>
          )}

          {step === "payment" && (
            <form
              onSubmit={handlePaymentSubmit}
              className="rounded-2xl p-6 md:p-8"
              style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <h2 className="font-serif text-xl font-semibold" style={{ color: "var(--color-dark)" }}>
                  Payment Details
                </h2>
                <div
                  className="flex items-center gap-1.5 ml-auto px-3 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: "var(--color-teal-soft)", color: "var(--color-teal-dark)" }}
                >
                  <Shield size={12} /> Secure Payment
                </div>
              </div>

              {/* Demo notice */}
              <div
                className="p-4 rounded-xl mb-6 text-sm"
                style={{ backgroundColor: "var(--color-lavender-soft)", color: "var(--color-dark-mid)" }}
              >
                <strong style={{ color: "var(--color-lavender-dark)" }}>Demo mode:</strong> This is a
                demonstration checkout. No real payment will be processed. In
                production, integrate Stripe or Razorpay.
              </div>

              <div className="space-y-4">
                <div>
                  <label className="label">Name on Card *</label>
                  <input
                    required
                    value={payment.nameOnCard}
                    onChange={(e) => setPayment((p) => ({ ...p, nameOnCard: e.target.value }))}
                    placeholder="Sneha Kulkarni"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Card Number *</label>
                  <div className="relative">
                    <input
                      required
                      value={payment.cardNumber}
                      onChange={(e) =>
                        setPayment((p) => ({
                          ...p,
                          cardNumber: e.target.value
                            .replace(/\D/g, "")
                            .replace(/(\d{4})/g, "$1 ")
                            .trim()
                            .slice(0, 19),
                        }))
                      }
                      placeholder="1234 5678 9012 3456"
                      className="input-field pr-12"
                      maxLength={19}
                    />
                    <CreditCard
                      size={18}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      style={{ color: "var(--color-mid-gray)" }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Expiry Date *</label>
                    <input
                      required
                      value={payment.expiry}
                      onChange={(e) =>
                        setPayment((p) => ({
                          ...p,
                          expiry: e.target.value
                            .replace(/\D/g, "")
                            .replace(/(\d{2})(\d)/, "$1/$2")
                            .slice(0, 5),
                        }))
                      }
                      placeholder="MM/YY"
                      className="input-field"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="label">CVV *</label>
                    <input
                      required
                      value={payment.cvv}
                      onChange={(e) =>
                        setPayment((p) => ({
                          ...p,
                          cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                        }))
                      }
                      placeholder="123"
                      className="input-field"
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="btn-outline flex-1 justify-center"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="btn-primary flex-1 justify-center"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Shield size={16} /> Pay ₹{grandTotal.toLocaleString("en-IN")}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div
            className="rounded-2xl p-5 sticky top-24"
            style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
          >
            <h3 className="font-serif text-lg font-semibold mb-4" style={{ color: "var(--color-dark)" }}>
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-center">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                    <span
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))", fontSize: "0.6rem" }}
                    >
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate" style={{ color: "var(--color-dark)" }}>
                      {item.product.name}
                    </p>
                  </div>
                  <span className="text-xs font-semibold flex-shrink-0" style={{ color: "var(--color-dark)" }}>
                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="border-t pt-3 space-y-2"
              style={{ borderColor: "var(--color-light-gray)" }}
            >
              <div className="flex justify-between text-sm" style={{ color: "var(--color-body)" }}>
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm" style={{ color: "var(--color-body)" }}>
                <span>Shipping</span>
                <span style={{ color: shippingFee === 0 ? "var(--color-teal)" : "inherit" }}>
                  {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                </span>
              </div>
              <div
                className="flex justify-between font-semibold pt-2 border-t"
                style={{ borderColor: "var(--color-light-gray)", color: "var(--color-dark)" }}
              >
                <span>Total</span>
                <span className="font-serif text-xl">₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
