import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Award, Brush, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Pradnya Barwade — The Artist Behind Creative Art Ground",
  description:
    "Meet Pradnya Barwade, a self-taught artist from Pune who creates unique handmade art pieces. Learn about her journey, inspiration, and artistic process.",
};

const timeline = [
  {
    year: "2018",
    title: "The First Brushstroke",
    desc: "Pradnya picked up a paintbrush for the first time during a stressful period, finding unexpected peace in the act of creating.",
  },
  {
    year: "2020",
    title: "Creative Art Ground is Born",
    desc: "After sharing her work on Instagram and receiving requests from friends and family, Pradnya launched Creative Art Ground officially.",
  },
  {
    year: "2021",
    title: "First 100 Customers",
    desc: "Word spread organically. Customers became advocates, and the studio grew through genuine love for the craft.",
  },
  {
    year: "2022",
    title: "Expanding the Collection",
    desc: "New mediums — resin, stone art, Spotify plaques — joined the lineup as Pradnya's curiosity and skill grew.",
  },
  {
    year: "2024",
    title: "500+ Happy Homes",
    desc: "Creative Art Ground has now placed art in hundreds of homes across India and beyond, each piece a little story.",
  },
];

const skills = [
  { name: "Watercolour Painting", level: 95 },
  { name: "Mandala Art", level: 92 },
  { name: "Fabric Painting", level: 88 },
  { name: "Resin Art", level: 85 },
  { name: "Stone Painting", level: 90 },
  { name: "Calligraphy", level: 78 },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 px-4 sm:px-6"
        style={{
          background: "linear-gradient(135deg, var(--color-off-white) 0%, var(--color-light) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-subtitle">The Story Behind the Art</span>
              <h1 className="section-title mb-6">
                Hello, I&apos;m Pradnya
                <br />
                <span className="gradient-text">Barwade</span>
              </h1>
              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: "var(--color-body)" }}
              >
                I&apos;m a self-taught artist from Pune, India, and the heart
                behind Creative Art Ground. Art found me when I needed it most
                — and I&apos;ve never looked back.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: "var(--color-body)" }}>
                I create handmade pieces that carry intention: painted tote
                bags that become daily companions, Spotify plaques that
                immortalise a song, stone art that brings stillness to a room.
                Every brushstroke is placed with care.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Pune, India", "Self-taught Artist", "6+ Years", "500+ Customers"].map(
                  (tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  )
                )}
              </div>
              <Link href="/products" className="btn-primary">
                See My Work <ArrowRight size={16} />
              </Link>
            </div>

            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl -translate-x-4 translate-y-4"
                style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
              />
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&auto=format&q=85"
                  alt="Pradnya Barwade in her studio"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div
                className="absolute -bottom-5 -left-5 rounded-2xl p-5 shadow-xl"
                style={{ backgroundColor: "white" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
                  >
                    <Heart size={18} style={{ color: "var(--color-pink)" }} />
                  </div>
                  <div>
                    <div
                      className="font-serif text-xl font-bold"
                      style={{ color: "var(--color-dark)" }}
                    >
                      1200+
                    </div>
                    <div className="text-xs" style={{ color: "var(--color-body)" }}>
                      Pieces made with love
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-20 px-4 sm:px-6"
        style={{ background: "linear-gradient(135deg, var(--color-dark) 0%, var(--color-dark-mid) 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: Heart,
                title: "Made with Love",
                desc: "Every piece is created with genuine care — not for speed or volume, but for meaning.",
                color: "var(--color-pink)",
              },
              {
                icon: Award,
                title: "Quality First",
                desc: "Only the finest materials — archival-quality paints, premium cotton, food-safe resin.",
                color: "var(--color-teal)",
              },
              {
                icon: Users,
                title: "Community",
                desc: "Art is for everyone. Workshops, custom commissions, and joy-sharing are part of who we are.",
                color: "var(--color-lavender)",
              },
            ].map((val) => (
              <div key={val.title} className="flex flex-col items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                >
                  <val.icon size={26} style={{ color: val.color }} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle">The Journey</span>
          <h2 className="section-title">How it all began</h2>
        </div>
        <div className="relative">
          <div
            className="absolute left-8 top-0 bottom-0 w-px md:left-1/2"
            style={{ background: "linear-gradient(to bottom, var(--color-pink), var(--color-lavender), var(--color-teal))" }}
          />
          <div className="space-y-12">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="md:w-1/2 flex flex-col pl-16 md:pl-0 md:items-end">
                  <div
                    className={`rounded-2xl p-6 shadow-md max-w-sm ${i % 2 !== 0 ? "md:mr-auto" : ""}`}
                    style={{ backgroundColor: "white", boxShadow: "var(--shadow-card)" }}
                  >
                    <span
                      className="font-serif text-3xl font-bold block mb-2 gradient-text"
                    >
                      {item.year}
                    </span>
                    <h3
                      className="font-serif text-lg font-semibold mb-2"
                      style={{ color: "var(--color-dark)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-body)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute left-5 top-6 w-6 h-6 rounded-full border-4 border-white shadow md:left-1/2 md:-translate-x-1/2"
                  style={{ background: "linear-gradient(135deg, var(--color-pink), var(--color-lavender))" }}
                />
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-subtitle">Artistry</span>
              <h2 className="section-title mb-6">Skills &amp; Mediums</h2>
              <p className="leading-relaxed mb-8" style={{ color: "var(--color-body)" }}>
                Over the years I&apos;ve explored many mediums — always learning,
                always experimenting. Here&apos;s where I feel most at home.
              </p>
              <Link href="/custom-order" className="btn-primary">
                Commission a Custom Piece <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium" style={{ color: "var(--color-dark)" }}>
                      {skill.name}
                    </span>
                    <span style={{ color: "var(--color-body)" }}>{skill.level}%</span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: "var(--color-light-gray)" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skill.level}%`,
                        background: "linear-gradient(90deg, var(--color-pink), var(--color-lavender), var(--color-teal))",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Images */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-subtitle">Behind the Scenes</span>
          <h2 className="section-title">Inside the Studio</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&q=75",
            "https://images.unsplash.com/photo-1501472312651-726afe119ff1?w=600&auto=format&q=75",
            "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&auto=format&q=75",
            "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=600&auto=format&q=75",
          ].map((src, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src={src}
                alt={`Studio image ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 sm:px-6 text-center"
        style={{ backgroundColor: "var(--color-light)" }}
      >
        <div className="max-w-xl mx-auto">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, var(--color-pink-soft), var(--color-lavender-soft))" }}
          >
            <Brush size={30} style={{ color: "var(--color-pink)" }} />
          </div>
          <h2 className="section-title mb-4">Ready to own a piece of this story?</h2>
          <p className="leading-relaxed mb-8" style={{ color: "var(--color-body)" }}>
            Browse the collection or reach out for a custom commission.
            Pradnya would love to create something just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary">
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline">
              Say Hello
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
