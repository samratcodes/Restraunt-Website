"use client";

import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "../lib/menuData";
import AddToCartButton from "./AddToCartButton";

interface Props {
  item: MenuItem;
  index?: number;
}

export default function MenuCard({ item, index = 0 }: Props) {
  return (
    <Link
      href={`/menu/${item.id}`}
      className="group relative block bg-white rounded-3xl p-4 pt-20 shadow-[0_8px_30px_-12px_rgba(120,53,15,0.18)] hover:shadow-[0_20px_50px_-20px_rgba(234,88,12,0.45)] transition-all duration-500 hover:-translate-y-1.5 animate-(--animate-fade-up)"
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full glow-ring blur-2xl opacity-70 group-hover:opacity-100 transition" />

      <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-36 h-36 rounded-full overflow-hidden ring-4 ring-white shadow-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>

      {item.popular && (
        <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-brand text-white px-2 py-1 rounded-full shadow animate-(--animate-pulse-soft)">
          ★ Popular
        </span>
      )}

      <div className="flex items-center justify-center gap-1 text-xs text-muted mb-2">
        <span
          className="stars"
          style={{ ["--pct" as string]: `${(item.rating / 5) * 100}%` }}
          aria-label={`${item.rating} out of 5`}
        />
        <span className="text-ink-soft font-medium">{item.rating.toFixed(1)}</span>
      </div>

      <h3 className="font-display text-xl font-bold text-center text-ink leading-tight">
        {item.name}
      </h3>

      <p className="mt-2 text-center text-sm text-ink-soft line-clamp-2 min-h-[40px]">
        {item.description}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted">
            Price
          </div>
          <div className="font-display text-2xl font-bold text-brand">
            ${item.price.toFixed(2)}
          </div>
        </div>

        <AddToCartButton item={item} variant="icon" />
      </div>
    </Link>
  );
}
