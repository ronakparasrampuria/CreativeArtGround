import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Art Gallery — Creative Art Ground",
  description:
    "Browse the Creative Art Ground gallery — a showcase of handpainted tote bags, stone art, Spotify plaques, greeting cards and more by Pradnya Barwade.",
};

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&q=80",
    alt: "Abstract painting in warm tones",
    category: "Paintings",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&q=80",
    alt: "Hand-painted botanical tote bag",
    category: "Tote Bags",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=800&auto=format&q=80",
    alt: "Mandala painted stone",
    category: "Stone Art",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&auto=format&q=80",
    alt: "Watercolour bookmarks",
    category: "Bookmarks",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&q=80",
    alt: "Hand-painted greeting card",
    category: "Greeting Cards",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&auto=format&q=80",
    alt: "Spotify plaque canvas",
    category: "Spotify Plaques",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&auto=format&q=80",
    alt: "3D resin fridge magnets with flowers",
    category: "Fridge Magnets",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&q=80",
    alt: "Artist at work in studio",
    category: "Behind the Scenes",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1501472312651-726afe119ff1?w=800&auto=format&q=80",
    alt: "Colourful art pieces",
    category: "Paintings",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800&auto=format&q=80",
    alt: "Bokeh light art photography",
    category: "Behind the Scenes",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&q=80",
    alt: "Mandala tote bag detail",
    category: "Tote Bags",
    size: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1549740425-5e9ed4d8cd34?w=800&auto=format&q=80",
    alt: "Painted pebbles collection",
    category: "Stone Art",
    size: "wide",
  },
];

const galleryCategories = [
  "All",
  "Tote Bags",
  "Bookmarks",
  "Greeting Cards",
  "Stone Art",
  "Fridge Magnets",
  "Spotify Plaques",
  "Paintings",
  "Behind the Scenes",
];

export default function GalleryPage() {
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
          <span className="section-subtitle">The Gallery</span>
          <h1 className="section-title mb-5">Art in Every Corner</h1>
          <p className="leading-relaxed" style={{ color: "var(--color-body)" }}>
            A glimpse into the world of Creative Art Ground — each image a
            story, each piece made with intention and joy.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {galleryCategories.map((cat, i) => (
            <span
              key={cat}
              className="px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all"
              style={{
                background: i === 0
                  ? "linear-gradient(135deg, var(--color-pink), var(--color-lavender))"
                  : "var(--color-light)",
                color: i === 0 ? "white" : "var(--color-body)",
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                aspectRatio: img.size === "tall" ? "2/3" : img.size === "wide" ? "4/3" : "1/1",
                marginBottom: "1rem",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={img.size === "tall" ? 900 : img.size === "wide" ? 450 : 600}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-start justify-end p-4"
                style={{
                  background: "linear-gradient(to top, rgba(26,16,40,0.80) 0%, transparent 60%)",
                }}
              >
                <span className="tag text-white text-xs" style={{ backgroundColor: "rgba(196,23,122,0.75)" }}>
                  {img.category}
                </span>
                <p className="text-white text-sm mt-1.5 font-medium leading-snug">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram CTA */}
      <section
        className="py-20 px-4 sm:px-6 text-center"
        style={{ background: "linear-gradient(135deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)" }}
      >
        <div className="max-w-lg mx-auto">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{
              background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
            }}
          >
            <svg width="30" height="30" fill="white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>
          <h2 className="section-title mb-4 text-white">Follow the Journey</h2>
          <p className="leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            See new creations, behind-the-scenes moments, and art in progress
            on Instagram. Tag us in your photos!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://instagram.com/creativeartground"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              @creativeartground
            </a>
            <Link href="/products" className="btn-teal">
              Shop the Art <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
