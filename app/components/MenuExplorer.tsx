"use client";

import { useMemo, useState } from "react";
import type { MenuItem, MenuCategory } from "../lib/menuData";
import { CATEGORIES } from "../lib/menuData";
import MenuCard from "./MenuCard";

type Filter = "All" | MenuCategory;

export default function MenuExplorer({ items }: { items: MenuItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const matchesCat = filter === "All" ? true : it.category === filter;
      const matchesQ =
        q.length === 0
          ? true
          : it.name.toLowerCase().includes(q) ||
            it.description.toLowerCase().includes(q) ||
            it.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [items, filter, query]);

  const filters: Filter[] = ["All", ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="relative w-full md:max-w-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes, ingredients, tags..."
            className="w-full pl-11 pr-4 py-3 bg-white rounded-full shadow-sm border border-line focus:border-brand focus:ring-4 focus:ring-brand/15 outline-none transition text-sm text-ink placeholder:text-muted"
          />
        </div>
        <div className="text-sm text-muted">
          Showing <span className="font-bold text-ink">{filtered.length}</span>{" "}
          of {items.length} dishes
        </div>
      </div>

      <div className="no-scrollbar -mx-4 px-4 mb-12 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {filters.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-brand text-white shadow-md shadow-amber-200 scale-105"
                    : "bg-white text-ink-soft hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 animate-(--animate-fade-in)">
          <div className="text-6xl mb-4">🔎</div>
          <h3 className="font-display text-2xl font-bold">No dishes found</h3>
          <p className="text-muted mt-2">
            Try adjusting your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 gap-y-24 pt-20">
          {filtered.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
