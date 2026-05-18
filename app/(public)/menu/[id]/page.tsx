import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMenuItem, getRelatedItems } from "../../../lib/menu";
import AddToCartButton from "../../../components/AddToCartButton";
import MenuCard from "../../../components/MenuCard";
import Reveal from "../../../components/Reveal";

export default async function MenuDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getMenuItem(parseInt(id, 10));

  if (!item) notFound();

  const related = await getRelatedItems(item, 3);

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="container mx-auto max-w-6xl">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-ink-soft hover:text-brand transition mb-8 group"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 group-hover:-translate-x-1 transition"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to menu
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 rounded-[2.5rem] bg-brand-soft rotate-3 -z-10" />
              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl group">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[1500ms]"
                />
                {item.popular && (
                  <span className="absolute top-5 left-5 text-xs font-bold uppercase tracking-wider bg-white text-brand px-3 py-1.5 rounded-full shadow animate-(--animate-pulse-soft)">
                    ★ Bestseller
                  </span>
                )}
              </div>

              <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
                <Spec icon="⏱️" label="Prep" value={item.prepTime} />
                <Spec icon="🔥" label="Calories" value={`${item.calories}`} />
                <Spec icon="⭐" label="Rating" value={item.rating.toFixed(1)} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
              {item.category}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold mt-3 leading-tight text-ink">
              {item.name}
            </h1>

            <div className="flex items-center gap-2 mt-3">
              <span
                className="stars"
                style={{ ["--pct" as string]: `${(item.rating / 5) * 100}%` }}
              />
              <span className="text-sm text-ink-soft font-medium">
                {item.rating.toFixed(1)} · 240+ reviews
              </span>
            </div>

            <p className="text-ink-soft mt-6 text-lg leading-relaxed">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-bg-soft text-ink-soft text-xs font-medium border border-line"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex items-end gap-4 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted">
                  Price
                </div>
                <div className="font-display text-5xl font-bold text-brand">
                  ${item.price.toFixed(2)}
                </div>
              </div>
              <div className="flex-1 min-w-[200px] flex gap-3">
                <AddToCartButton item={item} variant="wide" className="flex-1" />
                <Link
                  href="/menu"
                  className="bg-white border border-line text-ink hover:bg-bg-soft px-6 py-3.5 rounded-full font-semibold transition hover:-translate-y-0.5"
                >
                  Continue
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <section className="mt-32">
            <Reveal className="text-center max-w-2xl mx-auto mb-4">
              <p className="text-xs uppercase tracking-[0.3em] text-brand font-semibold">
                You might also like
              </p>
              <h2 className="font-display text-4xl font-bold mt-3">
                More from {item.category}
              </h2>
              <div className="shimmer-bar mx-auto mt-4" />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-24 pt-20">
              {related.map((r, i) => (
                <MenuCard key={r.id} item={r} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl py-3 px-4 text-center shadow-lg">
      <div className="text-xl">{icon}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted mt-1">
        {label}
      </div>
      <div className="font-bold text-ink text-sm mt-0.5">{value}</div>
    </div>
  );
}
