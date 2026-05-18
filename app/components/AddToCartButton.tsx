"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

interface Props {
  item: { id: number; name: string; price: number; imageUrl: string };
  variant?: "pill" | "wide" | "icon";
  className?: string;
  label?: string;
}

export default function AddToCartButton({
  item,
  variant = "pill",
  className = "",
  label,
}: Props) {
  const { add } = useCart();
  const [flash, setFlash] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add({ id: item.id, name: item.name, price: item.price, imageUrl: item.imageUrl });
    setFlash(true);
    setTimeout(() => setFlash(false), 600);
  };

  if (variant === "icon") {
    return (
      <button
        onClick={handleClick}
        aria-label="Add to cart"
        className={`relative grid place-items-center w-10 h-10 rounded-full bg-brand text-white shadow-md shadow-amber-200 hover:bg-brand-strong hover:-translate-y-0.5 active:scale-90 transition ${className}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`w-4 h-4 transition-transform ${flash ? "scale-125 rotate-90" : ""}`}
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        {flash && (
          <span className="absolute inset-0 rounded-full bg-white/40 animate-(--animate-pop)" />
        )}
      </button>
    );
  }

  const base =
    variant === "wide"
      ? "px-6 py-3.5 text-base"
      : "px-4 py-2 text-sm";

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden bg-brand text-white rounded-full font-semibold shadow-md shadow-amber-200 hover:bg-brand-strong hover:-translate-y-0.5 active:scale-95 transition ${base} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {flash ? (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 animate-(--animate-pop)"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Added
          </>
        ) : (
          <>{label ?? "Add to Cart"}</>
        )}
      </span>
      <span
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 ${
          flash ? "animate-(--animate-shimmer)" : ""
        }`}
      />
    </button>
  );
}
