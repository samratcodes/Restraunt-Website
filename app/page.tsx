import Image from "next/image";
import Link from "next/link";
import { getPopularItems } from "./lib/menu";
import MenuCard from "./components/MenuCard";
import Reveal from "./components/Reveal";

export default async function Home() {
  const popular = await getPopularItems(4);

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative">
        <div className="container mx-auto px-4 pt-10 pb-24 md:pt-16 md:pb-32 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          <div className="relative z-10">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm text-xs font-semibold text-brand-strong">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-(--animate-pulse-soft)" />
                Now open · Fresh every day
              </span>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="mt-5 font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-ink">
                Taste the <span className="text-gradient">art</span> of
                <br />
                handcrafted food.
              </h1>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-6 text-ink-soft text-lg max-w-lg">
                From wood-fired pizzas to silky pastas and decadent desserts —
                every plate at Bites is a celebration of fresh ingredients and
                bold flavor.
              </p>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/menu"
                  className="group relative inline-flex items-center gap-2 bg-brand hover:bg-brand-strong text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-amber-200/70 hover:-translate-y-0.5 transition"
                >
                  Explore the Menu
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 group-hover:translate-x-1 transition"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <button className="inline-flex items-center gap-2 bg-white text-ink hover:bg-bg-soft px-7 py-3.5 rounded-full font-semibold border border-line transition hover:-translate-y-0.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-brand"
                  >
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Reserve a Table
                </button>
              </div>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-10 flex items-center gap-6 text-sm">
                <Stat number="120+" label="Signature Dishes" />
                <div className="h-10 w-px bg-line" />
                <Stat number="15k+" label="Happy Guests" />
                <div className="h-10 w-px bg-line" />
                <Stat number="4.9★" label="Avg. Rating" />
              </div>
            </Reveal>
          </div>

          {/* Hero image stack */}
          <div className="relative flex justify-center md:justify-end">
            <div className="absolute w-[420px] h-[420px] rounded-full glow-ring blur-2xl" />
            <div className="absolute w-[380px] h-[380px] rounded-full border-2 border-dashed border-brand/30 animate-(--animate-spin-slow)" />
            <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full overflow-hidden shadow-2xl animate-(--animate-float)">
              <Image
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
                alt="Signature dish"
                fill
                priority
                sizes="(min-width: 768px) 420px, 340px"
                className="object-cover"
              />
            </div>

            <FloatingBadge
              className="absolute -left-2 md:left-4 top-8 animate-(--animate-float)"
              style={{ animationDelay: "0.6s" }}
              icon="🔥"
              title="Wood-fired"
              subtitle="Stone oven cooked"
            />
            <FloatingBadge
              className="absolute right-0 md:-right-2 bottom-10 animate-(--animate-float)"
              style={{ animationDelay: "1.4s" }}
              icon="⏱️"
              title="30 min delivery"
              subtitle="Fast & hot"
            />
            <FloatingBadge
              className="absolute left-1/2 -translate-x-1/2 -bottom-2 animate-(--animate-float)"
              style={{ animationDelay: "0.2s" }}
              icon="⭐"
              title="4.9 / 5"
              subtitle="Loved by 15k+"
            />
          </div>
        </div>

        {/* Marquee strip */}
        <div className="bg-[#1a1208] text-amber-50 py-4 overflow-hidden border-y border-amber-50/10">
          <div className="flex gap-12 whitespace-nowrap animate-(--animate-marquee) font-display text-xl">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-12 shrink-0">
                {[
                  "Fresh Pasta",
                  "Wood-fired Pizza",
                  "Hand-cut Steaks",
                  "Garden Salads",
                  "Artisan Desserts",
                  "Craft Drinks",
                  "Locally Sourced",
                  "Made With Love",
                ].map((w) => (
                  <span key={w} className="flex items-center gap-12">
                    <span>{w}</span>
                    <span className="text-brand">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section id="popular" className="container mx-auto px-4 py-24">
        <Reveal className="text-center max-w-2xl mx-auto mb-4">
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
            Crowd favorites
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-ink">
            Most Loved Dishes
          </h2>
          <div className="shimmer-bar mx-auto mt-4" />
          <p className="text-ink-soft mt-5">
            Hand-picked from our menu — the dishes our guests can&apos;t stop
            ordering.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-24 pt-20">
          {popular.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all"
          >
            View the full menu
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="container mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-brand-soft -z-10 rotate-2" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
            <Image
              src="https://images.pexels.com/photos/3298687/pexels-photo-3298687.jpeg"
              alt="Our chef preparing dishes"
              width={640}
              height={720}
              className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-3 animate-(--animate-float)">
            <div className="grid place-items-center w-12 h-12 rounded-full bg-brand-soft text-brand">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <div className="font-display text-xl font-bold leading-none">
                12+
              </div>
              <div className="text-xs text-muted">Years of craft</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
            Why Bites
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 leading-tight">
            More than a meal —
            <br />
            an experience.
          </h2>
          <p className="text-ink-soft mt-6 max-w-md">
            From the first sip to the last bite, every detail is intentional.
            Warm lighting, attentive service, and food that feels like home.
          </p>

          <ul className="grid grid-cols-2 gap-4 mt-8">
            {[
              { icon: "🥗", label: "Farm-fresh ingredients" },
              { icon: "👨‍🍳", label: "Award-winning chefs" },
              { icon: "🚚", label: "Free local delivery" },
              { icon: "🪑", label: "Easy reservations" },
              { icon: "♻️", label: "Eco-friendly packaging" },
              { icon: "💛", label: "Cooked with love" },
            ].map((s, i) => (
              <li
                key={s.label}
                className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="text-2xl">{s.icon}</span>
                <span className="text-sm font-medium text-ink">{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-24">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
            Guest stories
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">
            What our guests say
          </h2>
          <div className="shimmer-bar mx-auto mt-4" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Aisha R.",
              role: "Food blogger",
              quote:
                "The truffle pasta was a revelation. Cozy interior, attentive service, and a wine list that surprised me.",
              avatar:
                "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
            },
            {
              name: "Marcus L.",
              role: "Local guide",
              quote:
                "Best wood-fired pizza in the city. The crust is light, the toppings are fresh — we're regulars now.",
              avatar:
                "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
            },
            {
              name: "Priya S.",
              role: "Returning guest",
              quote:
                "From the moment you walk in, you feel welcomed. The lava cake is dangerously good. 10/10!",
              avatar:
                "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
            },
          ].map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <div className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-brand-soft">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-ink">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
                <span
                  className="stars"
                  style={{ ["--pct" as string]: `100%` }}
                  aria-label="5 out of 5"
                />
                <p className="text-ink-soft mt-3 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand to-brand-strong text-white p-10 md:p-16 shadow-2xl">
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white/10 animate-(--animate-float-slow)" />
            <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full bg-white/5 animate-(--animate-float-slow)" />
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-3xl md:text-5xl font-bold leading-tight">
                  Hungry? Your table
                  <br />
                  is waiting.
                </h3>
                <p className="mt-4 text-white/85 max-w-md">
                  Order online for pickup or delivery, or reserve a table for a
                  cozy night out.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link
                  href="/menu"
                  className="bg-white text-brand-strong px-7 py-3.5 rounded-full font-semibold shadow hover:-translate-y-0.5 transition"
                >
                  Order Online
                </Link>
                <button className="bg-white/10 text-white border border-white/30 px-7 py-3.5 rounded-full font-semibold backdrop-blur hover:bg-white/20 transition hover:-translate-y-0.5">
                  Book a Table
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-ink">{number}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  );
}

function FloatingBadge({
  icon,
  title,
  subtitle,
  className = "",
  style,
}: {
  icon: string;
  title: string;
  subtitle: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`glass rounded-2xl p-3 pr-5 shadow-xl flex items-center gap-3 ${className}`}
      style={style}
    >
      <div className="grid place-items-center w-10 h-10 rounded-xl bg-brand-soft text-xl">
        {icon}
      </div>
      <div>
        <div className="text-sm font-bold text-ink leading-none">{title}</div>
        <div className="text-[11px] text-muted mt-1">{subtitle}</div>
      </div>
    </div>
  );
}
