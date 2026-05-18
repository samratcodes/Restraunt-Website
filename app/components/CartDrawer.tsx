"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, isOpen, close, setQty, remove, subtotal, clear } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-[#fffdf6] shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Cart"
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-line">
          <div>
            <h2 className="font-display text-2xl font-bold">Your Cart</h2>
            <p className="text-xs text-muted">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={close}
            className="w-10 h-10 rounded-full bg-white shadow grid place-items-center hover:rotate-90 transition"
            aria-label="Close cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="thin-scroll overflow-y-auto h-[calc(100%-220px)] px-5 py-4 space-y-3">
          {items.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="text-6xl mb-3">🍽️</div>
              <p className="text-ink-soft">Your cart is empty.</p>
              <p className="text-xs text-muted mt-1">
                Add something delicious from the menu!
              </p>
            </div>
          )}

          {items.map((line) => (
            <div
              key={line.id}
              className="flex gap-3 bg-white rounded-2xl p-3 shadow-sm animate-(--animate-fade-up)"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                <Image
                  src={line.imageUrl}
                  alt={line.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <h3 className="font-semibold text-ink truncate">
                    {line.name}
                  </h3>
                  <button
                    aria-label="Remove"
                    onClick={() => remove(line.id)}
                    className="text-muted hover:text-brand transition"
                  >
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
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6" />
                    </svg>
                  </button>
                </div>
                <p className="text-brand font-bold mt-1">
                  ${(line.price * line.qty).toFixed(2)}
                </p>
                <div className="mt-2 inline-flex items-center gap-2 bg-bg-soft rounded-full p-1">
                  <button
                    onClick={() => setQty(line.id, line.qty - 1)}
                    className="w-7 h-7 rounded-full bg-white shadow text-ink hover:text-brand transition"
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">
                    {line.qty}
                  </span>
                  <button
                    onClick={() => setQty(line.id, line.qty + 1)}
                    className="w-7 h-7 rounded-full bg-white shadow text-ink hover:text-brand transition"
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-line bg-white p-5">
          <div className="flex justify-between text-sm text-ink-soft">
            <span>Subtotal</span>
            <span className="font-bold text-ink">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>Service & taxes</span>
            <span>Calculated at checkout</span>
          </div>
          <button
            disabled={items.length === 0}
            className="mt-4 w-full bg-brand hover:bg-brand-strong disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-full shadow-lg shadow-amber-200/60 transition hover:-translate-y-0.5"
          >
            Checkout · ${subtotal.toFixed(2)}
          </button>
          {items.length > 0 && (
            <button
              onClick={clear}
              className="mt-2 w-full text-sm text-muted hover:text-brand transition"
            >
              Clear cart
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
