"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.", {
        style: { borderRadius: "12px" },
      });
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="rounded-3xl p-10 flex flex-col items-center justify-center text-center"
        style={{ backgroundColor: "white", boxShadow: "var(--shadow-card-hover)", minHeight: 400 }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
          style={{ background: "linear-gradient(135deg, var(--color-teal-soft), var(--color-lavender-soft))" }}
        >
          <CheckCircle size={36} style={{ color: "var(--color-teal)" }} />
        </div>
        <h3 className="font-serif text-2xl font-semibold mb-3" style={{ color: "var(--color-dark)" }}>
          Message Sent!
        </h3>
        <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
          Thank you, {form.name}! Pradnya will reply to{" "}
          <strong>{form.email}</strong> within 24-48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl p-8"
      style={{ backgroundColor: "white", boxShadow: "var(--shadow-card-hover)" }}
    >
      <h2
        className="font-serif text-2xl font-semibold mb-6"
        style={{ color: "var(--color-dark)" }}
      >
        Send a Message
      </h2>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">
              Name <span style={{ color: "var(--color-pink)" }}>*</span>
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
              Email <span style={{ color: "var(--color-pink)" }}>*</span>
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
        </div>
        <div>
          <label className="label">Subject</label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select a subject...</option>
            <option>Order Enquiry</option>
            <option>Custom Order</option>
            <option>Shipping Question</option>
            <option>Returns & Refunds</option>
            <option>Collaboration</option>
            <option>General Question</option>
          </select>
        </div>
        <div>
          <label className="label">
            Message <span style={{ color: "var(--color-pink)" }}>*</span>
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            required
            placeholder="Tell Pradnya what's on your mind..."
            className="input-field resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full justify-center text-base py-4"
        >
          {submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={18} /> Send Message
            </>
          )}
        </button>
      </div>
      <p className="text-xs text-center mt-4" style={{ color: "var(--color-body)" }}>
        We typically respond within 24-48 hours ✨
      </p>
    </form>
  );
}
