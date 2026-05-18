"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1800&auto=format&q=85",
    badge: "✦ Handcrafted with love in Pune, India",
    headline: ["Art that tells", "your story"],
    highlightLine: 1,
    description:
      "Hand-painted tote bags, stone art, Spotify plaques, greeting cards and more — each piece crafted by Pradnya Barwade, made to cherish.",
    cta: { label: "Shop Now", href: "/products" },
    ctaSecondary: { label: "Custom Order ✦", href: "/custom-order" },
    overlay:
      "linear-gradient(135deg, rgba(26,16,40,0.88) 0%, rgba(196,23,122,0.38) 60%, rgba(26,16,40,0.78) 100%)",
    gradient: "linear-gradient(135deg, var(--color-teal-light), var(--color-lavender-light), var(--color-pink-light))",
  },
  {
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&q=85",
    badge: "★ Bestselling Collection",
    headline: ["Hand-painted", "Tote Bags"],
    highlightLine: 1,
    description:
      "Carry art wherever you go. Each tote bag is hand-painted with vibrant colours, unique patterns, and a story only yours can tell.",
    cta: { label: "Shop Tote Bags", href: "/products?category=Tote+Bags" },
    ctaSecondary: { label: "See the Gallery", href: "/gallery" },
    overlay:
      "linear-gradient(135deg, rgba(26,16,40,0.90) 0%, rgba(0,155,173,0.32) 60%, rgba(26,16,40,0.80) 100%)",
    gradient: "linear-gradient(135deg, var(--color-teal-light), var(--color-lavender-light))",
  },
  {
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1800&auto=format&q=85",
    badge: "♫ For music lovers",
    headline: ["Spotify", "Plaques"],
    highlightLine: 0,
    description:
      "Capture the song that defines your relationship, memory, or moment. Beautifully framed and ready to gift.",
    cta: { label: "Shop Plaques", href: "/products?category=Spotify+Plaques" },
    ctaSecondary: { label: "Custom Order", href: "/custom-order" },
    overlay:
      "linear-gradient(135deg, rgba(26,16,40,0.90) 0%, rgba(160,120,192,0.35) 60%, rgba(26,16,40,0.80) 100%)",
    gradient: "linear-gradient(135deg, var(--color-lavender-light), var(--color-pink-light))",
  },
  {
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1800&auto=format&q=85",
    badge: "🎨 Nature meets art",
    headline: ["Stone Art &", "Unique Gifts"],
    highlightLine: 0,
    description:
      "Transformed from ordinary pebbles into extraordinary art. Each stone is individually painted — no two are ever the same.",
    cta: { label: "Shop Stone Art", href: "/products?category=Stone+Art" },
    ctaSecondary: { label: "Commission Yours", href: "/custom-order" },
    overlay:
      "linear-gradient(135deg, rgba(26,16,40,0.88) 0%, rgba(196,23,122,0.30) 55%, rgba(0,155,173,0.28) 100%)",
    gradient: "linear-gradient(135deg, var(--color-pink-light), var(--color-teal-light))",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative w-full" style={{ height: "100svh", minHeight: 600 }}>
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true, dynamicBullets: false }}
        navigation
        loop
        speed={900}
        style={{ width: "100%", height: "100%" }}
        className="hero-swiper"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            {/* Background image */}
            <div
              className="absolute inset-0 bg-center bg-cover"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />
            {/* Overlay */}
            <div className="absolute inset-0" style={{ background: slide.overlay }} />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
              <div className="max-w-5xl mx-auto">
                {/* Badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20"
                  style={{ backgroundColor: "rgba(255,255,255,0.10)", backdropFilter: "blur(8px)" }}
                >
                  {slide.badge}
                </div>

                {/* Headline */}
                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] mb-6">
                  {slide.headline.map((line, li) =>
                    li === slide.highlightLine ? (
                      <span
                        key={li}
                        className="block"
                        style={{
                          background: slide.gradient,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {line}
                      </span>
                    ) : (
                      <span key={li} className="block text-white">
                        {line}
                      </span>
                    )
                  )}
                </h1>

                {/* Description */}
                <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={slide.cta.href} className="btn-primary text-base px-8 py-4">
                    {slide.cta.label} <ArrowRight size={18} />
                  </Link>
                  <Link
                    href={slide.ctaSecondary.href}
                    className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-full transition-all hover:bg-white/10"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none">
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
      </div>

      <style>{`
        .hero-swiper .swiper-pagination {
          bottom: 32px;
        }
        .hero-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255,255,255,0.5);
          opacity: 1;
          transition: all 0.3s;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 4px;
          background: var(--color-pink);
        }
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1.5px solid rgba(255,255,255,0.2);
          color: white;
          transition: all 0.3s;
        }
        .hero-swiper .swiper-button-next:hover,
        .hero-swiper .swiper-button-prev:hover {
          background: rgba(196,23,122,0.5);
          border-color: rgba(196,23,122,0.6);
        }
        .hero-swiper .swiper-button-next::after,
        .hero-swiper .swiper-button-prev::after {
          font-size: 16px;
          font-weight: 700;
        }
      `}</style>
    </section>
  );
}
