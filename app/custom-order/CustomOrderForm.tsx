"use client";

import { useState } from "react";
import {
  Send,
  Brush,
  Clock,
  CheckCircle,
  Upload,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

const productTypes = [
  "Tote Bag",
  "Bookmark",
  "Greeting Card",
  "Stone Art",
  "Fridge Magnet",
  "Spotify Plaque",
  "Canvas Painting",
  "Other",
];

const budgetRanges = [
  "Under ₹500",
  "₹500 – ₹1,000",
  "₹1,000 – ₹2,000",
  "₹2,000 – ₹5,000",
  "Above ₹5,000",
  "Not sure yet",
];

const howItWorks = [
  {
    step: "01",
    title: "Submit Your Idea",
    desc: "Fill out the form below with your vision, reference images, and budget.",
  },
  {
    step: "02",
    title: "Review & Quote",
    desc: "Pradnya reviews your request and sends a personalised quote within 48 hours.",
  },
  {
    step: "03",
    title: "Confirm & Create",
    desc: "Once you approve, Pradnya begins crafting your unique piece.",
  },
  {
    step: "04",
    title: "Receive & Cherish",
    desc: "Your handcrafted art arrives, beautifully packaged, ready to treasure.",
  },
];

export default function CustomOrderForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    productType: "",
    description: "",
    budget: "",
    deadline: "",
    agreeToFollow: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.productType || !form.description) {
      toast.error("Please fill in all required fields.", {
        style: { borderRadius: "12px" },
      });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast.error("Something went wrong. Please try again.", {
          style: { borderRadius: "12px" },
        });
      }
    } catch {
      toast.error("Network error. Please try again.", {
        style: { borderRadius: "12px" },
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-24">
        <div className="max-w-lg mx-auto text-center">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: "linear-gradient(135deg, var(--color-teal-soft), var(--color-lavender-soft))" }}
          >
            <CheckCircle size={48} style={{ color: "var(--color-teal)" }} />
          </div>
          <h1
            className="font-serif text-4xl font-semibold mb-4"
            style={{ color: "var(--color-dark)" }}
          >
            Request Received!
          </h1>
          <p className="leading-relaxed mb-6" style={{ color: "var(--color-body)" }}>
            Thank you, <strong>{form.name}</strong>! Pradnya has received your
            custom order request. She will review it and get back to you at{" "}
            <strong>{form.email}</strong> within <strong>48 hours</strong> with
            a personalised quote and next steps.
          </p>
          <div
            className="rounded-2xl p-5 mb-8 text-left"
            style={{ backgroundColor: "var(--color-light)" }}
          >
            <h3 className="font-medium mb-3" style={{ color: "var(--color-dark)" }}>
              Your Request Summary
            </h3>
            <div className="space-y-2 text-sm" style={{ color: "var(--color-body)" }}>
              <div><strong>Product:</strong> {form.productType}</div>
              <div><strong>Budget:</strong> {form.budget || "Not specified"}</div>
              <div><strong>Deadline:</strong> {form.deadline || "Flexible"}</div>
            </div>
          </div>
          <a href="/products" className="btn-primary">
            Browse the Shop
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section
        className="pt-28 pb-16 px-4 sm:px-6 text-center"
        style={{
          background: "linear-gradient(135deg, var(--color-off-white) 0%, var(--color-light) 100%)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              backgroundColor: "var(--color-pink-soft)",
              color: "var(--color-pink)",
            }}
          >
            <Sparkles size={14} /> Commission Your Unique Piece
          </div>
          <h1 className="section-title mb-5">
            Your vision,
            <br />
            <span className="gradient-text">Pradnya&apos;s brushstrokes</span>
          </h1>
          <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
            Every custom order is a collaboration. Share your idea — a photo,
            a feeling, a memory — and Pradnya will craft something uniquely
            yours.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section
        className="py-16 px-4 sm:px-6"
        style={{ background: "linear-gradient(135deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="text-center">
                <div
                  className="font-serif text-4xl font-bold mb-3"
                  style={{
                    background: i % 2 === 0
                      ? "linear-gradient(135deg, var(--color-pink-light), var(--color-lavender-light))"
                      : "linear-gradient(135deg, var(--color-teal-light), var(--color-lavender-light))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {step.step}
                </div>
                <h3 className="font-serif text-base font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-subtitle">The Details</span>
          <h2 className="section-title">Tell Pradnya your vision</h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl p-8 md:p-10"
          style={{ backgroundColor: "white", boxShadow: "var(--shadow-card-hover)" }}
        >
          {/* Contact */}
          <div className="mb-8">
            <h3
              className="font-serif text-xl font-semibold mb-5 flex items-center gap-2"
              style={{ color: "var(--color-dark)" }}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-sm text-white font-bold"
                style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
              >
                1
              </span>
              Your Contact Details
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">
                  Full Name <span style={{ color: "var(--color-pink)" }}>*</span>
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="input-field"
                />
              </div>
              <div>
                <label className="label">
                  Email Address <span style={{ color: "var(--color-pink)" }}>*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="input-field"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Phone Number</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="mb-8">
            <h3
              className="font-serif text-xl font-semibold mb-5 flex items-center gap-2"
              style={{ color: "var(--color-dark)" }}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-sm text-white font-bold"
                style={{ background: "linear-gradient(135deg, var(--color-teal), var(--color-lavender))" }}
              >
                2
              </span>
              The Art You Want
            </h3>
            <div className="space-y-4">
              <div>
                <label className="label">
                  Product Type <span style={{ color: "var(--color-pink)" }}>*</span>
                </label>
                <select
                  name="productType"
                  value={form.productType}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="">Select a product type...</option>
                  {productTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">
                  Describe Your Vision <span style={{ color: "var(--color-pink)" }}>*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  required
                  placeholder="Tell Pradnya everything! What colours, themes, styles or emotions do you want? Is this a gift? What's the occasion? The more detail, the better..."
                  className="input-field resize-none"
                />
              </div>

              <div
                className="border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all"
                style={{ borderColor: "var(--color-light-gray)" }}
              >
                <Upload
                  size={24}
                  className="mx-auto mb-2"
                  style={{ color: "var(--color-mid-gray)" }}
                />
                <p className="text-sm font-medium" style={{ color: "var(--color-body)" }}>
                  Attach reference images
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--color-mid-gray)" }}>
                  (Email them to hello@creativeartground.com with subject: Custom Order)
                </p>
              </div>
            </div>
          </div>

          {/* Budget & Timeline */}
          <div className="mb-8">
            <h3
              className="font-serif text-xl font-semibold mb-5 flex items-center gap-2"
              style={{ color: "var(--color-dark)" }}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-sm text-white font-bold"
                style={{ background: "linear-gradient(135deg, var(--color-lavender), var(--color-pink))" }}
              >
                3
              </span>
              Budget &amp; Timeline
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Budget Range</label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Select budget range...</option>
                  {budgetRanges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} />
                    Needed by (Date)
                  </span>
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="input-field"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div
            className="p-4 rounded-2xl mb-6 text-sm leading-relaxed"
            style={{
              backgroundColor: "var(--color-pink-soft)",
              color: "var(--color-body)",
            }}
          >
            <strong style={{ color: "var(--color-pink)" }}>What happens next?</strong>{" "}
            Pradnya personally reviews every request. You&apos;ll receive an
            email within <strong>48 hours</strong> confirming whether the order
            can be fulfilled, along with a quote and timeline.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full justify-center text-base py-4"
          >
            {submitting ? (
              <>
                <div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} /> Submit Custom Order Request
              </>
            )}
          </button>
        </form>

        {/* Info cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {[
            {
              icon: Clock,
              title: "48-hour Response",
              desc: "Pradnya replies to every request personally.",
              color: "var(--color-teal)",
            },
            {
              icon: Brush,
              title: "10-15 Day Creation",
              desc: "Custom pieces take time — quality is never rushed.",
              color: "var(--color-pink)",
            },
            {
              icon: Sparkles,
              title: "100% Unique",
              desc: "Every custom piece is one of a kind, made just for you.",
              color: "var(--color-lavender)",
            },
          ].map((info) => (
            <div
              key={info.title}
              className="rounded-2xl p-5 text-center"
              style={{ backgroundColor: "var(--color-light)", boxShadow: "var(--shadow-card)" }}
            >
              <info.icon
                size={22}
                className="mx-auto mb-3"
                style={{ color: info.color }}
              />
              <h4
                className="font-medium text-sm mb-1"
                style={{ color: "var(--color-dark)" }}
              >
                {info.title}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: "var(--color-body)" }}>
                {info.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
