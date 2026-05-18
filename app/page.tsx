import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Sparkles, Package, Brush, Award } from "lucide-react";
import { products, testimonials, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";

const featuredProducts = products.filter((p) => p.isBestseller).slice(0, 4);
const newProducts = products.filter((p) => p.isNew).slice(0, 3);

const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "1200+", label: "Pieces Created" },
  { value: "6+", label: "Product Categories" },
  { value: "5★", label: "Average Rating" },
];

const features = [
  {
    icon: Brush,
    title: "100% Handcrafted",
    desc: "Every piece is painted, assembled, and finished by hand — no mass production, ever.",
  },
  {
    icon: Sparkles,
    title: "Truly Unique",
    desc: "No two pieces are identical. You receive art that is genuinely one-of-a-kind.",
  },
  {
    icon: Package,
    title: "Thoughtful Packaging",
    desc: "Carefully wrapped in eco-friendly materials so your art arrives in perfect condition.",
  },
  {
    icon: Award,
    title: "Custom Commissions",
    desc: "Have a vision? Share it with Pradnya and she'll bring it to life just for you.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero Slider ───────────────────────────────────────── */}
      <HeroSlider />

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section
        className="py-12"
        style={{ background: "linear-gradient(90deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-serif text-4xl font-bold"
                  style={{
                    background: i % 2 === 0
                      ? "linear-gradient(135deg, var(--color-teal-light), var(--color-lavender-light))"
                      : "linear-gradient(135deg, var(--color-pink-light), var(--color-lavender-light))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-white/65 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Preview ─────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded-3xl"
              style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
            />
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&q=85"
                alt="Pradnya Barwade — Artist"
                fill
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-6 -right-6 rounded-2xl p-5 shadow-xl"
              style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
            >
              <div className="font-serif text-3xl font-bold text-white">6+</div>
              <div className="text-white/85 text-sm">Years of artistry</div>
            </div>
          </div>

          <div>
            <span className="section-subtitle">The Artist</span>
            <h2 className="section-title mb-6">
              Meet Pradnya
              <br />
              <span className="gradient-text">Barwade</span>
            </h2>
            <div className="space-y-4 mb-8">
              <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
                Hello! I&apos;m Pradnya, a self-taught artist from Pune who
                found her calling in the quiet ritual of painting. What started
                as a weekend hobby has grown into Creative Art Ground — a space
                where art meets heart.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
                I believe every handmade piece carries a little bit of the
                maker&apos;s soul. Whether it&apos;s a painted stone, a
                personalised tote bag, or a Spotify plaque for your favourite
                song — each creation is made with intention, patience, and joy.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mb-8">
              {["Watercolour", "Mandala", "Resin Art", "Stone Painting", "Fabric Art"].map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
            <Link href="/about" className="btn-outline">
              Read My Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────── */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-subtitle">Our Collection</span>
            <h2 className="section-title mb-4">Bestselling Pieces</h2>
            <p className="max-w-xl mx-auto" style={{ color: "var(--color-body)" }}>
              The most-loved creations from Creative Art Ground — each with
              hundreds of happy homes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products" className="btn-outline">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle">Browse by Category</span>
          <h2 className="section-title">Find your perfect piece</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.slice(1).map((cat, i) => {
            const catImages = [
              "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&q=70",
              "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&auto=format&q=70",
              "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&q=70",
              "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=400&auto=format&q=70",
              "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&auto=format&q=70",
              "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&auto=format&q=70",
            ];
            return (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Image
                  src={catImages[i]}
                  alt={cat}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, 200px"
                />
                <div
                  className="absolute inset-0 flex items-end p-3"
                  style={{
                    background: "linear-gradient(to top, rgba(26,16,40,0.85) 0%, transparent 60%)",
                  }}
                >
                  <span className="text-white text-xs font-semibold leading-tight">{cat}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Custom Order CTA ──────────────────────────────────── */}
      <section
        className="relative py-24 px-4 sm:px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, var(--color-teal) 0%, transparent 50%), radial-gradient(circle at 80% 50%, var(--color-pink) 0%, transparent 50%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
            style={{ backgroundColor: "rgba(196,23,122,0.2)", color: "var(--color-pink-light)" }}
          >
            Commission Your Art
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-semibold mb-6">
            Have a vision in mind?
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-10">
            Share your idea with Pradnya — a photo, a feeling, a memory — and
            she&apos;ll craft something uniquely yours. Custom orders for
            weddings, birthdays, anniversaries, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/custom-order" className="btn-primary text-base px-8 py-4">
              Start Your Custom Order <ArrowRight size={18} />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 border-2 border-white/40 text-white/90 font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all"
            >
              See Past Work
            </Link>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ──────────────────────────────────────── */}
      {newProducts.length > 0 && (
        <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="section-subtitle">Fresh from the Studio</span>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link
              href="/products?filter=new"
              className="hidden sm:flex items-center gap-1 text-sm font-medium hover:underline"
              style={{ color: "var(--color-pink)" }}
            >
              See all new <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* ── Why Choose Us ─────────────────────────────────────── */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-subtitle">Why Creative Art Ground</span>
            <h2 className="section-title">Art with a difference</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <div
                key={feat.title}
                className="rounded-2xl p-7 text-center transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{
                    background: i % 2 === 0
                      ? "linear-gradient(135deg, var(--color-pink-soft), var(--color-pink-soft))"
                      : "linear-gradient(135deg, var(--color-teal-soft), var(--color-lavender-soft))",
                  }}
                >
                  <feat.icon
                    size={26}
                    style={{ color: i % 2 === 0 ? "var(--color-pink)" : "var(--color-teal)" }}
                  />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-3" style={{ color: "var(--color-dark)" }}>
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-body)" }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle">Customer Stories</span>
          <h2 className="section-title">Words that warm the heart</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="rounded-2xl p-7 flex flex-col gap-4"
              style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < review.rating ? "var(--color-teal)" : "none"}
                    style={{ color: i < review.rating ? "var(--color-teal)" : "var(--color-light-gray)" }}
                  />
                ))}
              </div>
              <p
                className="text-sm leading-relaxed flex-1 italic"
                style={{ color: "var(--color-body)" }}
              >
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "var(--color-light-gray)" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
                >
                  {review.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: "var(--color-dark)" }}>
                    {review.name}
                  </div>
                  {review.product && (
                    <div className="text-xs" style={{ color: "var(--color-body)" }}>
                      {review.product}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/products" className="btn-outline">
            Shop & Leave Your Review <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Gallery Preview ───────────────────────────────────── */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-subtitle">The Gallery</span>
            <h2 className="section-title">Art in every corner</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1501472312651-726afe119ff1?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&q=75",
              "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&auto=format&q=75",
            ].map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-2xl group"
                style={{ aspectRatio: i === 0 || i === 7 ? "1/1.5" : "1/1" }}
              >
                <Image
                  src={src}
                  alt={`Art piece ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  style={{ backgroundColor: "rgba(196,23,122,0.35)" }}
                >
                  <span className="text-white text-sm font-semibold">View Gallery</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/gallery" className="btn-primary">
              Explore Full Gallery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
