import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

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

export const metadata: Metadata = {
  title: "Contact Us — Creative Art Ground",
  description:
    "Get in touch with Pradnya Barwade at Creative Art Ground. Reach out for orders, questions, custom commissions, or just to say hello!",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@creativeartground.com",
    href: "mailto:hello@creativeartground.com",
    color: "var(--color-pink)",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    color: "var(--color-teal)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    href: null,
    color: "var(--color-lavender)",
  },
  {
    icon: Clock,
    label: "Studio Hours",
    value: "Mon–Sat, 10am – 7pm IST",
    href: null,
    color: "var(--color-teal)",
  },
];

export default function ContactPage() {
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
          <span className="section-subtitle">Let&apos;s Connect</span>
          <h1 className="section-title mb-5">Say Hello!</h1>
          <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
            Whether you have a question about an order, a custom commission
            idea, or just want to chat about art — Pradnya would love to hear
            from you.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <div>
            <h2
              className="font-serif text-2xl font-semibold mb-8"
              style={{ color: "var(--color-dark)" }}
            >
              Contact Information
            </h2>
            <div className="space-y-5 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--color-light)" }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider mb-0.5" style={{ color: "var(--color-body)" }}>
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium transition-colors"
                        style={{ color: "var(--color-dark)" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-medium" style={{ color: "var(--color-dark)" }}>
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <h3
              className="font-serif text-lg font-semibold mb-4"
              style={{ color: "var(--color-dark)" }}
            >
              Follow Along
            </h3>
            <div className="flex gap-3 mb-10">
              <a
                href="https://instagram.com/creativeartground"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all hover:scale-105"
                style={{ backgroundColor: "var(--color-pink-soft)", color: "var(--color-pink)" }}
              >
                <InstagramIcon size={16} /> Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all hover:scale-105"
                style={{ backgroundColor: "var(--color-teal-soft)", color: "var(--color-teal)" }}
              >
                <FacebookIcon size={16} /> Facebook
              </a>
            </div>

            {/* FAQ */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4" style={{ color: "var(--color-dark)" }}>
                Quick Answers
              </h3>
              <div className="space-y-3">
                {[
                  {
                    q: "How long does shipping take?",
                    a: "Standard products ship in 5-10 working days. Custom orders take 10-15 working days.",
                  },
                  {
                    q: "Do you ship internationally?",
                    a: "Currently we ship across India. International shipping is available on request.",
                  },
                  {
                    q: "Can I request a custom design?",
                    a: "Absolutely! Use the Custom Order page to share your vision with Pradnya.",
                  },
                  {
                    q: "What if I'm not happy with my order?",
                    a: "Reach out within 7 days of receiving your order. We'll make it right.",
                  },
                ].map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl p-4"
                    style={{ backgroundColor: "var(--color-light)" }}
                  >
                    <h4 className="font-medium text-sm mb-1" style={{ color: "var(--color-dark)" }}>
                      {faq.q}
                    </h4>
                    <p className="text-sm" style={{ color: "var(--color-body)" }}>
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </>
  );
}
